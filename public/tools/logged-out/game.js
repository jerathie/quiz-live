{
const ST = window.STORY;
const KEY = 'loggedout-v1';
const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt = s => String(s).replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, (m, t, shown) =>
  `<span class="gl" tabindex="0" role="button" data-t="${esc(t)}">${esc(shown || t)}</span>`);
const words = t => (t.trim().match(/\S+/g) || []).length;
const norm = t => t.toLowerCase().replace(/[’']/g, "'").replace(/[.!?,;:]+$/,'').replace(/\s+/g, ' ').trim();
const P = Object.fromEntries(ST.PLACES.map(p => [p.id, p]));
const MAX_TRIPS = 4;

// ---------- state ----------
const fresh = () => ({ v: 1, names: ['', ''], node: 'title', battery: 100, stars: 0, asked: 0, visited: [], cur: null,
  trust: {}, cards: [], flags: {}, ans: {}, ops: {}, startPos: null, endPos: null, position: null, detox: null,
  peePick: [], comment: '', checks: [], finished: false });
let S = fresh();
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
const load = () => { try { const t = localStorage.getItem(KEY); return t ? JSON.parse(t) : null; } catch (e) { return null; } };

// ---------- images ----------
const IMG_OK = {};
function preload(name) {
  if (name in IMG_OK) return;
  IMG_OK[name] = null;
  const im = new Image();
  im.onload = () => { IMG_OK[name] = true; };
  im.onerror = () => { IMG_OK[name] = false; };
  im.src = `assets/${name}.webp`;
}
const CHARS = ['mia', 'liam', 'jordan', 'nguyen', 'rahman', 'kai', 'byrne', 'okafor'];
const BGS = ['bg-arrival', 'bg-airport', 'bg-home-morning', 'bg-home-evening', 'bg-bondi', 'bg-parramatta', 'bg-quay', 'bg-newtown', 'bg-library', 'bg-milsons', 'event-bridge', 'event-balcony'];
CHARS.forEach(c => { preload(c + '-1'); preload(c + '-2'); });
preload('mia-home-1'); preload('mia-home-2');
BGS.forEach(preload);
const BG_LABEL = { 'bg-arrival': 'Sydney Harbour from the plane', 'bg-airport': 'Arrivals hall, Sydney Airport', 'bg-home-morning': 'The Kellys’ kitchen', 'bg-home-evening': 'The Kellys’ house, evening', 'bg-bondi': 'Bondi Beach',
  'bg-parramatta': 'Bakery in Parramatta', 'bg-quay': 'Circular Quay', 'bg-newtown': 'Café in Newtown', 'bg-library': 'State Library of NSW',
  'bg-milsons': 'Milsons Point', 'event-bridge': 'Harbour Bridge at night', 'event-balcony': 'On the balcony' };
let curBg = null, curPylon = null;
const BG_POS = { 'event-bridge': [0.2, 0.5] };
function solve(A, b) {
  const n = b.length;
  for (let i = 0; i < n; i++) {
    let p = i; for (let r = i + 1; r < n; r++) if (Math.abs(A[r][i]) > Math.abs(A[p][i])) p = r;
    [A[i], A[p]] = [A[p], A[i]]; [b[i], b[p]] = [b[p], b[i]];
    for (let r = i + 1; r < n; r++) { const f = A[r][i] / A[i][i]; for (let c = i; c < n; c++) A[r][c] -= f * A[i][c]; b[r] -= f * b[i]; }
  }
  const x = new Array(n).fill(0);
  for (let i = n - 1; i >= 0; i--) { let s = b[i]; for (let c = i + 1; c < n; c++) s -= A[i][c] * x[c]; x[i] = s / A[i][i]; }
  return x;
}
function warp(w, h, q) {
  const src = [[0, 0], [w, 0], [w, h], [0, h]], A = [], B = [];
  src.forEach(([x, y], i) => { const [u, v] = q[i];
    A.push([x, y, 1, 0, 0, 0, -x * u, -y * u]); B.push(u);
    A.push([0, 0, 0, x, y, 1, -x * v, -y * v]); B.push(v); });
  const [a, b, c, d, e, f, g, hh] = solve(A, B);
  return `matrix3d(${a},${d},0,${g},${b},${e},0,${hh},0,0,1,0,${c},${f},0,1)`;
}
function placePylon() {
  const o = $('ovl'); if (!curPylon) return;
  const st = $('stage'), W = st.clientWidth, H = st.clientHeight, s = Math.max(W / 1536, H / 1024);
  const [px, py] = BG_POS[curBg] || [0.5, 0.5];
  const ox = (W - 1536 * s) * px, oy = (H - 1024 * s) * py;
  const q = curPylon.map(([x, y]) => [ox + x * s, oy + y * s]);
  const bw = 140, bh = 320;
  Object.assign(o.style, { left: '0px', top: '0px', width: bw + 'px', height: bh + 'px', fontSize: '38px', transformOrigin: '0 0', transform: warp(bw, bh, q) });
}
window.addEventListener('resize', placePylon);
function setBg(name) {
  if (!name || name === curBg) return;
  curBg = name;
  const el = $('bg');
  const apply = ok => {
    if (curBg !== name) return;
    el.className = 'bg' + (ok ? '' : ' ph') + (/evening|bridge|balcony/.test(name) ? ' night' : '');
    el.style.backgroundImage = ok ? `url(assets/${name}.webp)` : '';
    const bp = BG_POS[name]; el.style.backgroundPosition = bp ? `${bp[0] * 100}% ${bp[1] * 100}%` : '';
    el.innerHTML = ok ? '' : `<span>${esc(BG_LABEL[name] || name)}</span>`;
  };
  if (IMG_OK[name] === true) apply(true);
  else if (IMG_OK[name] === false) apply(false);
  else { const im = new Image(); im.onload = () => { IMG_OK[name] = true; apply(true); }; im.onerror = () => { IMG_OK[name] = false; apply(false); }; im.src = `assets/${name}.webp`; }
}
let curFig = null;
function setFig(name, side) {
  const f = $('fig');
  if (!name) { f.classList.remove('on'); curFig = null; return; }
  const cls = 'fig on ' + (side || 'right') + (name.startsWith('mia-home') ? ' bust' : '');
  if (name === curFig) { f.className = cls; return; }
  curFig = name;
  f.classList.remove('on');
  const im = new Image();
  im.onload = () => { if (curFig !== name) return; setTimeout(() => { if (curFig !== name) return; f.src = im.src; f.className = cls; }, 160); };
  im.onerror = () => { f.className = 'fig'; if (curFig === name) $('box').className = 'box center'; };
  im.src = `assets/${name}.webp`;
}

// ---------- top bar ----------
function bar() {
  const b = Math.max(0, S.battery);
  $('batt').querySelector('i').style.width = b + '%';
  $('batt').classList.toggle('low', b <= 20);
  $('battTxt').textContent = b + '%';
  $('starTxt').textContent = S.stars + (S.asked ? ' / ' + S.asked : '');
  $('cardTxt').textContent = S.cards.length;
}

// ---------- nodes ----------
const N = {};
const mia = (pose, text, next, extra = {}) => ({ kind: 'say', ch: 'mia-' + pose, side: 'left', who: 'Mia', text, next, ...extra });

N.title = { kind: 'panel', bg: 'bg-arrival', render: titleScreen };
// Cold open: arrival, phone, blocked
N.o1 = { kind: 'say', bg: 'bg-arrival', text: 'Saturday, 6 a.m. After 22 hours of travelling, the plane turns over the harbour. The Opera House, the bridge, the sea. Sydney: 16,000 kilometres from Berlin. You made it.', next: 'p_lock' };
N.p_lock = { kind: 'phone', bg: 'bg-arrival', render: phoneLock };
N.p_cam = { kind: 'phone', bg: 'bg-arrival', render: phoneCam };
N.p_post = { kind: 'phone', bg: 'bg-arrival', render: phonePost };
N.p_block = { kind: 'phone', bg: 'bg-arrival', render: phoneBlock };
N.p_fail = { kind: 'phone', bg: 'bg-arrival', render: phoneFail };
N.o2 = { kind: 'choice', bg: 'bg-arrival', prompt: 'What now?', opts: [
  { t: 'Search online: why can’t I post in Australia?', go: 's_search' },
  { t: 'Ask your friends in Berlin.', go: 's_chat' },
  { t: 'Call Mia, your host sister, who is picking you up.', go: 's_call' } ] };
N.s_search = { kind: 'phone', bg: 'bg-arrival', render: phoneSearch, enter: () => { S.flags.firstStep = 'search'; } };
N.s_chat = { kind: 'phone', bg: 'bg-arrival', render: phoneChat1, enter: () => { S.flags.firstStep = 'chat'; } };
N.s_call = { kind: 'phone', bg: 'bg-arrival', render: phoneCall, enter: () => { S.flags.firstStep = 'call'; } };
N.o3 = { kind: 'say', bg: 'bg-airport', text: 'The arrivals hall. Behind the barrier, a girl in a school hoodie is holding up a sign. Wait. That\u2019s your name!', signFig: () => 'Welcome ' + S.names.filter(Boolean).join(' & ') + '!', next: 'o4' };
N.o4 = mia(1, () => (S.flags.firstStep === 'call' ? 'Told you I’d be here! So, Instagram said no? Welcome to Australia. I’m Mia, by the way. Fourteen, and officially not allowed on social media either.' : 'That’s you! I’m Mia. Let me guess: your phone just told you that you’re too young for Instagram? Welcome to Australia. I’m fourteen and officially not allowed either.') + ' Dad’s parking the car.', 'o5', { bg: 'bg-airport' });
N.o5 = mia(1, 'Since last December, nobody under 16 in Australia can have an [[account]] on TikTok, Instagram, Snapchat, YouTube and a few more. The apps have to check your age. If they don’t, they can be [[fined]] millions.', 'o6', { bg: 'bg-airport' });
N.o6 = mia(1, 'But look. My Snapchat says I was born in 2008. I wasn’t. Half my class did the same. Mum doesn’t know. Don’t tell her.', 'o7', { bg: 'bg-airport' });
N.o7 = mia(2, 'Honestly, I’m tired all the time anyway. My friends are online until one in the morning, and if I’m not there, I miss everything.', 'p_chat2', { bg: 'bg-airport' });
N.p_chat2 = { kind: 'phone', bg: 'bg-airport', render: phoneChat2 };
N.p_priya = { kind: 'phone', bg: 'bg-airport', render: phonePriya };
N.p_mum = { kind: 'phone', bg: 'bg-airport', render: phoneMum };
N.o8 = mia(1, 'Mum gave you her interview list? Classic Mum. She does that to everyone. Okay: we drop your bags at home, then you go.', 'o9', { bg: 'bg-airport' });
N.o9 = mia(2, 'Wait. Where’s your charger? … In Berlin? Then plan carefully. Maps, tickets, messages: every trip costs about 20 percent. That’s four places, plus the ride home. Five trips, and your phone is dead.', 'start', { bg: 'bg-airport' });
N.start = { kind: 'panel', bg: 'bg-airport', render: el => scaleScreen(el, 'startPos', 'Before you start', 'What do you think right now?', 'a8') };
N.a8 = mia(1, 'Okay! Remember that. Let’s see if you still think the same tonight.', 'rules', { bg: 'bg-airport' });
N.rules = { kind: 'panel', bg: 'bg-home-morning', render: rulesScreen };
N.map = { kind: 'panel', bg: 'bg-home-morning', render: mapScreen };

// Home
N.h1 = { kind: 'say', bg: 'bg-home-evening', text: 'The train back to Marrickville. 4 percent… 2 percent… Your screen goes black just as you reach the Kellys’ front door.', next: 'h2', enter: () => { S.battery = 0; } };
N.h2 = mia(2, 'Dead? Ha. Welcome to my world. Doesn\'t matter anyway: Mum\'s rule is that phones go in the basket at dinner. Even when she\'s in Canberra.', 'h3', { bg: 'bg-home-evening' });
N.h3 = { kind: 'say', bg: 'bg-home-evening', text: 'At dinner, Mia\u2019s dad asks about your day. Claire calls from Canberra and wants to hear everything. Mia, who usually checks her phone under the table, talks more than she did all day.', next: 'h4' };
N.h4 = { kind: 'say', bg: 'bg-home-evening', ch: 'liam-1', side: 'right', text: 'Then Liam appears, Mia\'s brother. He is 18, finished his final exams in November and has hardly left his room since.', next: 'h5' };
N.h5 = { kind: 'say', bg: 'bg-home-evening', ch: 'liam-1', side: 'right', who: 'Liam', text: 'Don\'t judge me. GTA 6 came out on the 19th of November. They banned TikTok for kids. Nobody banned GTA.', next: 'h6' };
N.h6 = { kind: 'say', bg: 'bg-home-evening', ch: 'liam-2', side: 'right', who: 'Liam',
  text: () => 'The game is built so you can\'t stop. "Just one more mission." Then it\'s 2 a.m. and the sun is coming up.' + (S.flags.design ? '<br><span class="note">That sounds exactly like what Dr Rahman said about design.</span>' : ''), next: 'h7' };
N.h7 = mia('home-1', 'Forty hours in two weeks. And I\'m the one with the problem?', 'h8', { bg: 'bg-home-evening' });
N.h8 = { kind: 'say', bg: 'event-balcony', text: 'After dinner, Mia finds an old board game. You sit on the tiny balcony. The harbour lights glitter in the distance. No phones. No notifications.', next: 'h9' };
N.h9 = { kind: 'say', bg: 'event-balcony', who: 'Mia', text: 'Weird. I didn\'t miss it as much as I thought. Don\'t tell Mum I said that.', next: 'detox' };
N.detox = { kind: 'panel', bg: 'event-balcony', render: detoxScreen };
N.detoxR = { kind: 'say', bg: 'event-balcony', side: 'left', who: 'Mia', text: () => [
  'Same. It\'s like the whole city got quieter.',
  'Boring? You lost at this game three times. That\'s not boring, that\'s bad.',
  'One evening is fine. A whole week? Let\'s not go crazy.',
  'I know. I kept reaching for my pocket. Funny how that works.'][S.detox ?? 2], next: 'mission2' };
N.mission2 = { kind: 'panel', bg: 'event-balcony', render: el => scaleScreen(el, 'endPos', 'Back home', 'After everything you heard today: what do you think now?', 'compass') };
N.compass = { kind: 'panel', bg: 'event-balcony', render: compassScreen };

// Writing desk
N.d1 = { kind: 'say', bg: 'bg-home-evening', text: 'Your phone is charging. Mia lends you her laptop. Priya needs your comment by tomorrow morning: about 150 words.', next: 'dpos' };
N.dpos = { kind: 'panel', bg: 'bg-home-evening', render: positionScreen };
N.dpee = { kind: 'panel', bg: 'bg-home-evening', render: peeScreen };
N.dhook = { kind: 'panel', bg: 'bg-home-evening', render: el => taskQuiz(el, 'hook', Object.assign({ title: 'Your introduction: the hook' }, ST.HOOK), 'dpee', 'Writing desk · Task 1 of 3') };
N.dup = { kind: 'panel', bg: 'bg-home-evening', render: upgradeScreen };
N.write = { kind: 'panel', bg: 'bg-home-evening', render: writeScreen };
N.result = { kind: 'panel', bg: 'bg-home-evening', render: resultScreen };

// Places → nodes
for (const p of ST.PLACES) {
  const id = p.id, ch = n => `${p.ch}-${n}`;
  p.intro.forEach((s, i) => {
    N[`${id}:i${i}`] = { kind: 'say', bg: s.bg || p.bg, overlay: s.overlay, pylon: s.pylon, ch: s.pose ? ch(s.pose) : (s.bg ? null : (i === 0 ? null : ch(1))), side: p.side,
      who: s.who, text: s.text, next: i < p.intro.length - 1 ? `${id}:i${i + 1}` : `${id}:r1` };
  });
  ['r1', 'r2'].forEach((r, ri) => {
    N[`${id}:${r}`] = { kind: 'choice', bg: p.bg, ch: ch(1), side: p.side, who: p.who, prompt: p[r].prompt,
      opts: p[r].opts.map((o, oi) => ({ t: o.t, if: o.if, go: `${id}:${r}a${oi}` })) };
    p[r].opts.forEach((o, oi) => {
      N[`${id}:${r}a${oi}`] = { kind: 'say', bg: p.bg, ch: ch(o.pose || 1), side: p.side, who: p.who, text: o.reply,
        enter: () => { S.trust[id] = (S.trust[id] || 0) + o.fx; if (o.flag) S.flags[o.flag] = true; },
        note: o.fx > 0 ? ['good', `Good question: ${p.who} opens up.`] : o.fx < 0 ? ['bad', `${p.who} seems a bit annoyed now.`] : ['', `${p.who} answers, but doesn\u2019t really open up.`],
        next: ri === 0 ? `${id}:r2` : `${id}:o0` };
    });
  });
  p.outro.forEach((s, i) => {
    N[`${id}:o${i}`] = { kind: 'say', bg: p.bg, ch: ch(s.pose || 1), side: p.side, who: s.who, text: s.text,
      next: i < p.outro.length - 1 ? `${id}:o${i + 1}` : `${id}:card` };
  });
  N[`${id}:card`] = { kind: 'panel', bg: p.bg, render: el => cardScreen(el, p) };
  p.tasks.forEach((t, i) => {
    const nx = i < 2 ? `${id}:t${i + 1}` : `${id}:op`;
    const label = `${p.name} · Task ${i + 1} of 3`;
    N[`${id}:t${i}`] = { kind: 'panel', bg: p.bg, render: el =>
      t.type === 'quiz' ? taskQuiz(el, `${id}:t${i}`, t, nx, label) :
      t.type === 'gaps' ? taskGaps(el, `${id}:t${i}`, t, nx, label) : taskTyped(el, `${id}:t${i}`, t, nx, label) };
  });
  N[`${id}:op`] = { kind: 'panel', bg: p.bg, render: el => opinionScreen(el, p) };
  N[`${id}:opr`] = { kind: 'say', bg: p.bg, side: p.side, who: p.who,
    ch: () => ch(S.ops[id] <= 1 ? p.op.agree.pose : p.op.disagree.pose),
    text: () => S.ops[id] <= 1 ? p.op.agree.text : p.op.disagree.text, next: 'map' };
}

// ---------- render ----------
const val = v => typeof v === 'function' ? v() : v;
function go(id) {
  if (!N[id]) { console.error('missing node', id); return; }
  S.node = id;
  const n = N[id];
  if (n.enter && !(S._entered || []).includes(id)) { n.enter(); S._entered = [...(S._entered || []), id]; }
  if (id !== 'title') save();
  bar(); render(n);
}
function render(n) {
  $('gloss').style.display = 'none';
  setBg(val(n.bg));
  $('ovl').textContent = val(n.overlay) || ''; $('ovl').className = 'overlay' + (n.sign ? ' sign' : '') + (n.pylon ? ' pylon' : '');
  $('ovl').removeAttribute('style'); curPylon = n.pylon || null; placePylon();
  const sf = $('signfig'); const st = n.signFig ? val(n.signFig) : '';
  sf.classList.toggle('on', !!st); $('signtxt').textContent = st; $('signtxt').style.fontSize = st.length > 26 ? '6.5cqw' : st.length > 18 ? '7.8cqw' : '';
  const panel = $('panel'), box = $('box'), sheet = $('sheet');
  if (n.kind === 'panel' || n.kind === 'phone') {
    box.style.display = 'none'; setFig(null); $('signfig').classList.remove('on');
    panel.classList.add('on'); panel.scrollTop = 0; sheet.innerHTML = ''; sheet.className = n.kind === 'phone' ? 'phone' : 'sheet';
    panel.classList.toggle('title', S.node === 'title');
    panel.classList.toggle('phonemode', n.kind === 'phone');
    n.render(sheet);
    return;
  }
  panel.className = 'panel';
  box.style.display = '';
  const chName = val(n.ch);
  setFig(chName, n.side);
  box.className = 'box ' + (chName ? ((n.side || 'right') === 'right' ? 'at-left' : 'at-right') : n.signFig ? 'at-left' : 'center');
  const who = val(n.who);
  let h = who ? `<span class="who">${esc(who)}</span>` : '';
  if (n.note) h += `<p class="note ${n.note[0]}">${esc(n.note[1])}</p>`;
  if (n.kind === 'say') {
    h += `<p>${fmt(val(n.text))}</p><div class="row"><button class="btn" id="nx">Next</button></div>`;
    box.innerHTML = h;
    $('nx').onclick = () => go(val(n.next));
    $('nx').focus({ preventScroll: true });
  } else if (n.kind === 'choice') {
    h += `<p><b>${esc(n.prompt)}</b></p><p class="tip">Say one reason out loud to your partner before you choose.</p><div class="opts">`;
    const opts = n.opts.filter(o => !o.if || o.if(S));
    for (let i = opts.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [opts[i], opts[j]] = [opts[j], opts[i]]; }
    h += opts.map((o, i) => `<button class="opt" data-i="${i}">${esc(o.t)}</button>`).join('') + '</div>';
    box.innerHTML = h;
    box.querySelectorAll('.opt').forEach(b => b.onclick = () => go(opts[+b.dataset.i].go));
  }
  box.scrollTop = 0;
}

// glossary
document.addEventListener('click', e => {
  const g = e.target.closest('.gl');
  const box = $('gloss');
  if (g) { const t = g.dataset.t; box.innerHTML = `<b>${esc(t)}</b>: ${esc(ST.GLOSSARY[t] || '')}`; box.style.display = 'block'; e.stopPropagation(); return; }
  box.style.display = 'none';
});
document.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.classList?.contains('gl')) e.target.click(); });

// ---------- screens ----------
function titleScreen(el) {
  const saved = load();
  const canContinue = saved && saved.node && saved.node !== 'title';
  el.innerHTML = `<h1>Logged Out</h1><p class="kicker">A day in Sydney, one year after Australia banned social media for under-16s.</p>
  <p>You are 15 and about to start an exchange term in Sydney. Play in pairs. Type your first names:</p>
  <div class="names"><input type="text" id="n1" placeholder="First name 1" maxlength="30" autocomplete="off"><input type="text" id="n2" placeholder="First name 2" maxlength="30" autocomplete="off"></div>
  <div class="row">${canContinue ? '<button class="btn alt" id="cont">Continue where you stopped</button>' : ''}<button class="btn" id="go">Start the game</button></div>`;
  $('go').onclick = () => {
    const a = $('n1').value.trim(), b = $('n2').value.trim();
    if (!a) { $('n1').focus(); $('n1').placeholder = 'Please type at least one name'; return; }
    S = fresh(); S.names = [a, b]; curBg = null; go('o1');
  };
  if (canContinue) $('cont').onclick = () => { S = Object.assign(fresh(), saved); curBg = null; go(S.node); };
}
function rulesScreen(el) {
  el.innerHTML = `<h2>How to play</h2><p class="kicker">Read this together. It takes one minute.</p>
  <div class="rules">
   <div><b>Battery</b>Every trip costs 20%: four places (4 × 20%) plus the ride home (20%) = 100%. So you can visit only 4 of the 6 places.</div>
   <div><b>Interviews</b>Open questions and good follow-ups make people open up. Closed, leading or rude questions don’t. Think before you tap!</div>
   <div><b>Argument cards</b>Every interview gives you the parts of an argument. Put them in order: Point, Evidence, Explanation. You only get the Evidence if both of your questions are good ones.</div>
   <div><b>Stars ★</b>Three tasks after each interview, three more at the end. One try each.</div>
   <div><b>Your opinion</b>After each interview, say what you think. There is no right or wrong.</div>
   <div><b>At the end</b>You write your comment for Priya (about 150 words) and send it to your teacher.</div>
  </div><p class="tip">Words with a dotted line can be tapped for an explanation.</p>
  <div class="row"><button class="btn" id="go">Open the map</button></div>`;
  $('go').onclick = () => go('map');
}
// ---------- phone screens ----------
function phone(el, title, body, foot = '') {
  el.innerHTML = `<div class="ph-status"><span>${S.node.startsWith('p_chat2') || S.node === 'p_priya' || S.node === 'p_mum' ? '7:42' : '6:04'}</span><span>${S.battery}% ▮</span></div>
   <div class="ph-head">${title}</div><div class="ph-body" id="phb">${body}</div><div class="ph-foot" id="phf">${foot}</div>`;
  const b = $('phb'); b.scrollTop = b.scrollHeight;
}
const bub = (who, t, me) => `<div class="bub${me ? ' me' : ''}">${who && !me ? `<b>${esc(who)}</b>` : ''}${t}</div>`;
// Messages arrive one by one, with a typing indicator; then `done` runs.
function trickle(items, done) {
  const node = S.node, box = $('phb');
  let i = 0;
  const next = () => {
    if (S.node !== node || !document.body.contains(box)) return;
    if (i >= items.length) { done && done(); return; }
    const [who, t, me] = items[i++];
    const typing = document.createElement('div');
    typing.className = 'bub typing' + (me ? ' me' : ''); typing.innerHTML = '<i></i><i></i><i></i>';
    box.appendChild(typing); box.scrollTop = box.scrollHeight;
    const plain = t.replace(/<[^>]+>/g, '');
    setTimeout(() => {
      if (S.node !== node) return;
      typing.outerHTML = bub(who, t, me); box.scrollTop = box.scrollHeight;
      setTimeout(next, 200);
    }, me ? 350 : Math.min(1400, 400 + plain.length * 11));
  };
  next();
}
const showFoot = html => { const f = $('phf'); if (f) { f.innerHTML = html; f.classList.add('in'); } };
function phoneLock(el) {
  phone(el, '<span>Berlin crew</span><small>new messages</small>', '');
  trickle([['Lea', 'Did you land??'], ['Jonas', 'PICS or it didn’t happen'], ['Lea', 'is it really summer there?? it’s -3 here and dark at 4']], () => {
    showFoot('<button class="btn" id="go">Take a photo of the harbour</button>');
    $('go').onclick = () => go('p_cam');
  });
}
function phoneCam(el) {
  el.innerHTML = `<div class="ph-cam" id="cam"><div class="ph-cam-img"></div><div class="ph-cam-grid"></div></div>
   <div class="ph-camfoot"><span>PHOTO</span><button class="ph-shutter" id="go" aria-label="Take photo"></button><span></span></div>`;
  $('cam').querySelector('.ph-cam-img').style.backgroundImage = IMG_OK['bg-arrival'] ? 'url(assets/bg-arrival.webp)' : 'linear-gradient(160deg,#ffcf8a,#ff8f70 45%,#2c6e9e)';
  $('go').onclick = () => { el.classList.add('flash'); setTimeout(() => { el.classList.remove('flash'); go('p_post'); }, 220); };
}
function phonePost(el) {
  const img = IMG_OK['bg-arrival'] ? 'url(assets/bg-arrival.webp)' : 'linear-gradient(160deg,#ffcf8a,#ff8f70 45%,#2c6e9e)';
  phone(el, '<span>New post</span><small>Instagram</small>',
    `<div class="ph-photo" style="background-image:${img}"></div><label class="src" for="cap">Write a caption for your friends at home:</label><input type="text" id="cap" placeholder="Hello from …" maxlength="80" aria-label="Caption">`,
    '<button class="btn" id="go" disabled>Post</button>');
  $('cap').oninput = () => { $('go').disabled = $('cap').value.trim().length < 3; };
  $('go').onclick = () => { S.flags.caption = $('cap').value.trim(); go('p_block'); };
}
function phoneBlock(el) {
  phone(el, '<span>Instagram</span>',
    `<div class="ph-alert"><div class="ph-lock"><svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg></div><h3>Your account is paused in Australia</h3>
     <p>Under Australian law, you must be <b>16 or older</b> to have an account. Prove your age to continue.</p></div>`,
    '<button class="btn" id="face">Scan your face</button><button class="btn alt" id="id">Upload ID</button>');
  const chk = () => { $('face').disabled = $('id').disabled = true; $('phb').innerHTML = '<div class="ph-alert"><div class="ph-spin"></div><p>Checking your age…</p></div>'; setTimeout(() => go('p_fail'), 1400); };
  $('face').onclick = chk; $('id').onclick = chk;
}
function phoneFail(el) {
  phone(el, '<span>Instagram</span>',
    `<div class="ph-alert"><div class="ph-lock">✖</div><h3>Age check failed</h3><p>You are under 16. Your account stays paused while you are in Australia.</p>${S.flags.caption ? `<p class="src">Your post “${esc(S.flags.caption)}” was not published.</p>` : ''}</div>`,
    '<button class="btn" id="go">What?!</button>');
  $('go').onclick = () => go('o2');
}
function phoneSearch(el) {
  phone(el, '<span>Search</span><small>why can’t I post in australia</small>',
    `<div class="ph-news"><small>News explainer</small><h3>Australia’s social media ban: what you need to know</h3>
     <ul><li>Since <b>10 December 2025</b>, under-16s in Australia are not allowed to have accounts on platforms like TikTok, Instagram, Snapchat, YouTube, X and Reddit.</li>
     <li>The platforms must check ages, for example with face scans. They must not force anyone to show a government ID.</li>
     <li>If they don’t take [[reasonable steps]], they can be [[fined]]: since September 2026 up to <b>A$109.2 million</b>. Children and parents are not punished.</li>
     <li>Messaging apps and online games are not included.</li>
     <li>Australia was the first country in the world to do this. Other countries are watching closely.</li></ul><div id="end" style="height:1px"></div></div>`.replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, m => fmt(m)),
    '<button class="btn" id="go" disabled>Scroll down and read to the end</button>');
  const b = $('phb'); b.scrollTop = 0;
  const unlock = () => { const g = $('go'); if (!g || !g.disabled) return; g.disabled = false; g.textContent = 'Put the phone away'; };
  const check = () => { if (b.scrollTop + b.clientHeight >= b.scrollHeight - 8) unlock(); };
  b.onscroll = check;
  setTimeout(() => { if (b.scrollHeight <= b.clientHeight + 8) setTimeout(unlock, 6000); }, 50);
  $('go').onclick = () => go('o3');
}
function phoneChat1(el) {
  phone(el, '<span>Berlin crew</span><small>Lea, Jonas, you</small>', '');
  trickle([['', 'instagram just blocked me??? "account paused in australia"', true], ['Lea', 'wait what'], ['Jonas', 'australia banned insta for kids?? 💀'],
    ['Lea', 'lol you’re 15. so you’re a kid there'], ['Jonas', 'ask your host family, they must know']], () => {
    showFoot('<button class="btn" id="go">Find Mia</button>'); $('go').onclick = () => go('o3');
  });
}
function phoneCall(el) {
  phone(el, '<span>Mia Kelly</span><small>calling…</small>', '<div class="ph-call"><div class="ph-avatar">M</div></div>');
  trickle([['Mia', 'Hi! Are you out yet?'], ['Mia', 'Wait, let me guess. Instagram just told you that you’re too young? Ha. Welcome to Australia.'], ['Mia', 'I’m at exit B. I’ll explain everything.']], () => {
    showFoot('<button class="btn" id="go">Go to exit B</button>'); $('go').onclick = () => go('o3');
  });
}
function phoneChat2(el) {
  phone(el, '<span>Berlin crew</span><small>Lea, Jonas, you</small>', '');
  trickle([['Lea', 'ok I told my mum about your insta thing'], ['Lea', 'she says Germany wants to do something like this too 😳'],
    ['Jonas', 'no way. they can’t take TikTok from us'], ['Lea', 'she read it in the news. the politicians are actually discussing it']], () => {
    const replies = ['seriously?? Germany too?? 😬', 'what exactly are they discussing?', 'honestly… maybe not the worst idea?'];
    showFoot('<p class="src" style="margin:0">Your reply:</p>' + replies.map((r, i) => `<button class="btn alt" data-i="${i}">${esc(r)}</button>`).join(''));
    $('phf').querySelectorAll('button').forEach(b => b.onclick = () => {
      S.flags.chatReply = +b.dataset.i; $('phf').innerHTML = '';
      trickle([['', replies[+b.dataset.i], true], ['Lea', 'a minimum age for social media. like here. nothing is decided yet'],
        ['Jonas', +b.dataset.i === 2 ? 'bro. whose side are you on 😂' : 'ask the Australians what they think lol']], () => {
        showFoot('<button class="btn" id="go">Next</button>'); $('go').onclick = () => go('p_priya');
      });
    });
  });
}
function phonePriya(el) {
  phone(el, '<span>Priya Sharma</span><small>Editor, The Harbour Voice</small>', '');
  trickle([['Priya', 'Hi! Mia gave me your number. I heard Instagram locked you out at the airport 😄'],
    ['Priya', 'Our school paper is doing a special: <i>One year of the social media ban</i>. We’d love a comment from someone from Germany, since your country is discussing the same idea.'],
    ['Priya', `<strong>${esc(ST.MISSION)}</strong>`],
    ['Priya', 'The special goes online tomorrow morning, for the anniversary. So: your personal opinion, about 150 words, by tomorrow morning. Talk to people, get some real voices!']], () => {
    const opts = [
      ['A comment with my opinion: should Germany follow Australia?', true, 'Exactly! Your opinion, about 150 words, by tomorrow morning. Can’t wait to read it!'],
      ['A news report about the ban in Australia', false, 'Not a report: we have enough of those. I want YOUR opinion: should Germany follow Australia?'],
      ['Photos of Sydney for the school paper', false, 'Haha, nice try 😄 I want a comment with your opinion: should Germany follow Australia?']];
    const ask = () => {
      showFoot('<p class="src" style="margin:0">So what does Priya want from you?</p>' + opts.map((o, i) => o.used ? '' : `<button class="btn alt" data-i="${i}">${esc(o[0])}</button>`).join(''));
      $('phf').querySelectorAll('button').forEach(b => b.onclick = () => {
        const o = opts[+b.dataset.i]; $('phf').innerHTML = '';
        trickle([['', o[0], true], ['Priya', o[2]]], () => {
          if (o[1]) { showFoot('<button class="btn" id="go">Reply: "Okay, I’m in!"</button>'); $('go').onclick = () => go('p_mum'); }
          else { o.used = true; ask(); }
        });
      });
    };
    ask();
  });
}

function phoneMum(el) {
  phone(el, '<span>Claire Kelly</span><small>Mia\u2019s mum</small>', '');
  trickle([['Claire', 'Welcome to Sydney!! So sorry I couldn\u2019t pick you up. My editor sent me to Canberra this morning: big press conference, one year of the ban.'],
    ['Claire', 'Priya just told me about your comment. Perfect timing, because I have a problem.'],
    ['Claire', 'For my anniversary article I booked six interviews all over Sydney. For TODAY. They\u2019re all busy tomorrow, and I\u2019m stuck here.'],
    ['Claire', 'Would you do them instead? You get real voices for Priya, and I get your notes. I\u2019ll text everyone that you\u2019re coming.']], () => {
    const replies = ['Yes! Send me the list.', 'Me?? I only landed an hour ago\u2026'];
    showFoot('<p class="src" style="margin:0">Your reply:</p>' + replies.map((r, i) => `<button class="btn alt" data-i="${i}">${esc(r)}</button>`).join(''));
    $('phf').querySelectorAll('button').forEach(b => b.onclick = () => {
      $('phf').innerHTML = '';
      const list = '<b>Claire\u2019s contacts</b>' + ST.PLACES.map(p => `\u2022 ${esc(p.who)}, ${esc(p.name)}: ${esc(p.teaser.toLowerCase())}`).join('<br>');
      trickle([['', replies[+b.dataset.i], true],
        ['Claire', +b.dataset.i ? 'Exactly why you\u2019re perfect: fresh eyes! You\u2019ll be great.' : 'You\u2019re a star!'],
        ['Claire', list],
        ['Claire', 'One tip from an old journalist: ask good, open questions and really listen. People only open up when they feel you\u2019re interested.']], () => {
        showFoot('<button class="btn" id="go">Thanks, Claire!</button>'); $('go').onclick = () => go('o8');
      });
    });
  });
}
function scaleScreen(el, key, title, q, next) {
  const sel = S[key];
  el.innerHTML = `<h2>${esc(title)}</h2><p class="kicker">Your opinion. There is no right or wrong answer here.</p>
  <p>${esc(q)}</p><p><b>${esc(ST.MISSION)}</b></p>
  <div class="scale" style="--n:5">${ST.SCALE5.map((s, i) => `<button class="opt${sel === i ? ' pick' : ''}" data-i="${i}">${esc(s)}</button>`).join('')}</div>
  <div class="row"><button class="btn" id="go" ${sel == null ? 'disabled' : ''}>Next</button></div>`;
  el.querySelectorAll('.scale .opt').forEach(b => b.onclick = () => {
    S[key] = +b.dataset.i; save();
    el.querySelectorAll('.scale .opt').forEach(x => x.classList.toggle('pick', x === b));
    $('go').disabled = false;
  });
  $('go').onclick = () => go(next);
}

function mapScreen(el) {
  const left = MAX_TRIPS - S.visited.length;
  const W = 1000, H = 560;
  const home = { x: 468, y: 468 };
  const pins = ST.PLACES.map(p => {
    const done = S.visited.includes(p.id);
    const lab = p.label || {}; const lx = lab.dx ?? (p.map.x > 820 ? -14 : 16), ly = lab.dy ?? -14, anchor = lab.anchor || (p.map.x > 820 ? 'end' : 'start');
    return `<g class="mp" data-id="${p.id}" tabindex="${done || !left ? -1 : 0}" role="button" aria-label="${esc(p.name)}">
      <circle cx="${p.map.x}" cy="${p.map.y}" r="13" fill="${done ? '#9aa5b1' : '#ff6a4d'}" stroke="#fff" stroke-width="4"/>
      ${done ? `<path d="M${p.map.x - 6} ${p.map.y} l4 5 l8 -10" stroke="#fff" stroke-width="3" fill="none"/>` : ''}
      <text x="${p.map.x + lx}" y="${p.map.y + ly}" text-anchor="${anchor}" font-family="Lexend,sans-serif" font-weight="700" font-size="22" fill="#1b2430" paint-order="stroke" stroke="#f3e4c4" stroke-width="6">${esc(p.short)}</text></g>`;
  }).join('');
  el.innerHTML = `<h2>${left ? 'Where do you go next?' : 'Time to go home'}</h2>
  <p class="kicker">${left ? `Battery ${S.battery}%. ${left} trip${left > 1 ? 's' : ''} left before you have to head home.` : 'Your battery is at 20%. That’s just enough for the trip home.'}</p>
  <div class="mapwrap"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Map of Sydney (not to scale)">
   <rect width="${W}" height="${H}" fill="#f3e4c4"/>
   <path d="M930 0 C 905 70, 940 120, 915 175 L 860 205 C 780 215, 700 225, 640 236 C 600 242, 560 232, 520 238 C 470 246, 420 236, 380 246 C 320 258, 260 250, 210 258 C 170 264, 140 262, 112 266 L 112 274 C 150 272, 190 274, 230 270 C 290 266, 340 274, 400 264 C 450 256, 500 262, 545 256 C 600 250, 650 256, 700 246 C 780 236, 840 238, 880 250 C 905 300, 880 360, 905 420 C 915 470, 890 520, 905 560 L 1000 560 L 1000 0 Z" fill="#7cc3e6"/>
   <path d="M 640 236 C 650 205, 690 190, 730 195 C 760 199, 780 215, 790 222" fill="none" stroke="#7cc3e6" stroke-width="16" stroke-linecap="round"/>
   <line x1="560" y1="208" x2="590" y2="262" stroke="#4c5866" stroke-width="7" stroke-linecap="round"/>
   <text x="955" y="300" font-family="Lexend,sans-serif" font-size="20" fill="#0b4f7c" transform="rotate(90 955 300)">Pacific Ocean</text>
   <text x="300" y="300" font-family="Atkinson Hyperlegible,sans-serif" font-style="italic" font-size="17" fill="#0b4f7c">Parramatta River</text>
   <text x="745" y="282" font-family="Atkinson Hyperlegible,sans-serif" font-style="italic" font-size="17" fill="#0b4f7c">Sydney Harbour</text>
   <g><rect x="${home.x - 12}" y="${home.y - 12}" width="24" height="24" rx="5" fill="#0b4f7c" stroke="#fff" stroke-width="4"/>
     <text x="${home.x + 18}" y="${home.y + 26}" font-family="Lexend,sans-serif" font-size="18" fill="#0b4f7c" paint-order="stroke" stroke="#f3e4c4" stroke-width="5">Home (Marrickville)</text></g>
   ${pins}
   <text x="16" y="${H - 14}" font-size="14" fill="#5b6573" font-family="Atkinson Hyperlegible,sans-serif">Map not to scale</text>
  </svg></div>
  <div class="places">${left ? ST.PLACES.map(p => {
    const done = S.visited.includes(p.id);
    return `<button class="opt${done ? ' done' : ''}" data-id="${p.id}" ${done ? 'disabled' : ''}><b>${esc(p.name)}</b><small>${done ? 'Visited' : esc(p.teaser)}</small></button>`;
  }).join('') : ''}</div>
  ${left ? '' : '<div class="row"><button class="btn" id="home">Head home</button></div>'}`;
  const travel = id => {
    if (!left || S.visited.includes(id)) return;
    S.visited.push(id); S.cur = id; S.battery -= 20; curBg = null; go(`${id}:i0`);
  };
  el.querySelectorAll('.places .opt').forEach(b => b.onclick = () => travel(b.dataset.id));
  el.querySelectorAll('.mp').forEach(g => {
    g.onclick = () => travel(g.dataset.id);
    g.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); travel(g.dataset.id); } };
  });
  if (!left) $('home').onclick = () => go('h1');
}

function cardHTML(c, opts = {}) {
  const p = P[c.place];
  return `<div class="card"><span class="tag ${p.card.side}">${p.card.side === 'for' ? 'For the ban' : 'Against the ban'}</span>
   <dl><dt>Point</dt><dd>${fmt(p.card.P)}</dd>
   <dt>Evidence</dt><dd>${c.ev ? fmt(p.card.E) : '<span class="lock">Locked. ' + esc(p.who) + ' didn’t trust you enough to share details.</span>'}</dd>
   <dt>Explanation</dt><dd>${fmt(p.card.X)}</dd></dl>
   ${opts.fam ? `<div class="from">${esc(p.who)}, ${esc(p.name)}</div>` : `<div class="from">From your talk with ${esc(p.who)}</div>`}</div>`;
}
function cardScreen(el, p) {
  let c = S.cards.find(x => x.place === p.id);
  if (!c) { c = { place: p.id, ev: (S.trust[p.id] || 0) >= 2 }; S.cards.push(c); save(); bar(); }
  const key = 'card:' + p.id;
  if (!S.ans[key]) return cardSort(el, p, c, key);
  el.innerHTML = `<h2>Your argument card</h2><p class="kicker">${c.ev ? 'Two good questions: you got the full card.' : 'No evidence this time: you need two good questions to unlock it.'}</p>
   ${cardHTML(c)}<div class="row"><button class="btn" id="go">Keep the card</button></div>`;
  $('go').onclick = () => go(`${p.id}:t0`);
}
const LBL = { P: 'Point', E: 'Evidence', X: 'Explanation', D: 'Doesn\u2019t fit' };
function seeded(arr, seed) {
  let h = 0; for (const ch of seed) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) { h = (h * 1103515245 + 12345) >>> 0; const j = h % (i + 1); [a[i], a[j]] = [a[j], a[i]]; }
  if (a[0][0] === 'P') a.push(a.shift());
  return a;
}
function cardSort(el, p, c, key) {
  const parts = [['P', p.card.P], ['X', p.card.X]];
  if (c.ev) parts.push(['E', p.card.E]);
  if (p.card.D) parts.push(['D', p.card.D]);
  const pieces = seeded(parts, p.id);
  const labels = Object.keys(LBL).filter(l => (c.ev || l !== 'E') && (p.card.D || l !== 'D'));
  const pick = {};
  const draw = () => {
    const full = Object.keys(pick).length === pieces.length;
    el.innerHTML = `<h2>Build your argument</h2>
     <p class="kicker">${esc(p.who)} said a lot. Which parts make one strong, focused paragraph?${c.ev ? '' : ' (No evidence this time: your questions didn\u2019t unlock it.)'} Talk about it, then label each part.</p>
     <p class="tip"><b>Point</b>: the claim. · <b>Evidence</b>: a fact or an example. · <b>Explanation</b>: why it matters.${p.card.D ? ' · Careful: not everything belongs in this paragraph.' : ''}</p>
     ${pieces.map(([k, t], i) => `<div class="card piece"><p style="margin:0 0 10px">${fmt(t)}</p><div class="lbls">${labels.map(l =>
       `<button class="opt lb${pick[i] === l ? ' pick' : ''}" data-i="${i}" data-l="${l}">${LBL[l]}</button>`).join('')}</div></div>`).join('')}
     <div id="fb"></div><div class="row"><button class="btn" id="chk" ${full ? '' : 'disabled'}>Check</button></div>`;
    el.querySelectorAll('.lb').forEach(b => b.onclick = () => {
      const i = +b.dataset.i, l = b.dataset.l;
      for (const j in pick) if (pick[j] === l) delete pick[j];
      pick[i] = l; draw();
    });
    $('chk').onclick = () => {
      const ok = pieces.every(([k], i) => pick[i] === k);
      S.ans[key] = { ok, given: pieces.map((_, i) => pick[i]) }; save();
      el.querySelectorAll('.piece').forEach((d, i) => {
        d.querySelectorAll('.lb').forEach(b => { b.disabled = true; if (b.dataset.l === pieces[i][0]) b.classList.add('right'); else if (b.dataset.l === pick[i]) b.classList.add('wrong'); });
      });
      const dNote = p.card.D ? ' <b>Stay focused:</b> ' + esc(p.card.Dwhy) + ' One paragraph, one point.' : '';
      $('fb').innerHTML = `<div class="fb ${ok ? 'ok' : 'no'}"><b>${ok ? 'Well built!' : 'Not quite.'}</b> ${ok ? 'That\u2019s the order for a body paragraph: Point \u2192 Evidence \u2192 Explanation.' : 'The right labels are marked green. In your comment, use this order: Point \u2192 Evidence \u2192 Explanation.'}${dNote}</div>`;
      $('chk').textContent = 'See your card'; $('chk').onclick = () => cardScreen(el, p);
    };
  };
  draw();
}
const sortScore = () => { const k = Object.keys(S.ans).filter(x => x.startsWith('card:')); return [k.filter(x => S.ans[x].ok).length, k.length]; };

// ---------- tasks ----------
function recordStar(key, ok, given) {
  if (S.ans[key]) return;
  S.ans[key] = { ok, given }; S.asked++; if (ok) S.stars++; save(); bar();
}
function head(label, title) { return `<p class="kicker">${esc(label)}${title ? ' · ' + esc(title) : ''} · <span class="star">★</span></p>`; }
function feedback(ok, text) { return `<div class="fb ${ok ? 'ok' : 'no'}"><b>${ok ? 'Correct! ★' : 'Not quite.'}</b> ${text}</div>`; }
function chartHTML(c) {
  return `<div class="chart"><b>${esc(c.title)}</b>${c.bars.map(([l, v]) => `<div class="br"><span>${esc(l)}</span><div class="bt"><i style="width:${v}%">${v}${esc(c.unit)}</i></div></div>`).join('')}
   ${c.note ? `<div class="src" style="margin:6px 0 4px;font-size:14px">${esc(c.note)}</div>` : ''}<div class="src">Source: ${esc(c.source)}</div></div>`;
}
function taskQuiz(el, key, t, next, label) {
  const done = S.ans[key];
  S.qord = S.qord || {};
  if (!S.qord[key]) { const o = t.opts.map((_, i) => i); for (let i = o.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [o[i], o[j]] = [o[j], o[i]]; } S.qord[key] = o; save(); }
  const ord = S.qord[key];
  el.innerHTML = `${head(label, t.title)}${t.chart ? chartHTML(t.chart) : ''}<h3>${t.q}</h3>
   <div class="opts">${ord.map(i => `<button class="opt" data-i="${i}">${esc(t.opts[i])}</button>`).join('')}</div><div id="fb"></div>
   <div class="row"><button class="btn" id="go" ${done ? '' : 'disabled'}>Next</button></div>`;
  const show = pick => {
    el.querySelectorAll('.opt').forEach(b => { const i = +b.dataset.i; b.disabled = true; if (i === t.a) b.classList.add('right'); else if (i === pick) b.classList.add('wrong'); });
    $('fb').innerHTML = feedback(pick === t.a, (pick === t.a ? '' : 'The right answer is marked green. ') + esc(t.ex));
    $('go').disabled = false;
  };
  if (done) show(done.given);
  el.querySelectorAll('.opt').forEach(b => b.onclick = () => { const i = +b.dataset.i; recordStar(key, i === t.a, i); show(i); });
  $('go').onclick = () => go(next);
}
function taskGaps(el, key, t, next, label) {
  const done = S.ans[key];
  el.innerHTML = `${head(label, t.title)}<h3>${esc(t.q)}</h3>
   ${t.items.map((it, i) => `<div class="gapline">${esc(it.pre)} <input type="text" id="g${i}" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="${esc(it.verb)}"> <i>(${esc(it.verb)})</i> ${esc(it.post)}</div>`).join('')}
   <div id="fb"></div><div class="row"><button class="btn alt" id="chk">Check</button><button class="btn" id="go" ${done ? '' : 'disabled'}>Next</button></div>`;
  const show = given => {
    const res = t.items.map((it, i) => it.ok.includes(norm(given[i] || '')));
    t.items.forEach((it, i) => { const inp = $('g' + i); inp.value = given[i] || ''; inp.disabled = true; inp.style.borderColor = res[i] ? 'var(--ok)' : 'var(--bad)'; });
    const all = res.every(Boolean);
    $('fb').innerHTML = feedback(all, (all ? '' : 'Correct answers: ' + t.items.map(it => `<b>${esc(it.ok[0])}</b>`).join(', ') + '. ') + esc(t.ex));
    $('chk').style.display = 'none'; $('go').disabled = false;
  };
  if (done) show(done.given);
  $('chk').onclick = () => {
    const given = t.items.map((_, i) => $('g' + i).value);
    if (given.some(g => !g.trim())) { $('fb').innerHTML = '<div class="fb">Fill in every gap first.</div>'; return; }
    recordStar(key, t.items.every((it, i) => it.ok.includes(norm(given[i]))), given); show(given);
  };
  $('go').onclick = () => go(next);
}
function checkTyped(t, txt) {
  const s = ' ' + txt.toLowerCase() + ' ';
  if (words(txt) < 3) return false;
  if (t.any) return t.any.filter(k => s.includes(k)).length >= t.need;
  return t.groups.every(g => g.some(k => s.includes(k)));
}
function taskTyped(el, key, t, next, label) {
  const done = S.ans[key];
  el.innerHTML = `${head(label, 'Your own words')}<h3>${esc(t.q)}</h3>
   <textarea id="ta" rows="3" placeholder="Write your answer here…"></textarea><div id="fb"></div>
   <div class="row"><button class="btn alt" id="chk">Check</button><button class="btn" id="go" ${done ? '' : 'disabled'}>Next</button></div>`;
  const show = (given, ok) => {
    $('ta').value = given; $('ta').disabled = true;
    $('fb').innerHTML = feedback(ok, (ok ? 'Your answer contains the key idea. ' : 'Your answer misses the key idea. ') + 'Model answer: <i>' + esc(t.model) + '</i>');
    $('chk').style.display = 'none'; $('go').disabled = false;
  };
  if (done) show(done.given, done.ok);
  $('chk').onclick = () => {
    const v = $('ta').value;
    if (words(v) < 3) { $('fb').innerHTML = '<div class="fb">Write at least a short sentence.</div>'; return; }
    const ok = checkTyped(t, v); recordStar(key, ok, v); show(v, ok);
  };
  $('go').onclick = () => go(next);
}

function opinionScreen(el, p) {
  const sel = S.ops[p.id];
  el.innerHTML = `<h2>Your opinion</h2><p class="kicker">There is no right or wrong answer here. Discuss it with your partner first.</p>
   <p>${esc(p.who)} says:</p><div class="msg"><b>${esc(p.op.statement)}</b></div>
   <div class="scale" style="--n:4">${ST.SCALE4.map((s, i) => `<button class="opt${sel === i ? ' pick' : ''}" data-i="${i}">${esc(s)}</button>`).join('')}</div>`;
  el.querySelectorAll('.scale .opt').forEach(b => b.onclick = () => { S.ops[p.id] = +b.dataset.i; go(`${p.id}:opr`); });
}
function detoxScreen(el) {
  const o = ['a relief', 'boring', 'okay for one evening', 'stressful'];
  el.innerHTML = `<h2>An evening without a phone</h2><p class="kicker">Your opinion. There is no right or wrong answer here.</p>
   <p>For you, this evening without a phone was …</p>
   <div class="scale" style="--n:4">${o.map((s, i) => `<button class="opt" data-i="${i}">${esc(s)}</button>`).join('')}</div>`;
  el.querySelectorAll('.scale .opt').forEach(b => b.onclick = () => { S.detox = +b.dataset.i; go('detoxR'); });
}
function compassScreen(el) {
  const a = S.startPos ?? 2, b = S.endPos ?? 2;
  const x = i => 4 + i * 23;
  let moved = 'You ended the day where you started.';
  if (b < a) moved = 'During the day, you moved towards <b>yes</b>: for a ban in Germany.';
  if (b > a) moved = 'During the day, you moved towards <b>no</b>: against a ban in Germany.';
  const dirSide = b < a ? 'for' : b > a ? 'against' : null;
  const agreed = S.visited.filter(id => S.ops[id] === 0 || S.ops[id] === 1);
  let infl = agreed.find(id => dirSide && P[id].card.side === dirSide) || agreed.find(id => S.ops[id] === 0) || agreed[0];
  el.innerHTML = `<h2>Your compass</h2><p class="kicker">${esc(ST.MISSION)}</p>
   <div class="compass"><div class="ln"></div>
    <div class="mk" style="left:${x(a)}%">Morning<i style="background:#9aa5b1"></i></div>
    <div class="mk" style="left:${x(b)}%;top:${a === b ? 58 : 10}px">${a === b ? '' : 'Now'}<i style="background:var(--coral)"></i></div>
    <span class="lab" style="left:0">Definitely yes</span><span class="lab" style="right:0">Definitely no</span></div>
   <p style="margin-top:28px">${moved}</p>
   ${infl ? `<p>The person you agreed with most: <b>${esc(P[infl].who)}</b> (${esc(P[infl].name)}).</p>` : ''}
   <div class="row"><button class="btn" id="go">Go to the writing desk</button></div>`;
  $('go').onclick = () => go('d1');
}

// ---------- writing desk ----------
function positionScreen(el) {
  el.innerHTML = `<h2>Your position</h2><p class="kicker">A comment presents your own opinion, not both sides.</p>
   <p>${esc(ST.MISSION)}</p><p>Your comment will argue:</p>
   <div class="scale" style="--n:2">
    <button class="opt${S.position === 'for' ? ' pick' : ''}" data-v="for"><b>Yes</b>, Germany should follow Australia.</button>
    <button class="opt${S.position === 'against' ? ' pick' : ''}" data-v="against"><b>No</b>, Germany should not follow Australia.</button></div>
   <div class="row"><button class="btn" id="go" ${S.position ? '' : 'disabled'}>Next</button></div>`;
  el.querySelectorAll('.scale .opt').forEach(b => b.onclick = () => {
    S.position = b.dataset.v; save(); el.querySelectorAll('.scale .opt').forEach(x => x.classList.toggle('pick', x === b)); $('go').disabled = false;
  });
  $('go').onclick = () => go('dhook');
}
function peeScreen(el) {
  const T = ST.PEE, V = T[S.position === 'for' ? 'for' : 'against'], key = 'pee', done = S.ans[key];
  let pick = done ? done.given.slice() : [];
  const draw = () => {
    el.innerHTML = `${head('Writing desk · Task 2 of 3', 'PEE paragraph')}<h3>${esc(T.q)}</h3>
     <div class="opts pee">${T.show.map(id => { const n = pick.indexOf(id);
       return `<button class="opt${n >= 0 ? ' pick' : ''}" data-id="${id}" ${done ? 'disabled' : ''}>${n >= 0 ? `<span class="n">${n + 1}</span>` : ''}${esc(V[id])}</button>`; }).join('')}</div>
     <div id="fb"></div><div class="row">${done ? '' : '<button class="btn alt" id="clr">Start again</button><button class="btn alt" id="chk" ' + (pick.length === 3 ? '' : 'disabled') + '>Check</button>'}<button class="btn" id="go" ${done ? '' : 'disabled'}>Next</button></div>`;
    if (done) {
      $('fb').innerHTML = feedback(done.ok, (done.ok ? '' : `Right order: Point (“${esc(V.p.split(' ').slice(0, 4).join(' '))} …”) → Evidence (“${esc(V.e.split(' ').slice(0, 4).join(' '))} …”) → Explanation (“${esc(V.x.split(' ').slice(0, 3).join(' '))} …”). `) + esc(T.ex));
    } else {
      el.querySelectorAll('.pee .opt').forEach(b => b.onclick = () => { const id = b.dataset.id; if (pick.includes(id)) pick = pick.filter(x => x !== id); else if (pick.length < 3) pick.push(id); draw(); });
      $('clr').onclick = () => { pick = []; draw(); };
      $('chk').onclick = () => { recordStar(key, pick.join() === T.order.join(), pick.slice()); peeScreen(el); };
    }
    $('go').onclick = () => go('dup');
  };
  draw();
}
function upgradeScreen(el) {
  const T = ST.UPGRADE, key = 'upgrade', done = S.ans[key];
  el.innerHTML = `${head('Writing desk · Task 3 of 3', 'Upgrade your sentences')}<h3>${esc(T.q)}</h3>
   ${T.items.map((it, i) => `<div class="card"><span class="tag for" style="background:var(--sea)">${esc(it.tag)}</span><p style="margin:4px 0 8px"><i>${esc(it.plain)}</i></p>
   <input type="text" id="u${i}" placeholder="${esc(it.hint)}" autocomplete="off"><div id="uf${i}" class="src"></div></div>`).join('')}
   <div id="fb"></div><div class="row"><button class="btn alt" id="chk">Check</button><button class="btn" id="go" ${done ? '' : 'disabled'}>Next</button></div>`;
  const show = given => {
    const res = T.items.map((it, i) => it.test(given[i] || ''));
    T.items.forEach((it, i) => { const inp = $('u' + i); inp.value = given[i] || ''; inp.disabled = true; inp.style.borderColor = res[i] ? 'var(--ok)' : 'var(--bad)';
      $('uf' + i).innerHTML = (res[i] ? '✓ ' : '✗ ') + 'Model: <i>' + esc(it.model) + '</i>'; });
    const n = res.filter(Boolean).length;
    $('fb').innerHTML = feedback(n >= 2, `${n} of 3 sentences correct. You need 2 for the star. Use these structures in your comment!`);
    $('chk').style.display = 'none'; $('go').disabled = false;
  };
  if (done) show(done.given);
  $('chk').onclick = () => {
    const given = T.items.map((_, i) => $('u' + i).value);
    if (given.some(g => words(g) < 3)) { $('fb').innerHTML = '<div class="fb">Rewrite all three sentences first.</div>'; return; }
    recordStar(key, T.items.filter((it, i) => it.test(given[i])).length >= 2, given); show(given);
  };
  $('go').onclick = () => go('write');
}
function writeScreen(el) {
  const mine = S.cards.filter(c => P[c.place].card.side === S.position);
  const other = S.cards.filter(c => P[c.place].card.side !== S.position);
  el.innerHTML = `<h2>Your comment</h2><p class="kicker">${esc(ST.MISSION)} · Your position: <b>${S.position === 'for' ? 'Yes' : 'No'}</b></p>
  <div class="cols"><div>
   <textarea id="cm" style="min-height:min(48vh,420px)" placeholder="Hook … your clear opinion …\n\nPoint – Evidence – Explanation …\n\nPoint – Evidence – Explanation …\n\nConclusion …"></textarea>
   <div class="wc" id="wc"></div>
   <div class="row"><button class="btn" id="go" disabled>Finish and see your result</button></div>
  </div><div>
   <details open><summary>Your cards for your position (${mine.length})</summary>${mine.length ? mine.map(c => cardHTML(c, { fam: 1 })).join('') : '<p class="src">None of your cards supports this position. Use what people told you and your own ideas, or turn an argument around.</p>'}</details>
   ${other.length ? `<details><summary>Other cards (${other.length})</summary>${other.map(c => cardHTML(c, { fam: 1 })).join('')}</details>` : ''}
   <details><summary>Structure</summary><p class="src" style="font-size:15px"><b>Introduction:</b> hook + your clear opinion.<br><b>Body:</b> 2–3 paragraphs, each Point → Evidence → Explanation.<br><b>Conclusion:</b> your opinion again, in new words. A final thought or appeal.</p></details>
   <details><summary>Language help</summary><p class="src" style="font-size:15px"><b>Participle clause:</b> Feeling alone in his town, Kai found friends online.<br><b>Passive:</b> More than five million accounts have been removed.<br><b>Gerund:</b> Banning apps is not the answer. / Instead of banning apps, …<br><b>Linking:</b> Firstly, … · What is more, … · This shows that … · For these reasons, …</p></details>
   <details class="check"><summary>Self-check</summary>${ST.CHECKLIST.map((c, i) => `<label><input type="checkbox" data-i="${i}" ${S.checks.includes(i) ? 'checked' : ''}> ${esc(c)}</label>`).join('')}</details>
  </div></div>`;
  const ta = $('cm'); ta.value = S.comment || '';
  const upd = () => {
    const n = words(ta.value);
    $('wc').textContent = `${n} words · target: about 150` + (n < 80 ? ' · write at least 80 words to finish' : n > 220 ? ' · that’s quite long, try to be concise' : '');
    $('go').disabled = n < 80;
  };
  let t; ta.oninput = () => { upd(); clearTimeout(t); t = setTimeout(() => { S.comment = ta.value; save(); }, 400); };
  upd();
  el.querySelectorAll('.check input').forEach(cb => cb.onchange = () => { S.checks = [...el.querySelectorAll('.check input:checked')].map(x => +x.dataset.i); save(); });
  $('go').onclick = () => { S.comment = ta.value; S.finished = true; go('result'); };
}

// ---------- result + export ----------
function exportText() {
  const L = [];
  L.push('LOGGED OUT – A DAY IN SYDNEY · RESULT');
  L.push(`Names: ${S.names.filter(Boolean).join(' & ')}`);
  L.push(`Date: ${new Date().toLocaleDateString('en-GB')}`);
  L.push(`Stars: ${S.stars} of 15`);
  L.push(`Arguments built in the right order: ${sortScore()[0]} of ${sortScore()[1]}`);
  L.push('');
  L.push(`COMMENT – ${ST.MISSION}`);
  L.push(`Position: ${S.position === 'for' ? 'Yes' : 'No'} · ${words(S.comment)} words`);
  L.push('');
  L.push(S.comment.trim());
  L.push('');
  L.push('SELF-CHECK');
  ST.CHECKLIST.forEach((c, i) => L.push(`[${S.checks.includes(i) ? 'x' : ' '}] ${c}`));
  L.push('');
  L.push('OPINIONS');
  L.push(`Morning: ${ST.SCALE5[S.startPos ?? 2]} · Evening: ${ST.SCALE5[S.endPos ?? 2]}`);
  S.visited.forEach(id => L.push(`${P[id].op.statement} (${P[id].who}): ${ST.SCALE4[S.ops[id]] ?? '–'}`));
  if (S.detox != null) L.push(`The evening without a phone was: ${['a relief', 'boring', 'okay for one evening', 'stressful'][S.detox]}`);
  L.push('');
  L.push('ARGUMENT CARDS');
  S.cards.forEach(c => { const p = P[c.place]; L.push(`${ST.FAMILIES[p.card.fam]} · ${p.card.side === 'for' ? 'for' : 'against'} the ban · ${p.who}`); L.push(`  P: ${strip(p.card.P)}`); L.push(`  E: ${c.ev ? strip(p.card.E) : '(locked)'}`); L.push(`  X: ${strip(p.card.X)}`); });
  return L.join('\n');
}
const strip = s => s.replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, (m, a, b) => b || a);
function resultScreen(el) {
  const fams = {};
  S.cards.forEach(c => { const f = ST.FAMILIES[P[c.place].card.fam]; (fams[f] = fams[f] || []).push(c); });
  el.innerHTML = `<div class="res"><h2>Well done, ${esc(S.names.filter(Boolean).join(' & '))}!</h2>
   <p class="kicker">Your comment is ready for Priya – and for your teacher.</p>
   <table><tr><th>Stars</th><td><span class="star">★</span> ${S.stars} of 15</td></tr>
   <tr><th>Arguments built</th><td>${sortScore()[0]} of ${sortScore()[1]} in the right order</td></tr>
   <tr><th>Places</th><td>${S.visited.map(id => esc(P[id].name)).join(', ')}</td></tr>
   <tr><th>Morning → evening</th><td>${esc(ST.SCALE5[S.startPos ?? 2])} → ${esc(ST.SCALE5[S.endPos ?? 2])}</td></tr>
   <tr><th>Your comment</th><td>${S.position === 'for' ? 'Yes' : 'No'} · ${words(S.comment)} words</td></tr></table>
   <h3>Send it to your teacher</h3>
   <p class="src" style="font-size:15px">Save the Word file and upload it, or copy the text into an email. Your teacher will tell you where to send it.</p>
   <div class="row" style="justify-content:flex-start"><button class="btn" id="dl" style="display:none">Save as Word file</button><button class="btn alt" id="cp">Copy everything</button></div>
   <div id="xs" class="src"></div>
   <h3>Your comment</h3><div class="comment">${esc(S.comment)}</div>
   <h3>Your argument cards by family</h3>
   ${Object.entries(fams).map(([f, cs]) => `<p style="margin:12px 0 0"><b>${esc(f)}</b></p>${cs.map(c => cardHTML(c, { fam: 1 })).join('')}`).join('')}
   <h3>Your opinions</h3><table>${S.visited.map(id => `<tr><td>${esc(P[id].op.statement)}<br><span class="src">${esc(P[id].who)}</span></td><td>${esc(ST.SCALE4[S.ops[id]] ?? '–')}</td></tr>`).join('')}</table>
   <div class="row" style="margin-top:18px"><button class="btn alt" id="back">Back to my comment</button><button class="btn alt" id="again">Start a new game</button></div></div>`;
  $('back').onclick = () => go('write');
  let armed = false;
  $('again').onclick = () => { if (!armed) { armed = true; $('again').textContent = 'Tap again: this deletes your result'; return; } try { localStorage.removeItem(KEY); } catch (e) {} S = fresh(); curBg = null; go('title'); };
  $('cp').onclick = async () => {
    const txt = exportText();
    try { await navigator.clipboard.writeText(txt); $('xs').textContent = 'Copied! Paste it into an email or upload box.'; }
    catch (e) { $('xs').innerHTML = 'Copying is blocked here. Select the text below and copy it by hand.<textarea style="min-height:160px;margin-top:6px" readonly>' + esc(txt) + '</textarea>'; }
  };
  setupDownload();
}
let dlNs;
async function setupDownload() {
  const btn = $('dl'); if (!btn) return;
  if (window.claude && window.claude.use) {
    try { dlNs = dlNs || await window.claude.use('downloads'); } catch (e) { dlNs = null; }
    if (!dlNs || !$('dl')) return;
  } else if (!location.protocol.startsWith('http') && !location.protocol.startsWith('file')) return;
  btn.style.display = '';
  btn.onclick = async () => {
    $('xs').textContent = 'Preparing the file…';
    try {
      const blob = await makeDocx();
      const name = `LoggedOut_${S.names.filter(Boolean).map(n => n.replace(/[^\p{L}0-9-]/gu, '')).join('_') || 'result'}.docx`;
      if (dlNs) { await dlNs.save({ filename: name, data: blob }); $('xs').textContent = 'Saved. Now send the file to your teacher.'; }
      else { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; a.click(); $('xs').textContent = 'Saved.'; }
    } catch (e) {
      const code = e && e.code;
      $('xs').textContent = code === 'declined' ? 'Not saved. Tap the button again if you want the file.' : 'The file could not be saved here. Use "Copy everything" instead.';
    }
  };
}
function loadDocx() {
  if (window.docx) return Promise.resolve(window.docx);
  return new Promise((res, rej) => { const s = document.createElement('script'); s.src = 'https://cdn.jsdelivr.net/npm/docx@9.5.1/dist/index.iife.js'; s.onload = () => res(window.docx); s.onerror = rej; document.head.appendChild(s); });
}
async function makeDocx() {
  const d = await loadDocx();
  const { Document, Packer, Paragraph, TextRun, HeadingLevel } = d;
  const para = (t, o = {}) => new Paragraph({ children: [new TextRun({ text: t, ...o })], spacing: { after: 120 } });
  const kids = [
    new Paragraph({ text: 'Logged Out – A Day in Sydney', heading: HeadingLevel.HEADING_1 }),
    para(`Names: ${S.names.filter(Boolean).join(' & ')}    Date: ${new Date().toLocaleDateString('en-GB')}    Stars: ${S.stars} of 15    Arguments built: ${sortScore()[0]} of ${sortScore()[1]}`),
    new Paragraph({ text: ST.MISSION, heading: HeadingLevel.HEADING_2 }),
    para(`Position: ${S.position === 'for' ? 'Yes' : 'No'} · ${words(S.comment)} words`, { italics: true }),
    ...S.comment.trim().split(/\n+/).map(t => para(t, { size: 24 })),
    new Paragraph({ text: 'Self-check', heading: HeadingLevel.HEADING_2 }),
    ...ST.CHECKLIST.map((c, i) => para(`${S.checks.includes(i) ? '☑' : '☐'} ${c}`)),
    new Paragraph({ text: 'Opinions', heading: HeadingLevel.HEADING_2 }),
    para(`Morning: ${ST.SCALE5[S.startPos ?? 2]} → Evening: ${ST.SCALE5[S.endPos ?? 2]}`),
    ...S.visited.map(id => para(`${P[id].op.statement} (${P[id].who}): ${ST.SCALE4[S.ops[id]] ?? '–'}`)),
    new Paragraph({ text: 'Argument cards', heading: HeadingLevel.HEADING_2 }),
    ...S.cards.flatMap(c => { const p = P[c.place]; return [
      para(`${ST.FAMILIES[p.card.fam]} · ${p.card.side} the ban · ${p.who}`, { bold: true }),
      para(`Point: ${strip(p.card.P)}`), para(`Evidence: ${c.ev ? strip(p.card.E) : '(locked)'}`), para(`Explanation: ${strip(p.card.X)}`)]; })
  ];
  const doc = new Document({ styles: { default: { document: { run: { font: 'Calibri', size: 22 } } } }, sections: [{ children: kids }] });
  return Packer.toBlob(doc);
}

// ---------- start ----------
window.__game = { go, get S() { return S; }, N };
bar();
go('title');
}
