/* Quiz Live — host app: library, editor, stage. Quizzes stay on this computer. */
(()=>{
'use strict';
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const clone=o=>JSON.parse(JSON.stringify(o));
const uid=()=>Math.random().toString(36).slice(2,10)+Date.now().toString(36).slice(-4);
const COLORS=['#FF6B6B','#3B9BFF','#F5A524','#22C38E','#FF6FC0','#9D7BFF']; // team colours
const OPTC=['#F25F5C','#3B82F6','#8B5CF6','#0EA371','#EC4899','#0891B2'];   // answer A–F (same on phones)
const OC=OPTC;
const ROUNDC=['#5B4BDB','#E2557A','#0E9CA5','#E8682E','#2F7DE1','#17A377','#9B51E0','#D9486B']; // round backgrounds
const BRAND='#5B4BDB';
const ICONS={star:'<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',bolt:'<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',rocket:'<path d="M12 2c3 2 5 6 5 10l-2 4H9l-2-4c0-4 2-8 5-10z"/><circle cx="12" cy="10" r="2"/><path d="M9 16l-3 3v-4M15 16l3 3v-4"/>',leaf:'<path d="M5 19C5 10 10 5 20 4c-1 10-6 15-15 15z"/><path d="M5 19l8-8"/>',planet:'<circle cx="12" cy="12" r="6"/><ellipse cx="12" cy="12" rx="11" ry="3.5" transform="rotate(-20 12 12)"/>',heart:'<path d="M12 20s-7-4.5-9-9a4.5 4.5 0 0 1 9-3 4.5 4.5 0 0 1 9 3c-2 4.5-9 9-9 9z"/>',moon:'<path d="M20 14A8 8 0 1 1 10 4a6.5 6.5 0 0 0 10 10z"/>',gem:'<path d="M6 3h12l4 6-10 12L2 9z"/><path d="M2 9h20M9 3l3 18 3-18"/>',note:'<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>',palette:'<path d="M12 3a9 9 0 0 0 0 18c1.5 0 2-1 2-2s-1-2 0-3 2-1 3-1a4 4 0 0 0 4-4c0-4.4-4-8-9-8z"/><circle cx="7.5" cy="11" r="1"/><circle cx="10" cy="7" r="1"/><circle cx="15" cy="7" r="1"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',crownT:'<path d="M3 8l4 4 5-7 5 7 4-4-2 11H5z"/>'};
const ICON_KEYS=['star','bolt','rocket','leaf','planet','heart','moon','gem','note','palette','sun','crownT'];
const XI={crown:'<path d="M3 8l4 4 5-7 5 7 4-4-2 11H5z" fill="currentColor"/>',flame:'<path d="M12 2c1 4 6 6 6 12a6 6 0 0 1-12 0c0-3 2-5 3-6 0 2 1 3 2 3 0-4-1-6 1-9z" fill="currentColor"/>',full:'<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',home:'<path d="M3 11l9-8 9 8M5 10v10h14V10"/>',phone:'<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/>',check:'<path d="M5 12l5 5L20 7"/>'};
const ico=(k,cls='ico')=>`<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[k]||XI[k]||''}</svg>`;
const avatar=(t,s=46,crown=false)=>`<span class="av" style="--c:${t.color};--s:${s}px">${ico(t.icon||'star')}${crown?`<span class="crown">${ico('crown')}</span>`:''}</span>`;
const rColor=(r,ri)=>r&&r.color||ROUNDC[ri%ROUNDC.length];
const LET='ABCDEFGH';
const app=$('#app');

/* ---------- stage strings (EN/DE: what students see) ---------- */
const TX={en:{ptsShort:'pts',hiloOn:'Higher or lower? Answer on your phone!',tlOn:'Where does it belong? Tap the gap on your phone!',autoOn:'auto',autoHold:'Moves on by itself – click to hold this screen (P)',autoResume:'Held – click to move on automatically again (P)',welcome:'Welcome to',join:'Join at',pin:'Game PIN',players:'players',teams:'Tonight’s teams',round:'Round',q:'question',qs:'questions',of:'of',answered:'answered',typeOn:'Type your answer on your device.',numOn:'Enter a number on your device.',ordOn:'Put these in the right order on your device.',openOn:'Write your answer on your device.',multi:'Several answers can be right.',correctAns:'Correct answer',accepted:'Accepted',standings:'Standings',after:'after round',final:'Final results',wins:'wins!',tie:'Tie!',classic:'Speed counts!',buzzer:'Buzz first, answer out loud!',wager:'Place your bets!',think:'Take your time — no speed bonus.',double:'Double points!',top:'Best players',showAll:'Show ranking',nobody:'No answers',fully:'fully correct',unit:'',tf:['True','False'],go:'Show question',waiting:'Waiting for players…',ready:'Get ready!',consensus:'Agree as a team!',matchOn:'Match the pairs on your device.',tapOn:'Tap the right spot on your device.',drawOn:'Draw on your device!',voteOn:'Vote on your device — you can’t vote for your own sketch.',wordsOn:'Type up to 3 words on your device.',listOn:'Add as many as you can — {n} correct entries for full points, every extra one still scores. Your team sees the list grow.',relayOn:'Each team member answers their own part on their device.',rolesOn:'Check your phone for your role.',consOn:'Discuss and agree — the team only scores if everyone picks the same answer.',agreed:'agreed',voteTitle:'Which sketch is the best?',gapOn:'Fill in the gaps on your device.',playMore:'Play more',hardKick:'Before the podium',hardTitle:'The trickiest questions',hardOk:'correct',toPodium:'To the podium',raceOn:'The answers are spread across your team’s phones — talk!',raceOn1:'Race through all the cards on your device!',wallHide:'Hide correct answers ({n})',wallAll:'Show all answers',errOn:'Find the mistake and tap it on your device.',argOn:'Write your answer on your device.',voteOn2:'Vote on your device — not for your own answer.',voteTitle2:'Which answer is the best?',betsTitle:'Place your bets!',betsOn:'Bet up to half of your points on your device — right: you win the bet, wrong: you lose it.',betsIn:'bets placed',buzzOn:'Buzz on your device — the first one answers out loud!',buzzQ:'Buzzed',buzzWin:'got it!',nobodyBuzz:'Nobody has buzzed yet.',likes:'likes',like:'like',voted:'voted',endVote:'End vote',classVote:'Class vote',nextQ:'Next question'},
de:{ptsShort:'Pkt.',hiloOn:'Höher oder niedriger? Antwortet auf dem Handy!',tlOn:'Wohin gehört es? Tippt auf dem Handy die richtige Lücke an!',autoOn:'auto',autoHold:'Geht von selbst weiter – klicken zum Anhalten (P)',autoResume:'Angehalten – klicken, um wieder automatisch weiterzugehen (P)',welcome:'Bühne frei für',join:'Mitspielen unter',pin:'Spiel-PIN',players:'Spieler*innen',teams:'Heute treten an',round:'Runde',q:'Frage',qs:'Fragen',of:'von',answered:'beantwortet',typeOn:'Gebt eure Antwort auf dem Gerät ein.',numOn:'Gebt eine Zahl auf dem Gerät ein.',ordOn:'Bringt die Elemente auf dem Gerät in die richtige Reihenfolge.',openOn:'Schreibt eure Antwort auf dem Gerät.',multi:'Mehrere Antworten können richtig sein.',correctAns:'Richtige Antwort',accepted:'Akzeptiert',standings:'Zwischenstand',after:'nach Runde',final:'Endergebnis',wins:'gewinnt!',tie:'Unentschieden!',classic:'Schnelligkeit zählt!',buzzer:'Wer zuerst buzzert, antwortet laut!',wager:'Setzt eure Punkte!',think:'Lasst euch Zeit — kein Tempo-Bonus.',double:'Doppelte Punkte!',top:'Beste Spieler*innen',showAll:'Rangliste zeigen',nobody:'Keine Antworten',fully:'komplett richtig',unit:'',tf:['Richtig','Falsch'],go:'Frage zeigen',waiting:'Warte auf Mitspielende…',ready:'Macht euch bereit!',consensus:'Einigt euch im Team!',matchOn:'Ordnet die Paare auf dem Gerät zu.',tapOn:'Tippt auf dem Gerät auf die richtige Stelle.',drawOn:'Zeichnet auf dem Gerät!',voteOn:'Stimmt auf dem Gerät ab — nicht für die eigene Skizze.',wordsOn:'Gebt bis zu 3 Wörter auf dem Gerät ein.',listOn:'Sammelt so viele wie möglich — {n} richtige für volle Punkte, jede weitere zählt auch noch. Das Team sieht die Liste wachsen.',relayOn:'Jedes Teammitglied beantwortet seinen eigenen Teil auf dem Gerät.',rolesOn:'Schaut aufs Handy: Dort steht eure Rolle.',consOn:'Diskutiert und einigt euch — das Team punktet nur, wenn alle dieselbe Antwort wählen.',agreed:'einig',voteTitle:'Welche Skizze ist die beste?',gapOn:'Füllt die Lücken auf dem Gerät aus.',playMore:'Weiter anhören',hardKick:'Vor der Siegerehrung',hardTitle:'Die kniffligsten Fragen',hardOk:'richtig',toPodium:'Zur Siegerehrung',raceOn:'Die Antworten sind auf eure Handys verteilt — redet miteinander!',raceOn1:'Rast auf dem Gerät durch alle Karten!',wallHide:'Richtige Antworten ausblenden ({n})',wallAll:'Alle Antworten zeigen',errOn:'Findet den Fehler und tippt ihn auf dem Gerät an.',argOn:'Schreibt eure Antwort auf dem Gerät.',voteOn2:'Stimmt auf dem Gerät ab — nicht für die eigene Antwort.',voteTitle2:'Welche Antwort ist die beste?',betsTitle:'Setzt eure Punkte!',betsOn:'Setzt auf dem Gerät bis zur Hälfte eurer Punkte — richtig: Einsatz gewonnen, falsch: Einsatz verloren.',betsIn:'Einsätze',buzzOn:'Buzzert auf dem Gerät — wer zuerst drückt, antwortet laut!',buzzQ:'Gebuzzert',buzzWin:'hat es!',nobodyBuzz:'Noch hat niemand gebuzzert.',likes:'Likes',like:'Like',voted:'abgestimmt',endVote:'Abstimmung beenden',classVote:'Klassen-Abstimmung',nextQ:'Nächste Frage'}};
let SL='en';const tx=k=>TX[SL][k]??TX.en[k]??k;

/* ---------- small storage layer: IndexedDB + optional folder ---------- */
const IDB={db:null,
 open(){return this.db||(this.db=new Promise((res,rej)=>{const r=indexedDB.open('quiz-live',1);r.onupgradeneeded=()=>r.result.createObjectStore('kv');r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)}))},
 async tx(mode,fn){const db=await this.open();return new Promise((res,rej)=>{const t=db.transaction('kv',mode);const s=t.objectStore('kv');const r=fn(s);t.oncomplete=()=>res(r&&'result' in r?r.result:r);t.onerror=()=>rej(t.error)})},
 get(k){return this.tx('readonly',s=>s.get(k))},
 set(k,v){return this.tx('readwrite',s=>s.put(v,k))},
 del(k){return this.tx('readwrite',s=>s.delete(k))},
 async keys(){return this.tx('readonly',s=>s.getAllKeys())}};
const lsGet=(k,d)=>{try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}};
const lsSet=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const FS='showDirectoryPicker' in window;

const LIB={dir:null,needPerm:false,
 async init(){if(!FS)return;try{const h=await IDB.get('dir');if(h){this.dir=h;const p=await h.queryPermission({mode:'readwrite'});this.needPerm=p!=='granted'}}catch(e){this.dir=null}},
 get mode(){return this.dir&&!this.needPerm?'dir':'idb'},
 async pick(){let h=await window.showDirectoryPicker({id:'quiz-live',mode:'readwrite',startIn:'documents'});
  if(h.name!=='Quiz Library'){let hasQuiz=false;for await(const [n,x] of h.entries()){if(x.kind==='file'&&/\.jsonc?$/i.test(n)){hasQuiz=true;break}}
   if(!hasQuiz)h=await h.getDirectoryHandle('Quiz Library',{create:true})}
  this.dir=h;this.needPerm=false;await IDB.set('dir',h)},
 async regrant(){if(!this.dir)return;const p=await this.dir.requestPermission({mode:'readwrite'});this.needPerm=p!=='granted'},
 async forget(){this.dir=null;this.needPerm=false;await IDB.del('dir')},
 folders:[],
 async dirAt(path,create){let h=this.dir;for(const p of (path||'').split('/').filter(Boolean))h=await h.getDirectoryHandle(p,{create:!!create});return h},
 async list(){const out=[],F=new Set();
  if(this.mode==='dir'){const walk=async(h,path,depth)=>{for await(const [name,x] of h.entries()){
    if(x.kind==='directory'){if(depth<3&&!name.startsWith('.')){const p=path?path+'/'+name:name;F.add(p);await walk(x,p,depth+1)}continue}
    if(!/\.jsonc?$/i.test(name))continue;try{const q=normQuiz(JSON.parse((await (await x.getFile()).text()).replace(/^\s*\/\/.*$/gm,'')));if(!q.rounds)continue;q._file=path?path+'/'+name:name;if(path)q.folder=path;else delete q.folder;out.push(q)}catch(e){}}};
   await walk(this.dir,'',0)}
  else{for(const k of await IDB.keys()){if(String(k).startsWith('q:')){const q=await IDB.get(k);if(q)out.push(q)}}for(const f of (await IDB.get('folders'))||[])F.add(f)}
  for(const q of out)if(q.folder){const p=q.folder.split('/');for(let i=1;i<=p.length;i++)F.add(p.slice(0,i).join('/'))}
  this.folders=[...F].sort((a,b)=>a.localeCompare(b,undefined,{sensitivity:'base',numeric:true}));
  return out.sort((a,b)=>(b.updated||0)-(a.updated||0))},
 async save(q,keepTime){if(!keepTime||!q.updated)q.updated=Date.now();const data=clone(q);delete data._file;if(!data.folder)delete data.folder;
  if(this.mode==='dir'){const target=q.folder||'';const cur=q._file?q._file.split('/').slice(0,-1).join('/'):null;const dh=await this.dirAt(target,true);
   let name=q._file&&cur===target?q._file.split('/').pop():null;
   if(!name){const base=slug(q.title);name=base+'.json';let k=2;while(await this.exists(dh,name))name=`${base}-${k++}.json`}
   const fh=await dh.getFileHandle(name,{create:true});const w=await fh.createWritable();await w.write(JSON.stringify(data,null,1));await w.close();
   if(q._file&&cur!==target){try{await this.removeFile(q._file)}catch(e){}}
   q._file=target?target+'/'+name:name}
  else await IDB.set('q:'+q.id,data);return q},
 async exists(dh,n){try{await dh.getFileHandle(n);return true}catch(e){return false}},
 async removeFile(rel){const p=rel.split('/');const n=p.pop();await (await this.dirAt(p.join('/'))).removeEntry(n)},
 async remove(q){if(this.mode==='dir'&&q._file)await this.removeFile(q._file);else await IDB.del('q:'+q.id)},
 async mkFolder(path){path=cleanFolder(path);if(!path)return;if(this.mode==='dir')await this.dirAt(path,true);else{const f=(await IDB.get('folders'))||[];const p=path.split('/');for(let i=1;i<=p.length;i++){const x=p.slice(0,i).join('/');if(!f.includes(x))f.push(x)}await IDB.set('folders',f)}},
 async rmFolder(path){const sub=this.folders.filter(f=>f===path||f.startsWith(path+'/')).sort((a,b)=>b.length-a.length);
  if(this.mode==='dir'){for(const f of sub){const p=f.split('/');const n=p.pop();await (await this.dirAt(p.join('/'))).removeEntry(n)}}
  else await IDB.set('folders',((await IDB.get('folders'))||[]).filter(f=>!sub.includes(f)))},
 async renameFolder(from,to){to=cleanFolder(to);if(!to||to===from)return;
  for(const q of quizzes)if(q.folder===from||(q.folder||'').startsWith(from+'/')){q.folder=to+q.folder.slice(from.length);await this.save(q)}
  for(const f of this.folders)if(f===from||f.startsWith(from+'/'))await this.mkFolder(to+f.slice(from.length));
  try{await this.rmFolder(from)}catch(e){}}};
const cleanFolder=f=>String(f||'').split(/[\/\\]/).map(p=>p.replace(/[<>:"|?*\x00-\x1f]/g,'').replace(/^\.+/,'').trim().slice(0,40)).filter(Boolean).slice(0,3).join('/');
const slug=s=>(s||'quiz').replace(/[^\p{L}\p{N} _-]/gu,'').trim().replace(/\s+/g,'-').slice(0,50)||'quiz';

/*TYPES2*/
/*I18N*/
/* ---------- quiz format ---------- */
const TYPES={choice:'Multiple choice',typed:'Typed answer',number:'Number / estimate',order:'Put in order',open:'Open answer (you judge)',...Object.fromEntries(Object.entries(T2).map(([k,v])=>[k,v.label]))};
const TGROUPS=[['Questions',['choice','typed','number','order','match','gap','errors','hotspot']],['Creative',['open','argue','sketch','poll']],['Team tasks',['race','list','relay','task']]];
const STYLES={classic:'Classic — speed counts',think:'Think — no speed bonus',double:'Double points (speed counts)',consensus:'Consensus — teams must agree (team mode)',buzzer:'Buzzer — first to buzz answers out loud',wager:'Wager — bet points before each question'};
function newQ(type='choice',lang='en'){const q={id:uid(),type,q:''};
 if(type==='choice'||type==='tf'){q.type='choice';q.options=type==='tf'?TX[lang].tf.map(x=>({x})):[{x:''},{x:''},{x:''},{x:''}];q.correct=[0]}
 if(type==='typed'){q.answers=[];q.strict=false}
 if(type==='number'){q.answer=0;q.tol=0;q.range=0;q.unit=''}
 if(type==='order')q.items=['','','',''];
 if(type==='open')q.model='';
 if(T2[type])T2[type].new(q,lang);
 return q}
function normQ(c){c=c&&typeof c==='object'?c:{};const type=TYPES[c.type]?c.type:'open';const q={id:String(c.id||uid()),type,q:String(c.q??'')};
 if(okImg(c.image))q.image=c.image;else if(c.needImg)q.needImg=true;
 if(typeof c.audio==='string'&&c.audio.startsWith('data:audio/'))q.audio=c.audio;
 if(c.song&&typeof c.song==='object'&&(c.song.term||c.song.preview)){const g=c.song;q.song={term:String(g.term||'').slice(0,120),...(g.id?{id:+g.id||0}:{}),...(/^https:\/\//.test(g.preview||'')?{preview:g.preview}:{}),title:String(g.title||''),artist:String(g.artist||''),...(/^https:\/\//.test(g.art||'')?{art:g.art}:{}),len:[0,5,8,10,15,20,25].includes(+g.len)?+g.len:15,from:Math.max(0,Math.min(25,+g.from||0)),...(g.twice===false?{twice:false}:{})};if(c.autoplay==null)q.autoplay=true}
 if(c.autoplay)q.autoplay=true;if(+c.time>0)q.time=+c.time;if(+c.points>0)q.points=+c.points;if(c.note)q.note=String(c.note);
 if(type==='choice'){q.options=(Array.isArray(c.options)?c.options:[]).slice(0,6).map(o=>typeof o==='object'&&o?{x:String(o.x??o.text??''),...(okImg(o.img)?{img:o.img}:{})}:{x:String(o??'')});while(q.options.length<2)q.options.push({x:''});
  let cor=Array.isArray(c.correct)?c.correct:c.correct!=null?[c.correct]:c.answer!=null&&!isNaN(parseInt(c.answer))?[parseInt(c.answer)]:[0];q.correct=[...new Set(cor.map(Number).filter(i=>i>=0&&i<q.options.length))];if(!q.correct.length)q.correct=[0]}
 if(type==='typed'){q.answers=(Array.isArray(c.answers)?c.answers:String(c.answers??c.answer??'').split(/\n|\|/)).map(s=>String(s).trim()).filter(Boolean);q.strict=!!c.strict}
 if(type==='number'){q.answer=+c.answer||0;q.tol=Math.abs(+c.tol||0);q.range=Math.abs(+c.range||0);q.unit=String(c.unit||'')}
 if(type==='order'){q.items=(Array.isArray(c.items)?c.items:[]).slice(0,8).map(String);while(q.items.length<2)q.items.push('')}
 if(type==='open')q.model=String(c.model??c.answer??'');
 if(T2[type])T2[type].norm(q,c);
 const cl=(Array.isArray(c.clues)?c.clues:lines(c.clues)).map(String).filter(Boolean).slice(0,8);if(cl.length)q.clues=cl;
 if(c.revealImg)q.revealImg=true;
 return q}
function normQuiz(z){z=z&&typeof z==='object'?z:{};
 const rounds=(Array.isArray(z.rounds)?z.rounds:[]).map(r=>({id:String(r?.id||uid()),name:String(r?.name??''),...(/^#[0-9a-f]{6}$/i.test(r?.color||'')?{color:r.color}:{}),style:STYLES[r?.style]?r.style:'classic',timer:Number.isFinite(+r?.timer)?Math.max(0,+r.timer):20,qs:(Array.isArray(r?.qs??r?.questions)?(r.qs??r.questions):[]).map(normQ)}));
 return{v:1,id:String(z.id||uid()),title:String(z.title||'Quiz'),subtitle:String(z.subtitle||''),lang:z.lang==='de'?'de':'en',phoneQ:!!z.phoneQ,...(typeof z.cover==='string'&&/^(data:image\/|https?:\/\/)/.test(z.cover)?{cover:z.cover}:{}),updated:+z.updated||0,...(cleanFolder(z.folder)?{folder:cleanFolder(z.folder)}:{}),...(z.rating>=1&&z.rating<=5?{rating:Math.round(z.rating)}:{}),...(z.stats&&Array.isArray(z.stats.plays)?{stats:{plays:z.stats.plays.filter(p=>p&&typeof p==='object').slice(-30)}}:{}),rounds:rounds.length?rounds:[{id:uid(),name:'',style:'classic',timer:20,qs:[]}],...(z._file?{_file:z._file}:{})}}

/* Import: Quiz Live JSON (one quiz or a list) or Quiz Board sets / a whole Quiz Board file */
function parseImport(txt){txt=String(txt).trim();const m=txt.match(/<script id="game-data" type="application\/json">([\s\S]*?)<\/script>/);if(m)txt=m[1];
 const d=JSON.parse(txt);const arr=Array.isArray(d)?d:Array.isArray(d.sets)?d.sets:Array.isArray(d.quizzes)?d.quizzes:[d];
 return arr.map(x=>x&&x.categories?fromBoard(x):normQuiz({...x,id:uid()}))}
function fromBoard(s){const lang=s.lang==='de'?'de':'en';
 const rounds=(s.categories||[]).map(c=>({name:c.name,style:'think',timer:+s.timer||30,qs:(c.clues||[]).map(k=>{
  if(k.type==='mc')return{type:'choice',q:k.q,options:(k.options||[]).filter(o=>String(o).trim()).map(x=>({x})),correct:[+k.answer||0],time:k.time,note:k.note,image:k.image};
  return{type:'open',q:k.q,model:k.answer,time:k.time,note:k.note,image:k.image}})}));
 if(s.final&&s.final.q)rounds.push({name:s.final.category||'Final',style:'double',timer:60,qs:[{type:'open',q:s.final.q,model:s.final.answer}]});
 return normQuiz({title:s.title,subtitle:s.subtitle,lang,rounds})}

const GUIDE=`Quiz Live — content format. Reply with JSON only.
{"title":"…","subtitle":"…","lang":"en" or "de","phoneQ":false,
 "rounds":[{"name":"…","style":"classic"|"think"|"double"|"consensus"|"buzzer"|"wager","timer":20,"qs":[QUESTION, …]}]}
- 2–5 rounds, usually 4–8 questions each. Round = one topic OR one game style.
- style: classic = faster correct answers earn more; think = no speed bonus; double = classic ×2;
  consensus = in team games every member votes and the team only scores if all agree (use with "choice" questions);
  buzzer = first to buzz answers out loud, the teacher clicks right/wrong (short questions, choice or typed);
  wager = before each question everyone bets part of their points (good final round, 1–3 hard questions).
- Every QUESTION has "q"; optional "time" (seconds), "points" (default 1000), "note" (teacher note shown with the answer),
  "clues":["…","…"] (jigsaw: in team games each member gets a different clue on their phone).
  {"type":"choice","q":"…","options":["…","…","…","…"],"correct":[0]}   (2–6 options; several indices = multi-select; True/false = two options)
  {"type":"typed","q":"…","answers":["main answer","accepted variant"],"strict":false}
  {"type":"number","q":"…","answer":1919,"tol":0,"range":20,"unit":""}   (full points within ±tol, some up to ±range)
  {"type":"order","q":"…","items":["first","second","third"]}   (2–8 items in the CORRECT order)
  {"type":"match","q":"…","pairs":[{"l":"term","r":"definition"},…]}   (2–6 pairs)
  {"type":"gap","q":"Fill in the gaps.","text":"If I [had/'d had] time, I {would have|will have|would} come."}   ([answer/variant] = typed gap, {right|wrong|wrong} = dropdown, first option correct; points per gap)
  {"type":"errors","q":"Find the mistake.","text":"I *am wanting* to be a doctor since I was ten.","fix":"I have wanted to be a doctor since I was ten."}   (mistakes between *asterisks*; students tap them)
  {"type":"open","q":"…","model":"what counts as correct"}   (teacher accepts answers on screen)
  {"type":"argue","q":"Is the American Dream still alive? Give one argument.","model":"claim + reason/example"}   (students write ≤200 characters; class votes for the best answer)
  {"type":"sketch","q":"Draw …","model":"what to look for"}   (students draw; teacher marks / class votes)
  {"type":"poll","q":"…","options":["…","…"]} or {"type":"poll","q":"…","words":true}   (no points; word cloud with words:true)
  {"type":"list","q":"Name as many … as you can","target":6,"answers":["optional accepted entries"]}   (team builds one list together)
  {"type":"relay","q":"…","parts":[{"q":"part 1","answers":["…"]},{"q":"part 2","answers":["…"]}]}   (each member answers one part)
  {"type":"race","q":"Vocab race!","cards":[["term","definition or translation"],…],"ask":"def","time":150}   (Quizlet-Live style: 4–40 cards in ONE task; the clue shows on every team phone, the answers are spread across the members' phones; ask "def" = show definition, find term; "reset":true = wrong tap sends the team back to card 1)
  {"type":"task","q":"what the team does aloud","model":"criteria","roles":["Speaker","Timekeeper","Note-taker","Critic"]}   (teacher scores)
- "hotspot" (tap the image) needs a picture: add it in the editor.
- Keep options and items short — they appear on students' phones. Mix types.`;

/* ---------- app state ---------- */
let CFG=lsGet('ql-cfg',{server:''});
// only when this page is served by the game server itself (…/host.html), not inside Claude's page viewer
if(!CFG.server&&/^https?:$/.test(location.protocol)&&/\/host(\.html)?\/?$/.test(location.pathname))CFG.server=location.origin;
let view='lib',quizzes=[],ed=null,modal=null,G=null,SU=null;

function toast(m){const d=document.createElement('div');d.className='toast';d.textContent=m;document.body.appendChild(d);setTimeout(()=>d.remove(),1800)}
function download(name,text,type){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type}));a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500)}
async function copyText(txt){try{await navigator.clipboard.writeText(txt);toast('Copied')}catch(e){modal=`<div class="mbg"><div class="mod"><h3>Copy</h3><textarea readonly id="cpy">${esc(txt)}</textarea><div class="row" style="margin-top:10px"><button data-act="mclose">Close</button></div></div></div>`;render();$('#cpy')?.select()}}
function shrinkImage(file,max,cb){const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{const k=Math.min(1,max/Math.max(im.width,im.height)),cv=document.createElement('canvas');cv.width=Math.round(im.width*k);cv.height=Math.round(im.height*k);const x=cv.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,cv.width,cv.height);x.drawImage(im,0,0,cv.width,cv.height);cb(cv.toDataURL('image/jpeg',.82))};im.src=r.result};r.readAsDataURL(file)}

/* patch the DOM in place: unchanged elements stay, so images, the QR code and CSS animations don't restart */
function morph(root,html){const t=document.createElement('div');t.innerHTML=html;mChildren(root,t)}
function mSame(a,b){return a.nodeType===b.nodeType&&(a.nodeType!==1||(a.tagName===b.tagName&&(a.id||'')===(b.id||'')&&(a.getAttribute('data-key')||'')===(b.getAttribute('data-key')||'')))}
function mChildren(a,b){const A=[...a.childNodes],B=[...b.childNodes];
 for(let i=0;i<B.length;i++){const x=A[i],y=B[i];
  if(!x){a.appendChild(y);continue}
  if(!mSame(x,y)){a.replaceChild(y,x);continue}
  if(x.nodeType!==1){if(x.nodeValue!==y.nodeValue)x.nodeValue=y.nodeValue;continue}
  if(x.hasAttribute('data-key'))continue; // keyed blocks (animated scoreboard) are managed by their own code
  if(x.tagName==='CANVAS'||x.tagName==='AUDIO'||x.tagName==='VIDEO')continue;
  for(const at of [...x.attributes])if(!y.hasAttribute(at.name))x.removeAttribute(at.name);
  for(const at of [...y.attributes])if(x.getAttribute(at.name)!==at.value)x.setAttribute(at.name,at.value);
  if(x.tagName==='INPUT'||x.tagName==='TEXTAREA'||x.tagName==='SELECT'){if(document.activeElement!==x&&'value' in y&&x.value!==y.value)x.value=y.value;continue}
  mChildren(x,y)}
 while(a.childNodes.length>B.length)a.removeChild(a.lastChild)}
function render(){if(render.busy){clearTimeout(render.q);render.q=setTimeout(render,0);return}render.busy=true;try{render0()}finally{render.busy=false}}
function render0(){
 if(G&&G.pace==='round'&&G.sub==='reveal'&&view==='game')pushSoon();
 const keep=document.activeElement;const kid=keep&&keep.dataset&&(keep.dataset.f||keep.id)?(keep.dataset.f?'[data-f="'+keep.dataset.f+'"]':'#'+keep.id):null;const sel=kid&&'selectionStart' in keep?[keep.selectionStart,keep.selectionEnd]:null;
 const sy=window.scrollY;
 if(view==='lib')app.innerHTML=libHTML();
 else if(view==='edit'){edSnap();app.innerHTML=edHTML()}
 else if(view==='setup')app.innerHTML=setupHTML();
 else if(view==='game'){const k=G.pos+'|'+G.sub+'|'+(modal?1:0);const h=stageHTML();if(render.gk===k&&app.firstElementChild&&!modal)morph(app,h);else app.innerHTML=h;render.gk=modal?null:k}
 if(modal)app.insertAdjacentHTML('beforeend',modal);
 document.documentElement.lang=view==='game'?SL:'en';if(view!=='game'){document.body.style.background='';ensurePhone()}
 if(view!=='game'){window.scrollTo(0,sy);render.gk=null}
 if(kid){const el=app.querySelector(kid);if(el){el.focus();if(sel)try{el.setSelectionRange(...sel)}catch(e){}}}
 if(view==='game')afterStage();
 if(TV.ch)TV.post();
}

/* =================== CLASS LISTS ===================
   Stored only in this browser (localStorage). During a game the names of the chosen list are sent to the
   phones so students can tap theirs; the game room forgets everything when the game ends. */
const CLS={all:()=>lsGet('ql-classes',[]),save:L=>lsSet('ql-classes',L),get:id=>CLS.all().find(c=>c.id===id)};
function rosNames(pids){if(!G||!G.roster)return[];const S=new Set();pids.forEach(pid=>(G.players[pid]?.ros||[]).forEach(i=>S.add(i)));return[...S].sort((a,b)=>a-b).map(i=>G.roster[i]).filter(Boolean)}
function classModal(editId){const L=CLS.all();const c=editId?CLS.get(editId):null;const de=UI==='de';
 modal=`<div class="mbg"><div class="mod"><h3>${de?'Klassenlisten':'Class lists'}</h3>
 <p class="small" style="margin-top:0">${de?'Die Listen bleiben nur in diesem Browser. Im Spiel wählen die Schüler*innen ihren Namen – wer sich ein Gerät teilt, tippt mehrere Namen an. In den Ergebnissen steht dann jeder Name in einer eigenen Zeile.':'Lists stay in this browser only. In a game, students tap their name — students sharing a device tap several names. The results then have one row per name.'}</p>
 ${c||editId==='new'?`<label><span class="lbl">${de?'Name der Liste (z. B. 9e, GK Q1)':'Name of the list (e.g. 9e, GK Q1)'}</span><input id="clname" value="${esc(c?c.name:'')}" maxlength="30"></label>
  <label><span class="lbl">${de?'Namen – einer pro Zeile (Vorname + Initial reicht)':'Names — one per line (first name + initial is enough)'}</span><textarea id="clnames" rows="10">${esc(c?c.names.join('\n'):'')}</textarea></label>
  <div class="row"><button class="pri" data-act="clsave" data-id="${esc(editId)}">${de?'Speichern':'Save'}</button>${c?`<button class="danger" data-act="cldel" data-id="${esc(c.id)}">${de?'Liste löschen':'Delete list'}</button>`:''}<button data-act="clback">${de?'Zurück':'Back'}</button></div>`
 :`<div class="cllist">${L.length?L.map(x=>`<div class="row" style="justify-content:space-between"><span translate="no"><b>${esc(x.name)}</b> <span class="small">${x.names.length} ${de?'Namen':'names'}</span></span><button class="ghost" data-act="cledit" data-id="${esc(x.id)}">${de?'Bearbeiten':'Edit'}</button></div>`).join(''):`<p class="small">${de?'Noch keine Liste.':'No lists yet.'}</p>`}</div>
  <div class="row" style="margin-top:12px"><button class="pri" data-act="cledit" data-id="new">+ ${de?'Neue Liste':'New list'}</button><button data-act="clclose">${de?'Fertig':'Done'}</button></div>`}</div></div>`;render()}
/* =================== RATINGS & STATISTICS ===================
   Stored inside the quiz itself (rating, stats.plays), so they travel with the file.
   A play is recorded when a live game reaches the podium; students' stars arrive afterwards. */
function libQuiz(id){return quizzes.find(q=>q.id===id)}
function playRec(){if(!G||G.demo)return null;const z=libQuiz(G.quiz.id);if(!z)return null;z.stats=z.stats||{plays:[]};const id=G.pin+'-'+(G.started||0);
 let p=z.stats.plays.find(x=>x.id===id);if(!p){p={id,d:G.started||Date.now()};z.stats.plays.push(p);z.stats.plays=z.stats.plays.slice(-30)}return[z,p]}
function recordPlay(){const r=playRec();if(!r)return;const [z,p]=r;try{const {ents}=gradeTable();const P=ents.map(e=>e.pct).filter(x=>x!=null);p.pct=P.length?Math.round(P.reduce((a,b)=>a+b,0)/P.length):null}catch(e){}
 p.min=Math.max(1,Math.round((Date.now()-(G.started||Date.now()))/60000));p.n=Object.keys(G.players).length;p.mode=G.mode;statSave(z)}
function recordRate(pid,v){v=Math.round(+v);if(!(v>=1&&v<=5)||!G)return;G.rates=G.rates||{};G.rates[pid]=v;persist();const r=playRec();if(!r)return;const vals=Object.values(G.rates);r[1].rs=vals.reduce((a,b)=>a+b,0);r[1].rn=vals.length;statSave(r[0])}
function statSave(z){clearTimeout(statSave.t);statSave.t=setTimeout(()=>LIB.save(z,true).catch(()=>{}),800)}
function quizStats(z){const P=(z.stats&&z.stats.plays)||[];const n=P.length;const avg=k=>{const v=P.map(p=>p[k]).filter(x=>x!=null);return v.length?Math.round(v.reduce((a,b)=>a+b,0)/v.length):null};
 const rs=P.reduce((a,p)=>a+(p.rs||0),0),rn=P.reduce((a,p)=>a+(p.rn||0),0);return{n,last:n?Math.max(...P.map(p=>p.d||0)):null,pct:avg('pct'),min:avg('min'),stud:rn?Math.round(rs/rn*10)/10:null,votes:rn,P}}
function starsHTML(z,i){const r=z.rating||0;return`<span class="stars" role="group" aria-label="Your rating">${[1,2,3,4,5].map(v=>`<button class="st${v<=r?' on':''}" data-act="rate" data-i="${i}" data-v="${v}" title="${v} ★">★</button>`).join('')}</span>`}
function statsModal(i){const z=quizzes[i];const S=quizStats(z);const de=UI==='de';const D=t=>new Date(t).toLocaleDateString(de?'de-DE':'en-GB',{day:'numeric',month:'short',year:'numeric'});
 const nq=z.rounds.reduce((a,r)=>a+r.qs.length,0);
 modal=`<div class="mbg"><div class="mod"><h3 translate="no">${esc(z.title)}</h3>
 <div class="kpis"><div><b>${S.n}</b><span>${de?'mal gespielt':S.n===1?'game played':'games played'}</span></div><div><b>${S.pct!=null?S.pct+' %':'–'}</b><span>${de?'richtig im Schnitt':'correct on average'}</span></div><div><b>${S.min!=null?S.min+' min':'–'}</b><span>${de?'Dauer im Schnitt':'average length'}</span></div><div><b>${S.stud!=null?S.stud+' ★':'–'}</b><span>${S.votes?`${de?'Schüler*innen':'students'} (${S.votes})`:(de?'noch keine Schülerwertung':'no student rating yet')}</span></div></div>
 ${S.n?`<table class="stt"><tr><th>${de?'Datum':'Date'}</th><th>${de?'Mitspielende':'Players'}</th><th>${de?'richtig':'correct'}</th><th>${de?'Dauer':'Length'}</th><th>★</th></tr>${S.P.slice().reverse().map(p=>`<tr><td>${D(p.d)}</td><td>${p.n??'–'}</td><td>${p.pct!=null?p.pct+' %':'–'}</td><td>${p.min?p.min+' min':'–'}</td><td>${p.rn?Math.round(p.rs/p.rn*10)/10:'–'}</td></tr>`).join('')}</table>`:`<p class="small">${de?'Statistiken erscheinen, sobald das Quiz einmal live gespielt wurde (die Demo zählt nicht).':'Statistics appear once the quiz has been played live (demo games don’t count).'}</p>`}
 <p class="small">${nq} ${de?'Fragen':'questions'} · ${de?'zuletzt bearbeitet':'last edited'} ${z.updated?D(z.updated):'–'}${S.last?` · ${de?'zuletzt gespielt':'last played'} ${D(S.last)}`:''}</p>
 <div class="row"><button data-act="mclose">${de?'Schließen':'Close'}</button></div></div></div>`;render()}
/* =================== WORKSHEET / PDF ===================
   Prints a quiz as a paper worksheet and/or an answer key (the browser's print dialog saves it as PDF). */
function printModal(i){const de=UI==='de';const z=quizzes[i];
 modal=`<div class="mbg"><div class="mod"><h3>${de?'Als Arbeitsblatt / PDF':'Worksheet / PDF'}</h3><p>${de?'Druckt das Quiz als Arbeitsblatt. Im Druckfenster „Als PDF speichern“ wählen, um eine PDF-Datei zu bekommen.':'Prints the quiz as a worksheet. Choose “Save as PDF” in the print window to get a PDF file.'}</p>
 <div class="row" style="flex-wrap:wrap"><button class="pri" data-act="printdo" data-i="${i}" data-k="both">${de?'Arbeitsblatt + Lösungen':'Worksheet + answer key'}</button><button data-act="printdo" data-i="${i}" data-k="ws">${de?'Nur Arbeitsblatt':'Worksheet only'}</button><button data-act="printdo" data-i="${i}" data-k="key">${de?'Nur Lösungen':'Answer key only'}</button></div>
 ${z.rounds.some(r=>r.qs.some(q=>q.song||q.audio))?`<p class="small">${de?'Hörfragen (Songs, Audio) stehen mit dem Hinweis „im Unterricht abspielen“ auf dem Blatt.':'Listening questions (songs, audio) are marked “play in class” on the sheet.'}</p>`:''}
 <div class="row"><button class="ghost" data-act="mclose">${de?'Abbrechen':'Cancel'}</button></div></div></div>`;render()}
function seedShuf(arr,seed){const a=arr.slice();let h=0;for(const ch of String(seed))h=(h*31+ch.charCodeAt(0))|0;const rnd=()=>{h=(h*1103515245+12345)|0;return((h>>>8)&0xffff)/0x10000};
 for(let i=a.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[a[i],a[j]]=[a[j],a[i]]}if(a.length>1&&a.every((x,i)=>x===arr[i]))a.push(a.shift());return a}
function sheetHTML(z,kind){const de=(z.lang||'en')==='de';const L=de?{name:'Name',date:'Datum',key:'Lösungen',open:'offene Antwort',model:'Musterlösung',play:'im Unterricht abspielen',tick:'Kreuze an.',order:'Nummeriere in der richtigen Reihenfolge.',match:'Ordne zu: Schreibe den passenden Buchstaben dazu.',fix:'Finde den Fehler und verbessere ihn.',spot:'Markiere die richtige Stelle im Bild.',hi:'Kreuze an:',tl:'Wohin gehört es? Kreuze die Lücke an.',gap:'Fülle die Lücken aus bzw. streiche die falschen Wörter durch.',list:'Nenne {n}.',sk:'Zeichne.',vocab:'Schreibe das passende Wort.',more:'u. a.',pts:'Punkte',or:'oder',between:'zwischen',and:'und',before:'vor',after:'nach'}
  :{name:'Name',date:'Date',key:'Answer key',open:'open answer',model:'Model answer',play:'play in class',tick:'Tick the right answer.',order:'Number the items in the right order.',match:'Match: write the right letter next to each item.',fix:'Find the mistake and correct it.',spot:'Mark the right spot in the picture.',hi:'Tick:',tl:'Where does it belong? Tick the gap.',gap:'Fill in the gaps or cross out the wrong words.',list:'Name {n}.',sk:'Draw.',vocab:'Write the right word.',more:'e.g.',pts:'points',or:'or',between:'between',and:'and',before:'before',after:'after'};
 const E=esc,line='<div class="ln"></div>',lines=n=>line.repeat(n),img=(u,c='')=>u?`<img class="${c}" src="${E(u)}" alt="">`:'',box='<span class="bx"></span>',ABC='ABCDEFGH';
 const qs=[];z.rounds.forEach((r,ri)=>{const items=r.qs.filter(q=>q.type!=='poll');if(items.length)qs.push({round:r.name||((de?'Runde ':'Round ')+(ri+1))});items.forEach(q=>qs.push({q}))});
 let n=0;const ws=[],key=[];
 for(const it of qs){if(it.round){ws.push(`<h2>${E(it.round)}</h2>`);key.push(`<h3>${E(it.round)}</h3>`);continue}
  const q=it.q;n++;const head=`<div class="qq"><b>${n}.</b> ${E(q.q||'')}${q.song||q.audio?` <i>(🎵 ${L.play})</i>`:''}</div>${img(q.image,'qi')}`;let body='',ans='';
  switch(q.type){
   case 'choice':{const pics=q.options.some(o=>o.img);body=`<p class="hint">${L.tick}</p><div class="opts${pics?' pics':''}">${q.options.map((o,i)=>`<div class="op">${box}<b>${ABC[i]}</b> ${o.img?img(o.img,'oi'):''}${E(o.x||'')}</div>`).join('')}</div>`;ans=q.correct.map(i=>ABC[i]+(q.options[i]?.x?' – '+E(q.options[i].x):'')).join('; ');break}
   case 'typed':body=lines(1);ans=E((q.answers||[]).join(' / '));break;
   case 'number':body=`<div class="ln short"></div> ${E(q.unit||'')}`;ans=E(q.answer+' '+(q.unit||''))+(q.tol?` (± ${E(q.tol)})`:'');break;
   case 'order':{const sh=seedShuf(q.items.map((x,i)=>i),q.id);body=`<p class="hint">${L.order}</p>${sh.map(i=>`<div class="op">${box} ${E(q.items[i])}</div>`).join('')}`;ans=q.items.map((x,i)=>`${i+1}. ${E(x)}`).join('<br>');break}
   case 'match':{const P=q.pairs||[];const sh=seedShuf(P.map((x,i)=>i),q.id);body=`<p class="hint">${L.match}</p><div class="two"><div>${P.map((p,i)=>`<div class="op">${i+1}. ${p.limg?img(p.limg,'oi'):''}${E(p.l||'')} <span class="bx wide"></span></div>`).join('')}</div><div>${sh.map((pi,k)=>`<div class="op"><b>${ABC[k]}</b> ${P[pi].rimg?img(P[pi].rimg,'oi'):''}${E(P[pi].r||'')}</div>`).join('')}</div></div>`;ans=P.map((p,i)=>`${i+1}–${ABC[sh.indexOf(i)]}`).join(', ');break}
   case 'gap':{const segs=parseGap(q.text);body=`<p class="hint">${L.gap}</p><p class="gaptx">${segs.map(x=>typeof x==='string'?E(x):x.k==='d'?`(${seedShuf(x.opts,q.id+x.opts[0]).map(E).join(' / ')})`:'<span class="gp"></span>').join('')}</p>`;ans=segs.map(x=>typeof x==='string'?E(x):`<u><b>${E(x.k==='d'?x.opts[0]:x.ans[0])}</b></u>`).join('');break}
   case 'errors':body=`<p class="hint">${L.fix}</p><p class="gaptx">${E(String(q.text||'').replace(/\*/g,''))}</p>${lines(1)}`;ans=`${[...String(q.text||'').matchAll(/\*([^*]+)\*/g)].map(m=>E(m[1])).join(', ')} → ${E(q.fix||'')}`;break;
   case 'hotspot':{const t=q.target||{};body=`<p class="hint">${L.spot}</p>`;ans=q.image?`<span class="hs">${img(q.image,'hsi')}<i style="left:${(t.x||0)*100}%;top:${(t.y||0)*100}%;width:${(t.r||.08)*200}%"></i></span>`:'';break}
   case 'hilo':{const a=q.a||{},b=q.b||{};const sh=x=>{const v=x.show!=null&&x.show!==''?String(x.show):String(x.value);return q.unit&&!v.includes(q.unit)?v+' '+q.unit:v};body=`<div class="two"><div class="op">${img(a.img,'oi')}<b>${E(a.name)}</b>: ${E(sh(a))}</div><div class="op">${img(b.img,'oi')}<b>${E(b.name)}</b>: ?</div></div><p>${L.hi} ${box} ${E(q.up)} ${box} ${E(q.down)}</p>`;ans=`${E(b.value>a.value?q.up:b.value<a.value?q.down:'=')} (${E(b.name)}: ${E(sh(b))})`;break}
   case 'timeline':{const ev=q.events||[],x=q.item||{};const yr=e=>e.show!=null&&e.show!==''?e.show:e.y;body=`<p class="hint">${L.tl}</p><p><b>${img(x.img,'oi')}${E(x.t)}</b></p><div class="tl">${box}${ev.map(e=>`<span class="ev"><b>${E(yr(e))}</b> ${E(e.t)}</span>${box}`).join('')}</div>`;
    const k=ev.findIndex(e=>e.y>x.y);ans=`${E(yr(x))} – ${k<0?L.after+' '+E(ev[ev.length-1]?.t||''):k===0?L.before+' '+E(ev[0].t):L.between+' '+E(ev[k-1].t)+' '+L.and+' '+E(ev[k].t)}`;break}
   case 'list':body=`<p class="hint">${L.list.replace('{n}',q.target||'')}</p>`+Array.from({length:Math.min(12,q.target||5)},(_,i)=>`<div class="lnum">${i+1}.<div class="ln"></div></div>`).join('');ans=(q.answers||[]).map(a=>E(Array.isArray(a)?a[0]:a)).join(', ');break;
   case 'relay':body=(q.parts||[]).map((p,i)=>`<div class="sub">${ABC[i].toLowerCase()}) ${E(p.q)}${line}</div>`).join('');ans=(q.parts||[]).map((p,i)=>`${ABC[i].toLowerCase()}) ${E((p.answers||[]).join(' / '))}`).join('<br>');break;
   case 'race':{const C=parseCards(q.cards).slice(0,20);const sh=seedShuf(C,q.id);body=`<p class="hint">${L.vocab}</p>${sh.map(c=>`<div class="lnum vocab"><span>${E(q.ask==='term'?c.t:c.d)}</span><div class="ln"></div></div>`).join('')}`;ans=sh.map((c,i)=>`${i+1}. ${E(q.ask==='term'?c.d:c.t)}`).join('<br>');break}
   case 'sketch':body=`<p class="hint">${L.sk}</p><div class="draw"></div>`;ans=q.model?E(q.model):`<i>${L.open}</i>`;break;
   default:body=lines(q.type==='argue'||q.type==='task'?5:3);ans=q.model?E(q.model):`<i>${L.open}</i>`}
  ws.push(`<section class="q">${head}${body}</section>`);key.push(`<div class="k"><b>${n}.</b> ${ans}</div>`)}
 const css=`@page{size:A4;margin:16mm 15mm}*{box-sizing:border-box}body{font:11pt/1.45 "Segoe UI",Arial,sans-serif;color:#000;margin:0}
 h1{font-size:19pt;margin:0 0 4px}h2{font-size:13pt;margin:16px 0 6px;padding-bottom:3px;border-bottom:1.5pt solid #000;break-after:avoid}h3{font-size:11.5pt;margin:12px 0 4px}
 .meta{display:flex;gap:18px;margin:6px 0 14px;font-size:10.5pt}.meta span{flex:1;border-bottom:1pt solid #000;padding-bottom:2px}
 .q{break-inside:avoid;margin:0 0 14px}.qq{margin-bottom:5px}.hint{font-size:9.5pt;font-style:italic;margin:2px 0 5px}
 .ln{border-bottom:1pt solid #000;height:24px;margin:2px 0 0}.ln.short{display:inline-block;width:45mm;height:20px}
 .bx{display:inline-block;width:11px;height:11px;border:1.2pt solid #000;margin:0 7px -1px 0;vertical-align:baseline}.bx.wide{width:22px;margin-left:6px}
 .opts{display:grid;grid-template-columns:1fr 1fr;gap:4px 18px}.opts.pics{grid-template-columns:repeat(4,1fr)}.op{margin:2px 0}.op b{margin-right:4px}
 .two{display:grid;grid-template-columns:1fr 1fr;gap:4px 24px}.qi{display:block;max-width:85mm;max-height:60mm;margin:4px 0 6px}.oi{display:block;max-width:38mm;max-height:30mm;margin:3px 0}
 .gaptx{line-height:2.1}.gp{display:inline-block;width:30mm;border-bottom:1pt solid #000;height:1em}.lnum{display:flex;gap:6px;align-items:flex-end}.lnum .ln{flex:1}.lnum.vocab span{flex:1.2}
 .tl{display:flex;flex-wrap:wrap;align-items:center;gap:6px}.ev{border:1pt solid #000;padding:2px 6px;font-size:10pt}.sub{margin:4px 0}.draw{border:1.2pt solid #000;height:55mm}
 .keyp{break-before:page}.k{margin:0 0 6px;break-inside:avoid}.hs{position:relative;display:inline-block;margin-top:4px;vertical-align:top}.hsi{display:block;width:80mm;height:auto}.hs i{position:absolute;aspect-ratio:1;border:2.5pt solid #000;border-radius:50%;transform:translate(-50%,-50%);outline:1.5pt solid #fff}`;
 const top=`<h1>${E(z.title||'Quiz')}</h1>`;
 const W=`${top}<div class="meta"><span>${L.name}:</span><span style="flex:.5">${L.date}:</span></div>${ws.join('')}`;
 const K=`<div class="${kind==='both'?'keyp':''}">${kind==='key'?top:''}<h2>${L.key}${kind==='both'?' – '+E(z.title||''):''}</h2>${key.join('')}</div>`;
 return`<!DOCTYPE html><html lang="${de?'de':'en'}"><head><meta charset="utf-8"><title>${E(z.title||'Quiz')}</title><style>${css}</style></head><body>${kind!=='key'?W:''}${kind!=='ws'?K:''}</body></html>`}
function printQuiz(i,kind){const z=quizzes[i];const html=sheetHTML(z,kind);const f=document.createElement('iframe');f.style.cssText='position:fixed;right:0;bottom:0;width:0;height:0;border:0';document.body.appendChild(f);
 const d=f.contentDocument;d.open();d.write(html);d.close();const imgs=[...d.images];
 Promise.race([Promise.all(imgs.map(im=>im.complete?1:new Promise(r=>{im.onload=im.onerror=r}))),new Promise(r=>setTimeout(r,5000))]).then(()=>{try{f.contentWindow.focus();f.contentWindow.print()}catch(e){}setTimeout(()=>f.remove(),60000)})}
/* =================== AUTO-ADVANCE ===================
   Title cards and standings move on by themselves after a few seconds; the countdown sits next to Next.
   Click it (or press P) to hold the screen, click Next to skip the wait. */
const AUTO={key:null,until:0,dur:0,held:false};
function autoSpec(){if(!G||view!=='game'||modal||G.phase==='lobby'&&G.sub!=='intro')return null;const s=curStep();
 if(G.sub==='intro'&&G.autonext)return['intro',7000];
 if(!s)return null;
 if(s.k==='round'&&G.autonext)return['r'+G.pos,5000];
 if(s.k==='q'&&G.sub==='scores'&&G.autonext)return['s'+G.pos,6000];
 if(s.k==='q'&&G.sub==='reveal'&&G.autoreveal&&!(G.vote&&G.vote.open)&&!isBuzz(curQ()))return['v'+G.pos,10000];
 return null}
function autoSync(){const sp=autoSpec();const old=$('#autochip');
 if(!sp){AUTO.key=null;old&&old.remove();return}
 if(AUTO.key!==sp[0]){AUTO.key=sp[0];AUTO.dur=sp[1];AUTO.until=Date.now()+sp[1];AUTO.held=false}
 const nb=app.querySelector('.stage [data-act=next]');if(!nb){old&&old.remove();return}
 let ch=old;if(!ch||ch.nextElementSibling!==nb){old&&old.remove();ch=document.createElement('button');ch.id='autochip';ch.className='autochip';ch.dataset.act='autohold';nb.before(ch)}
 const left=Math.max(0,AUTO.until-Date.now());
 ch.innerHTML=AUTO.held?`<b>▶</b><span>${tx('autoOn')}</span>`:`<i style="--p:${(100*left/AUTO.dur).toFixed(1)}"></i><span>${Math.ceil(left/1000)}</span>`;
 ch.title=AUTO.held?tx('autoResume'):tx('autoHold');ch.classList.toggle('held',AUTO.held)}
setInterval(()=>{if(!AUTO.key)return;if(view!=='game'){AUTO.key=null;return}
 if(AUTO.held){AUTO.until=Date.now()+AUTO.dur;autoSync();return}
 if(Date.now()>=AUTO.until&&!modal){const k=AUTO.key;AUTO.key=null;if(autoSpec()?.[0]===k)next();return}
 autoSync()},250);
/* =================== TEACHER VIEW ===================
   A second window for the laptop: a live, clickable copy of the projector screen plus an answer key
   only the teacher sees. The game window stays in charge (it holds the connection); the teacher
   window only shows snapshots and sends clicks back. Both windows talk over a BroadcastChannel. */
const TV={ch:null,t:null,
 init(){if(this.ch||!('BroadcastChannel' in window))return!!this.ch;this.ch=new BroadcastChannel('ql-teacher');
  this.ch.onmessage=e=>{const m=e.data||{};if(m.t==='hello')this.post(true);
   if(m.t==='act'&&view==='game'&&typeof A[m.a]==='function'){const fake={dataset:m.d||{},checked:!!m.checked,value:m.value,closest:()=>null,classList:{contains:()=>false}};try{A[m.a](m.d||{},fake,{preventDefault(){},stopPropagation(){}})}catch(x){console.warn(x)}}};
  setInterval(()=>{if(view==='game')this.post()},1000);return true},
 open(){if(!this.init()){toast('This browser cannot open a teacher view');return}
  const w=window.open(location.href.split('#')[0]+'#teacher','ql-teacher','width=1360,height=820');if(!w){toast('Allow pop-ups for this page to open the teacher view');return}
  setTimeout(()=>this.post(true),600)},
 post(now){if(!this.ch)return;clearTimeout(this.t);const go=()=>{try{this.ch.postMessage(this.snap())}catch(e){}};if(now)go();else this.t=setTimeout(go,120)},
 snap(){if(view!=='game'||!G)return{t:'idle'};const c=app.cloneNode(true);c.querySelectorAll('#phonepanel,.phonepanel,script').forEach(x=>x.remove());
  return{t:'snap',html:c.innerHTML,bg:document.body.style.background,w:innerWidth,h:innerHeight,lang:SL,key:tvKey(),title:G.quiz.title}}};
function tvKey(){const s=curStep();const T=x=>esc(String(x??''));const de=UI==='de';
 const all=[];G.quiz.rounds.forEach((r,ri)=>r.qs.forEach((_,qi)=>all.push([ri,qi])));
 let head='',body='',extra='';
 if(!s||s.k==='lobby'||G.phase==='lobby')head=`<h3>${de?'Lobby':'Lobby'}</h3><p>${Object.keys(G.players).length} ${de?'Spieler*innen':'players'} · PIN <b>${T(G.pin)}</b></p>`;
 const c=curQ();
 if(c){const q=c.q,k=all.findIndex(([a,b])=>a===c.ri&&b===c.qi);
  head=`<p class="tvk-r">${T(c.r.name||(de?'Runde ':'Round ')+(c.ri+1))} · ${de?'Frage':'Question'} ${c.qi+1}/${c.r.qs.length} <span>(${k+1}/${all.length})</span></p><h3 translate="no">${q.song?'🎵 ':''}${T(q.q)||'<i>'+T(trS(TYPES[q.type],UI))+'</i>'}</h3>${q.image?`<img class="tvk-img" src="${esc(q.image)}" alt="">`:''}`;
  const ok=x=>`<li class="ok">✓ <span translate="no">${x}</span></li>`,no=x=>`<li><span translate="no">${x}</span></li>`;
  let a='';
  if(q.song)a+=`<p class="tvk-song">🎵 <b translate="no">${T(q.song.title||q.song.term)}</b>${q.song.artist?` — <span translate="no">${T(q.song.artist)}</span>`:''}</p>`;
  if(q.type==='choice')a+=`<ul>${q.options.map((o,i)=>(q.correct.includes(i)?ok:no)(`<b>${LET[i]}</b> ${T(o.x)||(o.img?'🖼':'')}`)).join('')}</ul>`;
  else if(q.type==='typed')a+=`<ul>${q.answers.map(x=>ok(T(x))).join('')}</ul>`;
  else if(q.type==='number')a+=`<ul>${ok(`${T(q.answer)} ${T(q.unit)}${q.tol?` (± ${T(q.tol)})`:''}`)}</ul>`;
  else if(q.type==='order')a+=`<ol>${q.items.filter(Boolean).map(x=>`<li translate="no">${T(x)}</li>`).join('')}</ol>`;
  else if(q.type==='match')a+=`<ul>${q.pairs.map(p=>no(`${T(p.l)} → <b>${T(p.r)}</b>`)).join('')}</ul>`;
  else if(q.type==='gap')a+=`<p class="tvk-txt" translate="no">${T(q.text).replace(/\[([^\]]*)\]/g,'<u>$1</u>').replace(/\{([^}]*)\}/g,(m,x)=>'<u>'+x.split('|')[0]+'</u>')}</p>`;
  else if(q.type==='errors')a+=`<p class="tvk-txt" translate="no">${T(q.text).replace(/\*([^*]*)\*/g,'<mark>$1</mark>')}</p>${q.fix?`<p class="tvk-txt">✓ <span translate="no">${T(q.fix)}</span></p>`:''}`;
  else if(q.type==='hilo')a+=`<ul>${no(`${T(q.a.name)}: <b>${T(T2.hilo.fmt(q,q.a))} ${T(q.unit)}</b>`)}${no(`${T(q.b.name)}: <b>${T(T2.hilo.fmt(q,q.b))} ${T(q.unit)}</b>`)}${ok(T(T2.hilo.right(q)==='up'?q.up:q.down))}</ul>`;
  else if(q.type==='timeline'){const k=T2.timeline.slot(q);const L=q.events.map(e=>`<li translate="no">${T(e.show||T2.timeline.yr(e.y))} — ${T(e.t)}</li>`);L.splice(k,0,`<li class="ok" translate="no">${T(T2.timeline.yr(q.item.y))} — ${T(q.item.t)}</li>`);a+=`<ul>${L.join('')}</ul>`}
  else if(q.type==='list')a+=q.answers.length?`<p class="tvk-txt" translate="no">${q.answers.map(T).join(' · ')}</p>`:'';
  else if(q.type==='relay')a+=`<ol>${q.parts.map(p=>`<li><span translate="no">${T(p.q)}</span> → <b translate="no">${p.answers.map(T).join(' / ')}</b></li>`).join('')}</ol>`;
  else if(q.type==='race')a+=`<p>${(q.cards||'').split('\n').filter(Boolean).length} ${de?'Karten':'cards'}</p>`;
  else if(q.type==='poll')a+=`<p>${de?'Keine richtige Antwort':'No right answer'}</p>`;
  else if(q.type==='hotspot')a+=`<p>${de?'Die richtige Stelle wird beim Aufdecken markiert.':'The correct spot is marked when you reveal.'}</p>`;
  if(q.model)a+=`<p class="tvk-txt">✓ <span translate="no">${T(q.model)}</span></p>`;
  body=`<div class="tvk-a"><p class="tvk-l">${de?'Lösung':'Answer'}</p>${a||`<p>${de?'Du bewertest selbst.':'You judge this one.'}</p>`}</div>${q.note?`<div class="tvk-n"><p class="tvk-l">${de?'Notiz':'Note'}</p><p translate="no">${T(q.note)}</p></div>`:''}`;
  if(G.sub==='open'&&!(T2[q.type]&&T2[q.type].noAnswers)&&!isBuzz(c)&&!['race','list','relay','task'].includes(q.type)){const ans=G.ans[c.qid]||{};const miss=Object.entries(G.players).filter(([pid,p])=>p.on&&(G.mode==='solo'||p.team!=null)&&!ans[pid]).map(([pid])=>entName(pid));
   extra+=`<div class="tvk-w"><p class="tvk-l">${de?'Noch keine Antwort':'Not answered yet'} (${miss.length})</p><p translate="no">${miss.map(T).join(', ')||'—'}</p></div>`}
  const nx=all[k+1];if(nx){const nq=G.quiz.rounds[nx[0]].qs[nx[1]];extra+=`<div class="tvk-x"><p class="tvk-l">${de?'Danach':'Up next'}</p><p translate="no">${nx[0]!==c.ri?'▸ '+T(G.quiz.rounds[nx[0]].name||(de?'Runde ':'Round ')+(nx[0]+1))+': ':''}${T(qShort(nq))}</p></div>`}}
 else if(s&&s.k!=='lobby'){const nx=s.ri!=null?G.quiz.rounds[s.ri]:null;head=`<h3>${s.k==='end'?(de?'Siegerehrung':'Podium'):s.k==='round'&&nx?T(nx.name||(de?'Runde ':'Round ')+(s.ri+1)):s.k==='hard'?(de?'Knifflige Fragen':'Trickiest questions'):(de?'Punktestand':'Scores')}</h3>`}
 return head+body+extra}
function teacherClient(){view='tv';document.title='Quiz Live — Teacher view';document.body.classList.add('tvmode');document.body.style.background='#15122B';
 const de=UI==='de';
 app.innerHTML=`<div class="tvw"><div class="tvmain"><div class="tvbar"><b id="tvtitle">Quiz Live</b><span class="small" id="tvhint">${de?'Warte auf das Spielfenster …':'Waiting for the game window…'}</span><span style="flex:1"></span><span class="small">${de?'← → oder Leertaste steuern das Spiel':'← → or Space control the game'}</span></div>
  <div class="tvscreen" id="tvscreen"><iframe id="tvf" title="Projector"></iframe></div>
  <p class="small tvtip">${de?'Tipp: Ziehe das Spielfenster auf den Beamer und drücke dort F für Vollbild. Dieses Fenster bleibt auf deinem Laptop – du kannst hier alles anklicken.':'Tip: drag the game window to the projector and press F there for full screen. Keep this window on your laptop – you can click everything here.'}</p></div>
  <aside class="tvside"><p class="tvk-l">${de?'Nur für dich':'Only you see this'}</p><div id="tvk"></div></aside></div>`;
 const f=$('#tvf');const fd=f.contentDocument;fd.open();fd.write(`<!doctype html><html><head>${[...document.querySelectorAll('style')].map(s=>s.outerHTML).join('')}<style>body{margin:0;overflow:hidden}</style></head><body><div id="app"></div></body></html>`);fd.close();
 const fapp=fd.getElementById('app');let W=1280,H=720,last=0;
 const fit=()=>{const box=$('#tvscreen').getBoundingClientRect();const k=Math.min(box.width/W,box.height/H);f.style.width=W+'px';f.style.height=H+'px';f.style.transform=`scale(${k})`;f.parentElement.style.setProperty('--h',(H*k)+'px')};
 addEventListener('resize',fit);
 if(!('BroadcastChannel' in window)){$('#tvhint').textContent='This browser cannot show the teacher view.';return}
 const ch=new BroadcastChannel('ql-teacher');ch.postMessage({t:'hello'});setInterval(()=>{if(Date.now()-last>4000){ch.postMessage({t:'hello'});if(Date.now()-last>6000)$('#tvhint').textContent=de?'Kein Spielfenster gefunden – starte dort ein Spiel und klicke „Lehreransicht“.':'No game window found – start a game there and click “Teacher view”.'}},2000);
 ch.onmessage=e=>{const m=e.data||{};last=Date.now();if(m.t==='bye'){try{window.close()}catch(x){}setTimeout(()=>{$('#tvhint').textContent=de?'Spiel beendet – du kannst dieses Fenster schließen.':'Game ended – you can close this window.'},300);return}
  if(m.t==='idle'){$('#tvhint').textContent=de?'Kein Spiel läuft gerade.':'No game running right now.';return}
  if(m.t!=='snap')return;$('#tvhint').textContent=de?'verbunden':'connected';$('#tvtitle').textContent=m.title||'Quiz Live';
  if(m.w&&m.h&&(m.w!==W||m.h!==H)){W=m.w;H=m.h}fit();
  fd.body.style.background=m.bg||'';fd.documentElement.lang=m.lang||'en';
  if(fapp.firstElementChild)morph(fapp,m.html);else fapp.innerHTML=m.html;
  const k=$('#tvk');if(k.dataset.v!==m.key){k.dataset.v=m.key;k.innerHTML=m.key}};
 const send=(a,d,x)=>ch.postMessage({t:'act',a,d,...(x||{})});
 fd.addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(!b||b.disabled)return;e.preventDefault();if(b.dataset.act==='full'||b.dataset.act==='tolib'||b.dataset.act==='phonetoggle')return;send(b.dataset.act,{...b.dataset})});
 fd.addEventListener('change',e=>{const b=e.target.closest('[data-act]');if(b)send(b.dataset.act,{...b.dataset},{checked:b.checked,value:b.value})});
 const keys=e=>{if(/INPUT|TEXTAREA/.test(e.target.tagName))return;if(e.key==='ArrowRight'||e.key===' '||e.key==='PageDown'){e.preventDefault();send('next',{})}else if(e.key==='ArrowLeft'||e.key==='PageUp'){e.preventDefault();send('back',{})}};
 addEventListener('keydown',keys);fd.addEventListener('keydown',keys);fit()}

/* =================== LIBRARY =================== */
async function loadLib(){try{quizzes=await LIB.list()}catch(e){quizzes=[];toast('Could not read the quiz folder')}if(view==='lib')render()}
function libHTML(){
 const st=LIB.mode==='dir'?`<span>Quizzes are saved in your folder <b>${esc(LIB.dir.name)}</b> — any quiz file (.json) you put there shows up here.</span><button class="ghost" data-act="relib" title="Reload the folder">↻</button><button class="ghost" data-act="pickdir">Change folder</button><button class="ghost" data-act="forgetdir">Use browser storage</button>`
  :LIB.dir&&LIB.needPerm?`<span>Your quiz folder <b>${esc(LIB.dir.name)}</b> needs permission again.</span><button class="pri" data-act="regrant">Open folder</button><button class="ghost" data-act="forgetdir">Use browser storage</button>`
  :FS?`<span>Quizzes are saved in this browser.</span><button class="ghost" data-act="pickdir" title="Choose your Quiz Live folder (or any folder). A “Quiz Library” folder is created inside it, and every quiz is saved there as a file.">Save quizzes in a folder on this laptop…</button>`:`<span>Quizzes are saved in this browser — use Export to keep copies as files.</span>`;
 const srv=CFG.server?`<span class="small">Game server · ${esc(CFG.server.replace(/^https?:\/\//,''))}</span>`:`<span class="small" style="color:#C2303C;font-weight:600">No game server set yet — open Settings.</span>`;
 return`<main class="wrap"><div class="hero"><div class="logo"><div class="mk"><i></i><i></i><i></i><i></i></div><h1>Quiz <span>Live</span></h1></div><div class="row">${document.fullscreenElement?`<button class="ghost" data-act="full">⤢ Exit full screen</button>`:''}<span class="seg" title="Interface language / Sprache der Oberfläche"><button class="${UI==='en'?'on':''}" data-act="setui" data-l="en">EN</button><button class="${UI==='de'?'on':''}" data-act="setui" data-l="de">DE</button></span><button class="ghost" data-act="guide">Quick start</button><button class="ghost" data-act="settings">Settings</button><button class="ghost" data-act="results">Results</button><button class="ghost" data-act="imp">Import</button><button class="pri" data-act="newquiz">+ New quiz</button></div></div>
 ${G?`<div class="card resume"><div style="flex:1"><h3>Game in progress · <span translate="no">${esc(G.quiz.title)}</span></h3><p class="small" style="margin:0">PIN ${esc(G.pin)} · ${Object.keys(G.players).length} players</p></div><button data-act="resumegame">Resume ▸</button><button class="ghost" data-act="endgame">End game</button></div>`:''}
 <div class="store">${st}<span style="margin-left:auto"></span>${srv}</div>
 ${libBody()}</main>`}
const LV={f:lsGet('ql-libf',''),q:'',sort:lsGet('ql-sort','new')};
const fold=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/ß/g,'ss');
function quizHay(q){if(!q._hay)q._hay=fold([q.title,q.subtitle,q.folder,...q.rounds.flatMap(r=>[r.name,...r.qs.flatMap(x=>[x.q,x.text,x.song&&x.song.title,...(x.options||[]).map(o=>o&&o.x),...(x.answers||[])])])].filter(Boolean).join(' \u0001 '));return q._hay}
function libList(){const words=fold(LV.q).split(/\s+/).filter(Boolean);let L=quizzes.map((q,i)=>[q,i]);
 if(words.length)L=L.filter(([q])=>{const h=quizHay(q);return words.every(w=>h.includes(w))});
 else if(LV.f)L=L.filter(([q])=>q.folder===LV.f||(q.folder||'').startsWith(LV.f+'/'));
 if(LV.sort==='stars')L.sort((a,b)=>(b[0].rating||0)-(a[0].rating||0)||(quizStats(b[0]).stud||0)-(quizStats(a[0]).stud||0));
 if(LV.sort==='az')L.sort((a,b)=>a[0].title.localeCompare(b[0].title,undefined,{sensitivity:'base',numeric:true}));
 return L}
const fCount=f=>quizzes.filter(q=>q.folder===f||(q.folder||'').startsWith(f+'/')).length;
function folderSide(){const F=LIB.folders;
 return`<aside class="fside" aria-label="Folders"><div class="frow${!LV.f&&!LV.q?' on':''}" role="button" tabindex="0" data-act="lfold" data-f="" data-fdrop="">🗂 <b>All quizzes</b><span class="small">${quizzes.length}</span></div>
 ${F.map(f=>{const d=f.split('/').length-1,nm=f.split('/').pop();return`<div class="frow${LV.f===f&&!LV.q?' on':''}" style="padding-left:${12+d*16}px" role="button" tabindex="0" data-act="lfold" data-f="${esc(f)}" data-fdrop="${esc(f)}" title="${esc(f)}">📁 <b translate="no">${esc(nm)}</b><span class="small">${fCount(f)}</span></div>`}).join('')}
 <div class="fadd" role="button" tabindex="0" data-act="lnewf">+ ${LV.f?'Subfolder':'New folder'}</div>
 ${LV.f&&!LV.q?`<div class="fact"><button class="ghost" data-act="lrenf">Rename</button><button class="ghost" data-act="ldelf">Delete folder</button></div>`:''}
 ${F.length?'':`<p class="small fhint">Folders keep quizzes apart — e.g. Englisch › 9e, Kunst › Q1.</p>`}
 <p class="small fhint">Drag a quiz onto a folder to move it.</p></aside>`}
function cardHTML(q,i){const n=q.rounds.reduce((a,r)=>a+r.qs.length,0);const showF=q.folder&&(LV.q||q.folder!==LV.f);
 return`<section class="card qcard" draggable="true" data-qdrag="${i}">${q.cover?`<div class="qthumb" style="background-image:url('${esc(q.cover)}')"></div>`:''}<div class="band">${q.rounds.map((r,ri)=>`<i style="background:${rColor(r,ri)}"></i>`).join('')}</div>${(()=>{const L=quizIssues(q);return L.length?`<button class="qwarn" data-act="fixq" data-i="${i}" title="${esc(issueText(q,L))}">! <span>${L.length}</span></button>`:''})()}<div class="in">${showF?`<span class="fchip" translate="no">📁 ${esc(q.folder.replace(/\//g,' › '))}</span>`:''}<div class="qhead"><h3 translate="no">${esc(q.title)}</h3>${starsHTML(q,i)}</div><p class="small" style="margin:0"><span translate="no">${esc(q.subtitle||'')}${q.subtitle?' · ':''}</span>${q.rounds.length} round${q.rounds.length>1?'s':''} · ${n} question${n===1?'':'s'} · ${q.lang.toUpperCase()}</p>
  <div class="row">${CFG.server?`<button class="pri" data-act="play" data-i="${i}" ${n?'':'disabled'}>▶ Play</button><button data-act="demo" data-i="${i}" ${n?'':'disabled'} title="Try it with simulated students — no server needed">Demo</button>`:`<button class="pri" data-act="demo" data-i="${i}" ${n?'':'disabled'} title="Simulated students — no server needed">▶ Demo</button><button data-act="play" data-i="${i}" ${n?'':'disabled'} title="Needs your game server (Settings)">Play live</button>`}<button data-act="edit" data-i="${i}">Edit</button><button class="ghost" data-act="dupe" data-i="${i}">Duplicate</button><button class="ghost" data-act="lmove" data-i="${i}">Move…</button><button class="ghost" data-act="qstats" data-i="${i}" title="Statistics">📊</button><button class="ghost" data-act="print" data-i="${i}" title="Worksheet / PDF">🖨</button><button class="ghost" data-act="export" data-i="${i}">Export</button><button class="ghost" data-act="del" data-i="${i}">Delete</button></div></div></section>`}
function cardsHTML(){if(!quizzes.length)return`<div class="card empty">No quizzes yet. Create one, import a Quiz Live / Quiz Board file — or <button class="pri" data-act="addsample" style="margin-left:6px">Add the sample quiz</button></div>`;
 const L=libList();if(!L.length)return LV.q?`<div class="card empty">Nothing found for “<span translate="no">${esc(LV.q)}</span>”.</div>`:`<div class="card empty">No quizzes in this folder yet. <button class="pri" data-act="newquiz" style="margin-left:6px">+ New quiz here</button></div>`;
 return L.map(([q,i])=>cardHTML(q,i)).join('')}
function libBody(){if(LV.f&&!LIB.folders.includes(LV.f))LV.f='';
 const where=LV.q?`<b>${libList().length}</b> found in all folders`:LV.f?`<span translate="no">${esc(LV.f.replace(/\//g,' › '))}</span>`:'All quizzes';
 return`<div class="lib2">${folderSide()}<div><div class="lbar"><input type="search" id="libsearch" data-libsearch="1" placeholder="Search titles, questions and answers…" value="${esc(LV.q)}" autocomplete="off"><select data-libsort="1" aria-label="Sort"><option value="new"${LV.sort==='new'?' selected':''}>Recently edited</option><option value="az"${LV.sort==='az'?' selected':''}>Title A–Z</option><option value="stars"${LV.sort==='stars'?' selected':''}>Best rated</option></select></div>
 <p class="small lwhere" id="lwhere">${where}</p><div class="libs" id="libs">${cardsHTML()}</div></div></div>`}
function refreshCards(){const c=$('#libs'),w=$('#lwhere');if(!c){render();return}c.innerHTML=cardsHTML();if(w)w.innerHTML=LV.q?`<b>${libList().length}</b> found in all folders`:LV.f?`<span translate="no">${esc(LV.f.replace(/\//g,' › '))}</span>`:'All quizzes';const s=$('.fside');if(s)s.outerHTML=folderSide()}
function folderModal(title,val,cb,okLabel){modal=`<div class="mbg"><div class="mod"><h3>${esc(title)}</h3><label><span class="lbl">Name</span><input id="fname" value="${esc(val||'')}" maxlength="40" autocomplete="off"></label><p class="small">Tip: “Englisch/9e” creates a folder inside a folder.</p><div class="row"><button class="pri" data-act="fok">${esc(okLabel||'Create')}</button><button data-act="mclose">Cancel</button></div></div></div>`;folderModal.cb=cb;render();setTimeout(()=>{const i=$('#fname');i?.focus();i?.select()},30)}
function moveModal(i){const q=quizzes[i];const opts=[['',' All quizzes (no folder)'],...LIB.folders.map(f=>[f,f.replace(/\//g,' › ')])];
 modal=`<div class="mbg"><div class="mod"><h3>Move “<span translate="no">${esc(q.title)}</span>”</h3><div class="mvlist">${opts.map(([f,l])=>`<label class="chk"><input type="radio" name="mvf" value="${esc(f)}" ${(q.folder||'')===f?'checked':''}><span translate="${f?'no':'yes'}">${f?'📁 ':'🗂'}${esc(l)}</span></label>`).join('')}</div>
 <label><span class="lbl">…or a new folder</span><input id="mvnew" placeholder="e.g. Englisch/9e" maxlength="80" autocomplete="off"></label><div class="row"><button class="pri" data-act="mvok" data-i="${i}">Move</button><button data-act="mclose">Cancel</button></div></div></div>`;render()}
async function moveQuiz(i,f){const q=quizzes[i];if(!q)return;f=cleanFolder(f);if((q.folder||'')===f){toast(f?'Already in this folder':'Already in All quizzes');return}if(f)q.folder=f;else delete q.folder;delete q._hay;
 try{if(f)await LIB.mkFolder(f);await LIB.save(q);await loadLib();toast(f?`Moved to ${f.replace(/\//g,' › ')}`:'Moved to All quizzes')}catch(e){toast('Could not move that quiz')}}


/* =================== EDITOR =================== */
/* undo/redo in the editor: snapshots of the quiz, taken after each change (typing is grouped) */
const UNDO={stack:[],redo:[],last:null,t:null};
function edSnap(){if(!ed)return;const j=JSON.stringify(ed.d);if(UNDO.last===null){UNDO.last=j;return}if(j!==UNDO.last){UNDO.stack.push(UNDO.last);if(UNDO.stack.length>30)UNDO.stack.shift();UNDO.redo=[];UNDO.last=j}}
function edUndo(back){edSnap();const from=back?UNDO.stack:UNDO.redo,to=back?UNDO.redo:UNDO.stack;if(!from.length){toast(back?'Nothing to undo':'Nothing to redo');return}to.push(UNDO.last);UNDO.last=from.pop();ed.d=JSON.parse(UNDO.last);ed.dirty=true;ed.meta=false;render();refreshSide()}
function openEditor(q){UNDO.stack=[];UNDO.redo=[];UNDO.last=null;ed={d:clone(q),tab:0,qi:q.rounds[0]&&q.rounds[0].qs.length?0:-1,meta:false,dirty:false,multi:{}};view='edit';render();window.scrollTo(0,0)}
const TICON={choice:'☑',typed:'⌨',number:'#',order:'⇅',match:'⇄',gap:'▭',errors:'🔍',hotspot:'🎯',open:'✎',argue:'💬',sketch:'🎨',poll:'📊',race:'🏁',list:'📋',relay:'🔁',task:'🎭',hilo:'↕',timeline:'⏳',odd:'🧩'};
const QPICK=[['Questions',[['choice','Multiple choice','2–6 answers, one or more correct'],['tf','True / false','Two answers'],['typed','Typed answer','Students type a word or phrase'],['gap','Gap fill','A text with gaps'],['errors','Error hunt','Tap the mistake in a sentence'],['number','Number','Estimate — close answers score too'],['order','Put in order','Sort items into the right order'],['match','Match pairs','Words and meanings, pictures …'],['hotspot','Tap the image','Find the right spot in a picture'],['hilo','Higher or lower','Older or newer, more or less …'],['timeline','Timeline','Place an event between fixed dates'],['odd','Odd one out','Multiple choice: which one doesn’t belong?']]],
 ['Creative',[['open','Open answer','Free answer — you judge'],['argue','Best argument','Answers, then a class vote'],['sketch','Sketch','Draw, then vote'],['poll','Poll / word cloud','Opinions, no right answer']]],
 ['Team tasks',[['race','Vocab race','Quizlet-Live style, cards spread across phones'],['list','Team list','Collect as many as you can'],['relay','Relay','Each member answers one part'],['task','Live task with roles','Roles on each phone']]]];
const qShort=q=>{let t=q.q||q.text||(q.song&&q.song.title)||'';t=String(t).replace(/[*\[\]{}|]/g,'').replace(/\s+/g,' ').trim();return t||'('+trS(TYPES[q.type],UI)+')'};
function outlineHTML(){const d=ed.d;
 return`<button class="eoset${ed.meta?' on':''}" data-act="emeta">⚙ Quiz settings<span class="small">Title, language, title image</span></button>
 ${d.rounds.map((r,ri)=>{const rc=rColor(r,ri);return`<div class="eor" style="--rc:${rc}"><div class="eorh${ri===ed.tab&&ed.qi<0&&!ed.meta?' on':''}" role="button" tabindex="0" data-act="eselr" data-r="${ri}" data-drop="${ri}.${r.qs.length}"><span class="dot" style="background:${rc}"></span><b translate="no">${ri+1}. ${esc(r.name||(UI==='de'?'Runde ':'Round ')+(ri+1))}</b><span class="small">${r.qs.length}</span></div>
  ${r.qs.map((q,qi)=>{const w=qWarn(q);return`<div class="eoq${ri===ed.tab&&qi===ed.qi&&!ed.meta?' on':''}" role="button" tabindex="0" draggable="true" data-act="eselq" data-r="${ri}" data-i="${qi}" data-drag="${ri}.${qi}" data-drop="${ri}.${qi}" title="${esc(TYPES[q.type])} — drag to move"><span class="n">${qi+1}</span><span class="ic">${TICON[q.type]||'•'}</span><span class="t" translate="no">${esc(qShort(q))}</span>${q.song?'<span class="bd">🎵</span>':''}${q.image?'<span class="bd">🖼</span>':''}${w?`<span class="bd w" title="${esc(w)}">⚠</span>`:''}</div>`}).join('')}
  <div class="eoadd" role="button" tabindex="0" data-act="eaddpick" data-r="${ri}" data-drop="${ri}.${r.qs.length}">+ Question</div></div>`}).join('')}
 <div class="eoadd" role="button" tabindex="0" data-act="eaddround">+ Round</div>
 <p class="small eohint">Click to edit · drag to reorder · ↑ ↓ keys jump between questions</p>`}
function metaHTML(){const d=ed.d;return`<div class="epanel"><h3>Quiz settings</h3><div class="meta">
 <label><span class="lbl">Title</span><input data-f="title" value="${esc(d.title)}"></label>
 <label><span class="lbl">Subtitle (optional)</span><input data-f="subtitle" value="${esc(d.subtitle)}"></label>
 <label><span class="lbl">Language on screen and phones</span><select data-f="lang"><option value="en"${d.lang==='en'?' selected':''}>English</option><option value="de"${d.lang==='de'?' selected':''}>Deutsch</option></select></label>
 <div class="coverf"><span class="lbl">Title image (optional)</span>${d.cover?`<div class="cvp" style="background-image:url('${esc(d.cover)}')"></div><button class="ghost" data-act="ermcover">Remove</button>`:`<span class="fbtn"><button tabindex="-1" class="ghost">🖼 Add title image</button><input type="file" accept="image/*" data-cover="1"></span><input class="imglink" data-coverlink="1" placeholder="…or paste a picture link (https://…)" autocomplete="off"><span class="small">Shown on the big screen when the quiz starts.</span>`}</div>
 <label class="chk" style="align-self:end"><input type="checkbox" data-f="phoneQ" ${d.phoneQ?'checked':''}><span>Also show the question on phones<br><span class="small">Text answers always appear on phones; pictures only on the big screen.</span></span></label></div>
 <div class="row" style="margin-top:12px"><button class="pri" data-act="emeta">Done</button></div></div>`}
function pickHTML(){return`<div class="epanel" id="epick"><h3>Add a question to this round</h3>${QPICK.map(([g,L])=>`<span class="lbl">${g}</span><div class="pick">${L.map(([k,n,s])=>`<button data-act="eaddq" data-k="${k}"><span class="ic">${TICON[k==='tf'?'choice':k]||'•'}</span><b>${n}</b><span class="small">${s}</span></button>`).join('')}</div>`).join('')}
 <span class="lbl">From a word list</span><div class="pick"><button data-act="qlmodal"><span class="ic">⇩</span><b>Import Quizlet set…</b><span class="small">Vocab race + match questions</span></button></div>
 <p class="small">Consensus, buzzer and wager are round styles (above). Jigsaw clues and “uncover the picture” are under “More options” in a question.</p></div>`}
function edRoundHTML(){const r=ed.d.rounds[ed.tab],rc=rColor(r,ed.tab),d=ed.d;return`<div class="rmeta"><label><span class="lbl">Round name / topic</span><input data-f="rounds.${ed.tab}.name" value="${esc(r.name)}"></label>
 <label><span class="lbl">Game style</span><select data-f="rounds.${ed.tab}.style">${Object.entries(STYLES).map(([k,v])=>`<option value="${k}"${r.style===k?' selected':''}>${v}</option>`).join('')}</select></label>
 <label><span class="lbl">Timer (s, 0 = off)</span><input type="number" min="0" max="600" data-f="rounds.${ed.tab}.timer" value="${r.timer}"></label>
 <div class="rrow"><span class="lbl" style="margin:0">Colour</span><div class="sw">${ROUNDC.map(c=>`<button data-act="ecolor" data-c="${c}" class="${rc===c?'on':''}" style="--c:${c}" aria-label="Round colour ${c}"></button>`).join('')}</div><span style="flex:1"></span>
 <button class="ghost" data-act="emoveround" data-d="-1" ${ed.tab?'':'disabled'} title="Move up">↑ Move round</button><button class="ghost" data-act="emoveround" data-d="1" ${ed.tab<d.rounds.length-1?'':'disabled'} title="Move down">↓</button><button class="danger" data-act="edelround" ${d.rounds.length>1?'':'disabled'}>Remove round</button></div></div>${pickHTML()}`}
function pvHTML(){if(ed.meta){const d=ed.d;return`<div translate="no" class="pvs pvcover"${d.cover?` style="background-image:url('${esc(d.cover)}')"`:''}><div class="pvt"><b>${esc(d.title||'Untitled')}</b>${d.subtitle?`<span>${esc(d.subtitle)}</span>`:''}</div></div><p class="small">Title card</p>`}
 const r=ed.d.rounds[ed.tab];if(!r)return'';const rc=rColor(r,ed.tab);
 if(ed.qi<0)return`<div translate="no" class="pvs" style="--rc:${rc}"><div class="pvround"><span>${ed.d.lang==='de'?'Runde':'Round'} ${ed.tab+1}</span><b>${esc(r.name||'')}</b><span>${r.qs.length} ${r.qs.length===1?'question':'questions'}</span></div></div><p class="small">Round title card</p>`;
 const q=r.qs[ed.qi];if(!q)return'';let body='';const T=x=>esc(String(x??''));
 if(q.type==='choice')body=`<div class="pvo">${q.options.map((o,i)=>`<span class="${q.correct.includes(i)?'ok':'no'}" style="background:${OPTC[i]}">${o.img?`<img src="${esc(o.img)}" alt="">`:''}${T(o.x)||'&nbsp;'}${q.correct.includes(i)?' ✓':''}</span>`).join('')}</div>`;
 else if(q.type==='typed')body=`<div class="pva">✓ ${q.answers.map(T).join(' · ')||'—'}</div>`;
 else if(q.type==='number')body=`<div class="pva">✓ ${T(q.answer)} ${T(q.unit)}${q.tol?` (± ${T(q.tol)})`:''}</div>`;
 else if(q.type==='order')body=`<ol class="pvl">${q.items.filter(Boolean).map(x=>`<li>${T(x)}</li>`).join('')}</ol>`;
 else if(q.type==='match'&&q.pairs)body=`<div class="pvl">${q.pairs.map(p=>`<div>${T(p.l)} → ${T(p.r)}</div>`).join('')}</div>`;
 else if(q.type==='gap'&&q.text!=null)body=`<div class="pva pvtxt">${T(q.text).replace(/\[([^\]]*)\]/g,'<u>$1</u>').replace(/\{([^}]*)\}/g,(m,x)=>'<u>'+x.split('|')[0]+'</u>')}</div>`;
 else if(q.type==='hilo')body=`<div class="pva">${T(q.a.name)} (${T(q.a.value)}) → ${T(q.b.name)}: ✓ ${T(T2.hilo.right(q)==='up'?q.up:q.down)} (${T(q.b.value)})</div>`;
 else if(q.type==='timeline')body=`<ol class="pvl">${[...q.events.map(e=>`<li>${T(e.y)} ${T(e.t)}</li>`)].join('')}</ol><div class="pva">✓ ${T(q.item.y)} ${T(q.item.t)}</div>`;
 else if(q.type==='errors'&&q.text!=null)body=`<div class="pva pvtxt">${T(q.text).replace(/\*([^*]*)\*/g,'<mark>$1</mark>')}</div>`;
 else body=`<div class="pva">${T(trS(TYPES[q.type]+' — students answer on their phones',UI))}</div>`;
 const tm=q.time||r.timer;
 return`<div translate="no" class="pvs" style="--rc:${rc}"><div class="pvh"><span>${ed.tab+1}.${ed.qi+1}</span>${tm?`<span>⏱ ${tm}s</span>`:''}</div>${q.q||q.song?`<div class="pvq">${q.song?'🎵 ':''}${T(q.q)}</div>`:''}${q.image?`<img class="pvi" src="${esc(q.image)}" alt="">`:''}${body}</div>
 <p class="small">Big screen, with the answer shown${q.points?` · ${q.points} points`:''}</p>${q.note?`<p class="small"><b>Note:</b> ${T(q.note)}</p>`:''}`}
function edHTML(){const d=ed.d;if(ed.tab>=d.rounds.length)ed.tab=d.rounds.length-1;const r=d.rounds[ed.tab];if(ed.qi>=r.qs.length)ed.qi=r.qs.length-1;const rc=rColor(r,ed.tab);
 const nq=d.rounds.reduce((a,r)=>a+r.qs.length,0);
 const songs=d.rounds.reduce((a,r)=>a+r.qs.filter(q=>q.song&&!q.song.preview).length,0);
 let center;
 if(ed.meta)center=metaHTML();
 else if(ed.qi<0)center=edRoundHTML();
 else{const all=[];d.rounds.forEach((x,ri)=>x.qs.forEach((_,qi)=>all.push([ri,qi])));const k=all.findIndex(([a,b])=>a===ed.tab&&b===ed.qi);
  center=`<div class="enav"><button class="ghost" data-act="enav" data-d="-1" ${k>0?'':'disabled'}>◂ Previous</button><span><b translate="no">${esc(r.name||(UI==='de'?'Runde ':'Round ')+(ed.tab+1))}</b> · question ${ed.qi+1} of ${r.qs.length}</span><button class="ghost" data-act="enav" data-d="1" ${k<all.length-1?'':'disabled'}>Next ▸</button></div>${qEd(r.qs[ed.qi],ed.qi,r)}
  <div class="row" style="justify-content:center;margin-top:6px"><button class="ghost" data-act="eaddpick" data-r="${ed.tab}">+ Add a question to this round</button></div>`}
 return`<div class="ed"><div class="edbar"><h2 translate="no">${esc(d.title||'Untitled')}${ed.dirty?' •':''}</h2><span class="small">${d.rounds.length} round${d.rounds.length>1?'s':''} · ${nq} question${nq===1?'':'s'}</span>${waitingQs().length?`<span class="fbtn"><button tabindex="-1" class="pri picbtn">🖼 Add ${waitingQs().length} missing picture${waitingQs().length>1?'s':''}…</button><input type="file" accept="image/*" multiple data-picmany="1"></span>`:''}<span class="seg undo"><button data-act="eundo" title="Undo (Ctrl+Z)">↶</button><button data-act="eredo" title="Redo (Ctrl+Y)">↷</button></span><button class="ghost" data-act="eguide">Copy format guide</button><button class="ghost" data-act="ecopy">Copy JSON</button><button class="ghost" data-act="eclose">Close</button><button data-act="esave">Save</button><button class="pri" data-act="esaveplay">Save & play ▸</button></div>
 ${songs?`<div class="songbar">🎵 ${songs} song${songs>1?'s are':' is'} not linked yet. <button data-act="songlinkall">${ed.linking?'Linking…':'Link automatically'}</button><span class="small">Picks the top search result — test each with ▶ afterwards.</span></div>`:''}
 <div class="ed3"><nav class="eo" id="eo" aria-label="Quiz outline">${outlineHTML()}</nav><div class="ec" style="--rc:${rc}">${center}</div><aside class="pv" id="pv"><span class="lbl">Preview</span>${pvHTML()}</aside></div></div>`}
function refreshSide(){clearTimeout(UNDO.t);UNDO.t=setTimeout(edSnap,700);clearTimeout(refreshSide.t);refreshSide.t=setTimeout(()=>{if(view!=='edit'||!ed)return;const o=$('#eo'),p=$('#pv');if(o){const s=o.scrollTop;o.innerHTML=outlineHTML();o.scrollTop=s}if(p)p.innerHTML='<span class="lbl">Preview</span>'+pvHTML()},150)}
function eoScroll(){setTimeout(()=>{const el=app.querySelector('.eoq.on,.eorh.on');el?.scrollIntoView({block:'nearest'})},20)}
function qEd(q,qi,r){const p=`rounds.${ed.tab}.qs.${qi}`;const warn=qWarn(q);
 let body='';
 if(q.type==='choice')body=`<div><span class="lbl">Answers — click <b class="okmini">✓</b> to mark the correct one</span><div class="og">${q.options.map((o,oi)=>`<button class="okb${q.correct.includes(oi)?' on':''}" data-act="ecor" data-q="${p}" data-o="${oi}" title="${q.correct.includes(oi)?'This answer is correct':'Mark as the correct answer'}" aria-pressed="${q.correct.includes(oi)}">✓</button><span class="L" style="background:${OPTC[oi]}">${LET[oi]}</span><input class="${q.correct.includes(oi)?'cor':''}" data-f="${p}.options.${oi}.x" value="${esc(o.x)}" placeholder="${o.img?'Caption (optional)':'Option '+LET[oi]}">
  ${o.img?`<span class="row" style="gap:4px;flex-wrap:nowrap"><img src="${esc(o.img)}" alt=""><button data-act="ermoimg" data-q="${p}" data-o="${oi}" title="Remove picture">✕</button></span>`:`<span class="fbtn"><button tabindex="-1" class="ghost" title="Picture as answer">🖼</button><input type="file" accept="image/*" data-oimg="${p}" data-o="${oi}" title="Picture as answer"></span>`}
  <button class="ghost" data-act="ermopt" data-q="${p}" data-o="${oi}" ${q.options.length>2?'':'disabled'} title="Remove option">−</button>`).join('')}</div>
  <div class="row" style="margin-top:8px;gap:14px">${q.options.length<6?`<button class="ghost" style="min-height:34px;font-size:14px" data-act="eaddopt" data-q="${p}">+ Option</button>`:''}<label class="chk" style="margin:0"><input type="checkbox" data-multi="${p}" ${q.correct.length>1||ed.multi[q.id]?'checked':''}><span>Several answers can be correct</span></label></div></div>`;
 if(q.type==='typed')body=`<div><label><span class="lbl">Accepted answers — one per line</span><textarea rows="3" data-lines="${p}.answers">${esc(q.answers.join('\n'))}</textarea></label><label class="chk"><input type="checkbox" data-f="${p}.strict" ${q.strict?'checked':''}><span>Exact spelling only (otherwise small typos still count)</span></label></div>`;
 if(q.type==='number')body=`<div class="qf" style="margin-top:0"><label><span class="lbl">Correct number</span><input type="number" step="any" data-f="${p}.answer" value="${q.answer}"></label><label><span class="lbl">Full points within ±</span><input type="number" step="any" min="0" data-f="${p}.tol" value="${q.tol}"></label><label><span class="lbl">Some points up to ±</span><input type="number" step="any" min="0" data-f="${p}.range" value="${q.range}"></label><label><span class="lbl">Unit (optional)</span><input data-f="${p}.unit" value="${esc(q.unit)}"></label></div>`;
 if(q.type==='order')body=`<div><label><span class="lbl">Items in the CORRECT order — one per line (2–8). Phones get them shuffled.</span><textarea rows="5" data-lines="${p}.items">${esc(q.items.join('\n'))}</textarea></label></div>`;
 if(q.type==='open')body=`<div><label><span class="lbl">What counts as correct (shown when you reveal)</span><textarea rows="3" data-f="${p}.model">${esc(q.model)}</textarea></label></div>`;
 if(T2[q.type])body=T2[q.type].edit(q,p);
 const canClues=['choice','typed','number','order','open','match'].includes(q.type),canReveal=q.image&&['choice','typed','number','open'].includes(q.type);
 const extra=(canClues||canReveal)?`<details class="more"${q.clues||q.revealImg?' open':''}><summary>More options${q.clues?' · jigsaw clues':''}${q.revealImg?' · uncover picture':''}</summary>
  ${canReveal?`<label class="chk"><input type="checkbox" data-f="${p}.revealImg" ${q.revealImg?'checked':''}><span>Uncover the picture gradually while the timer runs (earlier answers score more)</span></label>`:''}
  ${canClues?`<label><span class="lbl">Jigsaw clues — one per line. In team games each member gets a different clue on their phone; the team has to share them.</span><textarea rows="3" data-lines="${p}.clues">${esc((q.clues||[]).join('\n'))}</textarea></label>`:''}</details>`:'';
 return`<div class="qe"><div class="qh"><span class="n">${qi+1}</span><select data-type="${p}" aria-label="Question type">${TGROUPS.map(([g,ks])=>`<optgroup label="${g}">${ks.map(k=>`<option value="${k}"${q.type===k?' selected':''}>${TYPES[k]}</option>`).join('')}</optgroup>`).join('')}</select><span class="sp"></span>
 <button class="ghost" data-act="emoveq" data-i="${qi}" data-d="-1" ${qi?'':'disabled'} title="Up">↑</button><button class="ghost" data-act="emoveq" data-i="${qi}" data-d="1" ${qi<r.qs.length-1?'':'disabled'} title="Down">↓</button><button class="ghost" data-act="edupq" data-i="${qi}">Duplicate</button><button class="ghost" data-act="ecopyto" data-i="${qi}" title="Copy this question into another quiz or round">Copy to…</button><button class="danger" data-act="edelq" data-i="${qi}">Delete</button></div>
 <div class="cg"><div><label><span class="lbl">Question</span><textarea rows="3" data-f="${p}.q">${esc(q.q)}</textarea></label>
 <div class="media">${q.image?`<img src="${esc(q.image)}" alt=""><button class="ghost" data-act="ermimg" data-q="${p}">Remove picture</button>`:`<span class="fbtn"><button tabindex="-1" class="ghost${q.needImg?' need':''}">🖼 Picture${q.needImg?' (missing)':''}</button><input type="file" accept="image/*" data-img="${p}"></span><input class="imglink" data-imglink="${p}" placeholder="…or paste a picture link (https://…)" autocomplete="off">`}
 ${q.audio?`<audio controls src="${esc(q.audio)}"></audio><label class="chk" style="margin:0"><input type="checkbox" data-f="${p}.autoplay" ${q.autoplay?'checked':''}>Play automatically</label><button class="ghost" data-act="ermaud" data-q="${p}">Remove audio</button>`:`<span class="fbtn"><button tabindex="-1" class="ghost">♪ Audio clip</button><input type="file" accept="audio/*" data-aud="${p}"></span>`}</div>
 ${songEd(q,p)}
 ${q.audio||q.image?`<p class="small" style="margin:6px 0 0">${q.type==='hotspot'?'The picture is shown on the big screen and, smaller, on phones.':'Pictures and audio play only on the big screen.'}</p>`:''}</div>${body}</div>${extra}
 <div class="qf"><label><span class="lbl">Timer (s)</span><input type="number" min="0" data-f="${p}.time" value="${q.time||''}" placeholder="${r.timer}"></label><label><span class="lbl">Points</span><input type="number" min="0" step="100" data-f="${p}.points" value="${q.points||''}" placeholder="1000"></label><label style="flex:4"><span class="lbl">Teacher note (shown with the answer, optional)</span><input data-f="${p}.note" value="${esc(q.note||'')}"></label></div>
 ${warn?`<p class="warnl">⚠ ${warn}</p>`:''}</div>`}
function quizIssues(z){const out=[];z.rounds.forEach((r,ri)=>r.qs.forEach((q,qi)=>{const w=qWarn(q);if(w&&!/^Long options/.test(w))out.push({ri,qi,w})}));return out}
const issueText=(z,L)=>L.slice(0,4).map(x=>`${UI==='de'?'Runde':'Round'} ${x.ri+1} · ${UI==='de'?'Frage':'Question'} ${x.qi+1}: ${trS(x.w,UI)}`).join('\n')+(L.length>4?`\n+ ${L.length-4} …`:'');
function qWarn(q){if(!q.q.trim()&&!q.image&&!q.audio&&!q.song&&!String(q.text||'').trim())return'The question is empty.';if(q.song&&!q.song.preview)return'Choose the song (search under the question).';if(q.revealImg&&!q.image)return'Add the picture (it is uncovered gradually).';if(q.needImg&&!q.image)return'Picture missing — add it here or drop several pictures onto the editor at once.';
 if(T2[q.type]&&T2[q.type].warn){const w=T2[q.type].warn(q);if(w)return w}
 if(q.type==='choice'){if(q.options.some(o=>!o.x.trim()&&!o.img))return'An option is empty.';if(q.options.some(o=>o.x.length>90))return'Long options are hard to read on phones — keep them short.'}
 if(q.type==='typed'&&!q.answers.length)return'Add at least one accepted answer.';
 if(q.type==='order'&&q.items.filter(x=>x.trim()).length<2)return'Add at least two items.';
 return''}
function setPath(o,path,v){const ks=path.split('.');let x=o;for(let i=0;i<ks.length-1;i++)x=x[ks[i]];x[ks[ks.length-1]]=v}
function getPath(o,path){return path.split('.').reduce((x,k)=>x?.[k],o)}
function cleanQuiz(d){const q=normQuiz(d);q.rounds.forEach(r=>r.qs.forEach(x=>{if(x.type==='order')x.items=x.items.map(s=>s.trim()).filter(Boolean)}));return q}

/* =================== GAME SETUP =================== */
function openSetup(q,demo=false){const last=lsGet('ql-setup',{});const lang=q.lang;
 SU={demo,pace:last.pace||'q',bots:last.bots||8,quiz:clone(q),mode:last.mode||'teams',nteams:last.nteams||4,names:last.names||[],icons:last.icons||ICON_KEYS.slice(0,6),assign:last.assign||'choose',selfname:last.selfname,bonus:last.bonus??true,sound:last.sound??true,music:last.music??true,auto:last.auto??true,phoneQ:q.phoneQ,intro:last.intro??true,mixA:last.mixA??true,autonext:last.autonext??true,autoreveal:!!last.autoreveal,calm:!!last.calm,jokers:!!last.jokers,xtime:!!last.xtime,cls:CLS.get(last.cls)?last.cls:''};
 view='setup';render()}
/* new answer order for every game; 2-option questions (true/false) keep theirs */
function mixAnswers(quiz){for(const r of quiz.rounds)for(const q of r.qs){if(q.type!=='choice'||!q.options||q.options.length<3)continue;
 const idx=q.options.map((_,i)=>i);for(let i=idx.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[idx[i],idx[j]]=[idx[j],idx[i]]}
 q.options=idx.map(i=>q.options[i]);q.correct=q.correct.map(c=>idx.indexOf(c)).sort((a,b)=>a-b)}}
function teamNames(lang){return lang==='de'?['Team Rot','Team Blau','Team Gelb','Team Grün','Team Pink','Team Lila']:['Team Red','Team Blue','Team Yellow','Team Green','Team Pink','Team Purple']}
function setupHTML(){const s=SU,dn=teamNames(s.quiz.lang);const n=s.quiz.rounds.reduce((a,r)=>a+r.qs.length,0);
 const modes=[['solo','Solo','Everyone plays for themselves.'],['teams','Teams — own devices','Each student answers on their own phone; the team score is the average per member, plus a bonus when the whole team is right.'],['device','Teams — one device per team','Each team shares one phone, tablet or laptop and answers together.']];
 return`<main class="wrap"><div class="hero"><div><p class="small" style="margin:0 0 4px">${s.demo?'Demo — simulated students, no server needed':'Ready to play'}</p><h1 style="margin:0;font-size:clamp(30px,4vw,46px);line-height:1.05;font-weight:800;letter-spacing:-.02em">${esc(s.quiz.title)}</h1><div class="row" style="margin-top:10px;gap:6px">${s.quiz.rounds.filter(r=>r.qs.length).map((r,ri)=>`<span class="chip" style="background:${rColor(r,s.quiz.rounds.indexOf(r))};color:#fff;padding:4px 12px;font-size:13px">${esc(r.name||'Round '+(ri+1))} · ${r.qs.length}</span>`).join('')}</div></div></div>
 <div class="cards"><section class="card"><h2>Class list</h2><p class="small" style="margin:-6px 0 10px">Students tap their name instead of typing it — sharing a device, they tap several names. Results get one row per name.</p><div class="row"><select data-sucls="1" style="flex:1;max-width:320px"><option value="">No list — students type a name</option>${CLS.all().map(c=>`<option value="${esc(c.id)}"${SU.cls===c.id?' selected':''}>${esc(c.name)} (${c.names.length})</option>`).join('')}</select><button class="ghost" data-act="clopen">Manage lists…</button></div></section>
 <section class="card"><h2>Game mode</h2><div class="modes">${modes.map(([k,a,b])=>`<button class="mode${s.mode===k?' on':''}" data-act="sumode" data-k="${k}"><span class="rd"></span><span><b>${a}</b><span>${b}</span></span></button>`).join('')}</div></section>
 ${s.mode!=='solo'?`<section class="card"><h2>Teams</h2><p class="small" style="margin:-6px 0 12px">Click an icon to change it.</p>${Array.from({length:s.nteams},(_,i)=>`<div class="team"><button class="av" style="--c:${COLORS[i]}" data-act="suicon" data-i="${i}" aria-label="Change icon">${ico(s.icons[i]||ICON_KEYS[i])}</button><input data-tn="${i}" maxlength="24" value="${esc(s.names[i]||dn[i])}" aria-label="Team ${i+1}"><button class="ghost" style="padding:0;min-height:40px" data-act="surmteam" ${s.nteams>2?'':'disabled'} aria-label="Remove team">✕</button></div>`).join('')}
  <button class="ghost" data-act="suaddteam" ${s.nteams>=6?'disabled':''}>+ Team</button>
  ${s.mode==='teams'?`<span class="lbl">Who decides the teams?</span><select data-su="assign"><option value="choose"${s.assign==='choose'?' selected':''}>Students choose their team when joining</option><option value="random"${s.assign==='random'?' selected':''}>Random and balanced (you can still move players)</option></select>`:''}</section>`:''}
 <section class="card"><h2>Options</h2>
 ${s.mode!=='solo'?`<label class="chk"><input type="checkbox" data-su="selfname" ${(s.selfname??true)?'checked':''}><span>Teams choose their own name and symbol${s.mode==='teams'?' (any member can change it in the lobby)':''}</span></label>`:''}
 ${s.mode==='teams'?`<label class="chk"><input type="checkbox" data-su="bonus" ${s.bonus?'checked':''}><span>Full-team bonus (+20 %) when every member is right</span></label>`:''}
 <label class="chk"><input type="checkbox" data-su="phoneQ" ${s.phoneQ?'checked':''}><span>Show the question on phones too</span></label>
 <span class="lbl">Scoreboard</span><select data-su="pace" style="margin-bottom:6px"><option value="q"${s.pace!=='round'?' selected':''}>After every question</option><option value="round"${s.pace==='round'?' selected':''}>Only at the end of each round (faster)</option></select>
 <label class="chk"><input type="checkbox" data-su="auto" ${s.auto?'checked':''}><span>Close a question as soon as everyone has answered</span></label>
 <label class="chk"><input type="checkbox" data-su="mixA" ${s.mixA?'checked':''}><span>Shuffle the answers (new order every game; true/false stays as it is)</span></label>
 <label class="chk"><input type="checkbox" data-su="autonext" ${s.autonext?'checked':''}><span>Move on automatically after title cards and standings (about 6 s — click the countdown to pause)</span></label>
 <label class="chk"><input type="checkbox" data-su="autoreveal" ${s.autoreveal?'checked':''}><span>Also move on 10 s after each answer is revealed (for fast rounds without discussion)</span></label>
 <label class="chk"><input type="checkbox" data-su="xtime" ${s.xtime?'checked':''}><span>Extra time — all timers × 1.5 for this game (the quiz itself stays unchanged)</span></label>
 <label class="chk"><input type="checkbox" data-su="jokers" ${s.jokers?'checked':''}><span>Jokers — every ${s.mode==='solo'?'player':'team'} may use 50:50 and Double points once per game</span></label>
 <label class="chk"><input type="checkbox" data-su="calm" ${s.calm?'checked':''}><span>Calm screen — no moving background, ripples or confetti</span></label>
 <label class="chk"><input type="checkbox" data-su="intro" ${s.intro?'checked':''}><span>Title cards for the game and each round</span></label>
 <label class="chk"><input type="checkbox" data-su="sound" ${s.sound?'checked':''}><span>Sounds</span></label>
 ${s.demo?`<label><span class="lbl">Simulated students</span><input type="number" min="0" max="30" data-su="bots" value="${s.bots}"></label><p class="small">You can also play along in the phone preview.</p>`:''}
 <label class="chk"><input type="checkbox" data-su="music" ${s.music?'checked':''}><span>Background music (lobby, questions, podium)</span></label></section></div>
 <div class="startbar"><button class="pri" data-act="openlobby">${s.demo?'Start the demo ▸':'Open the lobby ▸'}</button><button class="ghost" data-act="tolib">Back</button>${CFG.server||s.demo?'':`<span style="color:#C2303C;font-weight:600">Set the game server address in Settings first.</span>`}</div></main>`}

/* =================== GAME ENGINE =================== */
let ws=null,netOK=false,retry=0,saveT=null;
const persist=()=>{clearTimeout(saveT);saveT=setTimeout(()=>{if(G)IDB.set('game',G).catch(()=>{})},250)};
function steps(){const out=[];G.quiz.rounds.forEach((r,ri)=>{if(!r.qs.length)return;out.push({k:'round',ri});r.qs.forEach((q,qi)=>out.push({k:'q',ri,qi}))});out.push({k:'hard'});out.push({k:'end'});return out}
const curStep=()=>G.steps[G.pos];
const qidOf=(ri,qi)=>G.quiz.rounds[ri].qs[qi].id+'@'+ri+'.'+qi;
function curQ(){const s=curStep();if(!s||s.k!=='q')return null;return{q:G.quiz.rounds[s.ri].qs[s.qi],r:G.quiz.rounds[s.ri],ri:s.ri,qi:s.qi,qid:qidOf(s.ri,s.qi)}}

function noServer(){modal=`<div class="mbg"><div class="mod"><h3>${CFG.server?'The game server can’t be reached':'No game server set'}</h3><p>A live game needs your Cloudflare game server (Settings). Inside Claude’s page viewer only the <b>Demo</b> works — it runs without a server, with simulated students and a phone preview.</p><div class="row"><button class="pri" data-act="todemo">Start the demo instead</button><button class="ghost" data-act="settings">Settings</button><button class="ghost" data-act="mclose">Close</button></div></div></div>`;render()}
async function startGame(){const s=SU;
 if(!CFG.server&&!s.demo){noServer();return}
 lsSet('ql-setup',{xtime:s.xtime,jokers:s.jokers,cls:s.cls,calm:s.calm,autonext:s.autonext,autoreveal:s.autoreveal,mixA:s.mixA,selfname:s.selfname,pace:s.pace,bots:s.bots,music:s.music,mode:s.mode,nteams:s.nteams,names:s.names,icons:s.icons,assign:s.assign,bonus:s.bonus,sound:s.sound,auto:s.auto,intro:s.intro});
 let room;if(s.demo)room={pin:'000000',key:'demo'};else try{const r=await fetch(CFG.server.replace(/\/$/,'')+'/api/room',{method:'POST',headers:{'X-Staff-Code':CFG.staff||''}});if(r.status===401){staffModal(true);return}if(!r.ok)throw 0;room=await r.json()}catch(e){noServer();return}
 const dn=teamNames(s.quiz.lang);
 G={xtime:!!s.xtime,jokers:!!s.jokers,jok:{},roster:s.cls&&CLS.get(s.cls)?CLS.get(s.cls).names.slice():null,calm:!!s.calm,autonext:!!s.autonext,autoreveal:!!s.autoreveal,started:Date.now(),demo:!!s.demo,bots:s.bots,phone:!!s.demo,quiz:s.quiz,pin:room.pin,key:room.key,server:(CFG.server||location.origin).replace(/\/$/,''),mode:s.mode,assign:s.mode==='teams'?s.assign:'choose',selfname:s.mode!=='solo'&&(s.selfname??true),bonus:s.mode==='teams'&&s.bonus,sound:s.sound,music:s.music,pace:s.pace,auto:s.auto,phoneQ:s.phoneQ,intro:s.intro,
  teams:s.mode==='solo'?[]:Array.from({length:s.nteams},(_,i)=>({id:i,name:(s.names[i]||dn[i]).trim()||dn[i],color:COLORS[i],icon:s.icons[i]||ICON_KEYS[i],adj:0})),
  players:{},phase:'lobby',pos:-1,sub:null,ans:{},acc:{},shuf:{},mem:{},done:{},timer:{total:0,left:0,run:false},padj:{}};
 if(s.mixA)mixAnswers(G.quiz);G.steps=steps();view='game';SL=G.quiz.lang;persist();setTimeout(()=>musicPlay('lobby'),400);if(G.demo){DEMO.start(G.bots)}connect();if(G.demo)DEMO.spawnBots();render()}

function connect(){if(!G)return;try{ws?.close()}catch(e){}
 if(G.demo){if(!DEMO.core){roomGone();return}ws={readyState:1,send:x=>DEMO.hostSend(x),close(){}};netOK=true;retry=0;setTimeout(()=>{DEMO.core&&DEMO.core.hostConnected();pushLobby();pushView();updNet()},20);return}
 const u=new URL(G.server+'/ws');u.protocol=u.protocol==='https:'?'wss:':'ws:';u.searchParams.set('pin',G.pin);u.searchParams.set('role','host');u.searchParams.set('key',G.key);
 const w=ws=new WebSocket(u);
 w.onopen=()=>{netOK=true;retry=0;pushLobby();pushView();updNet()};
 w.onmessage=e=>{if(e.data==='pong')return;let m;try{m=JSON.parse(e.data)}catch(x){return}onNet(m)};
 w.onclose=e=>{if(w!==ws)return;netOK=false;updNet();if(!G)return;if(e.code===4004||e.code===4003){roomGone();return}if(e.code===4000)return;setTimeout(()=>{if(G&&ws===w)connect()},Math.min(8000,500*2**retry++))};
}
setInterval(()=>{if(ws&&ws.readyState===1)ws.send('ping')},25000);
function roomGone(){toast('The game room no longer exists on the server.');modal=`<div class="mbg"><div class="mod"><h3>The game room has closed</h3><p>The server no longer has PIN ${esc(G?.pin)} (rooms close after 14 hours). You can still see the scores, but students can’t answer any more.</p><div class="row"><button data-act="mclose">OK</button></div></div></div>`;render()}
function updNet(){const el=$('#net');if(el){el.className='chip net'+(netOK?'':' bad');el.textContent=netOK?'● online':'● reconnecting…'}}
const sendNet=m=>{if(ws&&ws.readyState===1)ws.send(JSON.stringify(m))};
function onNet(m){if(!G)return;
 if(m.t==='err'){if(m.code==='noroom'||m.code==='badkey')roomGone();return}
 if(m.t==='teamname'){if(G.phase!=='lobby'||!G.selfname)return;const t=G.teams.find(x=>x.id===m.team);if(!t)return;t.orig=t.orig||{name:t.name,icon:t.icon};const nm=String(m.name||'').replace(/\s+/g,' ').trim().slice(0,22);if(nm.length>=2)t.name=nm;if(ICONS[m.icon])t.icon=m.icon;persist();sendNet({t:'lobby',lobby:lobbyInfo()});sfx('pop');render();return}
 if(m.t==='sync'||m.t==='players'){const old=G.players;G.players={};for(const p of m.players){G.players[p.pid]={...(old[p.pid]||{}),name:p.name,team:p.team,on:p.on,...(p.ros?{ros:p.ros}:{})}}
  if(m.t==='sync'&&m.q&&m.q.qid){const c=curQ();if(c&&c.qid===m.q.qid){G.ans[c.qid]={...(G.ans[c.qid]||{}),...m.ans}}}
  if(G.roster&&G.phase==='lobby')pushLobby();
  autoAssign();persist();if(m.t==='players'&&G.phase==='lobby'&&Object.keys(G.players).length>Object.keys(old).length)sfx('join');if(G.phase==='lobby'||G.sub==='open')softRender();checkAll();return}
 if(m.t==='joker'){useJoker(m);return}
 if(m.t==='answer'&&typeof m.qid==='string'&&m.qid.endsWith('#rate')){recordRate(m.pid,m.a);return}
 if(m.t==='answer'){const c=curQ();if(!c)return;if(G.vote&&m.qid===G.vote.key){(G.ans[m.qid]=G.ans[m.qid]||{})[m.pid]={a:m.a,ms:m.ms};persist();sfx('pop');render();return}if(G.sub==='wager'&&m.qid===c.qid+'#w'){(G.ans[m.qid]=G.ans[m.qid]||{})[m.pid]={a:m.a,ms:m.ms};persist();sfx('pop');render();return}
 if(c.qid!==m.qid)return;if(ansMode(c)!=='once')pushSoon();(G.ans[m.qid]=G.ans[m.qid]||{})[m.pid]={a:m.a,ms:m.ms};persist();
 if(T2[c.q.type]?.onAns){if(G.sub==='open')T2[c.q.type].onAns(c,m.pid,m.a,m.ms);return}
 if(isBuzz(c)){const first=buzzQueue(c.qid).length===1;if(first){if(G.timer.run){stopTimer();syncTimer()}sfx('vote')}else sfx('pop');pushSoon();render();return}
 softRender(m.pid);sfx('pop');checkAll()}}
function autoAssign(){if(G.mode!=='teams'||G.assign!=='random')return;for(const [pid,p] of Object.entries(G.players)){if(p.team==null){const t=smallestTeam();p.team=t;sendNet({t:'setTeam',pid,team:t})}}}
function smallestTeam(){const c=G.teams.map(t=>({id:t.id,n:Object.values(G.players).filter(p=>p.team===t.id).length}));c.sort((a,b)=>a.n-b.n||Math.random()-.5);return c[0].id}
function shuffleTeams(){const ps=Object.keys(G.players).sort(()=>Math.random()-.5);ps.forEach((pid,i)=>{const t=G.teams[i%G.teams.length].id;G.players[pid].team=t;sendNet({t:'setTeam',pid,team:t})});persist();render()}
function lobbyInfo(){return{mode:G.mode,teams:G.teams.map(t=>({id:t.id,name:t.name,color:t.color,icon:t.icon})),choose:G.mode==='device'||G.assign==='choose',self:!!G.selfname,icons:G.selfname?ICON_KEYS:undefined,lang:G.quiz.lang,title:G.quiz.title,phase:G.phase==='lobby'?'lobby':'game',...(G.roster?{roster:G.roster,rtaken:[...new Set(Object.values(G.players).flatMap(p=>p.ros||[]))]}:{})}}
function pushLobby(){sendNet({t:'lobby',lobby:lobbyInfo()})}

/* --- grading --- */
const norm=s=>String(s??'').normalize('NFC').toLowerCase().replace(/[’‘`´]/g,"'").replace(/[“”„«»"]/g,'').replace(/[.,!?;:()\[\]{}]/g,' ').replace(/\s+/g,' ').trim();
const deacc=s=>s.normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/ß/g,'ss');
function lev(a,b){if(a===b)return 0;const m=a.length,n=b.length;if(!m)return n;if(!n)return m;let p=Array.from({length:n+1},(_,i)=>i);for(let i=1;i<=m;i++){const c=[i];for(let j=1;j<=n;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=c}return p[n]}
/* keyword partial credit: share of the reference's key words found in the answer */
const STOPW=new Set('a an the and or of to in on at for with by from his her their its is are was were be been it this that as into than then but not no he she they we you my your our ein eine einer eines einem einen der die das den dem des und oder zu im am an auf fur mit von aus ist sind war waren sein seine ihr ihre es sie er wir ich du nicht kein keine als wie auch'.split(' '));
function kw(t){return[...new Set(deacc(norm(t)).replace(/'s\b/g,'').split(/[^a-z0-9]+/).filter(w=>w.length>=3&&!STOPW.has(w)))]}
const wsame=(a,b)=>a===b||(a.length>=4&&b.length>=4&&(a+'s'===b||b+'s'===a||a+'es'===b||b+'es'===a))||(a.length>=6&&b.length>=6&&(a.slice(0,6)===b.slice(0,6)||lev(a,b)<=1));
function kwRatio(ans,refs){const A=kw(ans);if(!A.length)return 0;let best=0;for(const r of refs){const R=kw(r);if(!R.length)continue;const hit=R.filter(w=>A.some(x=>wsame(x,w))).length;best=Math.max(best,Math.min(1,hit/Math.min(R.length,3)))}return best}
const partF=r=>Math.min(.7,Math.round((.2+.5*r)*20)/20);
const refsOf=q=>q.type==='typed'?q.answers:[q.model||'',...String(q.model||'').split(/[\/;|—–\n]|,|\bor\b|\boder\b/)].map(x=>x.trim()).filter(Boolean);
const accF=v=>v===true?1:v===false?0:+v||0;
function typedAuto(q,a){const n=norm(a);if(!n)return{f:0};if(q.answers.some(x=>norm(x)===n))return{f:1};
 if(!q.strict){const d=deacc(n);for(const x of q.answers){const y=deacc(norm(x));const lim=y.length>=10?2:y.length>=5?1:0;if(d===y||lev(d,y)<=lim)return{f:1,typo:true}}}return{f:0}}
function grade(q,a,acc,pid){if(a==null)return{f:null};
 if(T2[q.type]&&T2[q.type].grade)return T2[q.type].grade(q,a,acc,gradingKey,pid);
 switch(q.type){
  case 'choice':{const sel=Array.isArray(a)?a.map(Number):[+a];if(q.correct.length===1&&!Array.isArray(a))return{f:sel[0]===q.correct[0]?1:0};
   const good=sel.filter(i=>q.correct.includes(i)).length,bad=sel.length-good;return{f:Math.max(0,(good-bad)/q.correct.length)}}
  case 'typed':{const k=norm(a);if(acc&&k in acc)return{f:accF(acc[k]),manual:true};const g=typedAuto(q,a);if(g.f>=1||q.strict)return g;const r=kwRatio(a,refsOf(q));return r>0?{f:partF(r),auto:true}:g}
  case 'open':{const k=norm(a);if(acc&&k in acc)return{f:accF(acc[k]),manual:true};const r=kwRatio(a,refsOf(q));return{f:r>=.99?1:r>0?partF(r):0,auto:true}}
  case 'number':{const v=+a;if(!Number.isFinite(v))return{f:0};const d=Math.abs(v-q.answer);if(d<=q.tol+1e-9)return{f:1};if(q.range>q.tol&&d<q.range)return{f:Math.round((1-(d-q.tol)/(q.range-q.tol))*20)/20};return{f:0}}
  case 'order':{if(!Array.isArray(a))return{f:0};const ord=G.shuf[curKeyFor(q)]||null;const n=q.items.length;let ok=0;a.forEach((x,i)=>{const orig=ord?ord[x]:x;if(orig===i)ok++});return{f:ok===n?1:Math.round(ok/n*20)/20*0.8}}
 }return{f:0}}
let gradingKey=null;const curKeyFor=()=>gradingKey;
function qTime(c){const t=c.q.time||c.r.timer||0;return t&&G&&G.xtime?Math.round(t*1.5/5)*5:t}
const isConsensus=(q,r)=>r.style==='consensus'&&G.mode==='teams'&&q.type==='choice'&&q.correct.length===1;
const isBuzz=c=>c&&c.r.style==='buzzer';const isWager=c=>c&&c.r.style==='wager';
const entKey=pid=>G.mode==='solo'?'p'+pid:'t'+teamOf(pid);
function buzzQueue(qid){const a=G.ans[qid]||{};const seen=new Set();return Object.entries(a).sort((x,y)=>x[1].ms-y[1].ms).map(([pid,x])=>({pid,ent:entKey(pid),ms:x.ms})).filter(e=>{if(seen.has(e.ent)||e.ent==='tnull')return false;seen.add(e.ent);return true})}
function buzzCur(qid){const acc=G.acc[qid]||{};const q=buzzQueue(qid);if(q.some(e=>acc['b:'+e.ent]===true))return null;return q.find(e=>acc['b:'+e.ent]===undefined)||null}
function entName(pid){const p=G.players[pid];if(!p)return'?';if(G.mode==='solo')return p.name;const t=G.teams.find(x=>x.id===p.team);return G.mode==='device'&&t?t.name:(p.name+(t?' · '+t.name:''))}
/* betting: at most half of your points, but always at least WAGER_MIN — and a wrong answer never costs more than half of what you had */
const WAGER_MIN=100;
function startWager(){const c=curQ();G.sub='wager';
 if(G.mode==='teams'){const mem={};for(const [pid,p] of Object.entries(G.players)){if(p.team!=null)(mem[p.team]=mem[p.team]||[]).push(pid)}G.mem[c.qid]=mem}
 const {pt,tt}=totals();const cap={},have={};const capOf=v=>Math.max(WAGER_MIN,Math.floor(Math.max(0,v)/2/10)*10);
 for(const pid of Object.keys(G.players)){have['p'+pid]=Math.max(0,pt[pid]||0);cap['p'+pid]=capOf(pt[pid]||0)}for(const t of G.teams){have['t'+t.id]=Math.max(0,tt[t.id]||0);cap['t'+t.id]=capOf(tt[t.id]||0)}
 G.wcap=G.wcap||{};G.wcap[c.qid]=cap;G.whave=G.whave||{};G.whave[c.qid]=have;G.ans[c.qid+'#w']={};sfx('vote')}
function wagerResult(q,qid,acc,ans,pp,tp){const bets=G.ans[qid+'#w']||{},cap=(G.wcap||{})[qid]||{},have=(G.whave||{})[qid]||{};const lim=(pts,k)=>pts<0?-Math.min(-pts,Math.floor((have[k]??1e9)/2/10)*10):pts;
 const fOf=pid=>{const x=ans[pid];if(!x)return 0;return Math.min(1,grade(q,x.a,acc,pid).f||0)};const bOf=pid=>Math.max(0,Math.round(+((bets[pid]||{}).a)||0));
 if(G.mode==='teams'){for(const t of G.teams){const ids=membersOf(qid,t.id);if(!ids.length)continue;const placed=ids.filter(id=>bets[id]);const avg=placed.length?placed.reduce((a,id)=>a+bOf(id),0)/placed.length:0;
   const bet=Math.min(cap['t'+t.id]??0,Math.round(avg/10)*10);const f=ids.reduce((a,id)=>a+fOf(id),0)/ids.length;const pts=lim(Math.round(bet*(2*f-1)/10)*10,'t'+t.id);tp[t.id]={pts,bet};for(const id of ids)pp[id]={f:ans[id]?fOf(id):null,pts}}}
 else for(const pid of Object.keys(G.players)){const bet=Math.min(cap[entKey(pid)]??0,bOf(pid));const f=fOf(pid);const pts=lim(Math.round(bet*(2*f-1)/10)*10,entKey(pid));pp[pid]={f:ans[pid]?f:null,pts,bet};if(G.mode==='device'&&teamOf(pid)!=null)tp[teamOf(pid)]={pts,bet}}}
function ansMode(c){if(isConsensus(c.q,c.r))return'revise';const t=T2[c.q.type];return t&&t.mode?t.mode(c.q):'once'}
function consensusScore(q,qid,base,ans,pp,tp){for(const t of G.teams){const ids=membersOf(qid,t.id);if(!ids.length)continue;const votes=ids.map(id=>ans[id]?.a);const cnt={};votes.forEach(v=>{if(v!=null)cnt[v]=(cnt[v]||0)+1});
  const right=cnt[q.correct[0]]||0;const all=right===ids.length;const f=all?1:right*2>ids.length?.5:0;const bonus=all&&ids.length>1&&G.bonus;const pts=Math.round(base*f/10)*10+(bonus?Math.round(base*.2/10)*10:0);
  tp[t.id]={pts,bonus,agree:all};for(const id of ids)pp[id]={f:ans[id]?(ans[id].a===q.correct[0]?1:0):null,pts}}}
function startVote(){const c=curQ();G.vote={qid:c.qid,key:c.qid+'#v',open:true};G.ans[G.vote.key]={};sfx('vote');persist();pushView();render()}
function endVote(){if(!G.vote)return;G.vote.open=false;sfx('reveal');persist();pushView();render()}
function result(qid){const R=result0(qid);const J=G.jok&&G.jok[qid];if(!J)return R;const {pp,tp}=R;
 for(const [ent,ks] of Object.entries(J)){if(!ks.x2)continue;
  if(ent[0]==='p'){const pid=ent.slice(1);if(pp[pid]&&pp[pid].pts>0){pp[pid]={...pp[pid],pts:pp[pid].pts*2,x2:1}}}
  else{const tid=Number(ent.slice(1));if(tp[tid]&&tp[tid].pts>0)tp[tid]={...tp[tid],pts:tp[tid].pts*2,x2:1};for(const pid of Object.keys(pp))if(entKey(pid)===ent&&pp[pid].pts>0)pp[pid]={...pp[pid],pts:pp[pid].pts*2,x2:1}}}
 return{pp,tp}}
function result0(qid){// compute per-player and per-team points for one question
 const pos=qid.slice(qid.lastIndexOf('@')+1);const [ri,qi]=pos.split('.').map(Number);const r=G.quiz.rounds[ri],q=r.qs[qi];gradingKey=qid;
 const base=q.points||1000,mult=r.style==='double'?2:1,t2=T2[q.type]||{},speed=r.style!=='think'&&r.style!=='consensus'&&q.type!=='open'&&!t2.noSpeed,T=(qTime({q,r})||30)*1000;
 const ans=G.ans[qid]||{},acc=G.acc[qid]||{},pp={},tp={};
 if(t2.noPoints){gradingKey=null;return{pp,tp}}
 if(t2.score){t2.score({q,r,qid},base,mult,acc,pp,tp);gradingKey=null;return{pp,tp}}
 if(isConsensus(q,r)){consensusScore(q,qid,base,ans,pp,tp);gradingKey=null;return{pp,tp}}
 if(r.style==='buzzer'){for(const e of buzzQueue(qid)){const ok=acc['b:'+e.ent];if(ok===true){const pts=base*mult;pp[e.pid]={f:1,pts};if(G.mode!=='solo'&&teamOf(e.pid)!=null)tp[teamOf(e.pid)]={pts}}else if(ok===false)pp[e.pid]={f:0,pts:0}}gradingKey=null;return{pp,tp}}
 if(r.style==='wager'){wagerResult(q,qid,acc,ans,pp,tp);gradingKey=null;return{pp,tp}}
 for(const [pid,x] of Object.entries(ans)){const g=grade(q,x.a,acc,pid);const f=g.f??0;const sp=speed?1-0.5*Math.min(1,x.ms/T):1;pp[pid]={f,pts:Math.round(base*mult*f*sp/10)*10,typo:g.typo}}
 if(G.mode==='device'){for(const [pid,x] of Object.entries(pp)){const p=G.players[pid];if(p&&p.team!=null)tp[p.team]={pts:x.pts}}}
 if(G.mode==='teams'){const mem=G.mem[qid]||{};for(const t of G.teams){const ids=mem[t.id]||[];if(!ids.length)continue;const sum=ids.reduce((a,id)=>a+(pp[id]?.pts||0),0);let pts=Math.round(sum/ids.length/10)*10;if(q.type==='sketch'||q.type==='argue')pts=Math.max(0,...ids.map(id=>pp[id]?.pts||0));const all=ids.length>=2&&ids.every(id=>(pp[id]?.f||0)>=1);const bonus=all&&G.bonus?Math.round(base*mult*.2/10)*10:0;tp[t.id]={pts:pts+bonus,bonus:!!bonus,n:ids.length}}}
 gradingKey=null;return{pp,tp}}
function totals(exclude){const pt={},tt={};for(const qid of Object.keys(G.done)){if(qid===exclude)continue;const {pp,tp}=result(qid);for(const [k,v] of Object.entries(pp))pt[k]=(pt[k]||0)+v.pts;for(const [k,v] of Object.entries(tp))tt[k]=(tt[k]||0)+v.pts}
 for(const [k,v] of Object.entries(G.padj))pt[k]=(pt[k]||0)+v;for(const t of G.teams)tt[t.id]=(tt[t.id]||0)+(t.adj||0);return{pt,tt}}
function ranking(){const {pt,tt}=totals();
 if(G.mode==='solo'){return Object.entries(G.players).map(([pid,p])=>({id:pid,name:p.name,color:'#d4ff3a',score:pt[pid]||0})).sort((a,b)=>b.score-a.score)}
 const used=new Set(Object.values(G.players).map(p=>p.team));return G.teams.filter(t=>used.has(t.id)||tt[t.id]).map(t=>({id:t.id,name:t.name,color:t.color,score:tt[t.id]||0})).sort((a,b)=>b.score-a.score)}
const placeOf=(rk,id)=>{const x=rk.find(r=>r.id===id);return x?1+rk.filter(r=>r.score>x.score).length:null};

/* --- flow --- */
function expected(){return Object.values(G.players).filter(p=>p.on&&(G.mode==='solo'||p.team!=null)).length}
function checkAll(){if(!G||G.sub!=='open'||!G.auto)return;const c=curQ();if(isBuzz(c))return;if(ansMode(c)!=='once'||T2[c.q.type]?.noAnswers)return;const n=Object.keys(G.ans[c.qid]||{}).length,e=expected();if(e>0&&n>=e)closeQ()}
function go(pos){G.pos=pos;const s=curStep();G.sub=null;stopTimer();stopAudio();musicStop();
 if(!s){return}
 if(G.phase==='lobby'){G.phase='game';pushLobby()}
 if(s.k==='round'&&!G.intro)return go(pos+1);
 if(s.k==='q'){if(isWager(curQ()))startWager();else openQ()}
 if(s.k==='hard'&&!hardList().length)return go(pos+1);
 if(s.k==='hard')sfx('reveal');
 if(s.k==='end'){G.phase='end';sfx('win');recordPlay();setTimeout(()=>FX.confetti(120),900);setTimeout(()=>{if(G&&G.phase==='end')musicPlay('endmusic')},5200)}
 if(s.k==='round')sfx('round');
 persist();pushView();render()}
function openQ(){const c=curQ();G.sub='open';
 if(c.q.type==='order'&&!G.shuf[c.qid]){const idx=c.q.items.map((_,i)=>i);do{idx.sort(()=>Math.random()-.5)}while(idx.length>2&&idx.every((x,i)=>x===i));G.shuf[c.qid]=idx}
 if(G.mode==='teams'){const mem={};for(const [pid,p] of Object.entries(G.players)){if(p.team!=null)(mem[p.team]=mem[p.team]||[]).push(pid)}G.mem[c.qid]=mem}
 if(T2[c.q.type]&&T2[c.q.type].open)T2[c.q.type].open(c);
 G.ans[c.qid]=G.ans[c.qid]||{};startTimer(qTime(c));if(!c.q.audio&&!c.q.song)musicStart();
 if(c.q.song&&!c.q.song.preview)resolveSong(c.q).then(()=>{render();if(c.q.autoplay&&G.sub==='open')playAudio()});
 else if((c.q.audio||c.q.song)&&c.q.autoplay)setTimeout(playAudio,600)}

/* ---- results export (for grading) ---- */
const NOGRADE=new Set(['poll','sketch','argue']);
function gradedQs(){const order=G.steps.filter(s=>s.k==='q').map(s=>s.qid||null);const ids=Object.keys(G.done).filter(q=>!q.includes('#'));
 const pos=q=>{const [ri,qi]=q.slice(q.lastIndexOf('@')+1).split('.').map(Number);return ri*1000+qi};ids.sort((a,b)=>pos(a)-pos(b));
 return ids.map(qid=>{const [ri,qi]=qid.slice(qid.lastIndexOf('@')+1).split('.').map(Number);const r=G.quiz.rounds[ri],q=r.qs[qi];
  const why=T2[q.type]?.noPoints||NOGRADE.has(q.type)?(q.type==='poll'?'poll':'class vote'):r.style==='buzzer'?'buzzer':'';return{qid,ri,qi,r,q,graded:!why,why}})}
function gradeTable(){const Q=gradedQs();const res={};Q.forEach(x=>res[x.qid]=result(x.qid));const {pt,tt}=totals();
 let ents=G.mode==='device'?G.teams.filter(t=>Object.values(G.players).some(p=>p.team===t.id)).map(t=>{const pid=Object.keys(G.players).find(k=>G.players[k].team===t.id);return{pid,name:t.name,team:t.name,total:tt[t.id]||0}})
  :Object.entries(G.players).map(([pid,p])=>{const t=G.teams.find(x=>x.id===p.team);return{pid,name:p.name,team:t?t.name:'',total:pt[pid]||0}});
 for(const e of ents){e.f={};let sum=0,n=0,ans=0;for(const x of Q){const {pp,tp}=res[x.qid];let f=pp[e.pid]?.f;
   if(f==null&&G.mode!=='solo'){const tid=G.players[e.pid]?.team;const tpts=tp[tid];if(tpts&&x.graded&&!pp[e.pid]){const b=(x.q.points||1000)*(x.r.style==='double'?2:1);f=Math.max(0,Math.min(1,tpts.pts/b))}}
   const did=!!(G.ans[x.qid]||{})[e.pid]||pp[e.pid]!=null;if(did)ans++;
   e.f[x.qid]=f==null?(did?0:null):Math.max(0,Math.min(1,f));if(x.graded){sum+=e.f[x.qid]||0;n++}}
  e.pct=n?Math.floor(sum/n*100+1e-9):null;e.ans=ans}
 if(G.roster){const seen=new Set();let out=[];for(const e of ents){const pids=G.mode==='device'?Object.keys(G.players).filter(k=>G.players[k].team===G.players[e.pid]?.team):[e.pid];const N=rosNames(pids);if(N.length){N.forEach(nm=>{seen.add(nm);out.push({...e,name:nm,via:e.name})})}else out.push(e)}
  G.roster.filter(nm=>!seen.has(nm)).forEach(nm=>out.push({pid:null,name:nm,team:'',total:0,f:{},pct:null,ans:0,absent:true}));ents=out}
 ents.sort((a,b)=>(b.pct??-1)-(a.pct??-1)||b.total-a.total);return{Q,ents}}
function resultsTable(){const {Q,ents}=gradeTable();const de=SL==='de';
 const head=[de?'Name':'Name',G.mode!=='teams'?null:de?'Team':'Team',de?'Richtig (%)':'Correct (%)',de?'Punkte im Spiel':'Game points',de?'Beantwortet':'Answered',...Q.map((x,i)=>`${x.ri+1}.${x.qi+1} ${(x.q.q||x.q.type).replace(/\s+/g,' ').slice(0,40)}${x.graded?'':' ('+(de?'nicht gewertet: ':'not graded: ')+x.why+')'}`)].filter(v=>v!==null);
 const rows=ents.map(e=>[e.absent?e.name+(de?' (nicht dabei)':' (not in the game)'):e.name,G.mode!=='teams'?null:e.team,e.pct,e.total,e.ans+'/'+Q.length,...Q.map(x=>!x.graded?(e.f[x.qid]==null?'–':'✓'):e.f[x.qid]==null?'–':Math.round(e.f[x.qid]*100))].filter((v,i)=>!(i===1&&G.mode!=='teams')));
 const avg=[de?'Klassendurchschnitt':'Class average',G.mode!=='teams'?null:'',(()=>{const P=ents.filter(e=>!e.absent);return P.length?Math.round(P.reduce((a,e)=>a+(e.pct||0),0)/P.length):''})(),'','',...Q.map(x=>{if(!x.graded)return'';const v=ents.filter(e=>!e.absent).map(e=>e.f[x.qid]).filter(v=>v!=null);return v.length?Math.round(v.reduce((a,b)=>a+b,0)/v.length*100):'–'})].filter((v,i)=>!(i===1&&G.mode!=='teams'));
 const d=new Date(G.started||Date.now());const ds=d.toLocaleDateString(de?'de-DE':'en-GB')+' '+d.toLocaleTimeString(de?'de-DE':'en-GB',{hour:'2-digit',minute:'2-digit'});
 const meta=[[`Quiz Live — ${G.quiz.title||''}`],[ds+' · '+({solo:de?'Einzeln':'Solo',teams:de?'Teams, eigene Geräte':'Teams, own devices',device:de?'Ein Gerät pro Team':'One device per team'}[G.mode])],[de?'Prozent = Anteil richtiger Antworten (ohne Tempo-Bonus; Teilpunkte zählen anteilig; nicht beantwortet = 0).':'Percent = share of correct answers (no speed bonus; partial credit counts proportionally; no answer = 0).'],[]];
 return{meta,head,rows,avg,pi:G.mode==='teams'?2:1}}
const SCALES={
 en78:{label:'Englisch 7/8 (Noten mit + / −)',col:'Note',s:[[100,'1+'],[97.5,'1'],[92.5,'1-'],[90,'2+'],[85,'2'],[80,'2-'],[75,'3+'],[70,'3'],[65,'3-'],[60,'4+'],[55,'4'],[50,'4-'],[40,'5+'],[30,'5'],[20,'5-'],[0,'6']]},
 en910:{label:'Englisch 9/10 (Noten mit + / −)',col:'Note',s:[[100,'1+'],[95,'1'],[90,'1-'],[85,'2+'],[80,'2'],[75,'2-'],[70,'3+'],[65,'3'],[60,'3-'],[55,'4+'],[52.5,'4'],[50,'4-'],[40,'5+'],[30,'5'],[20,'5-'],[0,'6']]},
 en2:{label:'Englisch Sek II (Notenpunkte 0–15)',col:'Notenpunkte',s:[[100,15],[95,14],[90,13],[85,12],[80,11],[75,10],[70,9],[65,8],[60,7],[55,6],[50,5],[45,4],[40,3],[30,2],[20,1],[0,0]]},
 ku1:{label:'Kunst Sek I (Noten mit + / −)',col:'Note',s:[[95,'1'],[90,'1-'],[85,'2+'],[80,'2'],[75,'2-'],[70,'3+'],[65,'3'],[60,'3-'],[55,'4+'],[50,'4'],[45,'4-'],[40,'5+'],[30,'5'],[25,'5-'],[0,'6']]},
 ku2:{label:'Kunst Sek II (Notenpunkte 0–15)',col:'Notenpunkte',s:[[100,15],[95,14],[90,13],[85,12],[80,11],[75,10],[70,9],[65,8],[60,7],[55,6],[50,5],[45,4],[40,3],[30,2],[20,1],[0,0]]}};
function gradeOf(pct,key){const S=SCALES[key];if(!S||pct==null||pct==='')return'';for(const [min,g] of S.s)if(+pct>=min)return g;return S.s[S.s.length-1][1]}
function csvFrom(t,key){const c=v=>{v=v==null?'':String(v);return/[;"\n]/.test(v)?'"'+v.replace(/"/g,'""')+'"':v};const S=SCALES[key];
 const ins=(r,v)=>{r=[...r];if(S)r.splice(t.pi+1,0,v);return r};
 const meta=S?[...t.meta.slice(0,-1),[`${S.col}: ${S.label}`],[]]:t.meta;
 return'\ufeff'+[...meta,ins(t.head,S?S.col:''),...t.rows.map(r=>ins(r,gradeOf(r[t.pi],key))),[],ins(t.avg,'')].map(r=>r.map(c).join(';')).join('\r\n')}
function resultsCSV(key){return csvFrom(resultsTable(),key)}
function saveResults(){if(!G||G.demo||!Object.keys(G.done).length)return;try{const L=lsGet('ql-results',[]);const id=G.pin+'-'+(G.started||0);const rec={id,title:G.quiz.title||'Quiz',date:G.started||Date.now(),mode:G.mode,n:Object.keys(G.players).length,tab:resultsTable()};
 const i=L.findIndex(x=>x.id===id);if(i>=0)L[i]=rec;else L.unshift(rec);lsSet('ql-results',L.slice(0,40))}catch(e){}}
function resFile(r){const d=new Date(r.date);const ds=d.toISOString().slice(0,10);return`Quiz Live results - ${String(r.title).replace(/[^\p{L}\p{N} ._-]/gu,'').trim().slice(0,50)} - ${ds}.csv`}
function exportNow(){if(G.demo){toast('Demo: the export works in a real game (downloads are blocked in this viewer).');return}saveResults();resultsModal()}
function resultsModal(){const L=lsGet('ql-results',[]);const sc=lsGet('ql-scale','');modal=`<div class="mbg"><div class="mod wide"><h3>Results</h3><p class="small" style="margin-top:0">Every live game is saved here automatically (last 40). The file opens in Excel: name, % correct (rounded down), grade, game points and % per question.</p>
 <label><span class="lbl">Grade column</span><select onchange="localStorage.setItem('ql-scale',JSON.stringify(this.value))"><option value="">none — % only</option>${Object.entries(SCALES).map(([k,v])=>`<option value="${k}"${k===sc?' selected':''}>${esc(v.label)}</option>`).join('')}</select></label>
 ${L.length?`<div class="reslist">${L.map((r,i)=>`<div class="resrow"><span class="grow"><b>${esc(r.title)}</b><br><span class="small">${new Date(r.date).toLocaleString(SL==='de'?'de-DE':'en-GB',{dateStyle:'medium',timeStyle:'short'})} · ${r.n} ${r.mode==='device'?'devices':'players'}</span></span><button data-act="resdl" data-i="${i}">⇩ Download</button><button class="ghost" data-act="resdel" data-i="${i}" title="Delete">✕</button></div>`).join('')}</div>`:'<p>No games yet.</p>'}
 <div class="row"><button data-act="mclose">Close</button></div></div></div>`;render()}

/* ---- hardest questions + personal summary ---- */
function ansText(q){try{switch(q.type){case 'choice':return q.correct.map(i=>(q.options[i]||{}).x||'').filter(Boolean).join(' · ');
 case 'typed':return q.answers[0]||'';case 'number':return q.answer+(q.unit?' '+q.unit:'');case 'order':return q.items.join(' → ');
 case 'match':return (q.pairs||[]).map(p=>p.l+' – '+p.r).join(' · ');case 'errors':return q.fix||'';case 'gap':return String(q.text||'').replace(/\[([^\]\/]+)[^\]]*\]/g,'$1').replace(/\{([^|}]+)[^}]*\}/g,'$1');
 case 'race':return '';default:return q.model||''}}catch(e){return''}}
function hardList(){if(!G)return[];const {Q,ents}=gradeTable();return Q.filter(x=>x.graded&&x.q.type!=='race').map(x=>{const v=ents.map(e=>e.f[x.qid]).filter(v=>v!=null);return{...x,n:v.length,avg:v.length?v.reduce((a,b)=>a+b,0)/v.length:1}}).filter(x=>x.n&&x.avg<.8).sort((a,b)=>a.avg-b.avg).slice(0,3)}
function hardHTML(){const L=hardList();return stageWrap(`${topBar()}<div class="body"><div class="big" style="width:min(1200px,100%)"><p class="kick">${tx('hardKick')}</p><h1 class="qt" style="font-size:clamp(30px,3.4vw,54px);margin:0 0 22px">${tx('hardTitle')}</h1>
 <div class="hardl">${L.map((x,i)=>{const a=ansText(x.q);return`<div class="hq" style="--d:${(.15+i*.35).toFixed(2)}s;--rc:${rColor(x.r,x.ri)}"><div class="hp"><b>${Math.round(x.avg*100)}%</b><span>${tx('hardOk')}</span></div><div class="ht"><p>${esc(x.q.q||'')}</p>${a?`<div class="ha">✓ ${esc(a)}</div>`:''}${x.q.note?`<small>${esc(x.q.note)}</small>`:''}</div>${x.q.image?`<img src="${esc(x.q.image)}" alt="">`:''}</div>`}).join('')}</div></div></div>
 <div class="ctl"><button data-act="back">↶ Back</button><span class="grow"></span><button class="nextb" data-act="next">${tx('toPodium')} ▸</button></div>`)}
function mineViews(){const {Q,ents}=gradeTable();const by={};ents.forEach(e=>{by[e.pid]=e});const per={};const G2=Q.filter(x=>x.graded);
 for(const [pid,p] of Object.entries(G.players)){let e=by[pid];if(!e&&G.mode==='device'){const k=Object.keys(by).find(k=>G.players[k]&&G.players[k].team===p.team);e=by[k]}if(!e)continue;
  const items=G2.map(x=>{const f=e.f[x.qid];return{t:String(x.q.q||'').replace(/\s+/g,' ').slice(0,70),r:f==null?'-':f>=.999?'y':f>0?'p':'n'}}).map(i=>({...i,t:i.t.length>=70?i.t.slice(0,68)+'…':i.t}));
  per[pid]={mine:{pct:e.pct,ok:items.filter(i=>i.r==='y').length,n:items.length,items}}}return per}

/* ---- songs: Apple Music 30-second previews (via the game server, or directly as fallback) ---- */
const songUI={};
async function fetchSong(o){const direct=await songJSONP(o);if(direct.length)return direct;const qs=o.id?'id='+encodeURIComponent(o.id):'q='+encodeURIComponent(o.q);
 if(CFG.server){try{const r=await fetch(CFG.server.replace(/\/$/,'')+'/api/song?'+qs);if(r.ok){const d=await r.json();return d.results||[]}}catch(e){}}
 return[]}
function songJSONP(o){return new Promise(res=>{const cb='__qls'+Math.random().toString(36).slice(2);const sc=document.createElement('script');const done=v=>{try{delete window[cb];sc.remove()}catch(e){}res(v)};
  window[cb]=d=>done((d.results||[]).filter(x=>x.previewUrl).map(x=>({id:x.trackId,title:x.trackName,artist:x.artistName,year:String(x.releaseDate||'').slice(0,4),art:String(x.artworkUrl100||'').replace('100x100','300x300'),preview:x.previewUrl})));
  sc.onerror=()=>done([]);setTimeout(()=>done([]),8000);
  sc.src=(o.id?'https://itunes.apple.com/lookup?id='+encodeURIComponent(o.id)+'&entity=song':'https://itunes.apple.com/search?term='+encodeURIComponent(o.q)+'&media=music&entity=song&limit=12')+'&country=DE&callback='+cb;document.head.appendChild(sc)})}
async function resolveSong(q){const g=q.song;if(!g||g.preview)return;const r=await fetchSong(g.id?{id:g.id}:{q:g.term});if(r[0]){Object.assign(g,{id:r[0].id,preview:r[0].preview,title:g.title||r[0].title,artist:g.artist||r[0].artist,art:r[0].art});persist&&G&&persist()}}
function songEd(q,p){const u=songUI[p];const g=q.song;
 if(g&&g.preview&&!u)return`<div class="songed"><div class="sg">${g.art?`<img src="${esc(g.art)}" alt="">`:''}<div><b>${esc(g.title)}</b><span>${esc(g.artist)}</span></div><button class="ghost" data-act="songtest" data-q="${p}" title="Play the part students will hear">▶ Test</button><button class="ghost" data-act="songchange" data-q="${p}">Change</button><button class="ghost" data-act="songdel" data-q="${p}">Remove</button></div>
  <div class="row" style="gap:12px;margin-top:6px"><label><span class="lbl">Play</span><select data-f="${p}.song.len">${[[5,'5 s'],[8,'8 s'],[10,'10 s'],[15,'15 s'],[20,'20 s'],[25,'25 s'],[0,'the whole 30 s']].map(([v,l])=>`<option value="${v}"${g.len===v?' selected':''}>${l}</option>`).join('')}</select></label><label class="chk" style="margin:0;align-self:end"><input type="checkbox" data-songtwice="${p}" ${g.twice===false?'':'checked'}><span>Play it twice (2 s pause)</span></label>
  <label><span class="lbl">Start at</span><select data-f="${p}.song.from">${[0,5,10,15,20].map(v=>`<option value="${v}"${g.from===v?' selected':''}>${v} s</option>`).join('')}</select></label>
  <label class="chk" style="align-self:end"><input type="checkbox" data-f="${p}.autoplay" ${q.autoplay?'checked':''}><span>Play automatically</span></label></div>
  <p class="small" style="margin:4px 0 0">Apple’s 30-second preview — often the chorus, so short clips keep it a guessing game. “Play more” on the answer screen plays the rest.</p></div>`;
 if(!u&&!g)return`<div class="songed"><button class="ghost" data-act="songadd" data-q="${p}">🎵 Add a song (search)</button></div>`;
 const term=u?u.term:(g&&g.term)||'';
 return`<div class="songed"><div class="row" style="gap:6px"><input data-songq="${p}" value="${esc(term)}" placeholder="Song title and artist, e.g. Last Christmas Wham" style="flex:1"><button data-act="songsearch" data-q="${p}">${u&&u.busy?'…':'Search'}</button>${g?`<button class="ghost" data-act="songdel" data-q="${p}">Remove</button>`:''}</div>
 ${u&&u.err?`<p class="small" style="color:#c0261b">${esc(u.err)}</p>`:''}${u&&u.res&&u.res.length?`<div class="sres">${u.res.map((r,i)=>`<button data-act="songpick" data-q="${p}" data-i="${i}">${r.art?`<img src="${esc(r.art)}" alt="">`:''}<span><b>${esc(r.title)}</b>${esc(r.artist)}${r.year?' · '+r.year:''}</span></button>`).join('')}</div>`:''}${g&&!g.preview?`<p class="small">Not linked yet: search and pick the right version.</p>`:''}</div>`}
function closeQ(){const c=curQ();if(!c||G.sub!=='open')return;stopTimer();G.sub='reveal';G.done[c.qid]=true;
 if(c.q.type==='sketch'||c.q.type==='argue'){G.vorder=G.vorder||{};G.vorder[c.qid]=Object.keys(G.ans[c.qid]||{}).sort(()=>Math.random()-.5)}
 musicStop();setTimeout(()=>sfx('reveal'),G.timer.left<=0&&G.timer.total?350:0);persist();pushView();render()}
function next(){if(!G)return;const s=curStep();saveResults();
 if(G.phase==='lobby'){if(G.intro&&G.pos===-1&&!G.introShown){G.introShown=true;G.sub='intro';musicStop();sfx('intro');pushView();render();return}return go(0)}
 if(!s)return go(0);
 if(s.k==='q'){if(G.vote&&G.vote.open)return endVote();if(G.sub==='wager'){openQ();persist();pushView();render();return}if(G.sub==='open')return closeQ();if(G.sub==='reveal'&&G.pace==='round'&&curQ().qi<curQ().r.qs.length-1&&!T2[curQ().q.type]?.noPoints)return go(G.pos+1);if(G.sub==='reveal'&&T2[curQ().q.type]?.noPoints)return go(G.pos+1);if(G.sub==='reveal'){G.sub='scores';sfx('scores');{const r=result(curQ().qid);if(Object.values(r.tp).some(x=>x.bonus))setTimeout(()=>{sfx('bonus');FX.confetti()},700)}persist();pushView();render();return}}
 if(s.k==='end')return;
 go(G.pos+1)}

/* --- jokers: 50:50 and double points, once per game per player (solo) or team --- */
function jokOK(c,k){if(!G.jokers||!c||G.sub!=='open'||G.demo&&false)return false;const r=c.r,q=c.q;
 if(isBuzz(c)||r.style==='wager'||G.vote&&G.vote.open||T2[q.type]?.noPoints||q.type==='poll'||q.type==='task')return false;
 if(k==='5050')return q.type==='choice'&&q.options.length>=3&&q.correct.length===1&&!isConsensus(q,r);return true}
function jokUsed(ent,k){for(const J of Object.values(G.jok||{}))if(J[ent]&&J[ent][k])return true;return false}
function jokPer(c,pid){const ent=entKey(pid);const J=(G.jok[c.qid]||{})[ent]||{};const x={};
 const avail=['5050','x2'].filter(k=>!J[k]&&!jokUsed(ent,k)&&jokOK(c,k));if(avail.length&&!(G.ans[c.qid]||{})[pid])x.jk=avail;
 if(J['5050'])x.hide=J['5050'];if(J.x2)x.x2=1;return x}
function useJoker(m){const c=curQ();if(!c||m.qid!==c.qid||!jokOK(c,m.k)||!G.players[m.pid])return;const ent=entKey(m.pid);if(jokUsed(ent,m.k))return;
 if((G.ans[c.qid]||{})[m.pid])return;const J=((G.jok[c.qid]=G.jok[c.qid]||{})[ent]=G.jok[c.qid][ent]||{});
 if(m.k==='5050'){const wrong=c.q.options.map((o,i)=>i).filter(i=>!c.q.correct.includes(i)).sort(()=>Math.random()-.5);J['5050']=wrong.slice(0,wrong.length-1).sort((a,b)=>a-b)}else J.x2=1;
 const who=G.mode==='solo'?G.players[m.pid].name:(G.teams.find(t=>t.id===teamOf(m.pid))||{}).name||'?';
 jokerFlash(who,m.k);sfx('pop');persist();pushView();render()}
function jokerFlash(who,k){const d=document.createElement('div');d.className='jflash';d.innerHTML=`<b>${k==='x2'?'×2':'50:50'}</b><span>${esc(who)}</span>`;document.body.appendChild(d);setTimeout(()=>d.remove(),2600)}

/* --- phone views --- */
function pushView(){if(!G)return;const s=curStep();let all={s:'lobby'},per={};
 if(G.phase==='lobby')all={s:'lobby'};
 else if(s&&s.k==='round'){const r=G.quiz.rounds[s.ri];all={s:'round',n:roundNo(s.ri),name:r.name||tx('round')+' '+roundNo(s.ri)}}
 else if(s&&s.k==='q'){const c=curQ();const label=`${c.qi+1}/${c.r.qs.length}`;
  if(G.sub==='wager'){const cap=(G.wcap||{})[c.qid]||{};all={s:'q',qid:c.qid+'#w',open:true,type:'wager',label,mode:'once'};for(const pid of Object.keys(G.players))per[pid]={max:cap[entKey(pid)]??0}}
  else if(G.vote&&G.vote.open){const order=G.vorder[c.qid]||[];all={s:'q',qid:G.vote.key,open:true,type:'vote',n:order.length,label,mode:'once',arg:c.q.type==='argue'};order.forEach((pid,i)=>{per[pid]={mine:i}})}
  else if(G.sub==='open'){all={s:'q',qid:c.qid,open:true,type:c.q.type,label,t:G.timer.total&&G.timer.run?Math.ceil(G.timer.left):null};
   if(G.phoneQ&&c.q.q)all.q=c.q.q;
   if(c.q.type==='choice'){all.opts=c.q.options.map(o=>({x:o.x||''}));all.multi=c.q.correct.length>1;if(c.q.options.some(o=>o.img))all.opts=c.q.options.map(o=>o.img?{}:{x:o.x})}
   if(c.q.type==='order')all.items=G.shuf[c.qid].map(i=>c.q.items[i]);
   if(c.q.type==='number'&&c.q.unit)all.unit=c.q.unit;
   all.mode=ansMode(c);const t2=T2[c.q.type];if(t2&&t2.view)t2.view(c,all);if(c.q.type==='task'||c.q.type==='relay')all.q=c.q.q;
   if(isConsensus(c.q,c.r))all.cons=1;
   if(isBuzz(c)){const keep={s:'q',qid:c.qid,open:true,type:'buzz',label,mode:'once',t:all.t};if(all.q)keep.q=all.q;all=keep;const Q=buzzQueue(c.qid),cur=buzzCur(c.qid),acc=G.acc[c.qid]||{};
    for(const pid of Object.keys(G.players)){const e=Q.find(x=>x.ent===entKey(pid));per[pid]={bz:!e?null:acc['b:'+e.ent]===true?'won':acc['b:'+e.ent]===false?'out':cur&&cur.ent===e.ent?'cur':'wait',bzn:e?Q.indexOf(e)+1:null,bzMe:!!(e&&e.pid===pid),bzWho:e?(G.players[e.pid]||{}).name:null}}}
   else for(const pid of Object.keys(G.players)){const x={};if(t2&&t2.per)Object.assign(x,t2.per(c,pid));if(G.jokers)Object.assign(x,jokPer(c,pid));
    if(c.q.clues&&c.q.clues.length){const sl=slotOf(c.qid,pid);x.clue=sl.all?c.q.clues.join('\n'):c.q.clues[sl.i%c.q.clues.length]}
    if(all.cons){const ids=membersOf(c.qid,teamOf(pid));const tv=c.q.options.map(()=>0);ids.forEach(id=>{const a=(G.ans[c.qid]||{})[id];if(a&&tv[a.a]!=null)tv[a.a]++});x.tv=tv;x.tn=ids.length}
    if(Object.keys(x).length)per[pid]=x}
}
  else if(G.sub==='reveal'){all={s:'closed',qid:c.qid,judge:['open','typed','sketch','list','relay','task','argue'].includes(c.q.type),label};if(G.pace==='round'&&c.qi<c.r.qs.length-1&&!T2[c.q.type]?.noPoints&&!(G.vote&&G.vote.open)){all={s:'res',qid:c.qid,label};per=resultViews(c.qid)}}
  else{all={s:'res',qid:c.qid,label};per=resultViews(c.qid)}}
 else if(s&&s.k==='hard'){all={s:'mine'};per=mineViews()}
 else if(s&&s.k==='end'){all={s:'end',...(G.demo?{}:{qid:G.quiz.id+'#rate',open:true,mode:'once',rate:true})};per=endViews()}
 all.c=curBg();sendNet({t:'view',all,per})}
function roundNo(ri){let n=0;for(let i=0;i<=ri;i++)if(G.quiz.rounds[i].qs.length)n++;return n}
function resultViews(qid){const {pp,tp}=result(qid);const rk=ranking();const {pt,tt}=totals();const per={};
 for(const [pid,p] of Object.entries(G.players)){const mine=pp[pid];const v={f:mine?mine.f:null,pts:mine?mine.pts:null};
  if(G.mode==='solo'){v.total=pt[pid]||0;v.rank=placeOf(rk,pid);v.of=rk.length}
  else{v.total=tt[p.team]||0;v.rank=placeOf(rk,p.team);v.of=rk.length;if(G.mode==='teams'&&tp[p.team]){v.teamPts=tp[p.team].pts;v.bonus=tp[p.team].bonus}if(G.mode==='device'){v.pts=mine?mine.pts:null}}
  const qq=(()=>{const pos=qid.slice(qid.lastIndexOf('@')+1).split('.').map(Number);return G.quiz.rounds[pos[0]].qs[pos[1]]})();
  if(G.mode==='teams'&&['list','relay','task','race'].includes(qq.type))v.pts=null; // team task: only the team's points mean something
  if(qq.type==='sketch'||qq.type==='argue'){const st=skStats(qid);v.sk={kind:qq.type,drew:!!(G.ans[qid]||{})[pid],voted:st.voted,place:st.place[pid],likes:st.votes[pid]||0,marked:!!((G.acc[qid]||{})['p:'+pid])}}
  per[pid]=v}return per}
function endViews(){const rk=ranking();const {pt,tt}=totals();const per={};for(const [pid,p] of Object.entries(G.players)){const id=G.mode==='solo'?pid:p.team;per[pid]={rank:placeOf(rk,id),of:rk.length,total:G.mode==='solo'?(pt[pid]||0):(tt[p.team]||0)}}const mv=mineViews();for(const k in per)if(mv[k])per[k].mine=mv[k].mine;return per}

/* --- timer, audio, sound --- */
let TI=null;
function startTimer(sec){stopTimer();G.timer={total:sec||0,left:sec||0,run:!!sec};if(sec){G.timer.last=Date.now();TI=setInterval(tick,200)}}
function stopTimer(){clearInterval(TI);TI=null;if(G)G.timer.run=false}
function tick(){const T=G.timer;if(!T.run)return;const n=Date.now();T.left-=(n-T.last)/1000;T.last=n;
 if(T.left<=0){T.left=0;stopTimer();sfx('timeup');closeQ();return}
 if(T.left<=5&&Math.ceil(T.left)!==T.ls){T.ls=Math.ceil(T.left);sfx('tick')}syncTimer()}
function syncTimer(){const fg=$('#rfg'),ring=$('#ring'),nm=$('#tnum'),bt=$('#tpause');if(!fg||!G)return;const T=G.timer,C=2*Math.PI*30;fg.style.strokeDashoffset=C*(1-(T.total?T.left/T.total:0));ring.classList.toggle('low',T.left<=5&&T.run);ring.classList.toggle('paused',!T.run);nm.textContent=Math.ceil(T.left);if(bt)bt.textContent=T.run?'⏸':'▶'}
function pauseTimer(){const T=G.timer;if(!T.total)return;if(T.run){stopTimer()}else if(T.left>0){T.run=true;T.last=Date.now();TI=setInterval(tick,200)}syncTimer();pushView()}
function addTime(s){const T=G.timer;if(!T.total)return;T.left+=s;T.total=Math.max(T.total,T.left);if(!T.run&&G.sub==='open'){T.run=true;T.last=Date.now();clearInterval(TI);TI=setInterval(tick,200)}syncTimer();pushView()}
let AUD=null;
function playAudio(more){const c=curQ();if(!c)return;if(c.q.song)return playSong(c,more);if(!c.q.audio)return;musicStop();if(!AUD||AUD._q!==c.qid){stopAudio();AUD=new Audio(c.q.audio);AUD._q=c.qid;AUD.ontimeupdate=AUD.onended=updAud}
 if(AUD.paused)AUD.play().catch(()=>{});else AUD.pause();updAud()}
function playSong(c,more){const g=c.q.song;if(!g.preview){resolveSong(c.q).then(()=>{if(c.q.song.preview)playSong(c,more)});return}musicStop();
 if(!AUD||AUD._q!==c.qid){stopAudio();AUD=new Audio(g.preview);AUD._q=c.qid;AUD._stop=g.len?g.from+g.len:1e9;AUD.preload='auto';
  AUD.addEventListener('loadedmetadata',()=>{try{if(g.from)AUD.currentTime=g.from}catch(e){}},{once:true});
  const again=()=>{if(!AUD||AUD._more||g.twice===false||AUD._twice)return false;AUD._twice=1;const me=AUD;setTimeout(()=>{if(AUD!==me||!me._done)return;me._done=0;try{me.currentTime=g.from||0}catch(e){}me.play().catch(()=>{});updAud()},2000);return true};
  AUD.ontimeupdate=()=>{if(AUD&&!AUD._done&&AUD.currentTime>=AUD._stop){AUD.pause();AUD._done=1;again()}updAud()};AUD.onended=()=>{if(AUD&&!AUD._done){AUD._done=1;again()}updAud()};
  AUD.onerror=()=>{if(g.id&&!AUD._retry){AUD._retry=1;fetchSong({id:g.id}).then(r=>{if(r[0]){g.preview=r[0].preview;const t=AUD&&AUD.currentTime;stopAudio();playSong(c,more)}})}else toast('This song preview could not be loaded.')}}
 if(more){AUD._stop=1e9;AUD._more=1;if(AUD._done||AUD.paused){AUD._done=0;AUD.play().catch(()=>{})}updAud();return}
 if(AUD.paused){if(AUD._done){AUD._done=0;try{AUD.currentTime=g.from||0}catch(e){}}AUD.play().catch(()=>{})}else AUD.pause();updAud()}
function stopAudio(){if(AUD){AUD.pause();AUD=null}}
function updAud(){const b=$('#abtn'),f=$('#abar');if(!AUD||!b)return;b.textContent=AUD.paused?(AUD._done?'↻ Again':'▶ Play'):'⏸ Pause';if(f&&AUD.duration){const s=AUD._stop<1e8?AUD._stop:AUD.duration;const st=curQ()?.q.song?.from||0;f.style.width=Math.min(100,Math.max(0,(AUD.currentTime-(AUD._stop<1e8?st:0))/((s-(AUD._stop<1e8?st:0))||1)*100))+'%'}}
/* --- sound: real samples (Kenney CC0 defaults + your own clips), synth only as fallback --- */
const SOUND_DEFAULTS=/*SOUNDS*/{};
const SLOTS=[['intro','Game intro (title card)'],['round','New round starts'],['join','Player joins the lobby'],['pop','An answer comes in'],['tick','Last 5 seconds (tick)'],['timeup','Time’s up'],['reveal','Answers revealed'],['scores','Scoreboard appears'],['bonus','Full-team bonus / team agrees'],['vote','Class vote starts'],['win','Winner / podium'],['lobby','Lobby music (loops)'],['music','Thinking music — classic & double rounds (loops)'],['music2','Thinking music — calm: think rounds, sketches, team tasks (loops)'],['endmusic','Podium music after the fanfare (loops)']];
const MUSIC_SLOTS=['lobby','music','music2','endmusic'];
let AC,MASTER,BUF={},CUSTOM={},MUSIC=null,PL={};
function ac(){if(!AC){AC=new(window.AudioContext||window.webkitAudioContext)();MASTER=AC.createGain();MASTER.gain.value=CFG.vol??.8;MASTER.connect(AC.destination)}if(AC.state==='suspended')AC.resume();return AC}
async function loadCustomSounds(){for(const [k] of SLOTS){try{const v=await IDB.get('snd:'+k);if(v)CUSTOM[k]=v;else delete CUSTOM[k]}catch(e){}}for(const k of MUSIC_SLOTS){try{PL[k]=(await IDB.get('pl:'+k))||[]}catch(e){PL[k]=[]}}BUF={}}
async function getBuf(k){if(BUF[k]!==undefined)return BUF[k];const [slot,ix]=String(k).split('#');const src=ix!=null?(PL[slot]||[])[+ix]?.data:CUSTOM[k]||SOUND_DEFAULTS[k];if(!src){BUF[k]=null;return null}
 try{BUF[k]=await ac().decodeAudioData(dataToBuf(src))}catch(e){BUF[k]=null}return BUF[k]}
// decode data: URIs directly — fetch(data:) is blocked inside Claude's page viewer
function dataToBuf(src){const i=src.indexOf(',');const b64=src.slice(i+1);const bin=atob(b64);const u=new Uint8Array(bin.length);for(let j=0;j<bin.length;j++)u[j]=bin.charCodeAt(j);return u.buffer}
['pointerdown','keydown'].forEach(ev=>document.addEventListener(ev,()=>{try{ac()}catch(e){}},{capture:true,passive:true}));
// seamless loops: skip the silent padding MP3 files carry at start and end
function loopPoints(b){if(b._lp)return b._lp;const d=b.getChannelData(0),sr=b.sampleRate,th=.0015;let i=0,j=d.length-1;while(i<d.length&&Math.abs(d[i])<th)i++;while(j>i&&Math.abs(d[j])<th)j--;const st=Math.min(i/sr,.25),en=Math.max(st+1,(j+1)/sr);return b._lp=[st,Math.min(en,b.duration)]}
async function playBuf(k,{vol=1,rate=1,loop=false}={}){const b=await getBuf(k);if(!b)return null;const c=ac(),s=c.createBufferSource(),g=c.createGain();s.buffer=b;s.playbackRate.value=rate;s.loop=loop;if(loop){const [a,e]=loopPoints(b);s.loopStart=a;s.loopEnd=e}g.gain.value=vol;s.connect(g);g.connect(MASTER);s.start();return{s,g}}
function tone(f,d,type='sine',v=.12,at=0){try{const c=ac(),o=c.createOscillator(),g=c.createGain(),s=c.currentTime+at;o.type=type;o.frequency.value=f;o.connect(g);g.connect(MASTER);g.gain.setValueAtTime(.0001,s);g.gain.exponentialRampToValueAtTime(v,s+.015);g.gain.exponentialRampToValueAtTime(.0001,s+d);o.start(s);o.stop(s+d+.05)}catch(e){}}
function bell(f,at,d=1.2,v=.09){tone(f,d,'sine',v,at);tone(f*2,d*.6,'sine',v*.35,at);tone(f*3.01,d*.35,'triangle',v*.12,at)}
const SYNTH={intro:()=>{[523,659,784,1047].forEach((f,i)=>bell(f,i*.14,1.4));[523,659,784].forEach(f=>bell(f,.7,1.8,.06))},
 round:()=>{[392,523,659,784].forEach((f,i)=>bell(f,i*.09,.9,.08))},
 win:()=>{[523,659,784,1047,784,1047].forEach((f,i)=>bell(f,i*.13,1.2));[523,659,784,1047].forEach(f=>bell(f,.85,2.2,.06))}};
function sfx(k){if(!G?.sound)return;
 if(k==='tick'){sfx.tt=!sfx.tt;return playBuf('tick',{vol:.8,rate:sfx.tt?1:.78})}
 if(k==='pop')return playBuf('pop',{vol:.55,rate:.9+Math.random()*.3});
 playBuf(k).then(r=>{if(!r&&SYNTH[k])SYNTH[k]()})}
const mvol=()=>CFG.mvol??.5;
let MUSICK=null;
/* playlists: the slot's main track plus the extra tracks from Settings, in rotation */
function trackFor(k){const n=1+((PL[k]||[]).length);if(n===1||!G)return k;G.mrot=G.mrot||{};const i=G.mrot[k]=((G.mrot[k]??-1)+1)%n;return i===0?k:k+'#'+(i-1)}
async function musicPlay(k){if(MUSICK===k&&MUSIC)return;musicStop();if(!G?.sound||G.music===false)return;MUSICK=k;const r=await playBuf(trackFor(k),{vol:0,loop:true});if(!r||MUSICK!==k){if(r)try{r.s.stop()}catch(e){}return}if(MUSIC)try{MUSIC.s.stop()}catch(e){}MUSIC=r;const t=ac().currentTime;r.g.gain.setValueAtTime(0,t);r.g.gain.linearRampToValueAtTime(mvol(),t+1.2)}
function calmQ(c){return c&&(['think','consensus'].includes(c.r.style)||['sketch','list','relay','task','open'].includes(c.q.type))}
function musicStart(){const c=curQ();let k=calmQ(c)?'music2':'music';if(!CUSTOM[k]&&!SOUND_DEFAULTS[k])k=k==='music'?'music2':'music';return musicPlay(k)}
function musicStop(){MUSICK=null;if(!MUSIC)return;const m=MUSIC;MUSIC=null;try{const t=ac().currentTime;m.g.gain.cancelScheduledValues(t);m.g.gain.setValueAtTime(m.g.gain.value,t);m.g.gain.linearRampToValueAtTime(0,t+.6);m.s.stop(t+.65)}catch(e){}}

/* =================== STAGE =================== */
let prevBg=BRAND,animKey=null;
const deco=`<div class="deco" data-key="deco" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><em class="fill"></em></div>`;
/* living background: ripples for incoming answers, a glow that rises with the answer count, confetti for a full-team bonus.
   The deco layer is keyed, so in-place updates leave it (and its animations) alone. "Calm" switches it all off. */
const FX={calm:()=>!G||G.calm||matchMedia('(prefers-reduced-motion: reduce)').matches,
 ripple(){if(this.calm())return;const d=$('.stage .deco');if(!d)return;const r=document.createElement('b');r.className='rip';r.style.left=(10+Math.random()*80)+'%';r.style.top=(15+Math.random()*70)+'%';d.appendChild(r);setTimeout(()=>r.remove(),1600)},
 fill(p){const d=$('.stage .deco');if(d)d.style.setProperty('--fill',(this.calm()?0:Math.max(0,Math.min(1,p))*38)+'%')},
 confetti(n=70){if(this.calm())return;const st=$('.stage');if(!st)return;const box=document.createElement('div');box.className='confetti';box.setAttribute('aria-hidden','true');const C=['#FFD84D','#fff','#16B67F','#F25F5C','#7FD3FF','#F5A524'];
  for(let i=0;i<n;i++){const p=document.createElement('i');p.style.left=(Math.random()*100)+'%';p.style.background=C[i%C.length];p.style.setProperty('--x',(Math.random()*30-15)+'vw');p.style.setProperty('--r',(Math.random()*720-360)+'deg');p.style.animationDelay=(Math.random()*.35)+'s';p.style.animationDuration=(1.4+Math.random()*.9)+'s';box.appendChild(p)}
  document.body.appendChild(box);setTimeout(()=>box.remove(),2800)}};
function curBg(){if(!G)return BRAND;const s=curStep();if(G.phase==='lobby'||!s||s.k==='end'||s.k==='hard')return BRAND;return rColor(G.quiz.rounds[s.ri],s.ri)}
function topBar(left=''){return`<div class="top"><div class="ttl">${left||esc(G.quiz.title)}</div>${G.demo?`<span class="chip w">Demo</span><button class="ib" data-act="phonetoggle" title="Phone preview">${ico('phone')}</button>`:`<span id="net" class="chip net${netOK?'':' bad'}">${netOK?'online':'reconnecting…'}</span><span class="chip">PIN ${G.pin}</span>`}
 <button class="chip tvbtn" data-act="tview" title="Opens a second window for your laptop: the projector screen plus the answers">Teacher view</button><button class="ib" data-act="full" title="Full screen (F)">${ico('full')}</button><button class="ib" data-act="tolib" title="Library">${ico('home')}</button></div>`}
function stageWrap(inner,cls=''){return`<div class="stage ${cls}" style="--bg:${curBg()}">${deco}${inner}</div>`}
function stageHTML(){const s=curStep();
 if(G.phase==='lobby')return G.sub==='intro'?introHTML():lobbyHTML();
 if(s.k==='round')return roundHTML(s.ri);
 if(s.k==='end')return endHTML();
 if(s.k==='hard')return hardHTML();
 return qHTML()}
function joinURL(){return G.server+'/?pin='+G.pin}
function qrSVG(text){try{const q=qrcode(0,'M');q.addData(text);q.make();return q.createSvgTag({cellSize:6,margin:1,scalable:true})}catch(e){return''}}
function lobbyHTML(){const ps=Object.entries(G.players);const host=G.server.replace(/^https?:\/\//,'');
 let cols;
 if(G.mode==='solo')cols=`<div class="tcol">${ps.map(([pid,p])=>pChip(pid,p)).join('')||`<p class="waitp">${tx('waiting')}</p>`}</div>`;
 else{const un=ps.filter(([,p])=>p.team==null);cols=G.teams.map(t=>{const m=ps.filter(([,p])=>p.team===t.id);return`<div class="tcol"><h3>${avatar(t,40)}<span${t.orig?` data-act="tnreset" data-t="${t.id}" title="Click to reset to “${esc(t.orig.name)}”" style="cursor:pointer"`:''}>${esc(t.name)}</span>${G.mode==='teams'?`<span class="n">${m.length}</span>`:''}</h3>${m.map(([pid,p])=>pChip(pid,p)).join('')||`<p class="waitp">${tx('waiting')}</p>`}</div>`}).join('')+(un.length?`<div class="tcol"><h3>?</h3>${un.map(([pid,p])=>pChip(pid,p)).join('')}</div>`:'')}
 return stageWrap(`${topBar()}<div class="body"><div class="lob">${G.demo?`<div class="joinbox"><div class="pin" style="font-size:clamp(40px,4.4vw,72px)">Demo</div><p style="margin:10px 0 0;font-size:18px">${G.bots} simulated students are joining.<br>Join yourself in the <b>phone preview</b>.</p><p class="k" style="margin-top:12px">Nothing is sent to the internet.</p></div>`:`<div class="joinbox"><div class="k">${tx('join')}</div><div class="url">${esc(host)}</div>${qrSVG(joinURL())}<div class="k">${tx('pin')}</div><div class="pin">${G.pin.slice(0,3)} ${G.pin.slice(3)}</div></div>`}
 <div><div class="lobh"><span class="count">${ps.length}<small>${tx('players')}</small></span>${G.mode==='teams'?`<button data-act="shuffle" ${ps.length?'':'disabled'}>Shuffle teams</button><span class="small" style="color:#fffc">Click a name to move it to the next team.</span>`:''}</div><div class="tcols">${cols}</div></div></div></div>
 <div class="ctl"><span class="grow small" style="color:#fffc">${G.mode==='device'?'Each team joins on one device.':'Scan the code or open the address and type the PIN.'}</span><button class="nextb" data-act="next" ${ps.length?'':'disabled'}>Start ▸</button></div>`)}
function pChip(pid,p){return`<span class="pl${p.on?'':' off'}"><span ${G.mode==='teams'?`data-act="movep" data-p="${pid}" style="cursor:pointer"`:''}>${G.mode==='device'?'✓ '+(p.on?'online':'offline'):esc(p.name)}</span><button data-act="kick" data-p="${pid}" title="Remove">✕</button></span>`}
function words(t,d0=.25,step=.12){return esc(t).split(/\s+/).map((w,i)=>`<span style="--d:${(d0+i*step).toFixed(2)}s">${w}</span>`).join(' ')}
function introHTML(){return stageWrap(`${G.quiz.cover?`<div class="cover" style="background-image:url('${esc(G.quiz.cover)}')"></div>`:''}${topBar()}<div class="body"><div class="big"><p class="kick">${tx('welcome')}</p><h1 class="ititle">${words(G.quiz.title)}</h1>${G.quiz.subtitle?`<p class="isub">${esc(G.quiz.subtitle)}</p>`:''}
 ${G.teams.length?`<div class="iteams">${G.teams.filter(t=>Object.values(G.players).some(p=>p.team===t.id)).map((t,i)=>`<span class="itc" style="--d:${(1.2+i*.25).toFixed(2)}s">${avatar(t,44)}${esc(t.name)}</span>`).join('')}</div>`:''}</div></div>
 <div class="ctl"><span class="grow"></span><button class="nextb" data-act="next">Let’s play ▸</button></div>`)}
function roundHTML(ri){const r=G.quiz.rounds[ri],n=roundNo(ri);return stageWrap(`${topBar()}<div class="body"><div class="big"><div class="rnum">${String(n).padStart(2,'0')}</div><p class="kick">${tx('round')} ${n} · ${r.qs.length} ${tx(r.qs.length>1?'qs':'q')}</p><h1 class="ititle">${words(r.name||tx('round')+' '+n,.45)}</h1><span class="rstyle">${tx(r.style)}</span></div></div>
 <div class="ctl"><span class="grow"></span><button class="nextb" data-act="next">${tx('ready')} ▸</button></div>`,'wipe')}
function qLeft(c){return`<span>${esc(c.r.name||tx('round')+' '+roundNo(c.ri))}</span><span class="prog">${c.r.qs.map((_,i)=>`<i class="${i<c.qi?'d':i===c.qi?'c':''}"></i>`).join('')}</span>${c.r.style==='double'?`<span class="chip w">×2</span>`:''}`}
function entColor(pid){if(G.mode==='solo')return'#fff';const p=G.players[pid];const t=p&&G.teams.find(t=>t.id===p.team);return t?t.color:'#fff'}
function buzzPanel(c,sub){const Q=buzzQueue(c.qid),cur=buzzCur(c.qid),acc=G.acc[c.qid]||{};
 if(sub!=='open'){const w=Q.find(e=>acc['b:'+e.ent]===true);return w?`<div class="bzwin">✓ ${esc(entName(w.pid))} ${tx('buzzWin')}</div>`:''}
 if(!Q.length)return`<p class="hint">${tx('buzzOn')}</p>`;
 return`<div class="bzq">${Q.map((e,i)=>{const st=acc['b:'+e.ent];const t=G.teams.find(x=>x.id===teamOf(e.pid));return`<div class="bzr${cur&&cur.ent===e.ent?' cur':''}${st===false?' out':''}" style="--d:${(i*.05).toFixed(2)}s"><span class="bzn">${i+1}</span>${t?avatar(t,32):''}<b>${esc(entName(e.pid))}</b><span class="bzt">${(e.ms/1000).toFixed(1)} s</span>${cur&&cur.ent===e.ent?`<button class="ok" data-act="bz" data-e="${e.ent}" data-v="1">✓</button><button class="no" data-act="bz" data-e="${e.ent}" data-v="0">✗</button>`:''}</div>`}).join('')}</div>`}
function t2noMedia(q,sub){return q.type==='hotspot'&&sub!=='open'}
function revealTiles(q,c){const T=Math.max(6,qTime(c)||30)*.8;const n=48;const order=Array.from({length:n},(_,i)=>i).sort(()=>Math.random()-.5);
 return`<div class="rvimg"><img class="qimg" src="${esc(q.image)}" alt=""><div class="rvt">${order.map((k,i)=>`<i style="animation-delay:${(i/n*T).toFixed(2)}s;order:${k}"></i>`).join('')}</div></div>`}
function qHTML(){const c=curQ(),q=c.q,sub=G.sub;const ans=G.ans[c.qid]||{};const n=Object.keys(ans).length;
 if(sub==='scores')return scoresHTML(c);
 if(sub==='wager'){const bets=G.ans[c.qid+'#w']||{};const n=Object.keys(bets).length;
  const ents=G.mode==='solo'?[]:G.teams.filter(t=>Object.values(G.players).some(p=>p.team===t.id)).map(t=>{const ids=Object.keys(G.players).filter(pid=>teamOf(pid)===t.id);const k=ids.filter(id=>bets[id]).length;return`<span class="chip${k===ids.length?' w':''}">${avatar(t,24)} ${esc(t.name)} ${k}/${ids.length}</span>`}).join('');
  return stageWrap(`${topBar(qLeft(c))}<div class="body"><div class="big"><div class="rnum" style="font-size:clamp(70px,11vw,160px)">${c.qi+1}</div><h1 class="ititle" style="font-size:clamp(40px,6vw,96px)">${tx('betsTitle')}</h1><p class="isub" style="animation-delay:.4s">${tx('betsOn')}</p>${ents?`<div class="cons">${ents}</div>`:''}</div></div>
  <div class="ctl"><span class="acount">${n}<small>/ ${expected()} ${tx('betsIn')}</small></span><span class="grow"></span><button class="nextb" data-act="next">${tx('go')} ▸</button></div>`)}
 const long=q.q.length>140;let mid='';
 const hideImg=t2noMedia(q,sub);const media=`${q.image&&!hideImg?(q.revealImg&&sub==='open'?revealTiles(q,c):`<img class="qimg" src="${esc(q.image)}" alt="">`):''}${q.audio||(q.song&&sub==='open')?`<div class="aud">${q.song?'<span class="snote">♫</span>':''}<button id="abtn" data-act="audio">▶ Play</button><div class="ab"><i id="abar"></i></div></div>`:''}${q.song&&sub!=='open'&&q.song.title?`<div class="songrev">${q.song.art?`<img src="${esc(q.song.art)}" alt="">`:''}<div><b>${esc(q.song.title)}</b><span>${esc(q.song.artist)}</span></div><button data-act="songmore">▶ ${tx('playMore')}</button></div>`:''}`;
 const bzp=isBuzz(c)?buzzPanel(c,sub):'';
 const t2=T2[q.type];
 if(t2&&t2.stage)mid=t2.stage(c,sub,ans);
 else if(q.type==='choice'){let cnt=[],tot=1;if(sub==='reveal'&&!isBuzz(c)){cnt=q.options.map(()=>0);for(const x of Object.values(ans)){const sel=Array.isArray(x.a)?x.a:[x.a];sel.forEach(i=>{if(cnt[i]!=null)cnt[i]++})}tot=Math.max(1,...cnt)}
  mid=`<div class="opts">${q.options.map((o,i)=>{const ok=q.correct.includes(i);return`<div class="opt${(o.x||'').length>70?' long':''}${sub==='reveal'?(ok?' ok':' dim'):''}" style="--oc:${OPTC[i]};--d:${(.15+i*.08).toFixed(2)}s"><span class="L">${sub==='reveal'&&ok?ico('check'):LET[i]}</span>${o.img?`<img src="${esc(o.img)}" alt="">`:''}${o.x?`<span>${esc(o.x)}</span>`:''}${sub==='reveal'&&!isBuzz(c)?`<span class="cnt">${cnt[i]}</span><span class="barf" style="width:${cnt[i]/tot*100}%"></span>`:''}</div>`}).join('')}</div>${q.correct.length>1&&sub==='open'?`<p class="hint">${tx('multi')}</p>`:''}`}
 else if(q.type==='order'){if(sub==='open'){const sh=G.shuf[c.qid];mid=`<div class="olist">${sh.map((k,i)=>`<div style="--d:${(.15+i*.07).toFixed(2)}s"><b>${LET[i]}</b>${esc(q.items[k])}</div>`).join('')}</div><p class="hint">${tx('ordOn')}</p>`}
  else{gradingKey=c.qid;const full=Object.values(ans).filter(x=>grade(q,x.a).f>=1).length;gradingKey=null;mid=`<div class="olist">${q.items.map((x,i)=>`<div style="--d:${(i*.1).toFixed(2)}s"><b>${i+1}</b>${esc(x)}</div>`).join('')}</div><p class="hint">${full} / ${n} ${tx('fully')}</p>`}}
 else if(sub==='open')mid=`<p class="hint">${tx({typed:'typeOn',number:'numOn',open:'openOn'}[q.type])}</p>`;
 else if(q.type==='typed'||q.type==='open')mid=wallHTML(c);
 else if(q.type==='number'){const vals=Object.values(ans).map(x=>+x.a).filter(Number.isFinite);const near=[...new Set(vals)].sort((a,b)=>Math.abs(a-q.answer)-Math.abs(b-q.answer)).slice(0,14);
  mid=`<div class="bignum">${fmtN(q.answer)}${q.unit?` <small>${esc(q.unit)}</small>`:''}</div><div class="wall">${near.map((v,i)=>{const g=grade(q,v);return`<span class="wa${g.f>=1?' y':g.f>0?' part':''}" style="--d:${(.4+i*.06).toFixed(2)}s">${fmtN(v)}<i>×${vals.filter(x=>x===v).length}</i></span>`}).join('')||`<p class="hint">${tx('nobody')}</p>`}</div>`}
 const showAns=sub==='reveal'&&(q.note||((q.type==='open'||q.type==='sketch'||q.type==='task'||q.type==='argue')&&q.model)||(q.type==='typed'));
 const ansBox=showAns?`<div class="ans">${q.type==='typed'?`${tx('correctAns')}: <b>${esc(q.answers[0]||'')}</b>`:['open','sketch','task','argue'].includes(q.type)?esc(q.model):''}${q.note?`<small>${esc(q.note)}</small>`:''}</div>`:'';
 const C=2*Math.PI*30;
 const aPct=Math.min(100,Math.round(100*Object.keys(ans).length/Math.max(1,expected())));
 const voting=G.vote&&G.vote.key===c.qid+'#v'&&G.vote.open;
 if(voting)return stageWrap(`${topBar(qLeft(c))}<div class="body"><p class="qt" style="font-size:clamp(24px,2.6vw,40px)">${tx(q.type==='argue'?'voteTitle2':'voteTitle')}</p>${mid}</div><div class="ctl"><span class="acount">${Object.keys(G.ans[G.vote.key]||{}).length}<small>/ ${expected()} ${tx('voted')}</small></span><span class="grow"></span><button class="nextb" data-act="next">${tx('endVote')} ▸</button></div>`);
 const ctl=sub==='open'?`<div class="ansbar">${t2&&t2.noAnswers||isBuzz(c)?'':`<span class="acount" id="acount">${n}<small>/ ${expected()} ${tx('answered')}</small></span><span class="aprog" id="aprog"><i style="width:${aPct}%"></i></span>`}</div>
  ${G.timer.total?`<div class="tbtns"><button class="ib" id="tpause" data-act="tpause" title="Pause (Space)">⏸</button><button data-act="tadd" title="+10 s (+)">+10 s</button></div><div class="ring" id="ring"><svg viewBox="0 0 72 72"><circle class="bgc" cx="36" cy="36" r="30"/><circle class="fg" id="rfg" cx="36" cy="36" r="30" stroke-dasharray="${C}" stroke-dashoffset="0"/></svg><span id="tnum"></span></div>`:''}<button class="nextb" data-act="next">Close ▸</button>`
  :`${q.type==='open'||q.type==='typed'||q.type==='list'||q.type==='relay'?`<span class="small grow" style="color:#fffd">Click an answer to change it: ✓ → ✗ → ½.${q.type==='open'?` <button data-act="accall" style="min-height:32px;padding:4px 14px;font-size:14px;margin-left:6px">Accept all</button>`:''}</span>`:q.type==='sketch'||q.type==='argue'?`<span class="small grow" style="color:#fffd">Click ${q.type==='argue'?'an answer':'a sketch'} to mark it as good.</span>${Object.keys(ans).length>1?`<button data-act="vote">♥ ${tx('classVote')}</button>`:''}`:q.type==='task'?`<span class="small grow" style="color:#fffd">Score each ${G.mode==='solo'?'player':'team'}: ✗ / ½ / ✓</span>`:'<span class="grow"></span>'}<button class="nextb" data-act="next">${t2&&t2.noPoints?tx('nextQ'):'Scores'} ▸</button>`;
 const consBar=isConsensus(q,c.r)&&sub==='open'?`<div class="cons">${G.teams.filter(t=>membersOf(c.qid,t.id).length).map(t=>{const ids=membersOf(c.qid,t.id);const vs=ids.map(id=>ans[id]?.a).filter(v=>v!=null);const agree=vs.length===ids.length&&new Set(vs).size===1;return`<span class="chip${agree?' w':''}">${avatar(t,24)} ${esc(t.name)} ${agree?'✓ '+tx('agreed'):vs.length+'/'+ids.length}</span>`}).join('')}</div>`:'';
 const consHint=isConsensus(q,c.r)&&sub==='open'?`<p class="hint">${tx('consOn')}</p>`:'';
 return stageWrap(`${topBar(qLeft(c))}<div class="body">${media}<p class="qt${long?' long':''}">${esc(q.q)}</p>${isBuzz(c)&&sub==='open'&&!['choice','order','match'].includes(q.type)?'':mid}${bzp}${consHint}${consBar}${ansBox}</div><div class="ctl">${ctl}</div>`)}
const fmtN=v=>Number.isInteger(v)?String(v):String(Math.round(v*1000)/1000);
function wallHTML(c){const q=c.q,ans=G.ans[c.qid]||{},acc=G.acc[c.qid]||{};const groups={};
 for(const x of Object.values(ans)){const k=norm(x.a);if(!k)continue;(groups[k]=groups[k]||{k,txt:String(x.a).trim(),n:0}).n++}
 const list=Object.values(groups).map(g=>{gradingKey=c.qid;const r=grade(q,g.txt,acc);gradingKey=null;return{...g,ok:r.f>=1,part:r.f>0&&r.f<1,typo:r.typo&&!(g.k in acc)}}).sort((a,b)=>b.ok-a.ok||b.part-a.part||b.n-a.n);
 if(!list.length)return`<p class="hint">${tx('nobody')}</p>`;
 const nOk=list.filter(g=>g.ok).length,hide=G.wallHide&&nOk&&nOk<list.length;const shown=hide?list.filter(g=>!g.ok):list;
 const tog=nOk&&nOk<list.length?`<div class="wallf"><button data-act="wallf">${hide?tx('wallAll'):tx('wallHide').replace('{n}',nOk)}</button></div>`:'';
 return`${tog}<div class="wall">${shown.map((g,i)=>`<button class="wa${g.ok?' y':g.part?' part':''}${q.type==='open'?' long':''}" style="--d:${(i*.04).toFixed(2)}s" data-act="acc" data-k="${esc(g.k)}" title="${g.ok?'Click: wrong':g.part?'Click: correct':'Click: half points'}">${esc(g.txt)}${g.typo?' ~':''}${g.n>1?`<i>×${g.n}</i>`:''}</button>`).join('')}</div>`}
function streaks(){const st={};const order=G.steps.filter(s=>s.k==='q').map(s=>qidOf(s.ri,s.qi)).filter(q=>G.done[q]);
 const ents=G.mode==='solo'?Object.keys(G.players):G.teams.map(t=>String(t.id));
 for(const qid of order){const {pp,tp}=result(qid);for(const e of ents){let ok=false;
   if(G.mode==='solo')ok=(pp[e]?.f||0)>=1;
   else if(G.mode==='device'){const pid=Object.keys(G.players).find(k=>String(G.players[k].team)===e);ok=pid&&(pp[pid]?.f||0)>=1}
   else{const ids=(G.mem[qid]||{})[e]||[];ok=ids.length>0&&ids.filter(id=>(pp[id]?.f||0)>=1).length*2>=ids.length}
   st[e]=ok?(st[e]||0)+1:0}}return st}
function scoresHTML(c){const ex=totals(c.qid);const prevT=G.mode==='solo'?ex.pt:ex.tt;const rk=ranking();const last=c.qi===c.r.qs.length-1;const max=Math.max(1,...rk.map(x=>x.score));
 const prevOrder=[...rk].sort((a,b)=>(prevT[b.id]||0)-(prevT[a.id]||0)).map(x=>String(x.id));const st=streaks();const lim=G.mode==='solo'?10:6;
 const rows=rk.slice(0,lim).map((x,i)=>{const was=prevT[x.id]||0,d=x.score-was;const t=G.mode==='solo'?null:G.teams.find(t=>t.id===x.id);const lead=placeOf(rk,x.id)===1&&x.score>0;const sk=st[String(x.id)]||0;
  return`<div class="sr${lead?' lead':''}" data-from="${prevOrder.indexOf(String(x.id))-i}" data-s0="${was}" data-s1="${x.score}" data-w0="${Math.max(0,was)/max*100}" data-w1="${Math.max(0,x.score)/max*100}"><span class="fill" style="width:${Math.max(0,x.score)/max*100}%"></span><span class="pl2">${placeOf(rk,x.id)}</span>${t?avatar(t,44,lead):'<span></span>'}<span class="nm">${esc(x.name)}${sk>=3?`<span class="fire">${ico('flame')}${sk}</span>`:''}</span><span><span class="sc">${x.score}</span>${d?`<span class="dl">+${d}</span>`:''}</span><span class="adj"><button data-act="adj" data-id="${x.id}" data-d="100" title="+100">+</button><button data-act="adj" data-id="${x.id}" data-d="-100" title="−100">−</button></span></div>`}).join('');
 return stageWrap(`${topBar(qLeft(c))}<div class="body"><h2 class="sh">${tx('standings')}${last?` · ${tx('after')} ${roundNo(c.ri)}`:''}</h2><div class="sb" id="sb" data-key="${c.qid}">${rows}</div>${G.mode==='solo'&&rk.length>lim?`<p class="more">+ ${rk.length-lim}</p>`:''}</div>
 <div class="ctl"><span class="grow"></span><button class="nextb" data-act="next">Next ▸</button></div>`)}
function endHTML(){const rk=ranking();const tie=rk.length>1&&rk[0].score===rk[1].score;
 const conf=Array.from({length:70},(_,i)=>`<i style="left:${(i*37)%100}%;background:${[...COLORS,'#fff'][i%7]};animation-duration:${3+(i%7)*.6}s;animation-delay:${2+(i%11)*.3}s"></i>`).join('');
 const top=rk.slice(0,3);const slots=[1,0,2].filter(i=>top[i]);const dl={0:1.5,1:.9,2:.3};
 const ini=n=>esc(String(n||'?').trim().charAt(0).toUpperCase());
 const pod=slots.map(i=>{const x=top[i];const t=G.mode==='solo'?null:G.teams.find(t=>t.id===x.id);const pl=placeOf(rk,x.id);
  return`<div class="pod p${i+1}" style="--d:${dl[i]}s;--c:${t?t.color:'#ffffff'}">${t?avatar(t,64,pl===1):`<span class="av ini" style="--c:#fff;--s:64px">${ini(x.name)}${pl===1?`<span class="crown">${ico('crown')}</span>`:''}</span>`}<div class="nm">${esc(x.name)}</div><div class="sc">${x.score}</div><div class="blk${t?' tc':''}" style="--d:${dl[i]}s"><span>${pl}</span></div></div>`}).join('');
 const rest=rk.slice(3,G.mode==='solo'?12:6).map(x=>`<span class="chip">${placeOf(rk,x.id)}. ${esc(x.name)} · ${x.score}</span>`).join('');
 let best='';
 if(G.mode==='teams'){const {pt}=totals();const L=Object.entries(G.players).map(([pid,p])=>({n:p.name,s:pt[pid]||0,t:G.teams.find(t=>t.id===p.team)})).sort((a,b)=>b.s-a.s);
  if(L.length&&L[0].s>0){const mx=Math.max(1,L[0].s);const plc=x=>1+L.filter(y=>y.s>x.s).length;
   best=`<div class="best${G.showBest?' open':''}" tabindex="0"><button class="bestc" data-act="besttoggle"><b>★ ${tx('top')}</b>${L.slice(0,3).map(x=>`<span class="bc">${x.t?avatar(x.t,22):''}${esc(x.n)}</span>`).join('')}<span class="more2">${tx('showAll')} ▴</span></button>
    <div class="bestp"><h3>★ ${tx('top')}</h3>${L.slice(0,10).map((x,k)=>{const p=plc(x);return`<div class="br" style="--d:${(k*.06).toFixed(2)}s"><span class="md m${p<=3?p:0}">${p}</span>${x.t?avatar(x.t,34):''}<span class="bn">${esc(x.n)}</span><span class="bbar"><i style="width:${Math.max(4,x.s/mx*100)}%;background:${x.t?x.t.color:'#fff'}"></i></span><span class="bs">${x.s}</span></div>`}).join('')}</div></div>`}}
 return stageWrap(`<div class="conf" aria-hidden="true">${conf}</div>${topBar()}<div class="body"><h1 class="winner">${rk.length?(tie?tx('tie'):esc(rk[0].name)+' '+tx('wins')):tx('final')}</h1><div class="podium">${pod}</div>${rest?`<div class="rest">${rest}</div>`:''}</div>
 <div class="ctl">${best||'<span class="grow"></span>'}<span class="grow"></span><button data-act="back">↶ Back</button><button data-act="xres" title="Download the results as a table (Excel) — also saved under Library → Results">⇩ Results</button><button class="nextb" data-act="endgame">End game & close room</button></div>`)}
const PHONE_HTML=/*PHONE*/'';
const SAMPLE=/*SAMPLE*/{};
function ensurePhone(){let el=document.getElementById('phonepanel');const want=view==='game'&&G&&G.demo&&G.phone;
 document.body.classList.toggle('withphone',!!want);
 if(!want){if(el)el.remove();return}
 if(!el){el=document.createElement('div');el.id='phonepanel';el.innerHTML=`<div class="pph"><span>Phone preview</span><button data-act="phonetoggle" title="Hide">–</button></div><div class="ppf"><iframe title="Phone preview"></iframe></div>`;document.body.appendChild(el);
  const fr=el.querySelector('iframe');if(/^https?:$/.test(location.protocol))fr.src='phone.html?demo=1';else fr.srcdoc=PHONE_HTML.replace('<'+'head>','<'+'head><script>window.QL_DEMO_MODE=1;window.QL_DEMO_PIN="000000"</'+'script>')}}
function afterStage(){syncTimer();updAud();ensurePhone();autoSync();document.body.classList.toggle('calm',FX.calm());{const c=curQ();FX.fill(c&&G.sub==='open'?Object.keys(G.ans[c.qid]||{}).length/Math.max(1,expected()):0)}
 const sb=$('#sb');if(sb&&animKey!==sb.dataset.key){animKey=sb.dataset.key;const rows=[...sb.children];const h=rows[0]?rows[0].offsetHeight+12:0;
  rows.forEach(r=>{const d=+r.dataset.from||0;r.style.transition='none';r.style.transform=`translateY(${d*h}px)`;const f=r.querySelector('.fill');f.style.transition='none';f.style.width=r.dataset.w0+'%';const sc=r.querySelector('.sc');sc.textContent=r.dataset.s0});
  sb.offsetHeight;
  setTimeout(()=>{rows.forEach(r=>{r.style.transition='';r.style.transform='';const f=r.querySelector('.fill');f.style.transition='';f.style.width=r.dataset.w1+'%';countUp(r.querySelector('.sc'),+r.dataset.s0,+r.dataset.s1)})},450)}
 if(view==='game'){const cb=curBg();if(app.querySelector('.stage.wipe')&&prevBg!==cb){document.body.style.background=prevBg;clearTimeout(afterStage.t);afterStage.t=setTimeout(()=>{document.body.style.background=cb},800)}else document.body.style.background=cb;prevBg=cb}}
function countUp(el,a,b){if(a===b){el.textContent=b;return}const t0=performance.now(),D=1000;const f=t=>{const k=Math.min(1,(t-t0)/D),e=1-Math.pow(1-k,3);el.textContent=Math.round(a+(b-a)*e);if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)}
function softRender(pid){if(view!=='game')return;
 if(G.sub==='open'&&curQ()&&(isConsensus(curQ().q,curQ().r)||curQ().q.type==='list')){clearTimeout(softRender.t);softRender.t=setTimeout(render,200);return}
 if(G.sub==='open'){const el=$('#acount');if(el){const c=curQ();el.innerHTML=`${Object.keys(G.ans[c.qid]||{}).length}<small>/ ${expected()} ${tx('answered')}</small>`;el.classList.remove('bump');void el.offsetWidth;el.classList.add('bump');
   FX.ripple();FX.fill(Object.keys(G.ans[c.qid]||{}).length/Math.max(1,expected()));
   const pb=$('#aprog i');if(pb)pb.style.width=Math.min(100,Math.round(100*Object.keys(G.ans[c.qid]||{}).length/Math.max(1,expected())))+'%';return}}
 if(G.phase==='lobby'&&!modal)render()}

/* =================== SETTINGS / MODALS =================== */
function openSettings(){modal=settingsHTML();render()}
function settingsHTML(){return`<div class="mbg"><div class="mod" style="width:min(720px,100%)"><h3>Settings</h3><label><span class="lbl">Game server address (your Cloudflare Worker)</span><input id="srv" placeholder="https://quiz-live.yourname.workers.dev" value="${esc(CFG.server)}"></label><p class="small">Students join at this address. Quizzes are never stored there — only the game that is running.</p><label><span class="lbl">Staff code (only if the server owner set one)</span><input id="stcode" autocomplete="off" value="${esc(CFG.staff||'')}"></label><p id="srvmsg" class="small"></p><div class="row"><button class="pri" data-act="srvsave">Save</button><button data-act="srvtest">Test connection</button><button class="ghost" data-act="mclose">Close</button></div>
 <h3 style="margin-top:26px">Sounds</h3><p class="small" style="margin-top:-6px">Sounds play only on this computer. Replace any of them with your own clip (MP3, WAV or OGG) — it is saved in this browser. Defaults: game-show sounds and music from Mixkit and Pixabay, answer pop from Kenney (CC0).</p>
 <label class="row" style="margin:6px 0 4px"><span class="lbl" style="margin:0;width:110px">Volume</span><input type="range" min="0" max="1" step=".05" id="vol" value="${CFG.vol??.8}" style="flex:1;min-height:0;padding:0;border:0;box-shadow:none;accent-color:var(--brand)"></label>
 <label class="row" style="margin:0 0 10px"><span class="lbl" style="margin:0;width:110px">Music volume</span><input type="range" min="0" max="1" step=".05" id="mvol" value="${CFG.mvol??.5}" style="flex:1;min-height:0;padding:0;border:0;box-shadow:none;accent-color:var(--brand)"></label>
 <div style="display:grid;gap:6px">${SLOTS.map(([k,l])=>`<div class="row" style="justify-content:space-between;border-top:1px solid var(--line);padding-top:6px"><span style="flex:1;min-width:180px">${l}<br><span class="small">${CUSTOM[k]?'Your clip':SOUND_DEFAULTS[k]?'Default':'Built-in tune'}</span></span>
  <button class="ghost" data-act="sndtest" data-k="${k}" style="min-height:34px">▶</button><span class="fbtn"><button tabindex="-1" style="min-height:34px">Choose…</button><input type="file" accept="audio/*,.mp3,.wav,.ogg,.m4a" data-snd="${k}"></span>${CUSTOM[k]?`<button class="ghost" data-act="sndreset" data-k="${k}" style="min-height:34px">Reset</button>`:''}</div>${MUSIC_SLOTS.includes(k)?`<div class="pltracks">${(PL[k]||[]).map((t,i)=>`<span class="pltrack"><button class="ghost" data-act="pltest" data-k="${k}" data-i="${i}" title="Play">▶</button><span translate="no">${esc(t.name)}</span><button class="ghost" data-act="pldel" data-k="${k}" data-i="${i}" title="Remove">✕</button></span>`).join('')}<span class="fbtn"><button tabindex="-1" class="ghost" style="min-height:30px">+ Add tracks…</button><input type="file" multiple accept="audio/*,.mp3,.wav,.ogg,.m4a" data-pl="${k}"></span>${(PL[k]||[]).length?`<span class="small">${1+(PL[k]||[]).length} tracks take turns, one per question</span>`:''}</div>`:''}`).join('')}</div></div></div>`}
function impModal(){modal=`<div class="mbg"><div class="mod"><h3>Import</h3><label><span class="lbl">Paste JSON — a Quiz Live quiz, or Quiz Board sets</span><textarea id="impt"></textarea></label>
 <p><label class="small">…or choose quiz files (.json / Quiz Board .html) — several at once work, or just drag them into the window <input type="file" multiple accept=".json,.jsonc,.html,.htm,.txt,application/json,text/html" id="impf" style="min-height:0;border:0;padding:4px 0;background:none"></label></p><p id="imperr" style="color:#c0261b"></p>
 <p class="small" style="margin:0 0 10px">Make a quiz with AI: <button class="ghost" data-act="eguide" style="min-height:30px;padding:2px 10px">Copy AI instructions</button> — paste them into Copilot, ChatGPT etc., add your topic, and paste the answer above.</p><div class="row"><button class="pri" data-act="impdo">Import</button><button data-act="mclose">Cancel</button></div></div></div>`;render()}

function staffModal(retry){modal=`<div class="mbg"><div class="mod"><h3>Staff code / Kollegiums-Code</h3><p>This game server is for staff only. Enter the code you got from the colleague who runs it.<br><span class="small">Dieser Spielserver ist nur für Lehrkräfte. Gib den Code ein, den du von der Kollegin / dem Kollegen bekommen hast, der ihn betreibt.</span></p><input id="stc" autocomplete="off" value="${esc(CFG.staff||'')}"><p id="stcmsg" class="small" style="color:#c0261b"></p><div class="row"><button class="pri" data-act="stcsave" data-r="${retry?1:''}">OK</button><button data-act="mclose">Cancel</button></div></div></div>`;render();setTimeout(()=>$('#stc')?.focus(),30)}
const GUIDE_DE=`<h4>1 · Ausprobieren</h4><p>Bei jedem Quiz auf <b>Demo</b> klicken: simulierte Schüler*innen spielen mit, rechts erscheint eine Handy-Vorschau, in der du selbst mitspielen kannst. Nichts wird ins Internet geschickt.</p>
<h4>2 · Quiz erstellen</h4><ul><li><b>+ New quiz</b>: Runden und Fragen im Editor anlegen (Multiple Choice, Lückentext, Fehlersuche, Zuordnen, Skizze, Vokabel-Rennen …).</li><li><b>Quizlet-Set</b>: im Editor „Quizlet-Set importieren …“ – Export aus Quizlet einfügen, fertig.</li><li><b>Mit KI</b>: unter <b>Importieren</b> auf „KI-Anleitung kopieren“ klicken, in Copilot, ChatGPT o. Ä. einfügen, Thema dazuschreiben und die Antwort unter Import einfügen.</li><li><b>Dateien</b>: Quiz-Dateien (.json) einfach ins Browserfenster ziehen – auch mehrere auf einmal.</li></ul>
<h4>3 · Quiz-Ordner im Kollegium (IServ)</h4><p>Jedes Quiz lässt sich über <b>Exportieren</b> als Datei speichern. Legt in IServ einen gemeinsamen Ordner an (z. B. „Quiz Live – Englisch“) und ladet die Dateien dort hoch. Wer ein Quiz nutzen möchte, lädt es aus IServ herunter und zieht es hier ins Fenster.<br><span class="small">Tipp: Mit Chrome/Edge kannst du unter „Quizze in einem Ordner auf diesem Laptop speichern …“ z. B. deinen Quiz-Live-Ordner wählen – darin entsteht ein Ordner „Quiz Library“, in dem alle Quizze als Dateien landen. Neue Dateien darin erscheinen automatisch.</span></p>
<h4>4 · Spielen</h4><ol><li>Laptop an den Beamer, auf <b>▶ Play</b> klicken.</li><li><b>Lehreransicht:</b> Erweiterst du den Bildschirm, klicke im Spiel oben auf „Lehreransicht“. Ein zweites Fenster bleibt auf deinem Laptop: das Beamerbild zum Anklicken plus die Lösung, deine Notiz und wer noch nicht geantwortet hat. Das Spielfenster ziehst du auf den Beamer und drückst dort F.</li><li>Spielform wählen: einzeln, Teams mit eigenen Handys oder ein Gerät pro Team.</li><li><b>Lobby öffnen</b>: Die Schüler*innen scannen den QR-Code oder öffnen die Adresse und geben den PIN ein – keine App, kein Konto.</li><li>Mit <b>Weiter ▸</b> (oder Pfeiltaste →) durch das Spiel führen; die Leertaste pausiert den Timer.</li></ol>
<h4>5 · Ergebnisse</h4><p>Jedes Spiel wird automatisch gespeichert (<b>Ergebnisse</b>). Die Tabelle öffnet sich in Excel: Name, % richtig (ohne Tempo-Bonus), auf Wunsch eine Notenspalte, % pro Frage.</p>
<h4>6 · Datenschutz</h4><p>Quizze und Ergebnisse bleiben in deinem Browser. Während eines Spiels laufen nur die eingegebenen Namen und Antworten über den Spielserver; der Raum wird nach dem Spiel gelöscht. Lass die Schüler*innen nur Vornamen oder Spitznamen eingeben – bei Wertung: Vorname + Initial.</p>`;
const GUIDE_EN=`<h4>1 · Try it</h4><p>Click <b>Demo</b> on any quiz: simulated students play along, and a phone preview on the right lets you join yourself. Nothing is sent to the internet.</p>
<h4>2 · Make a quiz</h4><ul><li><b>+ New quiz</b>: build rounds and questions in the editor (multiple choice, gap fill, error hunt, matching, sketch, vocab race …).</li><li><b>Quizlet set</b>: in the editor, “Import Quizlet set…” — paste a Quizlet export.</li><li><b>With AI</b>: under <b>Import</b>, click “Copy AI instructions”, paste them into Copilot, ChatGPT etc., add your topic and paste the answer back under Import.</li><li><b>Files</b>: drag quiz files (.json) into this window — several at once work too.</li></ul>
<h4>3 · Sharing quizzes (IServ)</h4><p>Save any quiz as a file with <b>Export</b>. Create a shared IServ folder and upload the files there. To use one, download it from IServ and drag it into this window.<br><span class="small">Tip: in Chrome/Edge, “Save quizzes in a folder on this laptop…” lets you pick e.g. your Quiz Live folder – a “Quiz Library” folder is created inside, every quiz is saved there as a file, and new files in it show up automatically.</span></p>
<h4>4 · Play</h4><ol><li>Connect the laptop to the projector and click <b>▶ Play</b>.</li><li><b>Teacher view:</b> if you extend your screen, click “Teacher view” at the top of the game. A second window stays on your laptop: the projector screen (clickable) plus the answer, your note and who hasn’t answered yet. Drag the game window to the projector and press F there.</li><li>Choose solo, teams with their own phones, or one device per team.</li><li><b>Open the lobby</b>: students scan the QR code or open the address and enter the PIN — no app, no account.</li><li>Use <b>Next ▸</b> (or the → key) to move through the game; the space bar pauses the timer.</li></ol>
<h4>5 · Results</h4><p>Every game is saved automatically (<b>Results</b>). The table opens in Excel: name, % correct (no speed bonus), an optional grade column, % per question.</p>
<h4>6 · Data protection</h4><p>Quizzes and results stay in your browser. During a game only the names and answers typed in pass through the game server; the room is deleted afterwards. Let students use first names or nicknames — for graded games, first name + initial.</p>`;
function guideModal(l){l=l||UI;lsSet('ql-guidelang',l);lsSet('ql-seen',1);
 modal=`<div class="mbg"><div class="mod wide guide" translate="no"><div class="row" style="justify-content:space-between;align-items:center"><h3 style="margin:0">${l==='de'?'Kurzanleitung':'Quick start'}</h3><span class="seg"><button class="${l==='de'?'on':''}" data-act="guide" data-l="de">Deutsch</button><button class="${l==='en'?'on':''}" data-act="guide" data-l="en">English</button></span></div>${l==='de'?GUIDE_DE:GUIDE_EN}<div class="row"><button class="pri" data-act="mclose">${l==='de'?'Los geht’s':'Got it'}</button></div></div></div>`;render()}
async function importFiles(files){let n=0,bad=[];for(const f of files){try{const qs=parseImport(await f.text());for(const q of qs){if(LV.f&&!q.folder&&!LV.q)q.folder=LV.f;await LIB.save(q);n++}}catch(e){bad.push(f.name)}}
 modal=null;await loadLib();render();toast(n?`Imported ${n} quiz${n===1?'':'zes'}${bad.length?' · could not read: '+bad.join(', '):''}`:'Could not read '+bad.join(', '))}
/* keep the projector laptop awake while a game is on screen */
const WAKE={l:null,async sync(){try{const want=view==='game'&&!document.hidden&&'wakeLock' in navigator;if(want&&!this.l){this.l=await navigator.wakeLock.request('screen');this.l.addEventListener('release',()=>{this.l=null})}else if(!want&&this.l){const l=this.l;this.l=null;await l.release()}}catch(e){}}};
document.addEventListener('visibilitychange',()=>WAKE.sync());setInterval(()=>WAKE.sync(),5000);
const evEl=e=>{const t=e.target;return t&&(t.nodeType===1?t:t.parentElement)};
document.addEventListener('fullscreenchange',()=>{if(view!=='game')render()});
/* pictures: a web link, or many files at once into the questions that still wait for one */
function setImageLink(q,u){q.image=u;delete q.needImg;ed.dirty=true;
 if(q.type==='hotspot'){q.phoneImg=u;const im=new Image();im.onload=()=>{q.ar=im.naturalHeight/im.naturalWidth||.75;render()};im.src=u}
 const im=new Image();im.onerror=()=>toast('This picture link could not be loaded — check it in a new tab');im.src=u;render()}
function waitingQs(){const out=[];ed.d.rounds.forEach((r,ri)=>r.qs.forEach((q,qi)=>{if(!q.image&&(q.needImg||q.revealImg||q.type==='hotspot'))out.push([ri,qi])}));return out}
function addPictures(files){files=[...files].filter(f=>/^image\//.test(f.type)).sort((a,b)=>a.name.localeCompare(b.name,undefined,{numeric:true}));if(!files.length)return;
 let slots=waitingQs();
 if(!slots.length){const r=ed.d.rounds[ed.tab];const from=Math.max(0,ed.qi);slots=r.qs.map((q,qi)=>[ed.tab,qi]).filter(([,qi])=>qi>=from&&!r.qs[qi].image)}
 const n=Math.min(files.length,slots.length);if(!n){toast('No question without a picture here — select a question first');return}
 let done=0;files.slice(0,n).forEach((f,k)=>{const [ri,qi]=slots[k];const q=ed.d.rounds[ri].qs[qi];
  shrinkImage(f,1400,u=>{q.image=u;delete q.needImg;const fin=()=>{done++;ed.dirty=true;if(done===n){render();toast(`${n} picture${n>1?'s':''} added`+(files.length>n?` · ${files.length-n} left over`:''))}};
   if(q.type==='hotspot')shrink2(f,640,.68,(pu,w,h)=>{q.phoneImg=pu;q.ar=h/w;fin()});else fin()})})}
document.addEventListener('dragover',e=>{if(view!=='edit'||!e.dataTransfer||![...e.dataTransfer.types].includes('Files'))return;e.preventDefault();document.body.classList.add('picdrop')});
document.addEventListener('dragleave',e=>{if(view==='edit'&&!e.relatedTarget)document.body.classList.remove('picdrop')});
document.addEventListener('drop',e=>{if(view!=='edit'||!e.dataTransfer||!e.dataTransfer.files.length)return;e.preventDefault();document.body.classList.remove('picdrop');addPictures(e.dataTransfer.files)});
let dragCard=null;
document.addEventListener('dragstart',e=>{const c=evEl(e)?.closest('[data-qdrag]');if(!c||view!=='lib')return;dragCard=+c.dataset.qdrag;window.getSelection()?.removeAllRanges();e.dataTransfer.effectAllowed='move';try{e.dataTransfer.setData('text/plain','quiz')}catch(x){}c.classList.add('dragging')});
document.addEventListener('dragover',e=>{if(dragCard==null)return;const t=evEl(e)?.closest('[data-fdrop]');app.querySelectorAll('.fdropin').forEach(x=>x!==t&&x.classList.remove('fdropin'));if(!t)return;e.preventDefault();e.stopImmediatePropagation();t.classList.add('fdropin')},true);
document.addEventListener('dragend',()=>{dragCard=null;app.querySelectorAll('.fdropin,.dragging').forEach(x=>x.classList.remove('fdropin','dragging'))});
document.addEventListener('drop',e=>{if(dragCard==null)return;const t=evEl(e)?.closest('[data-fdrop]');const i=dragCard;dragCard=null;e.preventDefault();e.stopImmediatePropagation();app.querySelectorAll('.fdropin,.dragging').forEach(x=>x.classList.remove('fdropin','dragging'));if(t)moveQuiz(i,t.dataset.fdrop)},true);
let dragQ=null;
document.addEventListener('dragstart',e=>{const el=evEl(e)?.closest('[data-drag]');if(!el||view!=='edit')return;dragQ=el.dataset.drag;e.dataTransfer.effectAllowed='move';try{e.dataTransfer.setData('text/plain',dragQ)}catch(x){}el.classList.add('dragging')});
document.addEventListener('dragover',e=>{if(!dragQ)return;const t=evEl(e)?.closest('[data-drop]');app.querySelectorAll('.dropin').forEach(x=>x!==t&&x.classList.remove('dropin'));if(!t)return;e.preventDefault();t.classList.add('dropin')});
document.addEventListener('dragend',()=>{dragQ=null;app.querySelectorAll('.dropin,.dragging').forEach(x=>x.classList.remove('dropin','dragging'))});
document.addEventListener('drop',e=>{if(!dragQ||view!=='edit')return;const t=evEl(e)?.closest('[data-drop]');const src=dragQ;dragQ=null;if(!t)return;e.preventDefault();e.stopImmediatePropagation();const [r1,i1]=src.split('.').map(Number);let [r2,i2]=t.dataset.drop.split('.').map(Number);
 const R=ed.d.rounds;if(r1===r2&&(i2===i1||i2===i1+1&&!t.classList.contains('eoq'))){render();return}const [q]=R[r1].qs.splice(i1,1);if(r1===r2&&i1<i2)i2--;R[r2].qs.splice(i2,0,q);ed.tab=r2;ed.qi=i2;ed.meta=false;ed.dirty=true;render()},true);
document.addEventListener('dragover',e=>{if(view==='lib'&&[...(e.dataTransfer?.types||[])].includes('Files')){e.preventDefault();document.body.classList.add('dropping')}});
document.addEventListener('dragleave',e=>{if(!e.relatedTarget)document.body.classList.remove('dropping')});
document.addEventListener('drop',e=>{document.body.classList.remove('dropping');if(view!=='lib'||!e.dataTransfer?.files?.length)return;e.preventDefault();importFiles([...e.dataTransfer.files].filter(f=>/\.(json|jsonc|html?|txt)$/i.test(f.name)))});
async function doImport(txt){try{const qs=parseImport(txt);for(const q of qs){if(LV.f&&!q.folder&&!LV.q)q.folder=LV.f;await LIB.save(q)}modal=null;await loadLib();toast('Imported '+qs.length)}catch(e){const p=$('#imperr');if(p)p.textContent='Could not read that — check the format.'}}
function ask(msg,fn,yes='Yes'){const [h,...rest]=String(msg).split('\n');modal=`<div class="mbg"><div class="mod" role="alertdialog"><h3>${esc(h)}</h3>${rest.length?`<p class="small" style="white-space:pre-line;font-size:14px">${esc(rest.join('\n'))}</p>`:''}<div class="row"><button class="pri" data-act="myes">${esc(yes)}</button><button data-act="mclose">Cancel</button></div></div></div>`;ask.fn=fn;render()}

/* =================== ACTIONS =================== */
const A={
 newquiz(){openEditor(normQuiz({title:UI==='de'?'Neues Quiz':'New quiz',lang:UI,folder:LV.q?'':LV.f,rounds:[{name:'',style:'classic',timer:20,qs:[newQ('choice',UI)]}]}))},
 setui(d){setUI(d.l)},
 tview(){TV.open()},
 clopen(){classModal()},cledit(d){classModal(d.id)},clback(){classModal()},clclose(){modal=null;render()},
 clsave(d){const name=($('#clname')?.value||'').trim().slice(0,30);const names=[...new Set(($('#clnames')?.value||'').split('\n').map(x=>x.replace(/\s+/g,' ').trim().slice(0,24)).filter(Boolean))].slice(0,200);
  if(!name||!names.length){toast(UI==='de'?'Name und mindestens ein Name nötig':'A list name and at least one name are needed');return}
  const L=CLS.all();if(d.id==='new'){const id=uid();L.push({id,name,names});if(SU)SU.cls=id}else{const c=L.find(x=>x.id===d.id);if(c){c.name=name;c.names=names}}CLS.save(L);classModal()},
 cldel(d){ask(UI==='de'?'Diese Klassenliste löschen?':'Delete this class list?',()=>{CLS.save(CLS.all().filter(x=>x.id!==d.id));if(SU&&SU.cls===d.id)SU.cls='';classModal()},UI==='de'?'Löschen':'Delete')},
 eundo(){edUndo(true)},eredo(){edUndo(false)},
 async pldel(d){const L=(await IDB.get('pl:'+d.k))||[];L.splice(+d.i,1);await IDB.set('pl:'+d.k,L);await loadCustomSounds();modal=settingsHTML();render()},
 async pltest(d){const was=G;if(!G)G={sound:true};if(MUSIC){musicStop()}else{const r=await playBuf(d.k+'#'+d.i,{vol:mvol()});if(r){MUSIC=r;setTimeout(()=>{if(MUSIC===r)musicStop()},6000)}}if(!was)G=null},
 async rate(d){const z=quizzes[+d.i];const v=+d.v;if(z.rating===v)delete z.rating;else z.rating=v;try{await LIB.save(z,true)}catch(e){}refreshCards()},
 qstats(d){statsModal(+d.i)},
 print(d){printModal(+d.i)},
 printdo(d){modal=null;render();printQuiz(+d.i,d.k)},
 fixq(d){const z=quizzes[+d.i];const L=quizIssues(z);openEditor(z);if(L[0]){ed.tab=L[0].ri;ed.qi=L[0].qi;render();eoScroll()}},
 autohold(){AUTO.held=!AUTO.held;if(!AUTO.held)AUTO.until=Date.now()+AUTO.dur;autoSync();TV.post()},
 lfold(d){LV.f=d.f||'';LV.q='';lsSet('ql-libf',LV.f);render()},
 lnewf(){const base=LV.q?'':LV.f;folderModal(base?`New folder in ${base.replace(/\//g,' › ')}`:'New folder','',async n=>{const p=cleanFolder(base?base+'/'+n:n);if(!p)return;await LIB.mkFolder(p);LV.f=p;LV.q='';lsSet('ql-libf',p);await loadLib()})},
 lrenf(){const f=LV.f,nm=f.split('/').pop(),par=f.split('/').slice(0,-1).join('/');folderModal('Rename folder',nm,async n=>{const to=cleanFolder(par?par+'/'+n:n);if(!to||to===f)return;await LIB.renameFolder(f,to);LV.f=to;lsSet('ql-libf',to);await loadLib()},'Rename')},
 ldelf(){const f=LV.f,n=fCount(f);if(n){toast(`This folder still has ${n} quiz${n>1?'zes':''} — move or delete ${n>1?'them':'it'} first`);return}
  ask(`Delete the empty folder “${f.replace(/\//g,' › ')}”?`,async()=>{try{await LIB.rmFolder(f)}catch(e){toast('The folder could not be deleted — it may contain other files')}LV.f=f.split('/').slice(0,-1).join('/');lsSet('ql-libf',LV.f);await loadLib()},'Delete')},
 lmove(d){moveModal(+d.i)},
 async mvok(d){const nw=$('#mvnew')?.value.trim();const sel=document.querySelector('input[name=mvf]:checked');const f=nw?cleanFolder(nw):(sel?sel.value:'');modal=null;await moveQuiz(+d.i,f)},
 async fok(){const v=$('#fname')?.value.trim();const cb=folderModal.cb;modal=null;if(v&&cb)await cb(v);render()},
 imp(){impModal()},impdo(){doImport($('#impt').value)},
 settings(){openSettings()},
 async srvtest(){const v=$('#srv').value.trim().replace(/\/$/,'');const m=$('#srvmsg');m.textContent='Testing…';try{const r=await fetch(v+'/api/ping');const j=await r.json();m.textContent=j.app==='quiz-live'?'✓ Connected.':'That server is not a Quiz Live server.'}catch(e){m.textContent='✗ Could not reach it.'}},
 async sndtest(d){const was=G;const tmp=G||{sound:true};if(!G)G=tmp;if(MUSIC_SLOTS.includes(d.k)){if(MUSIC){musicStop()}else{const r=await playBuf(d.k,{vol:mvol()});if(r){MUSIC=r;setTimeout(()=>{if(MUSIC===r)musicStop()},6000)}}}else sfx(d.k);if(!was)G=null},
 async sndreset(d){await IDB.del('snd:'+d.k);await loadCustomSounds();modal=settingsHTML();render()},
 srvsave(){CFG.staff=($('#stcode')?.value||'').trim();CFG.server=$('#srv').value.trim().replace(/\/$/,'');if(CFG.server&&!/^https?:\/\//.test(CFG.server))CFG.server='https://'+CFG.server;lsSet('ql-cfg',CFG);modal=null;render()},
 async pickdir(){try{await LIB.pick();await loadLib();const old=[];for(const k of await IDB.keys())if(String(k).startsWith('q:'))old.push(k);if(old.length)ask(`Copy the ${old.length} quiz${old.length>1?'zes':''} from browser storage into this folder?`,async()=>{for(const k of old){const q=await IDB.get(k);delete q._file;await LIB.save(q)}await loadLib()},'Copy them')}catch(e){}},
 async regrant(){await LIB.regrant();await loadLib()},
 async forgetdir(){await LIB.forget();await loadLib()},
 play(d){const z=quizzes[+d.i];const L=quizIssues(z);if(!L.length)return openSetup(z);ask(`${L.length} question${L.length>1?'s are':' is'} not finished:\n${issueText(z,L)}`,()=>openSetup(z),'Play anyway')},
 demo(d){openSetup(quizzes[+d.i],true)},
 todemo(){modal=null;SU.demo=true;render()},
 async addsample(){const q=normQuiz({...SAMPLE,id:uid(),folder:LV.f});await LIB.save(q);await loadLib()},
 edit(d){openEditor(quizzes[+d.i])},
 async dupe(d){const q=clone(quizzes[+d.i]);q.id=uid();delete q._file;delete q._hay;q.title+=' (copy)';await LIB.save(q);await loadLib()},
 export(d){const q=clone(quizzes[+d.i]);delete q._file;download(slug(q.title)+'.json',JSON.stringify(q,null,1),'application/json')},
 del(d){const q=quizzes[+d.i];ask(`Delete “${q.title}”?`,async()=>{await LIB.remove(q);await loadLib()},'Delete')},
 // editor
 etab(d){ed.tab=+d.i;ed.qi=-1;ed.meta=false;render()},
 eselr(d){ed.tab=+d.r;ed.qi=-1;ed.meta=false;render();window.scrollTo(0,0)},
 eselq(d){ed.tab=+d.r;ed.qi=+d.i;ed.meta=false;render();window.scrollTo(0,0)},
 emeta(){ed.meta=!ed.meta;render();window.scrollTo(0,0)},
 eaddpick(d){ed.tab=+d.r;ed.qi=-1;ed.meta=false;render();setTimeout(()=>$('#epick')?.scrollIntoView({block:'start',behavior:'smooth'}),30)},
 enav(d){const all=[];ed.d.rounds.forEach((x,ri)=>x.qs.forEach((_,qi)=>all.push([ri,qi])));let k=all.findIndex(([a,b])=>a===ed.tab&&b===ed.qi)+ +d.d;if(all[k]){[ed.tab,ed.qi]=all[k];render();window.scrollTo(0,0);eoScroll()}},
 ecor(d){const q=getPath(ed.d,d.q),i=+d.o;const multi=q.correct.length>1||ed.multi[q.id];if(!multi)q.correct=[i];else if(q.correct.includes(i)){if(q.correct.length>1)q.correct=q.correct.filter(x=>x!==i)}else q.correct=[...q.correct,i].sort();ed.dirty=true;render()},
 eaddround(){ed.d.rounds.push({id:uid(),name:'',style:'classic',timer:20,qs:[]});ed.tab=ed.d.rounds.length-1;ed.qi=-1;ed.meta=false;ed.dirty=true;render();eoScroll()},
 edelround(){const r=ed.d.rounds[ed.tab];const go=()=>{ed.d.rounds.splice(ed.tab,1);ed.tab=Math.max(0,ed.tab-1);ed.qi=-1;ed.dirty=true};if(r.qs.length)ask(`Remove round “${r.name||ed.tab+1}” and its ${r.qs.length} questions?`,go,'Remove');else{go();render()}},
 emoveround(d){const i=ed.tab,j=i+ +d.d;const R=ed.d.rounds;[R[i],R[j]]=[R[j],R[i]];ed.tab=j;ed.dirty=true;render()},
 eaddq(d){const Q=ed.d.rounds[ed.tab].qs;if(d.k==='odd'){const q=newQ('choice',ed.d.lang);q.q=ed.d.lang==='de'?'Was passt nicht dazu?':'Which one is the odd one out?';q.note=ed.d.lang==='de'?'Begründung beim Aufdecken besprechen.':'Ask why when you reveal it.';Q.push(q)}else Q.push(newQ(d.k,ed.d.lang));ed.qi=Q.length-1;ed.meta=false;ed.dirty=true;render();window.scrollTo(0,0);eoScroll();setTimeout(()=>app.querySelector('.qe textarea')?.focus(),30)},
 emoveq(d){const Q=ed.d.rounds[ed.tab].qs,i=+d.i,j=i+ +d.d;[Q[i],Q[j]]=[Q[j],Q[i]];ed.qi=j;ed.dirty=true;render();eoScroll()},
 edupq(d){const Q=ed.d.rounds[ed.tab].qs;const c=clone(Q[+d.i]);c.id=uid();Q.splice(+d.i+1,0,c);ed.qi=+d.i+1;ed.dirty=true;render();window.scrollTo(0,0);toast('Copy added below — you are editing the copy')},
 tnreset(d){const t=G.teams.find(x=>x.id===+d.t);if(!t||!t.orig)return;ask(`Reset “${t.name}” to “${t.orig.name}”?`,()=>{t.name=t.orig.name;t.icon=t.orig.icon;delete t.orig;persist();sendNet({t:'lobby',lobby:lobbyInfo()});render()},'Reset')},
 async relib(){await loadLib();render();toast('Folder reloaded')},
 guide(d){guideModal(d&&d.l)},
 async stcsave(d){const v=$('#stc').value.trim();const m=$('#stcmsg');try{const r=await fetch(CFG.server.replace(/\/$/,'')+'/api/staff',{method:'POST',headers:{'X-Staff-Code':v}});if(r.status===401){m.textContent='That code is not right. / Der Code stimmt nicht.';return}}catch(e){m.textContent='Server not reachable.';return}CFG.staff=v;lsSet('ql-cfg',CFG);modal=null;render();if(d.r)startGame()},
 qlmodal(){qlModal()},results(){resultsModal()},resdl(d){const r=lsGet('ql-results',[])[+d.i];if(r)download(resFile(r),r.tab?csvFrom(r.tab,lsGet('ql-scale','')):r.csv,'text/csv;charset=utf-8')},resdel(d){const L=lsGet('ql-results',[]);L.splice(+d.i,1);lsSet('ql-results',L);resultsModal()},xres(){exportNow()},qlgo(){qlApply()},ecopyto(d){copyToModal(+d.i)},ecopygo(){copyToApply()},
 edelq(d){const Q=ed.d.rounds[ed.tab].qs,i=+d.i;ask(`Delete question ${i+1}${Q[i].q?` (“${qShort(Q[i]).slice(0,50)}”)`:''}?`,()=>{Q.splice(i,1);ed.qi=Math.min(i,Q.length-1);ed.dirty=true},'Delete')},
 eaddopt(d){getPath(ed.d,d.q).options.push({x:''});ed.dirty=true;render()},
 ermopt(d){const q=getPath(ed.d,d.q),o=+d.o;q.options.splice(o,1);q.correct=q.correct.filter(i=>i!==o).map(i=>i>o?i-1:i);if(!q.correct.length)q.correct=[0];ed.dirty=true;render()},
 ermcover(){delete ed.d.cover;ed.dirty=true;render()},
 ermimg(d){const q=getPath(ed.d,d.q);delete q.image;delete q.phoneImg;delete q.revealImg;ed.dirty=true;render()},
 ermaud(d){const q=getPath(ed.d,d.q);delete q.audio;delete q.autoplay;ed.dirty=true;render()},
 ermoimg(d){delete getPath(ed.d,d.q).options[+d.o].img;ed.dirty=true;render()},
 async esave(){await saveEd();toast('Saved')},
 async esaveplay(){const q=await saveEd();if(q.rounds.some(r=>r.qs.length))openSetup(q)},
 eclose(){if(ed.dirty)ask('Close without saving?',()=>{ed=null;view='lib';loadLib()},'Discard changes');else{ed=null;view='lib';loadLib()}},
 ecopy(){const q=cleanQuiz(ed.d);delete q._file;copyText(JSON.stringify(q,null,1))},
 eguide(){copyText(GUIDE)},
 // setup
 sumode(d){SU.mode=d.k;render()},
 suicon(d){const i=+d.i;const cur=SU.icons[i]||ICON_KEYS[i];let k=ICON_KEYS.indexOf(cur);do{k=(k+1)%ICON_KEYS.length}while(SU.icons.includes(ICON_KEYS[k])&&SU.icons.indexOf(ICON_KEYS[k])<SU.nteams);SU.icons[i]=ICON_KEYS[k];render()},
 ecolor(d){ed.d.rounds[ed.tab].color=d.c;ed.dirty=true;render()},
 suaddteam(){SU.nteams++;render()},surmteam(){SU.nteams--;render()},
 openlobby(){startGame()},
 tolib(){view='lib';stopAudio();musicStop();loadLib()},
 resumegame(){view='game';SL=G.quiz.lang;if(!ws||ws.readyState>1)connect();render()},
 endgame(){ask('End the game and close the room? Students will be disconnected. (The results stay saved under Results.)',()=>{saveResults();try{TV.ch&&TV.ch.postMessage({t:'bye'})}catch(e){}sendNet({t:'end'});const w=ws;ws=null;try{w?.close()}catch(e){}if(G?.demo)DEMO.stop();stopTimer();stopAudio();musicStop();G=null;IDB.del('game');view='lib';loadLib()},'End game')},
 // stage
 next(){next()},
 full(){const el=document.documentElement;try{(document.fullscreenElement?document.exitFullscreen():el.requestFullscreen?.())?.catch?.(()=>{})}catch(e){}},
 kick(d){const p=G.players[d.p];ask(`Remove ${p?.name||'this player'} from the game?`,()=>{sendNet({t:'kick',pid:d.p});delete G.players[d.p];persist()},'Remove')},
 movep(d){const p=G.players[d.p];if(!p)return;const ids=G.teams.map(t=>t.id);const i=ids.indexOf(p.team);p.team=ids[(i+1)%ids.length];sendNet({t:'setTeam',pid:d.p,team:p.team});persist();render()},
 shuffle(){shuffleTeams()},
 tpause(){pauseTimer()},tadd(){addTime(10)},
 audio(){playAudio()},songmore(){const c=curQ();if(c&&c.q.song){if(!AUD||AUD._q!==c.qid){playSong(c);setTimeout(()=>{if(AUD)AUD._stop=1e9},50)}else playSong(c,true)}},
 async songsearch(d){const p=d.q;const inp=document.querySelector(`[data-songq="${p}"]`);const term=(inp?.value||'').trim();if(!term)return;songUI[p]={busy:1,term};render();const r=await fetchSong({q:term});songUI[p]={term,res:r,err:r.length?'':'Nothing found — check the spelling or add the artist.'};render()},
 songpick(d){const q=getPath(ed.d,d.q);const r=(songUI[d.q]?.res||[])[+d.i];if(!r)return;q.song={...(q.song||{len:10,from:0}),term:songUI[d.q].term,id:r.id,title:r.title,artist:r.artist,art:r.art,preview:r.preview};if(q.autoplay==null)q.autoplay=true;delete songUI[d.q];ed.dirty=true;render()},
 songchange(d){const q=getPath(ed.d,d.q);songUI[d.q]={term:q.song?.term||((q.song?.title||'')+' '+(q.song?.artist||'')).trim()};render()},
 songdel(d){const q=getPath(ed.d,d.q);delete q.song;delete songUI[d.q];ed.dirty=true;render()},
 async songlinkall(){if(ed.linking)return;ed.linking=1;render();let miss=0;for(const r of ed.d.rounds)for(const q of r.qs)if(q.song&&!q.song.preview){await resolveSong(q);if(!q.song.preview)miss++}ed.linking=0;ed.dirty=true;render();toast(miss?miss+' song(s) not found — search them by hand':'All songs linked')},
 songadd(d){songUI[d.q]={term:''};render()},
 songtest(d){const q=getPath(ed.d,d.q);if(!q.song?.preview)return;if(window._st&&!window._st.paused){window._st.pause();window._st=null;return}const a=new Audio(q.song.preview);window._st=a;a.addEventListener('loadedmetadata',()=>{try{a.currentTime=q.song.from||0}catch(e){}},{once:true});a.ontimeupdate=()=>{if(q.song.len&&a.currentTime>=(q.song.from||0)+q.song.len)a.pause()};a.play().catch(()=>toast('Preview could not be played.'))},
 acc(d){const c=curQ();const acc=G.acc[c.qid]=G.acc[c.qid]||{};gradingKey=c.qid;const f=(()=>{const ans=Object.values(G.ans[c.qid]||{}).find(x=>norm(x.a)===d.k);return ans?grade(c.q,ans.a,acc).f:0})();gradingKey=null;acc[d.k]=f>=1?false:f>0?true:.5;persist();render()},
 accall(){const c=curQ();const acc=G.acc[c.qid]=G.acc[c.qid]||{};for(const x of Object.values(G.ans[c.qid]||{}))acc[norm(x.a)]=true;persist();render()},
 adj(d){const v=+d.d;if(G.mode==='solo')G.padj[d.id]=(G.padj[d.id]||0)+v;else{const t=G.teams.find(t=>t.id===+d.id);if(t)t.adj=(t.adj||0)+v}persist();pushView();render()},
 vote(){startVote()},
 bz(d){const c=curQ();const acc=G.acc[c.qid]=G.acc[c.qid]||{};acc['b:'+d.e]=d.v==='1';persist();if(d.v==='1'){sfx('bonus');closeQ();return}sfx('timeup');pushView();render()},
 skmark(d){const c=curQ();const acc=G.acc[c.qid]=G.acc[c.qid]||{};acc['p:'+d.p]=!acc['p:'+d.p];persist();render()},
 lacc(d){const c=curQ();const acc=G.acc[c.qid]=G.acc[c.qid]||{};const k='l:'+d.k;const x=Object.values(G.ans[c.qid]||{}).flatMap(v=>Array.isArray(v.a)?v.a:[]).find(t=>norm(t)===d.k);acc[k]=!T2.list.ok(c.q,d.k,x||d.k,acc);persist();render()},
 racc(d){const c=curQ();const acc=G.acc[c.qid]=G.acc[c.qid]||{};const k=accKey(+d.i,d.k);acc[k]=!T2.relay.partOk(c.q,+d.i,d.k,acc);persist();render()},
 tgrade(d){const c=curQ();const acc=G.acc[c.qid]=G.acc[c.qid]||{};const k='e:'+d.e;const f=+d.f;acc[k]=acc[k]===f?undefined:f;if(acc[k]===undefined)delete acc[k];persist();render()},
 hspick(d,b,e){const img=b.querySelector('img');if(!img||!e)return;const r=img.getBoundingClientRect();const q=getPath(ed.d,d.q);q.target.x=clamp01((e.clientX-r.left)/r.width);q.target.y=clamp01((e.clientY-r.top)/r.height);ed.dirty=true;render()},
 eadd2(d){const q=getPath(ed.d,d.q);q[d.k].push(d.k==='pairs'?{l:'',r:''}:{q:'',answers:[]});ed.dirty=true;render()},
 erm2(d){const q=getPath(ed.d,d.q);q[d.k].splice(+d.i,1);ed.dirty=true;render()},
 besttoggle(){G.showBest=!G.showBest;render()},
 phonetoggle(){G.phone=!G.phone;ensurePhone();render()},
 back(){if(G.pos>0){G.pos--;if(curStep().k==='hard'&&!hardList().length&&G.pos>0)G.pos--;const s=curStep();if(s.k==='q'){G.sub='scores'}G.phase='game';persist();pushView();render()}},
 wallf(){G.wallHide=!G.wallHide;render()},
 myes(){const f=ask.fn;modal=null;Promise.resolve(f?.()).then(render)},mclose(){modal=null;render()}
};

/* ---- Quizlet import ---- */
function parseCards(txt){const L=String(txt||'').split(/\r?\n/).map(x=>x.trim()).filter(Boolean);const seps=['\t',' - ',' – ',';',','];
 const sep=seps.find(sp=>L.filter(l=>l.includes(sp)).length>=Math.max(1,L.length*.6))||'\t';
 return L.map(l=>{const i=l.indexOf(sep);return i<0?null:{t:l.slice(0,i).trim(),d:l.slice(i+sep.length).trim()}}).filter(c=>c&&c.t&&c.d)}
function qlModal(){modal=`<div class="mbg"><div class="mod wide"><h3>Import a Quizlet set</h3>
 <p class="small" style="margin-top:0">In Quizlet: ⋯ → <b>Export</b> → Copy text (term and definition separated by a tab). Paste it here — other lists with “ - ” or “;” work too.</p>
 <textarea id="qlt" rows="7" placeholder="ambition&#9;a strong wish to achieve something&#10;to strive for&#9;to try very hard to get something"></textarea>
 <p class="small" id="qln" style="margin:6px 0">0 cards</p>
 <div class="qlopt"><span class="lbl">Make these questions</span>
 <label class="chk"><input type="checkbox" id="qlrace" checked><span><b>Vocab race</b> — all cards in ONE team task, like Quizlet Live (answers spread across the team’s phones)</span></label>
 <label class="chk"><input type="checkbox" id="qlmatch" checked><span>Match pairs — 6 cards each, up to <input type="number" id="qlmn" min="1" max="10" value="2" style="width:60px;min-height:30px;padding:2px 6px;display:inline-block"> questions</span></label>
 <label class="chk"><input type="checkbox" id="qldt"><span>Multiple choice: definition → term</span></label>
 <label class="chk"><input type="checkbox" id="qltd"><span>Multiple choice: term → definition</span></label>
 <label class="chk"><input type="checkbox" id="qltyp"><span>Typed answer: definition → write the term</span></label>
 <label class="chk"><input type="checkbox" id="qlstrict"><span>Typed answers: exact spelling only</span></label>
 <label class="chk"><input type="checkbox" id="qlmix" checked><span>Mix the order</span></label>
 <label><span class="lbl">Max. cards to use (0 = all)</span><input type="number" id="qlmax" min="0" value="0" style="max-width:120px"></label>
 <label><span class="lbl">Put them into</span><select id="qlto"><option value="new">a new round</option><option value="cur">the current round (${esc(ed.d.rounds[ed.tab].name||'Round '+(ed.tab+1))})</option></select></label></div>
 <p class="small" id="qlerr" style="color:#c0392b"></p>
 <div class="row"><button class="pri" data-act="qlgo">Add questions</button><button data-act="mclose">Cancel</button></div></div></div>`;render();
 const t=$('#qlt');t.addEventListener('input',()=>{const n=parseCards(t.value).length;$('#qln').textContent=n+' card'+(n===1?'':'s')+(n&&n<4?' — at least 4 needed for multiple choice':'')});t.focus()}
function qlApply(){let cards=parseCards($('#qlt').value);const err=m=>{$('#qlerr').textContent=m};if(cards.length<2)return err('Paste at least 2 cards (term, tab, definition).');
 const o={race:$('#qlrace').checked,mn:Math.max(1,+$('#qlmn').value||2),m:$('#qlmatch').checked,dt:$('#qldt').checked,td:$('#qltd').checked,ty:$('#qltyp').checked,strict:$('#qlstrict').checked,mix:$('#qlmix').checked,max:+$('#qlmax').value||0,to:$('#qlto').value};
 if(!o.race&&!o.m&&!o.dt&&!o.td&&!o.ty)return err('Choose at least one kind of question.');
 const shuf=a=>a.map(x=>[Math.random(),x]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);if(o.mix)cards=shuf(cards);if(o.max)cards=cards.slice(0,o.max);
 const de=ed.d.lang==='de',all=cards,qs=[];const clip=(x,n=90)=>x.length>n?x.slice(0,n-1)+'…':x;
 const mc=(stem,right,pool)=>{const wrong=shuf(pool.filter(x=>x!==right)).filter((x,i,a)=>a.indexOf(x)===i).slice(0,3);if(wrong.length<1)return null;const opts=shuf([right,...wrong]);const q=newQ('choice',ed.d.lang);q.q=stem;q.options=opts.map(x=>({x:clip(x,120)}));q.correct=[opts.indexOf(right)];return q};
 const items=[];
 cards.forEach(c=>{if(o.dt){const q=mc(de?`Welcher Begriff passt? — ${c.d}`:`Which word fits? — ${c.d}`,c.t,all.map(x=>x.t));if(q)items.push(q)}
  if(o.td){const q=mc(de?`Was bedeutet „${c.t}“?`:`What does “${c.t}” mean?`,c.d,all.map(x=>x.d));if(q)items.push(q)}
  if(o.ty){const q=newQ('typed',ed.d.lang);q.q=(de?'Wie heißt der Begriff? — ':'Write the word: ')+c.d;q.answers=c.t.split(/\s*[\/,]\s*/).filter(Boolean);q.strict=o.strict;items.push(q)}});
 if(o.mix)items.splice(0,items.length,...shuf(items));
 if(o.race&&cards.length>=4){const q=newQ('race',ed.d.lang);q.cards=cards.map(c=>c.t+'\t'+c.d).join('\n');q.time=Math.min(600,Math.max(90,cards.length*12));qs.push(q)}
 if(o.m){const mc=shuf(cards);for(let i=0,k=0;i<mc.length&&k<o.mn;i+=6,k++){const g=mc.slice(i,i+6);if(g.length<2)break;const q=newQ('match',ed.d.lang);q.q=de?'Ordnet die Begriffe den Bedeutungen zu.':'Match each word with its meaning.';q.pairs=g.map(c=>({l:clip(c.t,60),r:clip(c.d,90)}));qs.push(q)}}
 qs.push(...items);if(!qs.length)return err('No questions could be made — add more cards.');
 if(o.to==='new'){ed.d.rounds.push({id:uid(),name:de?'Vokabeln':'Vocabulary',style:'classic',timer:20,qs});ed.tab=ed.d.rounds.length-1;ed.qi=0}else{ed.qi=ed.d.rounds[ed.tab].qs.length;ed.d.rounds[ed.tab].qs.push(...qs)}ed.meta=false;
 ed.dirty=true;modal=null;render();toast(qs.length+' questions added')}
/* ---- copy a question to another quiz / round ---- */
function copyToModal(qi){copyToModal.qi=qi;copyToModal.tab=ed.tab;
 const opts=[...ed.d.rounds.map((r,ri)=>`<option value="cur:${ri}">This quiz — ${ri+1}. ${esc(r.name||'Round')}</option>`),`<option value="cur:new">This quiz — new round</option>`];
 quizzes.forEach((q,i)=>{if(q.id===ed.d.id)return;opts.push(`<optgroup label="${esc(q.title||'Untitled')}">${(q.rounds||[]).map((r,ri)=>`<option value="${i}:${ri}">${ri+1}. ${esc(r.name||'Round')}</option>`).join('')}<option value="${i}:new">+ new round</option></optgroup>`)});
 modal=`<div class="mbg"><div class="mod"><h3>Copy question ${qi+1} to…</h3><label><span class="lbl">Quiz and round</span><select id="cpto">${opts.join('')}</select></label><p class="small">The question stays here too. Pictures and audio are copied with it.</p><div class="row"><button class="pri" data-act="ecopygo">Copy</button><button data-act="mclose">Cancel</button></div></div></div>`;render()}
async function copyToApply(){const v=$('#cpto').value;const[a,b]=v.split(':');const q=clone(ed.d.rounds[copyToModal.tab].qs[copyToModal.qi]);q.id=uid();
 const put=d=>{if(b==='new'){d.rounds.push({id:uid(),name:'',style:'classic',timer:20,qs:[q]});return d.rounds.length}d.rounds[+b].qs.push(q);return +b+1};
 if(a==='cur'){const n=put(ed.d);ed.dirty=true;modal=null;render();toast('Copied to round '+n);return}
 const t=clone(quizzes[+a]);const n=put(t);try{await LIB.save(t);modal=null;await loadLib();render();toast(`Copied to “${t.title||'Untitled'}”, round ${n}`)}catch(e){toast('Could not save that quiz')}}
async function saveEd(){const q=cleanQuiz(ed.d);q._file=ed.d._file;await LIB.save(q);ed.d._file=q._file;ed.d.id=q.id;ed.dirty=false;render();return q}

document.addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(!b||b.disabled)return;const f=A[b.dataset.act];if(f){e.preventDefault();f(b.dataset,b,e)}});
document.addEventListener('input',e=>{const el=e.target,d=el.dataset;
 if(d.libsearch){LV.q=el.value;clearTimeout(LV.t);LV.t=setTimeout(refreshCards,120);return}
 if(el.id==='vol'){CFG.vol=+el.value;if(MASTER)MASTER.gain.value=CFG.vol}
 if(el.id==='mvol'){CFG.mvol=+el.value;lsSet('ql-cfg',CFG);if(MUSIC)try{MUSIC.g.gain.setValueAtTime(CFG.mvol,ac().currentTime)}catch(e){}}
 if(view==='edit'&&d.slash){setPath(ed.d,d.slash,el.value.split('/').map(x=>x.trim()).filter(Boolean));ed.dirty=true;refreshSide();return}
 if(view==='edit'&&d.f&&el.type!=='checkbox'&&el.tagName!=='SELECT'){let v=el.value;if(el.type==='number'||el.type==='range')v=el.value===''?undefined:+el.value;if(el.type==='range'){setPath(ed.d,d.f,v);ed.dirty=true;const c=el.closest('.qe')?.querySelector('.hsed i');if(c&&/target\.r$/.test(d.f))c.style.width=(v*200)+'%';return}setPath(ed.d,d.f,v);ed.dirty=true;
  if(d.f==='title'){const h=$('.edbar h2');if(h)h.textContent=(v||'Untitled')+' •'}
  refreshSide();return}
 if(view==='edit'&&d.tl){const q=getPath(ed.d,d.tl);q.events=lines(el.value).map(l=>{const m=l.match(/^\s*(-?\d{1,4})\s*[|:–-]?\s*(.*)$/);return m?{y:+m[1],t:m[2]}:{y:0,t:l}}).slice(0,7);ed.dirty=true;refreshSide();return}
 if(view==='edit'&&d.lines){setPath(ed.d,d.lines,el.value.split('\n').map(s=>s.trim()).filter(Boolean));ed.dirty=true;refreshSide();return}
 if(view==='setup'&&d.tn!=null){SU.names[+d.tn]=el.value;return}});
document.addEventListener('change',e=>{const el=e.target,d=el.dataset;
 if(d.sucls!=null&&SU){SU.cls=el.value;return}
 if(d.libsort){LV.sort=el.value;lsSet('ql-sort',LV.sort);refreshCards();return}
 if(view==='setup'&&d.su){SU[d.su]=el.type==='checkbox'?el.checked:el.type==='number'?Math.max(0,Math.min(30,+el.value||0)):el.value;render();return}
 if(el.id==='impf'&&el.files.length){importFiles([...el.files]);return}
 if(el.id==='vol'){CFG.vol=+el.value;lsSet('ql-cfg',CFG);if(MASTER)MASTER.gain.value=CFG.vol;return}
 if(d.pl&&el.files.length){const k=d.pl;const files=[...el.files].filter(f=>f.size<=12e6);if(files.length<el.files.length)toast('Some files were larger than 12 MB and were skipped');
  Promise.all(files.map(f=>new Promise(res=>{const r=new FileReader();r.onload=()=>res({name:f.name.replace(/\.[a-z0-9]+$/i,''),data:String(r.result).replace(/^data:[^;]*;/,'data:'+(f.type||'audio/mpeg')+';')});r.readAsDataURL(f)}))).then(async L=>{const cur=(await IDB.get('pl:'+k))||[];await IDB.set('pl:'+k,cur.concat(L).slice(0,20));await loadCustomSounds();modal=settingsHTML();render()});return}
 if(d.snd&&el.files[0]){const f=el.files[0],lim=MUSIC_SLOTS.includes(d.snd)?12e6:4e6;if(f.size>lim){toast('That file is too large ('+(f.size/1e6).toFixed(1)+' MB) — use a shorter clip');return}const r=new FileReader();r.onload=async()=>{const url=String(r.result).replace(/^data:[^;]*;/,'data:'+(f.type||'audio/mpeg')+';');await IDB.set('snd:'+d.snd,url);await loadCustomSounds();modal=settingsHTML();render();sfx(d.snd)};r.readAsDataURL(f);return}
 if(view!=='edit')return;
 if(d.coverlink){const u=el.value.trim();if(okImg(u)){ed.d.cover=u;ed.dirty=true;render()}else if(u)toast('That is not a picture link (it must start with https://)');return}
 if(d.picmany&&el.files.length){addPictures(el.files);el.value='';return}
 if(d.imglink){const u=el.value.trim();if(!u)return;if(!okImg(u)){toast('That is not a picture link (it must start with https://)');return}const q=getPath(ed.d,d.imglink);setImageLink(q,u);return}
 if(d.songtwice){const q=getPath(ed.d,d.songtwice);if(q&&q.song){if(el.checked)delete q.song.twice;else q.song.twice=false;ed.dirty=true}return}
 if(d.multi){const q=getPath(ed.d,d.multi);if(el.checked)ed.multi[q.id]=1;else{delete ed.multi[q.id];q.correct=[q.correct[0]];ed.dirty=true}render();return}
 if(d.f&&el.type==='checkbox'){setPath(ed.d,d.f,el.checked);ed.dirty=true;if(d.re||/revealImg$/.test(d.f))render();return}
 if(d.f&&el.tagName==='SELECT'){setPath(ed.d,d.f,/\.song\.(len|from)$/.test(d.f)?+el.value:el.value);ed.dirty=true;render();return}
 if(d.lines){setPath(ed.d,d.lines,el.value.split('\n').map(s=>s.trim()).filter(Boolean));render();return}
 if(d.cor){const q=getPath(ed.d,d.cor);const i=+el.value;if(el.checked)q.correct=[...new Set([...q.correct,i])].sort();else if(q.correct.length>1)q.correct=q.correct.filter(x=>x!==i);ed.dirty=true;render();return}
 if(d.type){const path=d.type,old=getPath(ed.d,path);const nq=newQ(el.value,ed.d.lang);nq.id=old.id;nq.q=old.q;['image','audio','song','autoplay','time','points','note','clues','phoneImg','ar'].forEach(k=>{if(old[k]!=null)nq[k]=old[k]});
  if(el.value==='typed'&&old.type==='choice')nq.answers=old.correct.map(i=>old.options[i]?.x).filter(Boolean);
  if(el.value==='order'&&old.type==='choice')nq.items=old.options.map(o=>o.x).filter(Boolean);
  if(el.value==='choice'&&old.type==='order')nq.options=old.items.map(x=>({x}));
  if(el.value==='open'&&old.type==='typed')nq.model=old.answers.join(' / ');
  setPath(ed.d,path,nq);ed.dirty=true;render();return}
 if(d.cover&&el.files[0]){shrinkImage(el.files[0],1600,u=>{ed.d.cover=u;ed.dirty=true;render()});return}
 if(d.img&&el.files[0]){const f=el.files[0];shrinkImage(f,1400,u=>{const q=getPath(ed.d,d.img);q.image=u;delete q.needImg;if(q.type==='hotspot')shrink2(f,640,.68,(pu,w,h)=>{q.phoneImg=pu;q.ar=h/w;ed.dirty=true;render()});ed.dirty=true;render()});return}
 if(d.oimg&&el.files[0]){shrinkImage(el.files[0],700,u=>{getPath(ed.d,d.oimg).options[+d.o].img=u;ed.dirty=true;render()});return}
 if(d.aud&&el.files[0]){const f=el.files[0];if(f.size>6e6){toast('Audio file is large ('+(f.size/1e6).toFixed(1)+' MB) — a short clip works best');}const r=new FileReader();r.onload=()=>{getPath(ed.d,d.aud).audio=r.result;ed.dirty=true;render()};r.readAsDataURL(f);return}});
document.addEventListener('keydown',e=>{if(modal){if(e.key==='Escape')A.mclose();else if(e.key==='Enter'&&(e.target.id==='fname'||e.target.id==='mvnew')){e.preventDefault();const b=document.querySelector('[data-act=fok],[data-act=mvok]');b&&b.click()}return}
 if(view==='lib'&&e.key==='/'&&!/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)){e.preventDefault();$('#libsearch')?.focus();return}
 if(view==='lib'&&e.key==='Escape'&&e.target.id==='libsearch'&&LV.q){LV.q='';e.target.value='';refreshCards();return}
 if(view==='lib'&&(e.key==='Enter'||e.key===' ')&&e.target.matches?.('[role=button][data-act]')){e.preventDefault();e.target.click();return}
 if(view==='edit'&&ed&&(e.ctrlKey||e.metaKey)&&!/INPUT|TEXTAREA/.test(e.target.tagName)){const k=e.key.toLowerCase();if(k==='z'&&!e.shiftKey){e.preventDefault();edUndo(true);return}if(k==='y'||(k==='z'&&e.shiftKey)){e.preventDefault();edUndo(false);return}}
 if(view==='edit'&&ed&&!/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)){if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();if(ed.qi<0&&e.key==='ArrowDown'&&ed.d.rounds[ed.tab].qs.length){ed.qi=0;ed.meta=false;render();eoScroll();return}A.enav({d:e.key==='ArrowDown'?1:-1});return}
  if((e.key==='Enter'||e.key===' ')&&e.target.matches?.('[role=button][data-act]')){e.preventDefault();e.target.click();return}}
 if(view!=='game'||/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return;
 if((e.key==='p'||e.key==='P')&&AUTO.key){e.preventDefault();A.autohold();return}
 if(e.key===' '||e.key==='ArrowRight'||e.key==='Enter'){if(e.key===' '&&G.sub==='open'&&G.timer.total){e.preventDefault();pauseTimer();return}e.preventDefault();const b=app.querySelector('[data-act=next]');if(b&&!b.disabled)next()}
 else if(e.key==='n'||e.key==='N')next();
 else if(e.key==='+')addTime(10);
 else if(e.key==='a'||e.key==='A')playAudio();
 else if(e.key==='f'||e.key==='F')A.full()});
window.addEventListener('beforeunload',e=>{if(view==='edit'&&ed?.dirty){e.preventDefault();e.returnValue=''}});

/*ROOMCORE*/
/*DEMO*/
/* boot */
window.addEventListener('focus',async()=>{if(view==='lib'&&!modal&&LIB.mode==='dir'){await loadLib();render()}});
(async()=>{if(location.hash==='#teacher'){teacherClient();return}TV.init();await LIB.init();if(!lsGet('ql-seen',0)&&/^https?:$/.test(location.protocol)&&!/claudeusercontent|claude\.ai/.test(location.host))setTimeout(()=>{if(!modal)guideModal()},600);await loadCustomSounds();try{G=await IDB.get('game')||null}catch(e){G=null}if(G&&G.demo){G=null;IDB.del('game')}if(G){if(!G.steps)G.steps=steps();SL=G.quiz.lang;if(G.timer)G.timer.run=false}await loadLib();render();if(G)connect()})();
if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
window.__QL={T2,qTime,sheetHTML,playSong,get AUDIO(){return AUD},get G(){return G},LIB,loadLib,get quizzes(){return quizzes},get AUD(){return AUD},A,result,totals,getBuf,grade:(q,a)=>grade(q,a),resultsCSV,gradeTable};
})();
