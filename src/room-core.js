// Quiz Live — room logic shared by the Cloudflare Durable Object and the in-browser demo.
// The room is a relay: player list, the current phone screen, and the answers to the current question.
// Quiz content and correct answers stay on the host device.
//
// io = { put(k,v), get(k), del(keys[]), list(prefix) -> Map,
//        toHost(msg), toPlayer(pid,msg), players() -> [pid of connected sockets],
//        online(pid, exceptHandle), closePlayer(pid,code,reason) }
export class RoomCore {
  constructor(io) { this.io = io; this.s = null; this.view = null; }
  async load() { this.s = (await this.io.get("s")) || null; this.view = (await this.io.get("view")) || { all: { s: "lobby" }, per: {} }; }
  save() { return this.io.put("s", this.s); }
  rnd(n = 10) { const a = new Uint8Array(n); crypto.getRandomValues(a); return [...a].map((b) => b.toString(16).padStart(2, "0")).join(""); }

  async init(pin, key) {
    if (this.s) return false;
    this.s = { pin, key, created: Date.now(), players: {},
      lobby: { mode: "teams", teams: [], choose: true, lang: "en", title: "", phase: "lobby" },
      q: { qid: null, open: false, openAt: 0, mode: "once" }, got: {} };
    this.view = { all: { s: "lobby" }, per: {} };
    await this.save(); await this.io.put("view", this.view);
    return true;
  }

  // ---------- helpers ----------
  playerList(except) {
    return Object.entries(this.s.players).filter(([, p]) => !p.kicked)
      .map(([pid, p]) => ({ pid, name: p.name, team: p.team, on: this.io.online(pid, except), ...(p.ros ? { ros: p.ros } : {}) }));
  }
  takenTeams() {
    if (this.s.lobby.mode !== "device") return [];
    return Object.values(this.s.players).filter((p) => !p.kicked && p.team != null).map((p) => p.team);
  }
  youMsg(pid) { const p = this.s.players[pid]; return { t: "you", pid, token: p.token, name: p.name, team: p.team }; }
  viewFor(pid) {
    const v = this.view;
    return { t: "view", v: { ...v.all, ...(v.per[pid] || {}) }, answered: !!(this.s.got[pid] && v.all.qid === this.s.q.qid), mode: this.s.q.mode };
  }
  toAll(fn) { for (const pid of this.io.players()) { const m = fn(pid); if (m) this.io.toPlayer(pid, m); } }
  cleanName(n) {
    n = String(n || "").replace(/[\u0000-\u001f<>]/g, "").replace(/\s+/g, " ").trim().slice(0, 24);
    if (!n) return null;
    const used = new Set(Object.values(this.s.players).filter((p) => !p.kicked).map((p) => p.name.toLowerCase()));
    let out = n, k = 2;
    while (used.has(out.toLowerCase())) out = n.slice(0, 21) + " " + k++;
    return out;
  }
  async answers() {
    const out = {};
    const m = await this.io.list("a:");
    for (const [k, v] of m) if (v && v.qid === this.s.q.qid) out[k.slice(2)] = { a: v.a, ms: v.ms };
    return out;
  }
  async clearAnswers() { const m = await this.io.list("a:"); const ks = [...m.keys()]; if (ks.length) await this.io.del(ks); this.s.got = {}; }

  // ---------- connections ----------
  async hostConnected() {
    this.io.toHost({ t: "sync", players: this.playerList(), q: this.s.q, ans: await this.answers(), now: Date.now() });
  }
  // returns the pid to bind to this connection
  resolvePlayer(pid, token) {
    const p = pid && this.s.players[pid];
    const known = !!(p && p.token === token && !p.kicked);
    return { pid: known ? pid : "p" + this.rnd(5), known };
  }
  greetPlayer(pid, known, send) {
    send({ t: "lobby", lobby: this.s.lobby });
    if (known) { send(this.youMsg(pid)); send(this.viewFor(pid)); this.io.toHost({ t: "players", players: this.playerList() }); }
    else send({ t: "hello", taken: this.takenTeams() });
  }
  playerDisconnected(pid, handle) { if (this.s && this.s.players[pid]) this.io.toHost({ t: "players", players: this.playerList(handle) }); }

  // ---------- messages ----------
  async fromHost(m) {
    const s = this.s;
    switch (m.t) {
      case "lobby": {
        s.lobby = { ...s.lobby, ...m.lobby }; await this.save();
        const taken = this.takenTeams();
        this.toAll(() => ({ t: "lobby", lobby: s.lobby, taken }));
        break;
      }
      case "view": {
        const all = m.all || {};
        if (all.qid) {
          if (s.q.qid !== all.qid) { await this.clearAnswers(); s.q = { qid: all.qid, open: !!all.open, openAt: Date.now(), mode: all.mode || "once" }; }
          else { if (all.open && !s.q.open) s.q.open = true; if (all.mode) s.q.mode = all.mode; }
          if (!all.open) s.q.open = false;
        } else if (s.q.open) s.q.open = false;
        this.view = { all, per: m.per || {} };
        await this.io.put("view", this.view); await this.save();
        this.toAll((pid) => (s.players[pid] && !s.players[pid].kicked ? this.viewFor(pid) : null));
        break;
      }
      case "setTeam": {
        const p = s.players[m.pid]; if (!p) return;
        p.team = m.team; await this.save();
        this.io.toPlayer(m.pid, this.youMsg(m.pid));
        this.io.toHost({ t: "players", players: this.playerList() });
        break;
      }
      case "kick": {
        const p = s.players[m.pid]; if (!p) return;
        p.kicked = true; await this.save();
        this.io.toPlayer(m.pid, { t: "kicked" }); this.io.closePlayer(m.pid, 4001, "kicked");
        this.io.toHost({ t: "players", players: this.playerList() });
        break;
      }
    }
  }

  async fromPlayer(pid, m, send) {
    const s = this.s; const p = s.players[pid];
    switch (m.t) {
      case "join": {
        if (p) { send(this.youMsg(pid)); return; }
        const name = this.cleanName(m.name);
        if (!name) { send({ t: "err", code: "name" }); return; }
        let team = Number.isInteger(m.team) ? m.team : null;
        if (s.lobby.mode === "solo") team = null;
        if (team != null && !s.lobby.teams.some((x) => x.id === team)) team = null;
        if (s.lobby.mode === "teams" && !s.lobby.choose) team = null;
        if (s.lobby.mode === "device") {
          if (team == null) { send({ t: "err", code: "team" }); return; }
          if (this.takenTeams().includes(team)) { send({ t: "err", code: "taken", taken: this.takenTeams() }); return; }
        }
        // class list: the phone sends the positions of the picked names (several when students share a phone)
        const ros = Array.isArray(m.ros) ? [...new Set(m.ros.filter((i) => Number.isInteger(i) && i >= 0 && i < 200))].slice(0, 8) : [];
        s.players[pid] = { name, team, token: this.rnd(10), joined: Date.now(), ...(ros.length ? { ros } : {}) };
        await this.save();
        send(this.youMsg(pid)); send(this.viewFor(pid));
        this.io.toHost({ t: "players", players: this.playerList() });
        if (s.lobby.mode === "device") { const taken = this.takenTeams(); this.toAll((q) => (s.players[q] ? null : { t: "hello", taken })); }
        break;
      }
      case "team": {
        if (!p || s.lobby.mode !== "teams" || !s.lobby.choose || s.lobby.phase !== "lobby") return;
        if (!s.lobby.teams.some((x) => x.id === m.team)) return;
        p.team = m.team; await this.save();
        send(this.youMsg(pid)); this.io.toHost({ t: "players", players: this.playerList() });
        break;
      }
      case "answer": {
        if (!p || p.kicked) return;
        if (m.qid !== s.q.qid || !s.q.open) { send({ t: "late", qid: m.qid }); return; }
        const mode = s.q.mode || "once";
        if (s.got[pid] && mode === "once") { send({ t: "got", qid: m.qid }); return; }
        let a = m.a;
        if (JSON.stringify(a ?? null).length > 160000) return;          // sketches are the biggest answers
        const ms = Date.now() - s.q.openAt;
        if (mode === "append") {
          const old = (await this.io.get("a:" + pid)) || null;
          const list = old && old.qid === s.q.qid && Array.isArray(old.a) ? old.a : [];
          const item = String(a ?? "").trim().slice(0, 80);
          if (!item || list.length >= 40) return;
          list.push(item); a = list;
        }
        await this.io.put("a:" + pid, { qid: m.qid, a, ms });
        s.got[pid] = 1; await this.save();
        send({ t: "got", qid: m.qid, a: mode === "once" ? undefined : a });
        this.io.toHost({ t: "answer", pid, qid: m.qid, a, ms });
        break;
      }
      case "joker": {
        if (!p || !["5050", "x2"].includes(m.k) || typeof m.qid !== "string") return;
        this.io.toHost({ t: "joker", pid, qid: m.qid.slice(0, 80), k: m.k });
        break;
      }
      case "teamname": {
        if (!p || p.team == null || s.lobby.phase !== "lobby" || !s.lobby.self) return;
        const name = this.cleanName(m.name);
        this.io.toHost({ t: "teamname", pid, team: p.team, name, icon: String(m.icon || "").slice(0, 20) });
        break;
      }
      case "leave": {
        if (!p) return;
        p.kicked = true; await this.save();
        this.io.toHost({ t: "players", players: this.playerList() });
        break;
      }
    }
  }
}
