// Tasks, lists and goals shared with friends. Each one has a document in Firestore (shared/{id}) and a normal copy in the game
// of every member. This file only compares and joins the three versions (the last one both sides knew, yours and the one in the
// document), so two people can change different things at the same time and nothing is lost. It does not touch the game or the network.
//   k: 't' task, 'l' list, 'g' goal      m: 'one' what one does counts for all, 'all' each does their own
//   f: the shared fields                 it: list items or steps, by id
//   dn: who has done what, {player: {item: 'YYYY-MM-DD'}}, where '_' is the whole thing
window.Share=(()=>{
const DEL={del:1},J=JSON.stringify,eq=(a,b)=>J(a)===J(b),IDR=/^[\w-]{1,40}$/,ID={test:x=>IDR.test(x)&&!(x in {})},DAY=/^\d{4}-\d\d-\d\d$/,HOUR=/^\d\d:\d\d$/,HEX=/^#[0-9a-f]{6}$/i,MAX=200;
// Text from someone else: no signs that could open a tag, no control characters, and a maximum length
const txt=(v,n)=>typeof v=='string'||typeof v=='number'?String(v).replace(/</g,'‹').replace(/>/g,'›').replace(/[\u0000-\u0009\u000b-\u001f\u007f\u2028\u2029]/g,' ').trim().slice(0,n):'';
const num=(v,a,b,z)=>{v=Math.round(+v);return Number.isFinite(v)?Math.max(a,Math.min(b,v)):z},own=o=>o&&typeof o=='object'&&!Array.isArray(o)?o:{};
// Only what is not empty is kept, always in the same order, so two equal things always look the same
const pack=o=>Object.fromEntries(Object.entries(o).filter(([,v])=>v!==''&&v!=null&&v!==0&&!(Array.isArray(v)&&!v.length)));
const when=o=>{const k=['main','daily'].includes(o.kd)?o.kd:'side';return{kd:k=='side'?'':k,day:k=='main'&&DAY.test(o.day)?o.day:'',time:k!='side'&&HOUR.test(o.time)?o.time:'',n:k=='daily'?num(o.n,1,30,1):0,rp:k=='daily'&&/^[a-z]{1,3}$/.test(o.rp||'')?o.rp:'',wd:k=='daily'&&Array.isArray(o.wd)?[...new Set(o.wd.map(x=>num(x,0,6,0)))].sort():[]}};
const boss=o=>{o=own(o);return ID.test(o.s||'')&&ID.test(o.th||'')&&HEX.test(o.c||'')?{s:o.s,th:o.th,c:o.c}:''};
const fields=(k,f)=>{f=own(f);const gd=k=='g'&&DAY.test(f.day);return pack({t:txt(f.t,k=='t'?200:120)||'?',how:k=='t'?txt(f.how,600):'',...(k=='t'?when(f):gd?{day:f.day,time:HOUR.test(f.time)?f.time:''}:{}),x:k=='l'?0:num(f.x,5,500,k=='g'?200:30),li:k=='l'?txt(f.li,8):'',w:k=='g'?txt(f.w,400):'',bo:k=='g'?boss(f.bo):'',learn:k=='g'&&f.learn?1:0})};
const item=(k,i)=>{i=own(i);const n=num(i.o,0,1e6,0);return k=='g'?pack({t:txt(i.t,200)||'?',o:n,how:txt(i.how,600),x:num(i.x,5,500,30),...when(i),a:Array.isArray(i.a)?i.a.filter(x=>ID.test(x)).slice(0,20):[]}):pack({t:txt(i.t,200)||'?',o:n})};
const items=(k,l)=>{const o={};for(const[id,i]of l.slice(0,MAX))if(ID.test(id))o[id]=item(k,i);return o};
// The document as it comes from Firestore, cleaned. null if it is not one of ours
function read(d){d=own(d);if(!['t','l','g'].includes(d.k)||typeof d.owner!='string')return null;const ppl=l=>(Array.isArray(l)?l:[]).filter(u=>typeof u=='string'&&ID.test(u)).slice(0,13),dn={},it=items(d.k,Object.entries(own(d.it)));
 for(const[u,m]of Object.entries(own(d.dn)).slice(0,20)){if(!ID.test(u))continue;const o={};for(const[i,v]of Object.entries(own(m)))if((i=='_'||it[i])&&DAY.test(v))o[i]=v;if(Object.keys(o).length)dn[u]=o}
 const mem=ppl(d.mem);
 return{k:d.k,m:d.k!='l'&&d.m=='all'?'all':'one',owner:d.owner,mem,inv:ppl(d.inv).filter(u=>!mem.includes(u)),names:Object.fromEntries(Object.entries(own(d.names)).filter(([u])=>ID.test(u)).slice(0,20).map(([u,n])=>[u,txt(n,40)||'?'])),lid:ID.test(d.lid||'')?d.lid:'',b:ID.test(d.b||'')?d.b:'',at:num(d.at,0,1e14,0),f:fields(d.k,d.f),it,dn}}
// Your copy in the same shape. raw: {f, it: [[id, item, done day or '', who did it]], done, by, rep}. s.b: the last version both sides knew
function local(s,me,raw){const it=items(s.k,raw.it.map(([id,i])=>[id,i])),N={f:fields(s.k,raw.f),it,dn:{}},B=s.b?.dn||{},put=(u,i,v)=>{(N.dn[u]??={})[i]=v};
 const mark=(i,done,by)=>{const others=Object.keys(B).filter(u=>u!=me&&B[u][i]);if(s.m=='all'||done)for(const u of others)put(u,i,B[u][i]);
  if(done&&(s.m=='all'||!by||by==me||!others.includes(by)))put(me,i,done);
  // In something that repeats, an older day of yours stays next to the last day, which is someone else's
  else if(done&&raw.rep&&i=='_'&&B[me]?.[i]&&B[me][i]<done)put(me,i,B[me][i])};
 for(const[id,,done,by]of raw.it)if(it[id])mark(id,done,by);mark('_',raw.done,raw.by);return N}
// Each thing keeps its place (k), so adding, moving or removing one does not change the others
function order(l,k){let p=0;l.forEach((x,i)=>{if(!(x[k]>p)){const nx=l.slice(i+1).find(y=>y[k]>p)?.[k];x[k]=nx-p>1?p+((nx-p)>>1):p+100}p=x[k]});return l}
const keys=(...o)=>[...new Set(o.flatMap(x=>Object.keys(x||{})))];
const same=(a,b)=>a===b||!!a&&!!b&&typeof a=='object'&&typeof b=='object'&&keys(a,b).every(k=>same(a[k],b[k]));
// Joins the three versions. n: how everything ends up; up: what has to be written in the document ('a.b': value or DEL)
function merge(B,L,R){const n={f:{},it:{},dn:{}},up={},go=(b,l,r)=>eq(l,b)?r:l,put=(p,v,r)=>{if(!eq(v,r))up[p]=v===undefined?DEL:v};
 for(const k of keys(B.f,L.f,R.f)){const v=go(B.f[k],L.f[k],R.f[k]);if(v!==undefined)n.f[k]=v;put('f.'+k,v,R.f[k])}
 // Something the other one deleted stays deleted, even if you were changing it
 for(const i of keys(B.it,L.it,R.it)){const b=B.it[i],l=L.it[i],r=R.it[i],v=b&&!r?undefined:go(b,l,r);if(v!==undefined)n.it[i]=v;put('it.'+i,v,r)}
 for(const u of keys(B.dn,L.dn,R.dn))for(const i of keys(B.dn[u],L.dn[u],R.dn[u])){const b=B.dn[u]?.[i],l=L.dn[u]?.[i],r=R.dn[u]?.[i],v=i=='_'||n.it[i]?go(b,l,r):undefined;if(v!==undefined)(n.dn[u]??={})[i]=v;put(`dn.${u}.${i}`,v,r)}
 return{n,up}}
// Who has done something, from first to last. In a thing that repeats, only the last day counts
const who=(dn,i)=>Object.entries(dn).filter(([,m])=>m[i]).map(([u,m])=>[u,m[i]]).sort((a,b)=>a[1]<b[1]?-1:a[1]>b[1]?1:0);
// For you: is it done, on what day and by whom ('' when it was you)
function mine(s,me,dn,i,rep){if(s.m=='all'){const d=dn[me]?.[i]||'';return{d,by:''}}const l=who(dn,i);if(!l.length)return{d:'',by:''};if(rep){const[u,d]=l.at(-1),m=dn[me]?.[i];return m==d?{d,by:''}:{d,by:u==me?'':u}}return dn[me]?.[i]?{d:dn[me][i],by:''}:{d:l[0][1],by:l[0][0]}}
return{DEL,MAX,txt,read,local,merge,mine,who,order,eq,same,fields,items,id:x=>ID.test(x||'')}})();
