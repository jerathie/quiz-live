/* =================== DEMO MODE (no server: room runs in this page, simulated students) =================== */
const BOT_NAMES=['Mia','Leon','Aylin','Jonas','Emma','Noah','Lina','Elias','Sofia','Finn','Hanna','Yusuf','Clara','Mats','Zoe','Ben','Lea','Can','Ida','Tom'];
const DEMO={core:null,conns:new Map(),bots:[],hc:0,
 start(n){this.stop();const store=new Map();const self=this;
  this.core=new RoomCore({put:(k,v)=>{store.set(k,clone(v))},get:k=>store.has(k)?clone(store.get(k)):undefined,del:ks=>ks.forEach(k=>store.delete(k)),list:pre=>new Map([...store].filter(([k])=>k.startsWith(pre)).map(([k,v])=>[k,clone(v)])),
   toHost:m=>setTimeout(()=>onNet(clone(m)),15),toPlayer:(pid,m)=>{for(const c of self.conns.values())if(c.pid===pid)c.deliver(m)},
   players:()=>[...new Set([...self.conns.values()].map(c=>c.pid))],online:(pid,ex)=>[...self.conns.values()].some(c=>c.pid===pid&&c!==ex),
   closePlayer:(pid,code)=>{for(const [h,c] of self.conns)if(c.pid===pid){self.conns.delete(h);c.closed(code)}}});
  this.core.init('000000','demo');this.n=n;return this},
 stop(){for(const b of this.bots)b.stop();this.bots=[];for(const c of this.conns.values())c.closed(4002);this.conns.clear();this.core=null},
 // a phone (bot or preview iframe) connects; returns {send, close}
 connect(pid,token,onmsg,onclose){const core=this.core;if(!core||!core.s){setTimeout(()=>onclose(4004),10);return{send(){},close(){}}}
  const h=++this.hc;const r=core.resolvePlayer(pid,token);const c={pid:r.pid,deliver:m=>setTimeout(()=>onmsg(clone(m)),15),closed:code=>setTimeout(()=>onclose(code),5)};this.conns.set(h,c);
  const send=m=>c.deliver(m);core.greetPlayer(r.pid,r.known,send);
  return{send:raw=>{if(raw==='ping')return;let m;try{m=JSON.parse(raw)}catch(e){return}setTimeout(()=>core.fromPlayer(c.pid,m,send),15)},close:()=>{this.conns.delete(h);core.playerDisconnected(c.pid,c)}}},
 hostSend(raw){if(raw==='ping'||!this.core)return;const m=JSON.parse(raw);if(m.t==='end'){this.core.toAll(()=>({t:'ended'}));this.stop();return}setTimeout(()=>this.core.fromHost(m),10)},
 spawnBots(){const n=this.n;for(let i=0;i<n;i++)setTimeout(()=>{if(this.core)this.bots.push(new Bot(BOT_NAMES[i%BOT_NAMES.length],i))},500+i*380+Math.random()*300)}};
window.QL_DEMO=DEMO;

class Bot{
 constructor(name,i){this.name=name;this.i=i;this.skill=.45+Math.random()*.5;this.me=null;this.lobby=null;this.timers=[];this.done={};
  this.c=DEMO.connect(null,null,m=>this.on(m),()=>{});}
 stop(){this.timers.forEach(clearTimeout);this.timers=[];try{this.c.close()}catch(e){}}
 later(ms,fn){this.timers.push(setTimeout(fn,ms))}
 send(m){this.c.send(JSON.stringify(m))}
 on(m){if(m.t==='lobby'){this.lobby=m.lobby}
  if(m.t==='hello'&&!this.me&&this.lobby){const L=this.lobby;let team=null;
   if(L.mode==='device'){const free=L.teams.map(t=>t.id).filter(id=>!(m.taken||[]).includes(id));if(!free.length)return;team=free[0];this.send({t:'join',name:L.teams.find(t=>t.id===team).name,team});return}
   if(L.mode==='teams'&&L.choose){team=L.teams[this.i%L.teams.length].id}
   this.send({t:'join',name:this.name,team})}
  if(m.t==='you')this.me=m;
  if(m.t==='view')this.view(m.v,m.answered)}
 view(v,answered){if(v.s!=='q'||!v.open||!G)return;
  if(v.type==='vote'){if(this.done[v.qid])return;this.done[v.qid]=1;let k;do{k=Math.floor(Math.random()*v.n)}while(v.n>1&&k===v.mine);this.later(800+Math.random()*4000,()=>this.send({t:'answer',qid:v.qid,a:k}));return}
  if(v.type==='task')return;
  if(v.type==='race'){const r=v.rc;if(!r||r.fin||!r.opts||!r.opts.length)return;const k=v.qid+':'+r.pos+':'+(r.w||0);if(this.done[k])return;this.done[k]=1;const c=curQ();if(!c)return;const ent=entKey(this.me.pid);const S=T2.race.st(c,ent);const all=S.opts[S.pos]||[];const mine=r.opts.find(o=>all[o.j]===S.order[S.pos]);
   const wait=(r.lk||0)+1200+Math.random()*3500*(1.5-this.skill);
   if(mine){this.later(wait,()=>this.send({t:'answer',qid:v.qid,a:{c:r.pos,o:Math.random()<.1*(1.2-this.skill)?r.opts[0].j:mine.j,s:Date.now()}}))}
   else if(Math.random()<.08)this.later(wait,()=>this.send({t:'answer',qid:v.qid,a:{c:r.pos,o:r.opts[0].j,s:Date.now()}}));return}
  if(v.type==='buzz'){if(this.done[v.qid])return;this.done[v.qid]=1;this.later(600+Math.random()*5000*(1.4-this.skill),()=>this.send({t:'answer',qid:v.qid,a:1}));return}
  if(v.type==='wager'){if(this.done[v.qid])return;this.done[v.qid]=1;const mx=v.max||0;this.later(800+Math.random()*3000,()=>this.send({t:'answer',qid:v.qid,a:Math.round(mx*Math.random()*this.skill/10)*10}));return}
  if(v.cons&&this.done[v.qid]&&v.tv&&!this.done[v.qid+'s']){const mx=Math.max(...v.tv);const top=v.tv.indexOf(mx);if(mx>=2&&this.last!==top&&Math.random()<.8){this.done[v.qid+'s']=1;this.later(1500+Math.random()*3000,()=>{this.last=top;this.send({t:'answer',qid:v.qid,a:top})})}return}
  const key=v.qid;if(this.done[key])return;this.done[key]=1;
  const c=curQ();if(!c||c.qid!==v.qid)return;const q=c.q,T=(v.t||20)*1000;const delay=Math.min(T*.85,900+Math.random()*Math.min(T,22000)*.6);
  this.later(delay,()=>{const a=botAnswer(q,v,this,c);if(a===undefined)return;if(typeof a==='number')this.last=a;if(Array.isArray(a)&&a.__multi){a.forEach((x,k)=>this.later(k*1500,()=>this.send({t:'answer',qid:v.qid,a:x})));return}this.send({t:'answer',qid:v.qid,a})})}
}
function botAnswer(q,v,b,c){const good=Math.random()<b.skill;const pick=arr=>arr[Math.floor(Math.random()*arr.length)];
 const wrongWords=['maybe','no idea','dream','success','money','goal','art','colour'];
 switch(q.type){
  case 'choice':{const n=q.options.length;if(q.correct.length>1){const s=good?[...q.correct]:[q.correct[0],(q.correct[0]+1)%n];return[...new Set(s)].sort()}
   if(good)return q.correct[0];let w;do{w=Math.floor(Math.random()*n)}while(w===q.correct[0]&&n>1);return w}
  case 'typed':{if(!good)return pick(wrongWords);const a=q.answers[0]||'';return Math.random()<.25&&a.length>5?a.slice(0,-1):a}
  case 'number':return good?q.answer+Math.round((Math.random()-.5)*2*(q.tol||0)):q.answer+Math.round((Math.random()-.5)*4*(q.range||Math.max(10,Math.abs(q.answer)*.1)));
  case 'order':{const sh=G.shuf[c.qid];const corr=q.items.map((_,i)=>sh.indexOf(i));if(good)return corr;const w=[...corr];const i=Math.floor(Math.random()*(w.length-1));[w[i],w[i+1]]=[w[i+1],w[i]];return w}
  case 'open':return good?(q.model||'').split(/[\/;.]/)[0].trim().slice(0,60)||'I think it means hope':pick(['not sure','money','friendship','the future','power']);
  default:return typeof botAnswer2==='function'?botAnswer2(q,v,b,c,good):undefined}}
