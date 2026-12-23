// Two devices with the same account, or two windows of the app, can both change the game before they hear from each other.
// This puts both sides together, starting from the last game they had in common, so nothing done on either is lost.
// Pure functions: no network, no screen
window.Merge=(()=>{
const isO=x=>!!x&&typeof x=='object'&&!Array.isArray(x),own=(o,k)=>Object.prototype.hasOwnProperty.call(o,k),cp=x=>JSON.parse(JSON.stringify(x)),GONE={};
// The same content, whatever the order of the keys
function eq(a,b){if(a===b)return true;if(Array.isArray(a))return Array.isArray(b)&&a.length==b.length&&a.every((x,i)=>eq(x,b[i]));if(!isO(a)||!isO(b))return false;
 const k=Object.keys(a);return k.length==Object.keys(b).length&&k.every(x=>own(b,x)&&eq(a[x],b[x]))}
const J=x=>JSON.stringify(x,(_,v)=>isO(v)?Object.fromEntries(Object.keys(v).sort().map(k=>[k,v[k]])):v);
// Numbers that add up: what each side earned or spent counts. In the second list the highest one stays. Any other number is a choice, and this side's stays
const SUM=/^(xp|co|wc|pity|ss|chO|cd\.n|cw\.[xc]|fr\.tw|(cnt|st|mc|ch|wt)\.[^.]+|lf\.[^.]+\.[^.]+)$/,TOP=/^(chN|sgAt|rst|tc\.[hk]|fr\.ntAt)$/,
 // Counters of one day or one week start again with the next: a different day is not added
 DAY={cd:'d',cw:'w',dm:'d'},
 // Things that only make sense whole: a skin with its version, or the state of something shared
 WHOLE=/^(pet|ws|bd|jt\.[^.]+|jtx\.[^.]+)$/;
// Without a game in common (nb) nothing counts as removed and numbers are not added; what is filled in wins over what is empty, and then the newest side (nw)
let nb=0,nw='l';const no=x=>x==null||x===''||x===0||x===false,pick=(l,c)=>!nb?l:no(l)?c:no(c)?l:nw=='c'?c:l;
// b: the game in common, l: this side, c: the other side, p: where we are
function three(b,l,c,p=''){
 if(!nb){if(eq(l,b))return c;if(eq(c,b))return l}
 if(typeof l=='number'&&typeof c=='number'){if(SUM.test(p))return nb?Math.max(l,c):Math.max(0,l+c-(+b||0));if(TOP.test(p))return Math.max(l,c)}
 if(!isO(l)&&eq(l,c))return l;
 // The ground, tile by tile
 if(p=='map'&&typeof l=='string'&&typeof c=='string'){if(nb)return pick(l,c);let s='';for(let i=0,n=Math.max(l.length,c.length);i<n;i++)s+=l[i]===undefined?c[i]:c[i]===undefined||l[i]!==b?.[i]?l[i]:c[i];return s}
 if(Array.isArray(l)&&Array.isArray(c))return list(Array.isArray(b)?b:[],l,c,p);
 if(isO(l)&&isO(c)&&!WHOLE.test(p)){const d=DAY[p];if(d&&l[d]!==c[d])return l[d]>c[d]?l:c;const o={},B=isO(b)&&!(d&&b[d]!==l[d])?b:{};
  for(const k of new Set([...Object.keys(l),...Object.keys(c)])){const v=one(own(B,k),B[k],own(l,k),l[k],own(c,k),c[k],p?p+'.'+k:k);if(v!==GONE)o[k]=v}return o}
 return pick(l,c)}
// One thing that may be missing on a side: if it was there and the other side did not touch it, it was removed on purpose
function one(hb,b,hl,l,hc,c,p){if(hl&&hc)return three(hb?b:undefined,l,c,p);if(hl)return hb&&eq(l,b)?GONE:l;return hb&&eq(c,b)?GONE:c}
// What tells the things of a list apart: their id, their text (steps, templates) or their moment (notices)
const KEYS=[x=>x.id,x=>x.t,x=>x.at&&x.at+'|'+x.k+'|'+x.u];
const keyOf=ls=>ls.some(a=>a.length)&&ls.every(a=>a.every(isO))?KEYS.find(f=>ls.every(a=>{const k=a.map(f);return k.every(x=>typeof x=='string'||typeof x=='number')&&new Set(k).size==k.length})):null;
function list(b,l,c,p){const f=keyOf([b,l,c]);
 if(f){const m=a=>new Map(a.map(x=>[f(x),x])),B=m(b),L=m(l),C=m(c),out=[],q=p+'[]';
  for(const[k,x]of L){const v=one(B.has(k),B.get(k),true,x,C.has(k),C.get(k),q);if(v!==GONE)out.push(v)}
  // What only the other side has goes after the same neighbour it has there
  let pv=null;for(const[k,x]of C){if(!L.has(k)){const v=one(B.has(k),B.get(k),false,undefined,true,x,q);if(v===GONE)continue;const i=pv==null?-1:out.findIndex(y=>f(y)===pv);out.splice(pv!=null&&i<0?out.length:i+1,0,v);pv=k}else if(out.some(y=>f(y)===k))pv=k}
  return out}
 // Plain lists, where the same thing can be there more than once
 const n=a=>{const m=new Map();for(const x of a){const k=J(x);m.set(k,(m.get(k)||0)+1)}return m},B=n(b),L=n(l),C=n(c),want=new Map();
 for(const k of new Set([...L.keys(),...C.keys()])){const x=B.get(k)||0,y=L.get(k)||0,z=C.get(k)||0;want.set(k,!nb&&y==x?z:!nb&&z==x?y:Math.max(y,z))}
 const out=[];for(const x of[...l,...c]){const k=J(x),w=want.get(k)||0;if(w>0){out.push(x);want.set(k,w-1)}}return out}
// Joins two games. b is the last one both sides had, or null if it is not known. newest: 'c' when the other side is known to be the later one
function join(b,l,c,newest='l'){nb=b?0:1;nw=newest;const m=cp(three(b||undefined,l,c)),by=(o,k)=>new Map((o?.[k]||[]).map(x=>[x.id,x]));
 // The same task or goal finished on both sides counts once
 if(b)for(const k of['q','g']){const B=by(b,k),C=by(c,k);for(const x of l[k]||[]){const y=C.get(x.id),z=B.get(x.id);if(!y||!x.done||x.done!==y.done||z?.done===x.done)continue;
  const less=(o,i,n)=>{if(n>0&&o&&own(o,i))o[i]=Math.max(0,o[i]-n)};less(m,'xp',Math.min(x.won||0,y.won||0));less(m,'co',Math.min(x.co||0,y.co||0));for(const a in x.wa||{})less(m.st,a,Math.min(x.wa[a]||0,y.wa?.[a]||0));if(k=='q')less(m.cnt,x.p,x.p==y.p?1:0)}}
 // The stars of the Tió, too
 if(b&&!b.tc?.s&&l.tc?.s&&c.tc?.s)m.ss=Math.max(0,(m.ss||0)-Math.min(l.tc.s,c.tc.s))
 return tidy(m)}
// After joining, everything has to have a home: a building, a person or a goal may be gone on the other side
function tidy(S){const B=S.b;if(!isO(B)||!Object.keys(B).length)return S;const h=own(B,'house')?'house':Object.keys(B)[0],P=new Set((S.pp||[]).map(x=>x.id)),G=new Set((S.g||[]).map(x=>x.id)),Q=new Set((S.q||[]).map(x=>x.id)),T=new Set((S.tg||[]).map(x=>x.id)),used=new Set;
 for(const x of S.pp||[])if(!own(B,x.b))x.b=h;
 for(const x of S.q||[]){if(!own(B,x.p))x.p=h;if(x.who&&!P.has(x.who))x.who='';if(x.g&&!G.has(x.g)){delete x.g;delete x.fin;delete x.after}if(Array.isArray(x.after))x.after=x.after.filter(i=>Q.has(i)&&i!==x.id)}
 for(const x of[...S.q||[],...S.g||[]])if(Array.isArray(x.tg))x.tg=x.tg.filter(i=>T.has(i));
 if(!own(B,S.at))S.at=h;
 // Two buildings on the same plot: the second one gets a number out of the map, and fix() finds it the nearest free plot
 for(const[,x]of Object.entries(B).sort((a,b)=>(b[0]==h)-(a[0]==h))){if(used.has(x.s))x.s+=1e4;else used.add(x.s)}
 return S}
// Makes t equal to s keeping the objects that are still the same thing, so whatever is open on screen goes on pointing to the right one
function into(t,s){for(const k of Object.keys(t))if(!own(s,k))delete t[k];
 for(const k of Object.keys(s)){const a=t[k],b=s[k];if(isO(a)&&isO(b))into(a,b);
  else if(Array.isArray(a)&&Array.isArray(b)){const f=keyOf([a,b]),m=f&&new Map(a.map(x=>[f(x),x]));a.splice(0,a.length,...b.map(x=>{const y=m?.get(f(x));return y?into(y,x):x}))}
  else t[k]=b}
 return t}
return{eq,join,into}})();
