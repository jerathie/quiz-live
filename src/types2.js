/* =================== PHASE 2 QUESTION TYPES ===================
   Each type plugs into: new / norm / warn / edit (editor), mode + view + per (phones),
   grade or score (points), stage (projector), bot (demo students). */
const LETTERS='ABCDEFGH';
const membersOf=(qid,tid)=>((G.mem[qid]||{})[tid])||[];
function teamOf(pid){const p=G.players[pid];return p?p.team:null}
// position of a player inside the group that shares tasks: team members (teams mode) or all players (solo)
function slotOf(qid,pid){if(G.mode==='teams'){const m=membersOf(qid,teamOf(pid));return{i:Math.max(0,m.indexOf(pid)),n:m.length||1}}
 if(G.mode==='device')return{i:0,n:1,all:true};const ids=Object.keys(G.players);return{i:Math.max(0,ids.indexOf(pid)),n:ids.length||1}}
let pushT=null;function pushSoon(){clearTimeout(pushT);pushT=setTimeout(pushView,250)}
function shrink2(file,max,q,cb){const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{const k=Math.min(1,max/Math.max(im.width,im.height)),cv=document.createElement('canvas');cv.width=Math.round(im.width*k);cv.height=Math.round(im.height*k);const x=cv.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,cv.width,cv.height);x.drawImage(im,0,0,cv.width,cv.height);cb(cv.toDataURL('image/jpeg',q),cv.width,cv.height)};im.src=r.result};r.readAsDataURL(file)}
/* a picture is either embedded (data:image/…) or a web link (https://…, e.g. Wikimedia Commons) */
const okImg=u=>typeof u==='string'&&(u.startsWith('data:image/')||/^https:\/\/[^\s"'<>()]+$/.test(u));
const lines=s=>String(s||'').split('\n').map(x=>x.trim()).filter(Boolean);
const accKey=(i,txt)=>i+':'+norm(txt);

const T2={
 /* ---------- match pairs ---------- */
 match:{label:'Match pairs',group:'q',
  new:q=>{q.pairs=[{l:'',r:''},{l:'',r:''},{l:'',r:''},{l:'',r:''}]},
  norm:(q,c)=>{q.pairs=(Array.isArray(c.pairs)?c.pairs:[]).slice(0,6).map(p=>({l:String(p?.l??''),r:String(p?.r??'')}));while(q.pairs.length<2)q.pairs.push({l:'',r:''})},
  warn:q=>q.pairs.filter(p=>p.l.trim()&&p.r.trim()).length<2?'Add at least two complete pairs.':'',
  edit:(q,p)=>`<div><span class="lbl">Pairs — left side and its match (2–6). Phones get the right side shuffled.</span>${q.pairs.map((x,i)=>`<div class="row" style="gap:6px;margin-bottom:6px;flex-wrap:nowrap"><input data-f="${p}.pairs.${i}.l" value="${esc(x.l)}" placeholder="Left ${i+1}"><span>↔</span><input data-f="${p}.pairs.${i}.r" value="${esc(x.r)}" placeholder="Match ${i+1}"><button class="ghost" data-act="erm2" data-q="${p}" data-k="pairs" data-i="${i}" ${q.pairs.length>2?'':'disabled'} style="width:34px;padding:0">−</button></div>`).join('')}${q.pairs.length<6?`<button class="ghost" data-act="eadd2" data-q="${p}" data-k="pairs" style="min-height:34px;font-size:14px">+ Pair</button>`:''}</div>`,
  open:c=>{if(!G.shuf[c.qid]){const idx=c.q.pairs.map((_,i)=>i);do{idx.sort(()=>Math.random()-.5)}while(idx.length>1&&idx.every((x,i)=>x===i));G.shuf[c.qid]=idx}},
  view:(c,v)=>{v.left=c.q.pairs.map(p=>p.l);v.right=G.shuf[c.qid].map(i=>c.q.pairs[i].r)},
  grade:(q,a,acc,qid)=>{if(!Array.isArray(a))return{f:0};const sh=G.shuf[qid]||[];const n=q.pairs.length;let ok=0;a.forEach((x,i)=>{if(x!=null&&sh[x]===i)ok++});return{f:ok===n?1:Math.round(ok/n*20)/20*.8}},
  stage:(c,sub,ans)=>{const q=c.q,sh=G.shuf[c.qid];
   if(sub==='open')return`<div class="mcols"><div class="olist">${q.pairs.map((p,i)=>`<div style="--d:${(.1+i*.06).toFixed(2)}s"><b>${i+1}</b>${esc(p.l)}</div>`).join('')}</div><div class="olist">${sh.map((k,i)=>`<div style="--d:${(.2+i*.06).toFixed(2)}s"><b>${LETTERS[i]}</b>${esc(q.pairs[k].r)}</div>`).join('')}</div></div><p class="hint">${tx('matchOn')}</p>`;
   const full=Object.values(ans).filter(x=>T2.match.grade(q,x.a,null,c.qid).f>=1).length;
   return`<div class="olist">${q.pairs.map((p,i)=>`<div style="--d:${(i*.08).toFixed(2)}s"><b>${i+1}</b>${esc(p.l)}<span style="margin-left:auto;font-weight:700;color:var(--bg)">${esc(p.r)}</span></div>`).join('')}</div><p class="hint">${full} / ${Object.keys(ans).length} ${tx('fully')}</p>`},
  bot:(q,v,b,c,good)=>{const sh=G.shuf[c.qid];const a=q.pairs.map((_,i)=>sh.indexOf(i));if(!good&&a.length>1){const i=Math.floor(Math.random()*(a.length-1));[a[i],a[i+1]]=[a[i+1],a[i]]}return a}},

 /* ---------- tap the image ---------- */
 hotspot:{label:'Tap the image',group:'q',
  new:q=>{q.target={x:.5,y:.5,r:.08}},
  norm:(q,c)=>{const t=c.target||{};q.target={x:clamp01(+t.x||.5),y:clamp01(+t.y||.5),r:Math.min(.5,Math.max(.01,+t.r||.08))};if(okImg(c.phoneImg))q.phoneImg=c.phoneImg;q.ar=+c.ar||.75},
  warn:q=>!q.image?'Add a picture — students tap on it.':'',
  edit:(q,p)=>q.image?`<div><span class="lbl">Click the picture where the correct spot is</span><div class="hsed" data-act="hspick" data-q="${p}"><img src="${esc(q.image)}" alt=""><i style="left:${q.target.x*100}%;top:${q.target.y*100}%;width:${q.target.r*200}%;"></i></div>
   <label class="row" style="gap:8px;margin-top:6px"><span class="small">Size of the correct area</span><input type="range" min="0.02" max="0.3" step="0.01" data-f="${p}.target.r" value="${q.target.r}" style="flex:1;min-height:0;padding:0;border:0;box-shadow:none"></label><p class="small" style="margin:0">Full points inside the circle, some points close to it. Phones get a smaller copy of the picture.</p></div>`
   :`<div><p class="small">Add a picture first (🖼 Picture) — then click on it to mark the correct spot.</p></div>`,
  view:(c,v)=>{v.img=c.q.phoneImg||c.q.image;v.ar=c.q.ar},
  dist:(q,a)=>{const dx=a.x-q.target.x,dy=(a.y-q.target.y)*(q.ar||.75);return Math.hypot(dx,dy)},
  grade:(q,a)=>{if(!a||a.x==null)return{f:0};const d=T2.hotspot.dist(q,a),r=q.target.r;if(d<=r)return{f:1};if(d<=r*2.5)return{f:Math.round((1-(d-r)/(r*1.5))*20)/20*.7};return{f:0}},
  stage:(c,sub,ans)=>{const q=c.q;if(sub==='open')return`<p class="hint">${tx('tapOn')}</p>`;
   const dots=Object.entries(ans).filter(([,x])=>x.a&&x.a.x!=null).map(([pid,x],i)=>`<i style="left:${x.a.x*100}%;top:${x.a.y*100}%;--c:${entColor(pid)};--d:${(i*.03).toFixed(2)}s"></i>`).join('');
   return`<div class="hsrev"><img src="${esc(q.image)}" alt=""><b style="left:${q.target.x*100}%;top:${q.target.y*100}%;width:${q.target.r*200}%"></b>${dots}</div>`},
  noMedia:true,
  bot:(q,v,b,c,good)=>{const t=q.target,s=good?t.r*.7:t.r*3;return{x:clamp01(t.x+(Math.random()-.5)*2*s),y:clamp01(t.y+(Math.random()-.5)*2*s/(q.ar||.75))}}},

 /* ---------- sketch ---------- */
 sketch:{label:'Sketch on the phone',group:'c',
  new:q=>{q.model=''},
  norm:(q,c)=>{q.model=String(c.model??'')},
  edit:(q,p)=>`<div><label><span class="lbl">What to look for (optional, shown when you reveal)</span><textarea rows="3" data-f="${p}.model">${esc(q.model)}</textarea></label><p class="small">Students draw on their phone. You can mark good sketches, and start a class vote for the best one.</p></div>`,
  noSpeed:true,judge:true,
  grade:(q,a,acc,qid,pid)=>{const st=skStats(qid);const mark=!!(acc&&acc['p:'+pid]);const pl=st.place[pid];const n=st.votes[pid]||0;
   let f;if(st.voted)f=pl===1?1:pl===2?.7:pl===3?.5:n>0?.25:.1;else f=mark?1:.2;if(mark)f=Math.max(f,.7);return{f}},
  stage:(c,sub,ans)=>{if(sub==='open')return`<p class="hint">${tx('drawOn')}</p>`;
   const order=(G.vorder||{})[c.qid]||Object.keys(ans);const acc=G.acc[c.qid]||{};const st=skStats(c.qid);
   const voting=G.vote&&G.vote.key===c.qid+'#v'&&G.vote.open;const showVotes=st.voted&&!voting;
   const gal=`<div class="gal${showVotes?' small':''}">${order.filter(pid=>ans[pid]).map((pid,i)=>`<button class="sk${acc['p:'+pid]?' y':''}" data-act="skmark" data-p="${pid}" style="--d:${(i*.04).toFixed(2)}s"><img src="${esc(ans[pid].a)}" alt=""><span class="no">${i+1}</span>${showVotes&&st.votes[pid]?`<span class="vc">♥ ${st.votes[pid]}</span>`:''}${showVotes&&st.place[pid]<=3&&st.votes[pid]?`<span class="pl3">${st.place[pid]}</span>`:''}</button>`).join('')||`<p class="hint">${tx('nobody')}</p>`}</div>`;
   if(!showVotes)return gal+(voting?`<p class="hint">${tx('voteOn')}</p>`:'');
   const top=order.filter(pid=>ans[pid]&&st.votes[pid]&&st.place[pid]<=3).sort((a,b)=>st.place[a]-st.place[b]).slice(0,3);
   const who=pid=>{const p=G.players[pid];if(!p)return'';const t=G.teams.find(x=>x.id===p.team);return`${t?avatar(t,28):''}<span>${esc(G.mode==='device'&&t?t.name:p.name)}</span>`};
   return`<div class="skwin">${top.map((pid,k)=>`<div class="skw p${st.place[pid]}" style="--d:${(.2+k*.35).toFixed(2)}s"><div class="skimg"><img src="${esc(ans[pid].a)}" alt=""><span class="medal">${st.place[pid]}</span></div><div class="skby">${who(pid)}</div><div class="skv">♥ ${st.votes[pid]} ${tx(st.votes[pid]===1?'like':'likes')}</div></div>`).join('')}</div>${gal}`},
  bot:()=>botSketch()},

 /* ---------- gap fill ---------- */
 gap:{label:'Gap fill',group:'q',
  new:(q,lang)=>{q.text=lang==='de'?'Wenn ich Zeit [hätte], {würde|werde|wäre} ich mitkommen.':'By the time I’m 30, I [will have started] my own business. If I {had|have|would have} more time, I would travel.';q.strict=false},
  norm:(q,c)=>{q.text=String(c.text??'');q.strict=!!c.strict},
  warn:q=>!parseGap(q.text).some(x=>typeof x!=='string')?'Add at least one gap: [answer] or {right|wrong|wrong}.':'',
  edit:(q,p)=>{const n=parseGap(q.text).filter(x=>typeof x!=='string').length;return`<div><label><span class="lbl">Text with gaps — <b>[answer]</b> or <b>[answer/variant]</b> to type, <b>{right|wrong|wrong}</b> for a dropdown (first option is correct, phones shuffle)</span><textarea rows="4" data-f="${p}.text">${esc(q.text)}</textarea></label><p class="small" style="margin:4px 0">${n} gap${n===1?'':'s'} · points per correct gap</p><label class="chk"><input type="checkbox" data-f="${p}.strict" ${q.strict?'checked':''}><span>Exact spelling only</span></label></div>`},
  open:c=>{if(!G.shuf[c.qid])G.shuf[c.qid]=parseGap(c.q.text).filter(x=>typeof x!=='string').map(g=>g.k==='d'?g.opts.map((_,i)=>i).sort(()=>Math.random()-.5):null)},
  view:(c,v)=>{const sh=G.shuf[c.qid]||[];let gi=0;v.segs=parseGap(c.q.text).map(x=>{if(typeof x==='string')return x;const p=sh[gi++];return x.k==='t'?{k:'t'}:{k:'d',o:p.map(i=>x.opts[i])}})},
  gapOk:(q,qid,gi,g,a)=>{if(a==null||a==='')return false;if(g.k==='d'){const p=(G.shuf[qid]||[])[gi];return p?p[+a]===0:+a===0}return typedAuto({answers:g.ans,strict:q.strict},String(a)).f>=1},
  grade:(q,a,acc,qid)=>{const gs=parseGap(q.text).filter(x=>typeof x!=='string');if(!Array.isArray(a)||!gs.length)return{f:0};const ok=gs.filter((g,i)=>T2.gap.gapOk(q,qid,i,g,a[i])).length;return{f:Math.round(ok/gs.length*20)/20}},
  stage:(c,sub,ans)=>{const segs=parseGap(c.q.text);let gi=0;const A=Object.values(ans);
   const html=segs.map(x=>{if(typeof x==='string')return esc(x);const i=gi++;
    if(sub==='open')return`<span class="gp">${i+1}${x.k==='d'?`<small>${x.opts.map(esc).join(' / ')}</small>`:''}</span>`;
    const ok=A.filter(y=>Array.isArray(y.a)&&T2.gap.gapOk(c.q,c.qid,i,x,y.a[i])).length;return`<span class="gp rv">${esc(x.k==='d'?x.opts[0]:x.ans[0])}${A.length?`<em>${Math.round(ok/A.length*100)}%</em>`:''}</span>`}).join('');
   return`<div class="gtext">${html}</div>${sub==='open'?`<p class="hint">${tx('gapOn')}</p>`:''}`},
  bot:(q,v,b,c,good)=>{const gs=parseGap(q.text).filter(x=>typeof x!=='string');const sh=G.shuf[c.qid]||[];return gs.map((g,i)=>{const ok=Math.random()<b.skill;if(g.k==='d'){const p=sh[i];return ok?p.indexOf(0):Math.floor(Math.random()*p.length)}return ok?g.ans[0]:'no idea'})}},

 /* ---------- error hunt ---------- */
 errors:{label:'Error hunt (tap the mistake)',group:'q',
  new:(q,lang)=>{q.text=lang==='de'?'Ich *habe* gestern nach Hause gegangen.':'I *am wanting* to become a doctor since I was ten.';q.fix=lang==='de'?'Ich bin gestern nach Hause gegangen.':'I have wanted to become a doctor since I was ten.'},
  norm:(q,c)=>{q.text=String(c.text??'');q.fix=String(c.fix??'')},
  warn:q=>!parseErr(q.text).some(t=>t.err)?'Mark the mistake(s) with *asterisks*.':'',
  edit:(q,p)=>`<div><label><span class="lbl">Sentence — put the mistake(s) between *asterisks*, e.g. I *am wanting* to …</span><textarea rows="3" data-f="${p}.text">${esc(q.text)}</textarea></label><label><span class="lbl">Correct version (shown when you reveal)</span><input data-f="${p}.fix" value="${esc(q.fix||'')}"></label></div>`,
  view:(c,v)=>{const T=parseErr(c.q.text);v.words=T.map(t=>t.w);v.n=new Set(T.filter(t=>t.err).map(t=>t.g)).size},
  grade:(q,a)=>{const T=parseErr(q.text);const n=new Set(T.filter(t=>t.err).map(t=>t.g)).size;if(!Array.isArray(a)||!n)return{f:0};const sel=[...new Set(a.map(Number))].filter(i=>T[i]);const hit=new Set(sel.filter(i=>T[i].err).map(i=>T[i].g)).size,wrong=sel.filter(i=>!T[i].err).length;return{f:Math.max(0,Math.min(1,Math.round((hit-.5*wrong)/n*20)/20))}},
  stage:(c,sub,ans)=>{const T=parseErr(c.q.text);const taps=T.map(()=>0);Object.values(ans).forEach(x=>(Array.isArray(x.a)?x.a:[]).forEach(i=>{if(taps[i]!=null)taps[i]++}));const gt={};T.forEach((t,i)=>{if(t.err)gt[t.g]=(gt[t.g]||0)+taps[i]});
   let out=[],i=0;while(i<T.length){const t=T[i];if(sub!=='open'&&t.err){let j=i;const ws=[];while(j<T.length&&T[j].err&&T[j].g===t.g)ws.push(T[j++].w);out.push(`<span class="ew bad">${esc(ws.join(' '))}${gt[t.g]?`<em>${gt[t.g]}</em>`:''}</span>`);i=j}else{out.push(`<span class="ew">${esc(t.w)}${sub!=='open'&&taps[i]?`<em>${taps[i]}</em>`:''}</span>`);i++}}
   return`<div class="etext">${out.join(' ')}</div>${sub==='open'?`<p class="hint">${tx('errOn')}</p>`:c.q.fix?`<div class="ans">✓ ${esc(c.q.fix)}</div>`:''}`},
  bot:(q,v,b,c,good)=>{const T=parseErr(q.text);const seen=new Set();const errs=T.map((t,i)=>t.err&&!seen.has(t.g)&&seen.add(t.g)?i:-1).filter(i=>i>=0);return good?errs:[Math.floor(Math.random()*T.length)]}},

 /* ---------- best argument ---------- */
 argue:{label:'Best argument (write + class vote)',group:'c',
  new:q=>{q.model=''},
  norm:(q,c)=>{q.model=String(c.model??'')},
  edit:(q,p)=>`<div><label><span class="lbl">What makes a strong answer (optional, shown when you reveal)</span><textarea rows="3" data-f="${p}.model">${esc(q.model)}</textarea></label><p class="small">Everyone writes one short answer (max. 200 characters). The answers appear numbered on screen; start a class vote and the top 3 are shown with their authors.</p></div>`,
  noSpeed:true,judge:true,
  grade:(q,a,acc,qid,pid)=>T2.sketch.grade(q,a,acc,qid,pid),
  stage:(c,sub,ans)=>{if(sub==='open')return`<p class="hint">${tx('argOn')}</p>`;
   const order=(G.vorder||{})[c.qid]||Object.keys(ans);const acc=G.acc[c.qid]||{};const st=skStats(c.qid);
   const voting=G.vote&&G.vote.key===c.qid+'#v'&&G.vote.open;const showVotes=st.voted&&!voting;
   const cards=`<div class="acards${showVotes?' small':''}">${order.filter(pid=>ans[pid]).map((pid,i)=>`<button class="ac${acc['p:'+pid]?' y':''}" data-act="skmark" data-p="${pid}" style="--d:${(i*.04).toFixed(2)}s"><span class="no">${i+1}</span><span class="tx">${esc(ans[pid].a)}</span>${showVotes&&st.votes[pid]?`<span class="vc">♥ ${st.votes[pid]}</span>`:''}</button>`).join('')||`<p class="hint">${tx('nobody')}</p>`}</div>`;
   if(!showVotes)return cards+(voting?`<p class="hint">${tx('voteOn2')}</p>`:'');
   const top=order.filter(pid=>ans[pid]&&st.votes[pid]&&st.place[pid]<=3).sort((a,b)=>st.place[a]-st.place[b]).slice(0,3);
   const who=pid=>{const p=G.players[pid];if(!p)return'';const t=G.teams.find(x=>x.id===p.team);return`${t?avatar(t,26):''}<span>${esc(G.mode==='device'&&t?t.name:p.name)}</span>`};
   return`<div class="awin">${top.map((pid,k)=>`<div class="aw p${st.place[pid]}" style="--d:${(.2+k*.3).toFixed(2)}s"><span class="medal">${st.place[pid]}</span><p>${esc(ans[pid].a)}</p><div class="skby">${who(pid)}<span class="skv">♥ ${st.votes[pid]}</span></div></div>`).join('')}</div>${cards}`},
  bot:()=>['Hard work still pays off for many people.','It depends on where you start in life.','Social mobility is lower than people think.','Education is the key to the dream.','Dreams change, but hope stays.','Money is not the same as happiness.'][Math.floor(Math.random()*6)]},
 /* ---------- vocab race (Quizlet-Live style) ---------- */
 race:{label:'Vocab race (Quizlet Live style)',group:'t',
  new:(q,lang)=>{q.q=lang==='de'?'Vokabel-Rennen!':'Vocab race!';q.cards='';q.ask='def';q.reset=false;q.time=180},
  norm:(q,c)=>{let v=c.cards;if(Array.isArray(v))v=v.map(x=>Array.isArray(x)?x[0]+'\t'+x[1]:x&&typeof x==='object'?(x.t??x.term??'')+'\t'+(x.d??x.def??''):String(x)).join('\n');q.cards=String(v??'');q.ask=c.ask==='term'?'term':'def';q.reset=!!c.reset},
  warn:q=>parseCards(q.cards).length<4?'Add at least 4 cards (term, tab, definition — one per line).':'',
  edit:(q,p)=>{const n=parseCards(q.cards).length;return`<div><label><span class="lbl">Cards — one per line: term ⇥ definition (paste straight from a Quizlet export; “ - ” or “;” work too)</span><textarea rows="6" data-f="${p}.cards" style="font-family:ui-monospace,monospace;font-size:14px">${esc(q.cards)}</textarea></label>
   <p class="small" style="margin:4px 0">${n} card${n===1?'':'s'} · teams race through all of them in one go</p>
   <label><span class="lbl">Clue shown on the phones</span><select data-f="${p}.ask"><option value="def"${q.ask!=='term'?' selected':''}>Definition / translation → find the term</option><option value="term"${q.ask==='term'?' selected':''}>Term → find the definition / translation</option></select></label>
   <label class="chk"><input type="checkbox" data-f="${p}.reset" ${q.reset?'checked':''}><span>A wrong tap sends the team back to the start (like Quizlet Live). Otherwise: the team is frozen for 3 seconds.</span></label>
   <p class="small">Every team member sees the same clue, but the possible answers are spread across the team’s phones — whoever has the right one must tap it, so teams have to talk. Points for every card solved, extra for finishing first, second, third.</p></div>`},
  mode:()=>'revise',noSpeed:true,noAnswers:true,
  cards:q=>parseCards(q.cards),
  ents:c=>{if(G.mode==='solo')return Object.keys(G.players).map(pid=>'p'+pid);return G.teams.filter(t=>membersOf(c.qid,t.id).length||G.mode==='device'&&Object.values(G.players).some(p=>p.team===t.id)).map(t=>'t'+t.id)},
  st:(c,ent)=>{const R=(G.race=G.race||{})[c.qid]=(G.race||{})[c.qid]||{};if(!R[ent]){const n=T2.race.cards(c.q).length;R[ent]={order:[...Array(n).keys()].sort(()=>Math.random()-.5),pos:0,best:0,w:0,lock:0,opts:{},fin:null}}return R[ent]},
  group:(c,ent)=>G.mode==='solo'?[ent.slice(1)]:G.mode==='device'?Object.keys(G.players).filter(pid=>'t'+teamOf(pid)===ent):membersOf(c.qid,+ent.slice(1)),
  optsAt:(c,ent,S)=>{const k=S.pos;if(S.opts[k])return S.opts[k];const C=T2.race.cards(c.q),side=c.q.ask==='term'?'d':'t';const right=S.order[k];const n=G.mode==='teams'?Math.max(1,T2.race.group(c,ent).length):1;
   const want=Math.min(C.length,G.mode==='teams'?Math.max(4,Math.min(12,3*n)):G.mode==='device'?6:4);const seen=new Set([C[right][side].toLowerCase()]);const pick=[right];
   for(const i of [...C.keys()].sort(()=>Math.random()-.5)){if(pick.length>=want)break;const tx=C[i][side].toLowerCase();if(seen.has(tx))continue;seen.add(tx);pick.push(i)}
   return S.opts[k]=pick.sort(()=>Math.random()-.5)},
  open:c=>{for(const e of T2.race.ents(c))T2.race.st(c,e)},
  per:(c,pid)=>{const ent=entKey(pid);const S=T2.race.st(c,ent),C=T2.race.cards(c.q),n=C.length;const side=c.q.ask==='term'?'d':'t',cl=c.q.ask==='term'?'t':'d';
   const o={rc:{pos:S.pos,n,w:S.w,lk:Math.max(0,S.lock-Date.now()),fin:S.fin!=null}};if(S.fin!=null||S.pos>=n)return o;
   o.rc.clue=C[S.order[S.pos]][cl];const all=T2.race.optsAt(c,ent,S);const g=T2.race.group(c,ent);const i=Math.max(0,g.indexOf(pid)),m=G.mode==='teams'?Math.max(1,g.length):1;
   o.rc.opts=all.map((ci,j)=>({j,x:C[ci][side]})).filter(x=>x.j%m===i%m);o.rc.all=m===1;return o},
  onAns:(c,pid,a,ms)=>{if(!a||typeof a!=='object')return;const ent=entKey(pid);const S=T2.race.st(c,ent),C=T2.race.cards(c.q),n=C.length;if(S.fin!=null||a.c!==S.pos||Date.now()<S.lock)return;
   const all=S.opts[S.pos]||[];const ci=all[a.o];if(ci==null)return;const side=c.q.ask==='term'?'d':'t';
   if(ci===S.order[S.pos]||C[ci][side].toLowerCase()===C[S.order[S.pos]][side].toLowerCase()){S.pos++;S.best=Math.max(S.best,S.pos);if(S.pos>=n){S.fin=ms;sfx('bonus')}else sfx('pop')}
   else{S.w++;sfx('timeup');if(c.q.reset){S.pos=0;S.opts={};S.order.sort(()=>Math.random()-.5)}else S.lock=Date.now()+3000}
   persist();pushSoon();render();if(G.auto&&T2.race.ents(c).every(e=>T2.race.st(c,e).fin!=null))setTimeout(()=>{if(G.sub==='open'&&curQ()?.qid===c.qid)closeQ()},1200)},
  rank:c=>{const E=T2.race.ents(c).map(e=>({e,S:T2.race.st(c,e)}));return E.sort((a,b)=>(b.S.fin!=null)-(a.S.fin!=null)||(a.S.fin??0)-(b.S.fin??0)||b.S.best-a.S.best||a.S.w-b.S.w)},
  score:(c,base,mult,acc,pp,tp)=>{const n=T2.race.cards(c.q).length||1;const fins=T2.race.rank(c).filter(x=>x.S.fin!=null).map(x=>x.e);
   for(const e of T2.race.ents(c)){const S=T2.race.st(c,e);const f=Math.min(1,S.best/n);const k=fins.indexOf(e);const bonus=k<0?0:[.3,.2,.1][Math.min(k,2)];const pts=Math.round(base*mult*(f+bonus)/10)*10;
    if(e[0]==='p')pp[e.slice(1)]={f,pts};else{const tid=+e.slice(1);tp[tid]={pts,bonus:bonus>0};for(const pid of T2.race.group(c,e))pp[pid]={f,pts}}}},
  stage:(c,sub)=>{const R=T2.race.rank(c),n=T2.race.cards(c.q).length;const showAll=sub!=='open';
   const lane=({e,S},i)=>{let nm,av='',col='#fff';if(e[0]==='p'){const p=G.players[e.slice(1)]||{};nm=p.name||'?'}else{const t=G.teams.find(x=>x.id===+e.slice(1))||{};nm=t.name;av=avatar(t,30);col=t.color||col}
    const pc=Math.round(S.best/Math.max(1,n)*100);return`<div class="rl${S.fin!=null?' fin':''}" style="--c:${col};--d:${(i*.05).toFixed(2)}s"><span class="rn">${av}<b>${esc(nm)}</b></span><span class="rt"><i style="width:${pc}%"></i></span><span class="rs">${S.fin!=null?`<b class="rmd">${i+1}</b>`:`${S.pos}/${n}`}${S.w?`<em>✗${S.w}</em>`:''}</span></div>`};
   const lanes=R.slice(0,G.mode==='solo'?12:R.length).map(lane).join('');
   const C=T2.race.cards(c.q);
   return`<div class="race">${lanes||`<p class="hint">${tx('nobody')}</p>`}</div>${sub==='open'?`<p class="hint">${tx(G.mode==='teams'?'raceOn':'raceOn1')}</p>`:`<details class="rcards"><summary>${n} cards</summary><div>${C.map(x=>`<span><b>${esc(x.t)}</b> — ${esc(x.d)}</span>`).join('')}</div></details>`}`},
  bot:()=>undefined},
 /* ---------- poll / word cloud ---------- */
 poll:{label:'Poll / word cloud (no points)',group:'c',
  new:q=>{q.options=['','','','']},
  norm:(q,c)=>{q.words=!!c.words;q.options=(Array.isArray(c.options)?c.options:[]).slice(0,6).map(o=>String(typeof o==='object'?o?.x??'':o??''));if(!q.words)while(q.options.length<2)q.options.push('')},
  warn:q=>!q.words&&q.options.filter(x=>x.trim()).length<2?'Add at least two options.':'',
  edit:(q,p)=>`<div><label class="chk"><input type="checkbox" data-f="${p}.words" ${q.words?'checked':''} data-re="1"><span>Word cloud — students type up to 3 words</span></label>${q.words?'':`<label><span class="lbl">Options — one per line (2–6)</span><textarea rows="4" data-lines="${p}.options">${esc(q.options.join('\n'))}</textarea></label>`}<p class="small">No points — great for warm-ups and opinions.</p></div>`,
  mode:q=>q.words?'append':'once',noPoints:true,
  view:(c,v)=>{if(c.q.words){v.words=3}else v.opts=c.q.options.filter(x=>x.trim()).map(x=>({x}))},
  grade:()=>({f:0}),
  stage:(c,sub,ans)=>{const q=c.q;
   if(q.words){const cnt={};Object.values(ans).forEach(x=>(Array.isArray(x.a)?x.a:[x.a]).forEach(w=>{const k=norm(w);if(k)(cnt[k]=cnt[k]||{t:String(w).trim(),n:0}).n++}));const L=Object.values(cnt).sort((a,b)=>b.n-a.n).slice(0,40);const mx=Math.max(1,...L.map(x=>x.n));
    if(sub==='open')return`<p class="hint">${tx('wordsOn')}</p>`;
    return`<div class="cloud">${L.map((x,i)=>`<span style="font-size:${(1+x.n/mx*2.4).toFixed(2)}em;--d:${(i*.04).toFixed(2)}s;opacity:${(.6+x.n/mx*.4).toFixed(2)}">${esc(x.t)}</span>`).join('')||`<p class="hint">${tx('nobody')}</p>`}</div>`}
   const opts=q.options.filter(x=>x.trim());const cnt=opts.map(()=>0);Object.values(ans).forEach(x=>{if(cnt[x.a]!=null)cnt[x.a]++});const tot=Math.max(1,Object.keys(ans).length);
   return`<div class="opts">${opts.map((o,i)=>`<div class="opt" style="--oc:${OPTC[i]};--d:${(.1+i*.07).toFixed(2)}s"><span class="L">${LETTERS[i]}</span><span>${esc(o)}</span>${sub!=='open'?`<span class="cnt">${Math.round(cnt[i]/tot*100)}%</span><span class="barf" style="width:${cnt[i]/tot*100}%"></span>`:''}</div>`).join('')}</div>`},
  bot:(q)=>{if(q.words){const w=['ambition','success','freedom','family','money','travel','happiness','career','fame','friends'];const n=1+Math.floor(Math.random()*3);const out=[];for(let i=0;i<n;i++)out.push(w[Math.floor(Math.random()*w.length)]);out.__multi=1;return out}return Math.floor(Math.random()*q.options.filter(x=>x.trim()).length)}},

 /* ---------- team list ---------- */
 list:{label:'Team list (everyone adds)',group:'t',
  new:q=>{q.answers=[];q.target=6},
  norm:(q,c)=>{q.answers=(Array.isArray(c.answers)?c.answers:lines(c.answers)).map(String).filter(Boolean);q.target=Math.max(1,Math.min(30,+c.target||6))},
  edit:(q,p)=>`<div><label><span class="lbl">How many entries for full points?</span><input type="number" min="1" max="30" data-f="${p}.target" value="${q.target}"></label><label><span class="lbl">Accepted entries — one per line (optional; if empty, everything counts until you reject it)</span><textarea rows="4" data-lines="${p}.answers">${esc(q.answers.join('\n'))}</textarea></label><p class="small">Team members add entries on their phones and see the team's list grow. Duplicates count once.</p></div>`,
  mode:()=>'append',noSpeed:true,judge:true,
  entries:(qid,pids)=>{const seen={};for(const pid of pids){const x=(G.ans[qid]||{})[pid];if(!x||!Array.isArray(x.a))continue;for(const w of x.a){const k=norm(w);if(k&&!seen[k])seen[k]={t:String(w).trim(),by:pid}}}return Object.entries(seen).map(([k,v])=>({k,...v}))},
  ok:(q,k,t,acc)=>{if(acc&&('l:'+k) in acc)return acc['l:'+k];if(!q.answers.length)return true;return typedAuto({answers:q.answers,strict:false},t).f>=1},
  groupOf:(qid,pid)=>G.mode==='solo'?[pid]:G.mode==='device'?[pid]:membersOf(qid,teamOf(pid)),
  per:(c,pid)=>({tlist:T2.list.entries(c.qid,T2.list.groupOf(c.qid,pid)).map(e=>e.t),ttarget:c.q.target}),
  // each accepted entry is worth base/target; entries beyond the target still count, at half value (up to twice the target)
  pts:(q,n,b)=>{const per=b/q.target;const extra=Math.min(Math.max(0,n-q.target),q.target);return Math.round((Math.min(n,q.target)*per+extra*per/2)/10)*10},
  score:(c,base,mult,acc,pp,tp)=>{const q=c.q;const ents=G.mode==='teams'?G.teams.map(t=>({tid:t.id,pids:membersOf(c.qid,t.id)})).filter(e=>e.pids.length):Object.keys(G.ans[c.qid]||{}).map(pid=>({tid:teamOf(pid),pids:[pid]}));
   for(const e of ents){const list=T2.list.entries(c.qid,e.pids);const good=list.filter(x=>T2.list.ok(q,x.k,x.t,acc));const f=Math.min(1,good.length/q.target);const pts=T2.list.pts(q,good.length,base*mult);
    for(const pid of e.pids){const mine=good.filter(x=>x.by===pid).length;pp[pid]={f,pts:G.mode==='teams'?T2.list.pts(q,mine,base*mult):pts}}
    if(G.mode!=='solo'&&e.tid!=null)tp[e.tid]={pts,n:good.length}}},
  stage:(c,sub,ans)=>{const q=c.q,acc=G.acc[c.qid]||{};
   const groups=G.mode==='teams'?G.teams.filter(t=>membersOf(c.qid,t.id).length).map(t=>({name:t.name,t,pids:membersOf(c.qid,t.id)})):Object.keys(G.players).filter(pid=>ans[pid]).map(pid=>({name:G.players[pid].name,t:G.teams.find(x=>x.id===teamOf(pid)),pids:[pid]}));
   if(sub==='open')return`<div class="lcols">${groups.map(g=>{const n=T2.list.entries(c.qid,g.pids).filter(x=>T2.list.ok(q,x.k,x.t,acc)).length;return`<div class="lcol">${g.t?avatar(g.t,34):''}<b>${esc(g.name)}</b><span class="lc">${n}</span></div>`}).join('')}</div><p class="hint">${tx('listOn').replace('{n}',q.target)}</p>`;
   return`<div class="lcols rev">${groups.map(g=>{const L=T2.list.entries(c.qid,g.pids);const good=L.filter(x=>T2.list.ok(q,x.k,x.t,acc)).length;return`<div class="lcol">${g.t?avatar(g.t,34):''}<b>${esc(g.name)}</b><span class="lc">${good}/${q.target} · ${T2.list.pts(q,good,(q.points||1000)*(c.r.style==='double'?2:1))} ${tx('ptsShort')}</span><div class="wall" style="justify-content:flex-start">${L.map((x,i)=>`<button class="wa${T2.list.ok(q,x.k,x.t,acc)?' y':''}" style="--d:${(i*.03).toFixed(2)}s" data-act="lacc" data-k="${esc(x.k)}">${esc(x.t)}</button>`).join('')}</div></div>`}).join('')}</div>`},
  bot:(q)=>{const pool=q.answers.length?q.answers:['set a goal','reach a goal','achieve a goal','pursue a dream','burning ambition','realistic goal','long-term goal'];const n=2+Math.floor(Math.random()*3);const out=[];for(let i=0;i<n;i++)out.push(pool[Math.floor(Math.random()*pool.length)]);out.__multi=1;return out}},

 /* ---------- relay ---------- */
 relay:{label:'Relay (each member answers a part)',group:'t',
  new:q=>{q.parts=[{q:'',answers:[]},{q:'',answers:[]},{q:'',answers:[]}]},
  norm:(q,c)=>{q.parts=(Array.isArray(c.parts)?c.parts:[]).slice(0,8).map(x=>({q:String(x?.q??''),answers:(Array.isArray(x?.answers)?x.answers:lines(x?.answers)).map(String).filter(Boolean)}));while(q.parts.length<2)q.parts.push({q:'',answers:[]})},
  warn:q=>q.parts.some(x=>!x.q.trim())?'A part has no question.':'',
  edit:(q,p)=>`<div><span class="lbl">Parts — each team member gets one (2–8). Accepted answers separated by “/”.</span>${q.parts.map((x,i)=>`<div class="row" style="gap:6px;margin-bottom:6px;flex-wrap:nowrap"><b style="width:22px">${i+1}</b><input data-f="${p}.parts.${i}.q" value="${esc(x.q)}" placeholder="Part ${i+1}"><input data-slash="${p}.parts.${i}.answers" value="${esc(x.answers.join(' / '))}" placeholder="answer / variant" style="max-width:38%"><button class="ghost" data-act="erm2" data-q="${p}" data-k="parts" data-i="${i}" ${q.parts.length>2?'':'disabled'} style="width:34px;padding:0">−</button></div>`).join('')}${q.parts.length<8?`<button class="ghost" data-act="eadd2" data-q="${p}" data-k="parts" style="min-height:34px;font-size:14px">+ Part</button>`:''}</div>`,
  noSpeed:true,judge:true,
  mine:(c,pid)=>{const n=c.q.parts.length,s=slotOf(c.qid,pid);if(s.all||G.mode==='solo')return c.q.parts.map((_,i)=>i);const out=[];for(let i=0;i<n;i++)if(i%s.n===s.i%n||(s.n>n&&i===s.i%n))out.push(i);return[...new Set(out)]},
  per:(c,pid)=>{const idx=T2.relay.mine(c,pid);return{parts:idx.map(i=>({i,q:c.q.parts[i].q}))}},
  partOk:(q,i,txt,acc)=>{if(txt==null||!String(txt).trim())return false;const k=accKey(i,txt);if(acc&&k in acc)return acc[k];return typedAuto({answers:q.parts[i].answers,strict:false},txt).f>=1},
  score:(c,base,mult,acc,pp,tp)=>{const q=c.q,ans=G.ans[c.qid]||{},n=q.parts.length;
   for(const [pid,x] of Object.entries(ans)){const a=x.a||{};const ks=Object.keys(a);const ok=ks.filter(i=>T2.relay.partOk(q,+i,a[i],acc)).length;const f=ks.length?ok/ks.length:0;pp[pid]={f,pts:Math.round(base*mult*f/10)*10}}
   if(G.mode==='teams'){for(const t of G.teams){const ids=membersOf(c.qid,t.id);if(!ids.length)continue;let ok=0;for(let i=0;i<n;i++)if(ids.some(pid=>T2.relay.partOk(q,i,(ans[pid]?.a||{})[i],acc)))ok++;const f=ok/n;tp[t.id]={pts:Math.round(base*mult*f/10)*10+(ok===n&&G.bonus&&ids.length>1?Math.round(base*mult*.2/10)*10:0),bonus:ok===n&&G.bonus&&ids.length>1}}}
   if(G.mode==='device')for(const [pid,v] of Object.entries(pp)){const t=teamOf(pid);if(t!=null)tp[t]={pts:v.pts}}},
  stage:(c,sub,ans)=>{const q=c.q,acc=G.acc[c.qid]||{};
   if(sub==='open')return`<div class="olist">${q.parts.map((x,i)=>`<div style="--d:${(.1+i*.06).toFixed(2)}s"><b>${i+1}</b>${esc(x.q)}</div>`).join('')}</div><p class="hint">${tx('relayOn')}</p>`;
   const rows=G.mode==='teams'?G.teams.filter(t=>membersOf(c.qid,t.id).length).map(t=>({name:t.name,t,pids:membersOf(c.qid,t.id)})):Object.keys(ans).map(pid=>({name:G.players[pid]?.name||'?',t:G.teams.find(x=>x.id===teamOf(pid)),pids:[pid]}));
   return`<div class="rtab"><div class="rh"><span></span>${q.parts.map((x,i)=>`<b title="${esc(x.q)}">${i+1}</b>`).join('')}</div>${rows.map(r=>`<div class="rr">${r.t?`<span class="rn">${avatar(r.t,30)}${esc(r.name)}</span>`:`<span class="rn">${esc(r.name)}</span>`}${q.parts.map((_,i)=>{const given=r.pids.map(pid=>(ans[pid]?.a||{})[i]).filter(v=>v!=null&&String(v).trim());const okv=given.find(v=>T2.relay.partOk(q,i,v,acc));const show=okv??given[0];return show==null?`<span class="cell">—</span>`:`<button class="cell${okv!=null?' y':''}" data-act="racc" data-i="${i}" data-k="${esc(String(show))}">${esc(String(show))}</button>`}).join('')}</div>`).join('')}</div>
    <p class="small" style="color:#fffc">${q.parts.map((x,i)=>`${i+1}: ${esc(x.answers[0]||'—')}`).join(' · ')}</p>`},
  bot:(q,v,b,c,good)=>{const out={};(v.parts||[]).forEach(p=>{out[p.i]=Math.random()<b.skill?(q.parts[p.i].answers[0]||'?'):'no idea'});return out}},

 /* ---------- live task with roles ---------- */
 task:{label:'Live task with roles (you score)',group:'t',
  new:(q,lang)=>{q.model='';q.roles=lang==='de'?['Sprecher*in','Zeitwächter*in','Notizen','Kritiker*in']:['Speaker','Timekeeper','Note-taker','Critic']},
  norm:(q,c)=>{q.model=String(c.model??c.answer??'');q.roles=c.roles===undefined?['Speaker','Timekeeper','Note-taker','Critic']:(Array.isArray(c.roles)?c.roles:lines(c.roles)).map(String).filter(Boolean).slice(0,8)},
  edit:(q,p)=>`<div><label><span class="lbl">What counts (criteria, shown when you reveal)</span><textarea rows="3" data-f="${p}.model">${esc(q.model)}</textarea></label><label><span class="lbl">Roles — one per line (handed out at random within each team; leave empty for none)</span><textarea rows="4" data-lines="${p}.roles">${esc(q.roles.join('\n'))}</textarea></label></div>`,
  noSpeed:true,noAnswers:true,
  per:(c,pid)=>{const r=c.q.roles;if(!r.length)return{};const s=slotOf(c.qid,pid);const seed=(G.shuf[c.qid]||[0])[0]||0;return{role:r[(s.i+seed)%r.length]}},
  open:c=>{if(!G.shuf[c.qid])G.shuf[c.qid]=[Math.floor(Math.random()*8)]},
  score:(c,base,mult,acc,pp,tp)=>{if(G.mode==='solo'){for(const pid of Object.keys(G.players)){const f=acc['e:'+pid];if(f!=null)pp[pid]={f,pts:Math.round(base*mult*f/10)*10}}return}
   for(const t of G.teams){const f=acc['e:'+t.id];if(f==null)continue;const pts=Math.round(base*mult*f/10)*10;tp[t.id]={pts};for(const pid of Object.keys(G.players))if(teamOf(pid)===t.id)pp[pid]={f,pts}}},
  stage:(c,sub)=>{if(sub==='open')return`<p class="hint">${c.q.roles.length?tx('rolesOn'):''}</p>`;const acc=G.acc[c.qid]||{};
   const ents=G.mode==='solo'?Object.entries(G.players).map(([pid,p])=>({id:pid,name:p.name})):G.teams.filter(t=>Object.values(G.players).some(p=>p.team===t.id)).map(t=>({id:t.id,name:t.name,t}));
   return`<div class="tgrade">${ents.map(e=>`<div class="tg">${e.t?avatar(e.t,34):''}<b>${esc(e.name)}</b><span class="tb3">${[[0,'✗'],[.5,'½'],[1,'✓']].map(([f,l])=>`<button class="${acc['e:'+e.id]===f?'on':''}" data-act="tgrade" data-e="${e.id}" data-f="${f}">${l}</button>`).join('')}</span></div>`).join('')}</div>`}},
 /* ---------- higher or lower ---------- */
 hilo:{label:'Higher or lower',group:'q',
  new:(q,lang)=>{const de=lang==='de';q.q=de?'Ist das zweite Werk älter oder jünger?':'Was the second one painted earlier or later?';q.a={name:de?'Mona Lisa':'Mona Lisa',value:1503};q.b={name:de?'Die Sternennacht':'The Starry Night',value:1889};q.unit='';q.up=de?'Später':'Later';q.down=de?'Früher':'Earlier'},
  norm:(q,c)=>{const card=x=>({name:String(x?.name??''),value:Number.isFinite(+x?.value)?+x.value:0,...(okImg(x?.img)?{img:x.img}:{}),...(x?.show!=null?{show:String(x.show)}:{})});q.a=card(c.a);q.b=card(c.b);q.unit=String(c.unit??'');q.up=String(c.up||'Higher');q.down=String(c.down||'Lower')},
  warn:q=>!q.a.name.trim()||!q.b.name.trim()?'Name both items.':q.a.value===q.b.value?'The two values must differ.':'',
  edit:(q,p)=>`<div><span class="lbl">Shown with its value</span><div class="row" style="gap:6px;flex-wrap:nowrap"><input data-f="${p}.a.name" value="${esc(q.a.name)}" placeholder="First item"><input type="number" step="any" data-f="${p}.a.value" value="${q.a.value}" style="max-width:120px" aria-label="Value"></div>
   <span class="lbl">Students guess: higher or lower than the first?</span><div class="row" style="gap:6px;flex-wrap:nowrap"><input data-f="${p}.b.name" value="${esc(q.b.name)}" placeholder="Second item"><input type="number" step="any" data-f="${p}.b.value" value="${q.b.value}" style="max-width:120px" aria-label="Value"></div>
   <div class="row" style="gap:6px;flex-wrap:nowrap;margin-top:6px"><label style="flex:1"><span class="lbl">Button for “higher”</span><input data-f="${p}.up" value="${esc(q.up)}"></label><label style="flex:1"><span class="lbl">Button for “lower”</span><input data-f="${p}.down" value="${esc(q.down)}"></label><label style="max-width:120px"><span class="lbl">Unit (optional)</span><input data-f="${p}.unit" value="${esc(q.unit)}"></label></div>
   <div class="row" style="gap:6px;flex-wrap:nowrap"><label style="flex:1"><span class="lbl">Picture link, first (optional)</span><input data-f="${p}.a.img" value="${esc(q.a.img||'')}" placeholder="https://…"></label><label style="flex:1"><span class="lbl">Picture link, second (optional)</span><input data-f="${p}.b.img" value="${esc(q.b.img||'')}" placeholder="https://…"></label></div>
   <p class="small" style="margin:0">For years use e.g. “Later / Earlier”, for prices “More / Less”. A year before Christ is a negative number.</p></div>`,
  right:q=>q.b.value>q.a.value?'up':'down',
  fmt:(q,x)=>x.show||(x.value<0?`${-x.value} ${SL==='de'?'v. Chr.':'BC'}`:String(x.value)),
  view:(c,v)=>{v.up=c.q.up;v.down=c.q.down;v.an=c.q.a.name;v.bn=c.q.b.name},
  grade:(q,a)=>({f:a===T2.hilo.right(q)?1:0}),
  stage:(c,sub,ans)=>{const q=c.q,H=T2.hilo,ok=H.right(q);const n={up:0,down:0};Object.values(ans).forEach(x=>{if(n[x.a]!=null)n[x.a]++});
   const card=(x,show,cls)=>`<div class="hlc ${cls}">${x.img?`<img src="${esc(x.img)}" alt="">`:''}<b>${esc(x.name)}</b><span class="hlv">${show?esc(H.fmt(q,x))+(q.unit?' '+esc(q.unit):''):'?'}</span></div>`;
   return`<div class="hl">${card(q.a,true,'')}<div class="hlvs">vs</div>${card(q.b,sub!=='open',sub!=='open'?'rev':'')}</div>
   ${sub==='open'?`<p class="hint">${tx('hiloOn')}</p>`:`<div class="hlb"><span class="${ok==='up'?'ok':''}">▲ ${esc(q.up)} · ${n.up}</span><span class="${ok==='down'?'ok':''}">▼ ${esc(q.down)} · ${n.down}</span></div>`}`},
  bot:(q,v,b,c,good)=>good?T2.hilo.right(q):(T2.hilo.right(q)==='up'?'down':'up')},

 /* ---------- timeline: place one event among fixed ones ---------- */
 timeline:{label:'Timeline',group:'q',
  new:(q,lang)=>{const de=lang==='de';q.q=de?'Wohin gehört es auf dem Zeitstrahl?':'Where does it belong on the timeline?';q.events=[{y:1503,t:'Mona Lisa'},{y:1665,t:de?'Das Mädchen mit dem Perlenohrring':'Girl with a Pearl Earring'},{y:1889,t:de?'Die Sternennacht':'The Starry Night'}];q.item={y:1814,t:de?'Goya: Der 3. Mai 1808':'Goya: The Third of May 1808'}},
  norm:(q,c)=>{const ev=x=>({y:Math.round(+(x?.y??x?.year)||0),t:String(x?.t??x?.text??x?.label??''),...(x?.show!=null?{show:String(x.show)}:{})});
   let E=c.events;if(typeof E==='string')E=lines(E).map(l=>{const m=l.match(/^\s*(-?\d{1,4})\s*[|:–-]?\s*(.*)$/);return m?{y:+m[1],t:m[2]}:{y:0,t:l}});
   q.events=(Array.isArray(E)?E:[]).map(ev).slice(0,7).sort((a,b)=>a.y-b.y);while(q.events.length<2)q.events.push({y:0,t:''});q.item=ev(c.item);if(okImg(c.item?.img))q.item.img=c.item.img},
  warn:q=>q.events.filter(e=>e.t.trim()).length<2?'Add at least two fixed events.':!q.item.t.trim()?'Name the event students have to place.':q.events.some(e=>e.y===q.item.y)?'The event to place must not share a year with a fixed event.':'',
  edit:(q,p)=>`<div><label><span class="lbl">Fixed events on the timeline — one per line: year | event (2–7; a year before Christ is negative, e.g. -500)</span><textarea rows="4" data-tl="${p}">${esc(q.events.map(e=>`${e.y} | ${e.t}`).join('\n'))}</textarea></label>
   <span class="lbl">Event students have to place</span><div class="row" style="gap:6px;flex-wrap:nowrap"><input data-f="${p}.item.t" value="${esc(q.item.t)}" placeholder="Event"><input type="number" data-f="${p}.item.y" value="${q.item.y}" style="max-width:110px" aria-label="Year"></div>
   <p class="small" style="margin:0">Phones show the fixed events in order; students tap the gap where the new one belongs. Full points for the right gap, some points one gap off.</p></div>`,
  slot:q=>q.events.filter(e=>e.y<q.item.y).length,
  yr:y=>y<0?`${-y} ${SL==='de'?'v. Chr.':'BC'}`:String(y),
  view:(c,v)=>{v.ev=c.q.events.map(e=>({y:e.show||T2.timeline.yr(e.y),t:e.t}));v.it=c.q.item.t},
  grade:(q,a)=>{const k=+a;if(!Number.isInteger(k))return{f:0};const d=Math.abs(k-T2.timeline.slot(q));return{f:d===0?1:d===1?.4:0}},
  stage:(c,sub,ans)=>{const q=c.q,TL=T2.timeline,ok=TL.slot(q);const n=q.events.map(()=>0).concat(0);Object.values(ans).forEach(x=>{if(n[+x.a]!=null)n[+x.a]++});
   const gap=i=>`<div class="tlg${sub!=='open'&&i===ok?' ok':''}">${sub!=='open'?(i===ok?`<div class="tlit in"><b>${esc(TL.yr(q.item.y))}</b>${esc(q.item.t)}</div>`:''):''}${sub!=='open'&&n[i]?`<em>${n[i]}</em>`:''}</div>`;
   return`${sub==='open'?`<div class="tlit top">${q.item.img?`<img src="${esc(q.item.img)}" alt="">`:''}<span>${esc(q.item.t)}</span></div>`:''}<div class="tl">${gap(0)}${q.events.map((e,i)=>`<div class="tle" style="--d:${(.1+i*.08).toFixed(2)}s"><b>${esc(e.show||TL.yr(e.y))}</b><span>${esc(e.t)}</span></div>${gap(i+1)}`).join('')}</div>${sub==='open'?`<p class="hint">${tx('tlOn')}</p>`:''}`},
  bot:(q,v,b,c,good)=>{const k=T2.timeline.slot(q);return good?k:Math.max(0,Math.min(q.events.length,k+(Math.random()<.5?-1:1)))}}
};
const clamp01=v=>Math.max(0,Math.min(1,v));
function parseGap(t){const segs=[];let last=0;const re=/\[([^\]]+)\]|\{([^}]+)\}/g;let m;t=String(t||'');while((m=re.exec(t))){if(m.index>last)segs.push(t.slice(last,m.index));if(m[1])segs.push({k:'t',ans:m[1].split('/').map(x=>x.trim()).filter(Boolean)});else segs.push({k:'d',opts:m[2].split('|').map(x=>x.trim()).filter(Boolean)});last=re.lastIndex}if(last<t.length)segs.push(t.slice(last));return segs.filter(x=>typeof x==='string'||(x.k==='t'?x.ans.length:x.opts.length>1))}
function parseErr(t){const out=[];const re=/\*([^*]+)\*|(\S+)/g;let m,g=0;t=String(t||'');while((m=re.exec(t))){if(m[1]){g++;m[1].trim().split(/\s+/).forEach(w=>out.push({w,err:true,g}))}else out.push({w:m[2],err:false,g:0})}return out}
// sketch votes: likes per player and place (ties share a place)
function skStats(qid){const order=(G.vorder||{})[qid]||[];const vs=G.ans[qid+'#v']||{};const votes={};Object.values(vs).forEach(x=>{const pid=order[x.a];if(pid)votes[pid]=(votes[pid]||0)+1});
 const voted=Object.keys(vs).length>0;const place={};const ns=Object.values(votes);for(const pid of order)place[pid]=1+ns.filter(n=>n>(votes[pid]||0)).length;return{votes,place,voted}}
function botSketch(){const cv=document.createElement('canvas');cv.width=cv.height=240;const x=cv.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,240,240);x.lineCap='round';x.lineJoin='round';
 const cols=['#1E1B3A','#F25F5C','#3B82F6','#0EA371','#F5A524'];for(let s=0;s<4+Math.random()*4;s++){x.strokeStyle=cols[Math.floor(Math.random()*cols.length)];x.lineWidth=3+Math.random()*6;x.beginPath();let px=40+Math.random()*160,py=40+Math.random()*160;x.moveTo(px,py);for(let i=0;i<12;i++){px+=(Math.random()-.5)*60;py+=(Math.random()-.5)*60;x.lineTo(Math.max(10,Math.min(230,px)),Math.max(10,Math.min(230,py)))}x.stroke()}
 if(Math.random()<.6){x.strokeStyle='#1E1B3A';x.lineWidth=4;x.beginPath();x.arc(120,120,40+Math.random()*40,0,Math.PI*2);x.stroke()}
 return cv.toDataURL('image/jpeg',.7)}
function botAnswer2(q,v,b,c,good){const t=T2[q.type];return t&&t.bot?t.bot(q,v,b,c,good):undefined}
