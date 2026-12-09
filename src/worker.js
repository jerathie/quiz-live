// Quiz Live — Cloudflare Worker + one Durable Object per game room (logic in room-core.js).
import { DurableObject } from "cloudflare:workers";
import { RoomCore } from "./room-core.js";

const CORS = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Methods": "GET,POST,OPTIONS", "Access-Control-Allow-Headers": "Content-Type" };
const json = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { "Content-Type": "application/json", ...CORS } });
const rnd = (n = 12) => { const a = new Uint8Array(n); crypto.getRandomValues(a); return [...a].map((b) => b.toString(16).padStart(2, "0")).join(""); };
const ROOM_TTL = 14 * 3600 * 1000; // rooms delete themselves after 14 h at the latest

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    if (req.method === "OPTIONS") return new Response(null, { headers: CORS });
    const staffOk = () => !env.STAFF_CODE || (req.headers.get("X-Staff-Code") || "").trim().toLowerCase() === String(env.STAFF_CODE).trim().toLowerCase();
    if (url.pathname === "/api/staff" && req.method === "POST") return json({ ok: staffOk() }, staffOk() ? 200 : 401);
    if (url.pathname === "/api/room" && req.method === "POST") {
      if (!staffOk()) return json({ error: "staff" }, 401);
      for (let i = 0; i < 10; i++) {
        const pin = String(100000 + Math.floor(Math.random() * 900000));
        const key = rnd(16);
        const r = await env.ROOMS.get(env.ROOMS.idFromName(pin)).fetch("https://room/init", { method: "POST", body: JSON.stringify({ pin, key }) });
        if (r.ok) return json({ pin, key });
      }
      return json({ error: "busy" }, 503);
    }
    if (url.pathname === "/ws") {
      const pin = url.searchParams.get("pin") || "";
      if (!/^\d{6}$/.test(pin)) return new Response("bad pin", { status: 400 });
      if (req.headers.get("Upgrade") !== "websocket") return new Response("expected websocket", { status: 426 });
      return env.ROOMS.get(env.ROOMS.idFromName(pin)).fetch(req);
    }
    if (url.pathname === "/api/song") {
      const q = (url.searchParams.get("q") || "").slice(0, 120), id = (url.searchParams.get("id") || "").replace(/\D/g, "");
      if (!q && !id) return json({ results: [] });
      const api = id ? `https://itunes.apple.com/lookup?id=${id}&country=DE&entity=song`
        : `https://itunes.apple.com/search?term=${encodeURIComponent(q)}&media=music&entity=song&limit=12&country=DE`;
      try {
        const r = await fetch(api, { headers: { "User-Agent": "Mozilla/5.0 (QuizLive classroom quiz)", "Accept": "application/json" }, cf: { cacheTtl: 3600, cacheEverything: true } });
        if (!r.ok) return json({ results: [], error: "itunes " + r.status }, 502);
        const d = await r.json();
        const results = (d.results || []).filter((x) => x.previewUrl && x.wrapperType === "track").map((x) => ({
          id: x.trackId, title: x.trackName, artist: x.artistName, year: String(x.releaseDate || "").slice(0, 4),
          art: String(x.artworkUrl100 || "").replace("100x100", "300x300"), preview: x.previewUrl }));
        return json({ results });
      } catch (e) { return json({ results: [], error: "search failed: " + (e && e.message) }, 502); }
    }
    if (url.pathname === "/api/ping") return json({ ok: true, app: "quiz-live", v: 3, staff: !!env.STAFF_CODE });
    return env.ASSETS.fetch(req);
  },
};

export class Room extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    const st = ctx.storage, self = this;
    this.core = new RoomCore({
      put: (k, v) => st.put(k, v),
      get: (k) => st.get(k),
      del: (ks) => st.delete(ks),
      list: (prefix) => st.list({ prefix }),
      toHost: (m) => { const s = JSON.stringify(m); for (const w of ctx.getWebSockets("host")) { try { w.send(s); } catch (e) {} } },
      toPlayer: (pid, m) => { const s = JSON.stringify(m); for (const w of ctx.getWebSockets("p:" + pid)) { try { w.send(s); } catch (e) {} } },
      players: () => [...new Set(ctx.getWebSockets("p").map((w) => (w.deserializeAttachment() || {}).pid).filter(Boolean))],
      online: (pid, except) => ctx.getWebSockets("p:" + pid).some((w) => w !== except && w.readyState === 1),
      closePlayer: (pid, code, why) => { for (const w of ctx.getWebSockets("p:" + pid)) { try { w.close(code, why); } catch (e) {} } },
    });
    ctx.blockConcurrencyWhile(() => self.core.load());
    ctx.setWebSocketAutoResponse(new WebSocketRequestResponsePair("ping", "pong"));
  }

  async fetch(req) {
    const url = new URL(req.url);
    if (url.pathname === "/init") {
      const { pin, key } = await req.json();
      if (!(await this.core.init(pin, key))) return new Response("taken", { status: 409 });
      await this.ctx.storage.setAlarm(Date.now() + ROOM_TTL);
      return new Response("ok");
    }
    const [client, server] = Object.values(new WebSocketPair());
    const role = url.searchParams.get("role");
    const dead = (code, err) => { this.ctx.acceptWebSocket(server, ["dead"]); server.send(JSON.stringify({ t: "err", code: err })); server.close(code, err); return new Response(null, { status: 101, webSocket: client }); };
    if (!this.core.s) return dead(4004, "noroom");
    if (role === "host") {
      if (url.searchParams.get("key") !== this.core.s.key) return dead(4003, "badkey");
      for (const old of this.ctx.getWebSockets("host")) { try { old.close(4000, "replaced"); } catch (e) {} }
      this.ctx.acceptWebSocket(server, ["host"]);
      server.serializeAttachment({ role: "host" });
      await this.core.hostConnected();
      return new Response(null, { status: 101, webSocket: client });
    }
    const send = (m) => { try { server.send(JSON.stringify(m)); } catch (e) {} };
    const { pid, known } = this.core.resolvePlayer(url.searchParams.get("pid"), url.searchParams.get("token"));
    this.ctx.acceptWebSocket(server, ["p", "p:" + pid]);
    server.serializeAttachment({ role: "p", pid });
    this.core.greetPlayer(pid, known, send);
    return new Response(null, { status: 101, webSocket: client });
  }

  async webSocketMessage(ws, raw) {
    if (!this.core.s || typeof raw !== "string" || raw.length > 400000) return;
    let m; try { m = JSON.parse(raw); } catch (e) { return; }
    const att = ws.deserializeAttachment() || {};
    if (att.role === "host") {
      if (m.t === "end") { this.core.toAll(() => ({ t: "ended" })); return this.destroy(); }
      return this.core.fromHost(m);
    }
    if (att.role === "p") return this.core.fromPlayer(att.pid, m, (x) => { try { ws.send(JSON.stringify(x)); } catch (e) {} });
  }
  async webSocketClose(ws, code) {
    const att = ws.deserializeAttachment() || {};
    if (this.core.s && att.role === "p") this.core.playerDisconnected(att.pid, ws);
    try { ws.close(code, "bye"); } catch (e) {}
  }
  async webSocketError(ws) { return this.webSocketClose(ws, 1011); }
  async destroy() {
    for (const w of this.ctx.getWebSockets()) { try { w.close(4002, "ended"); } catch (e) {} }
    this.core.s = null;
    await this.ctx.storage.deleteAlarm(); await this.ctx.storage.deleteAll();
  }
  async alarm() { if (this.core.s) this.core.toAll(() => ({ t: "ended" })); await this.destroy(); }
}
