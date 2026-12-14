{
const $=id=>document.getElementById(id), KEY='sidequest';
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const plus=(n,b=new Date())=>iso(new Date(b.getFullYear(),b.getMonth(),b.getDate()+n));
const toD=s=>{const[y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d)};
const norm=s=>s.normalize('NFC').toLowerCase().replace(/[\u00e0-\u00ff]/g,c=>c.normalize('NFD')[0]);
const ic={map:'<path d="M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15M15 6v15"/>',list:'<path d="M9 6h12M9 12h12M9 18h12M4 6h.01M4 12h.01M4 18h.01"/>',cal:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/>',hero:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-9 16-9 16 0"/>',plus:'<path d="M12 5v14M5 12h14"/>',ok:'<path d="M5 13l5 5 9-11"/>',up:'<path d="M12 19V5M6 11l6-6 6 6"/>',down:'<path d="M12 5v14M6 13l6 6 6-6"/>',x:'<path d="M6 6l12 12M18 6L6 18"/>'};
const I=n=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${ic[n]}</svg>`;

// --- World: 20 plots joined by streets. Buildings (S.b) take up plots ---
const{W,H,C,SL,E,link,seg}=Worlds;
let P={},ids=[],drawn=''; // P: buildings in the state with their position
const ZN=['Centre','Neighbourhood','Outskirts'],on=s=>ids.find(i=>P[i].s==s),free=()=>SL.map((_,i)=>i).filter(i=>on(i)==null);
// Shortest path between plots; on a tie, the one that passes more quests
function route(a,b){const go=s=>{if(s==b)return[[s]];const r=s/C|0,c=s%C,R=b/C|0,K=b%C,n=[];if(r!=R)n.push(s+C*Math.sign(R-r));if(c!=K)n.push(s+Math.sign(K-c));return n.flatMap(go).map(p=>[s,...p])};
 const sc=p=>via(p).reduce((s,i)=>s+at(i).length,0);return go(a).sort((x,y)=>sc(y)-sc(x))[0]}
const via=r=>r.slice(1,-1).map(on).filter(Boolean);

const rect=(x,y,w,h,f,r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}"/>`;
const MOD=Buildings.MOD;
const COL=['#d8452b','#e8643c','#f0b400','#3f9a5a','#2f8f9d','#1765c4','#6b5bd2','#e2476f'];
const lookOf=p=>p.o;
const fin=()=>Object.hasOwn(People.FI,S.fi)?S.fi:'flat';
const svgP=p=>People.svg(People.ready(lookOf(p),fin())),houseOf=b=>({m:b.m,e:b.e||S.be||'iso',c:b.c,w:b.w||0,x:b.d||'none'}),svgM=b=>Buildings.svg(b);
// At night buildings have dim walls and lit windows
const dark=matchMedia('(prefers-color-scheme:dark)'),isDark=()=>{const t=document.documentElement.dataset.theme;return t?t=='dark':dark.matches},night=()=>Worlds.light(S.ui,isDark())=='night';
// Draws buildings, people and plots. Only when the town changes
function sync(){P={};ids=Object.keys(S.b);for(const i of ids){const b=S.b[i],r=b.s/C|0;P[i]={...b,x:SL[b.s][0],y:SL[b.s][1],z:ZN[r<2?0:r<3?1:2]}}
 const k=JSON.stringify([S.b,S.pp,S.fi,S.be,S.ui,Worlds.light(S.ui,isDark())]);if(k==drawn)return;drawn=k;paint();const by=[...ids].sort((a,b)=>P[a].y-P[b].y);
 $('blds').innerHTML=free().map(s=>`<ellipse cx="${SL[s][0]}" cy="${SL[s][1]-32}" rx="56" ry="24" fill="var(--road)" stroke="var(--edge)" stroke-width="4" stroke-dasharray="10 8"/>`).join('')+by.map(i=>`<g transform="translate(${P[i].x} ${P[i].y-26})scale(1.12)">${Buildings.draw(houseOf(P[i]),night())}</g>`).join('');
 $('folk').innerHTML=by.map(i=>S.pp.filter(p=>p.b==i).slice(0,4).map((p,n)=>`<g transform="translate(${P[i].x+[-64,64,-106,106][n]} ${P[i].y+4})scale(.74)">${People.g(People.ready(lookOf(p),fin()),true)}</g>`).join('')).join('');
 const pos=([x,y],dy)=>`left:${x/W*100}%;top:${(y+dy)/H*100}%`;
 $('pins').innerHTML=by.map(i=>`<button class="pin" id="pin-${i}" data-a="pick" data-v="${i}" style="${pos(SL[P[i].s],50)}"></button>`).join('')+free().map(s=>`<button class="plot" data-a="plot" data-v="${s}" aria-label="Free plot" style="${pos(SL[s],-32)}"><i>${I('plus')}</i></button>`).join('')}
$('world').innerHTML=`<svg viewBox="0 0 ${W} ${H}" aria-hidden="true"><g id="bg"></g><path id="way" fill="none" stroke="var(--way)" stroke-width="9" stroke-linecap="round" stroke-dasharray="2 19"/><g id="blds"></g><g id="folk"></g><g id="bosses"></g><g id="me"></g><g id="tint"></g></svg><div id="pins"></div>`;
// Applies the chosen design (S.ui): map world, font, colour, buttons, markers and icons
let world='';
function paint(){const u=S.ui,d=document.body.dataset;Theme.put(document.documentElement,u);d.b=u.b;d.p=u.p;d.i=u.i;for(const x of Worlds.vars(u,isDark()).split(';')){const[k,v]=x.split(':');$('map').style.setProperty(k,v)}
 $('map').style.setProperty('--way',u.f=='treasure'?'#1765c4':'#d93a1e');$('map').style.background=u.f=='islands'?'var(--water)':u.f=='treasure'?'var(--paper)':u.f=='sky'?'var(--sky2)':'';$('tint').innerHTML=Worlds.tint(Worlds.light(u,isDark()));if(world!=u.f){world=u.f;$('bg').innerHTML=Worlds.draw(u)}}

const selfO=(l,x)=>People.ready(S.self||People.PRE[0].o,fin(),x),selfN=()=>S.self?.n||'My character';
const beast=Avatar.beast;
const svgB=(t,d)=>`<svg viewBox="-92 -130 184 146" aria-hidden="true">${beast(t,d)}</svg>`,svgH=(l,x)=>People.svg(selfO(l,x)),meO=()=>S.self||People.PRE[0].o,svgA=a=>Avatar.svg(a||S.av,meO(),fin());

// --- Challenge templates: [text, how, place, previous steps by index] ---
const TPL=[
{re:/postcard/,t:'Send a postcard to the family',cat:'social',s:[['Buy an envelope and a stamp','A plain envelope is enough. Ask for the stamp too if they sell it.','shop',[]],['Write the postcard','Share something nice about your week and double-check the address.','house',[0]],['Send the postcard','Drop it in the mailbox or hand it in at the counter.','post',[1]]]},
{re:/pull-?ups?/,t:'Do a pull-up',cat:'body',w:'Warm up shoulders and elbows first, and rest a day between sessions.',s:[['Hang for 60 s','Start with short sets until you reach 60 seconds in a row.','park',[]],['Do 3 negative pull-ups','Jump up and lower yourself over 5 seconds.','park',[0]],['Do 10 inverted rows','Straight body, chest to the bar.','park',[0]],['Do 5 with a resistance band','Use the thinnest band that lets you finish them.','park',[1,2]],['Do one pull-up','From straight arms to chin over the bar.','park',[3]]]},
{re:/backflip|somersault/,t:'Do a backflip',cat:'body',w:'A bad flip can injure your neck. Learn it with a coach and mats, never alone.',s:[['Do 3 sets of 10 jump squats','Land softly with your knees aligned.','park',[]],['Find an acrobatics gym','Look for one with a foam pit or mats and a coach.','house',[]],['Master 10 tuck jumps','Knees to chest at the highest point.','park',[0]],['Do a smooth backward roll','On a mat and with your coach watching.','park',[1]],['Do the flip with a spotter','Into a pit or on a trampoline, with your coach holding you.','park',[2,3]],['Land a backflip','Only when your coach gives you the go-ahead.','park',[4]]]},
{re:/sign language|signing/,t:'Speak sign language',cat:'mind',s:[['Learn the fingerspelling alphabet','Spell your name without looking at notes.','house',[]],['Introduce yourself in signs','Name, where you are from and what you like.','house',[0]],['Learn 30 everyday signs','Five a day: family, food, weather.','library',[0]],['Chat for 2 minutes','With someone from a class or an association.','square',[1,2]],['Chat for 10 minutes','With someone who uses sign language daily.','square',[3]]]}];
const CAT={body:'Body',mind:'Mind',social:'Social',art:'Creativity',life:'Practical life'};
const KW={office:/meeting|report|boss|office|work|client/,shop:/print|photocop|copy shop|scan|envelope/,post:/parcel|package|post office|letter|send|mail|certified/,library:/book|librar|stud(y|ies)|exam/,bank:/bank|transfer|pay\b|bill|invoice|rent\b|atm/,school:/school|class|teacher|tutor/,square:/coffee|dinner|meet |square|birthday|gift/,clinic:/pharmac|prescription|doctor|pill|sunscreen|dentist/,park:/park|run\b|running|dog|walk|train|gym/};
const PCAT={park:'body',library:'mind',office:'mind',square:'social'};

// --- State ---
const uid=()=>Math.random().toString(36).slice(2,9);
const Q=(t,p,k,day,time,items=[])=>({id:uid(),t,p,k,day:day||'',time:time||'',items:items.map(x=>({t:x,d:false})),done:''});
const seed=()=>({ex:true,at:'house',xp:340,log:[plus(-2),plus(-1)],cnt:{market:3,house:4,park:2,office:2},q:[
 Q('Do the shopping','market','side','','',['Milk','Eggs','Wholemeal bread','Tomatoes','Detergent']),
 Q('Print the flat contract','shop','side','','',['Bring the USB stick','Two colour copies']),
 Q('Pick up the parcel','post','main',plus(1),'17:30',['ID card','Pickup code']),
 Q('Coffee with a friend','square','main',plus(0),'19:00'),
 Q('Buy sunscreen','clinic','side'),
 Q('Return both books','library','main',plus(3)),
 Q('Present the report','office','main',plus(2),'10:00'),
 Q('Water the plants','house','daily'),
 Q('Go for a 20-minute walk','park','daily')]});
const mk=(n,m,c,s)=>({n,m,c,s,a:''});
const BASE=()=>({house:mk('House','house','#d8452b',8),office:mk('Office','office','#6b5bd2',0),shop:mk('Copy shop','shop','#e2476f',1),post:mk('Post office','post','#f0b400',2),library:mk('Library','library','#2f8f9d',4),square:mk('Square','square','#e8643c',5),clinic:mk('Pharmacy','clinic','#3f9a5a',6),market:mk('Supermarket','market','#1765c4',9),park:mk('Park','park','#3f9a5a',10)});
const bOf=m=>S.b[m]?m:ids.find(i=>P[i].m==m)||'house';
// Rows [text, how, place, previous indices, xp] -> editable steps
const toSteps=a=>{const id=a.map(()=>uid());return a.map((x,i)=>({id:id[i],t:x[0],how:x[1],p:bOf(x[2]),who:'',x:x[4]||(i==a.length-1?50:30),after:x[3].map(j=>id[j])}))};
const fromT=d=>({...d,s:toSteps(d.s)}),stepQ=(x,g)=>({...Q(x.t,x.p,'side'),id:x.id,g,how:x.how||'',who:x.who||'',x:x.x,after:x.after});
// A challenge is a set of normal quests joined by q.g (challenge id) and q.after (previous quests)
function addGoal(d,type,doneN=0){const g={id:uid(),type,t:d.t,cat:d.cat,w:d.w||'',x:d.x??(type=='boss'?200:150),done:'',won:0},qs=d.s.map(x=>stepQ(x,g.id));
 qs.forEach((q,i)=>{q.fin=i==qs.length-1;if(i<doneN){q.done=plus(-1);q.won=30}});S.g.push(g);S.q.push(...qs);return g}
// Fills in whatever a new or imported save is missing
const fix=()=>{S.st??={};S.ach??=[];
 if(!S.b){S.b=BASE();S.pp=[];if(S.ex){S.b.bank=mk('Bank','bank','#2f8f9d',3);S.b.cbro=mk('My brother’s house','cabin','#6b5bd2',11);S.pp.push({id:'bro',n:'My brother',r:'Brother',o:{b:'balanced',e:'shiny',h:'short',hc:1,s:1,w:'tshirt',c:1,a:'beard',g:'adult'},b:'cbro'});S.q.push(Q('Pay the rent by transfer','bank','main',plus(1)),{...Q('Wish my brother a happy birthday','cbro','main',plus(4)),who:'bro'})}}
 S.av=Avatar.norm(S.av);S.ui={...Worlds.norm(S.ui),...Theme.norm(S.ui)};
 sync();if(!S.g){S.g=[];if(S.ex){S.st={life:120,body:90,mind:60,social:40};addGoal(fromT(TPL[0]),'boss');addGoal(fromT(TPL[1]),'skill',1);addGoal(fromT(TPL[3]),'skill')}S.ach=ACH.filter(a=>a.f()>=a.m).map(a=>a.n)}};
let S; try{S=JSON.parse(localStorage.getItem(KEY))}catch{} if(!S?.q)S=seed();
let openG=null,openP=null,moving=null,D=null,tab='map',sel=null,day=plus(0),walking=false,prev=null,edit=null,auto=false,tt;
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}};
const isDone=q=>q.k=='daily'?q.done==plus(0):!!q.done;
const late=q=>q.k=='main'&&!isDone(q)&&q.day<plus(0);
const ord=(a,b)=>((a.day||'9')+(a.time||'99')).localeCompare((b.day||'9')+(b.time||'99'));
const goal=q=>q?.g&&S.g.find(g=>g.id==q.g), steps=g=>S.q.filter(q=>q.g==g.id);
const locked=q=>(q.after||[]).some(i=>{const a=S.q.find(x=>x.id==i);return a&&!isDone(a)});
const at=p=>S.q.filter(q=>q.p==p&&!isDone(q)&&!locked(q)).sort(ord);
const whoOf=q=>q.who&&S.pp.find(p=>p.id==q.who),catOf=q=>goal(q)?.cat||(whoOf(q)?'social':PCAT[P[q.p]?.m])||'life';
const xpOf=q=>q.x??({main:50,side:30,daily:20})[q.k]+q.items.length*5;
const level=x=>Math.floor(x/200)+1;
const streak=()=>{let n=0,i=S.log.includes(plus(0))?0:-1;while(S.log.includes(plus(i))){n++;i--}return n};
const days=n=>n+(n==1?' day':' days'), mis=n=>n+(n==1?' quest':' quests');
const total=()=>Object.values(S.cnt).reduce((a,b)=>a+b,0),beat=t=>S.g.filter(g=>g.type==t&&g.done).length;
const ACH=[{n:'First step',d:'Complete a quest',m:1,f:total},{n:'On the move',d:'Complete 10 quests',m:10,f:total},{n:'Local legend',d:'Complete 50 quests',m:50,f:total},
{n:'Consistency',d:'3-day streak',m:3,f:()=>streak()},{n:'Perfect week',d:'7-day streak',m:7,f:()=>streak()},{n:'Boss hunter',d:'Defeat a final boss',m:1,f:()=>beat('boss')},{n:'Unrivalled',d:'Defeat 5 final bosses',m:5,f:()=>beat('boss')},
{n:'Apprentice',d:'Master a skill',m:1,f:()=>beat('skill')},{n:'Full exploration',d:'Complete something in 9 places',m:9,f:()=>ids.filter(i=>S.cnt[i]>0).length},{n:'Balance',d:'Raise all 5 attributes to level 2',m:5,f:()=>Object.keys(CAT).filter(c=>S.st[c]>=100).length},{n:'Architecture',d:'Build 3 buildings',m:3,f:()=>ids.filter(i=>i[0]=='u').length},{n:'Community',d:'Have 5 people in your town',m:5,f:()=>S.pp.length},{n:'Royalty',d:'Reach level 5',m:5,f:()=>level(S.xp)}];
function dayName(s){const d=Math.round((toD(s)-toD(plus(0)))/864e5);return d==0?'Today':d==1?'Tomorrow':d==-1?'Yesterday':toD(s).toLocaleDateString('en',{weekday:'short',day:'numeric',month:'short'})}
function toast(m,undo){clearTimeout(tt);const t=$('toast');t.innerHTML=`<span>${esc(m)}</span>`+(undo?'<button data-a="undo">Undo</button>':'<span></span>');t.hidden=false;tt=setTimeout(()=>t.hidden=true,undo?6000:3500)}
function act(fn,msg){prev=JSON.stringify(S);fn();fix();const nw=ACH.filter(a=>!S.ach.includes(a.n)&&a.f()>=a.m).map(a=>a.n);S.ach.push(...nw);save();draw();if(msg)toast(msg+(nw.length?'. Achievement: '+nw.join(', '):''),true)}
// Closes a challenge when no steps are left
function settle(g){if(!g||g.done)return;const l=steps(g);if(!l.length){S.g=S.g.filter(x=>x!=g);openG=null;return}
 if(l.every(isDone)){g.done=plus(0);g.won=g.x??(g.type=='boss'?200:150);S.xp+=g.won;S.st[g.cat]=(S.st[g.cat]||0)+g.won;
 $('wb').innerHTML=(g.type=='boss'?svgB(g.t,true):svgH(level(S.xp),{p:'cheer',m:'happy'}))+`<h2>${g.type=='boss'?'Boss defeated!':'Skill mastered!'}</h2><p>${esc(g.t)}<br>+${g.won} bonus XP in ${CAT[g.cat]}</p>`;$('win').showModal()}}

// --- Views ---
const card=(q,open,where=true)=>{const d=isDone(q),n=q.items.filter(i=>i.d).length;
 const G=goal(q),w=G&&q.k=='side'?(G.type=='boss'?'Boss: ':'Skill: ')+G.t:q.k=='daily'?'Every day':q.k=='side'?'Side quest':(late(q)?'Overdue, ':'')+dayName(q.day)+(q.time?' '+q.time:'');
 return`<article class="q ${G?G.type:q.k} ${d?'done':''}"><div class="qh"><button class="tick" data-a="done" data-v="${q.id}" aria-label="${d?'Reopen':'Complete'}: ${esc(q.t)}"><i>${I('ok')}</i></button>
 <button class="qt" data-a="edit" data-v="${q.id}"><strong>${esc(q.t)}</strong><small><em>${esc(w)}</em>${whoOf(q)?' with '+esc(whoOf(q).n):where?' in '+esc(P[q.p].n):''}${q.items.length?`, ${n} of ${q.items.length} on the list`:''}</small></button><span class="xp">+${xpOf(q)} XP</span></div>`+
 (open&&!d&&q.items.length?`<ul>${q.items.map((i,j)=>`<li><label><input type="checkbox" data-c="${q.id}" data-j="${j}" ${i.d?'checked':''}><span>${esc(i.t)}</span></label></li>`).join('')}</ul><form class="add" data-add="${q.id}"><input id="add-${q.id}" aria-label="Add to the list" placeholder="Add something" autocomplete="off"><button class="alt">Add</button></form>`:'')+'</article>'};
const sect=(h,l,open)=>l.length?`<h3>${h}</h3>`+l.map(q=>card(q,open)).join(''):'';
const gc=g=>{const l=steps(g),n=l.filter(isDone).length,nx=l.find(q=>!isDone(q)&&!locked(q)),b=g.type=='boss';
 return`<button class="bc ${g.type}" data-a="goal" data-v="${g.id}">${b?svgB(g.t,g.done):svgH(level(S.xp))}<span><strong>${esc(g.t)}</strong><small>${g.done?(b?'Defeated':'Mastered'):'Now: '+esc(nx?nx.t:'')}</small><span class="bar"><i style="width:${(b?l.length-n:n)/(l.length||1)*100}%"></i></span><small style="margin:5px 0 0">${b?`Health ${l.length-n} of ${l.length}`:`${n} of ${l.length} done`}</small></span></button>`};
// The tree places each step by how many previous steps it needs
function goalTree(g){const l=steps(g),dep=q=>{const a=(q.after||[]).map(i=>l.find(x=>x.id==i)).filter(Boolean);return a.length?1+Math.max(...a.map(dep)):0},R=[];l.forEach(q=>(R[dep(q)]??=[]).push(q));
 const pos={};R.forEach((r,y)=>r.forEach((q,x)=>pos[q.id]=[(x+.5)/r.length*100,(y+.5)/R.length*100]));
 const ln=l.flatMap(q=>(q.after||[]).filter(i=>pos[i]).map(i=>{const[a,b]=pos[i],[c,d]=pos[q.id],m=(b+d)/2;return`<path d="M${a} ${b}C${a} ${m} ${c} ${m} ${c} ${d}" fill="none" stroke="${isDone(l.find(x=>x.id==i))?'var(--k)':'var(--line)'}" stroke-width="4" vector-effect="non-scaling-stroke"/>`})).join('');
 return`<div class="tree ${g.type}"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${ln}</svg>${R.map(r=>`<div class="tr">${r.map(q=>`<div><button class="nd ${isDone(q)?'ok':locked(q)?'lock':''} ${q.fin?'fin':''}" data-a="node" data-v="${q.id}" aria-label="${esc(q.t)}, ${isDone(q)?'done':locked(q)?'locked':'available'}">${esc(q.t)}</button></div>`).join('')}</div>`).join('')}</div>`}
const way=p=>P[p].a?`<a class="alt" target="_blank" rel="noopener" href="https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(P[p].a)}">Real-world directions</a>`:'';
const V={
goal(){const g=S.g.find(g=>g.id==openG),l=steps(g),n=l.filter(isDone).length,b=g.type=='boss';
 return`<div class="top"><button class="alt" data-a="back">Back</button><div class="row" style="margin:0"><button class="alt" data-a="gedit" data-v="${g.id}">Edit steps</button><button class="alt" data-a="delgoal" data-v="${g.id}">Delete</button></div></div><div class="arena ${g.type}">${b?svgB(g.t,g.done):svgH(level(S.xp))}<h2>${esc(g.t)}</h2><p>${CAT[g.cat]}. ${g.done?(b?'Defeated':'Mastered'):b?`Health: ${l.length-n} of ${l.length}`:`${n} of ${l.length} done`}</p><div class="bar"><i style="width:${(b?l.length-n:n)/(l.length||1)*100}%"></i></div></div>${g.w?`<p class="warn">${esc(g.w)}</p>`:''}${goalTree(g)}`},
map(){const here=S.at,p=sel||here,go=p!=here,l=at(p),r=go?route(P[here].s,P[p].s):[],mid=via(r).flatMap(at),fk=S.pp.filter(x=>x.b==p);
 return`<div class="top"><div><h2>${esc(P[p].n)}</h2><p class="muted">${l.length?mis(l.length)+(go?' there':' here'):'Nothing pending'}${mid.length?' and '+mid.length+' on the way':''}</p></div>${go?`<button class="go" data-a="walk" ${walking?'disabled':''}>${walking?'On the way':'Go there'}</button>`:''}</div>`
 +(p=='house'?`<button class="me" data-a="tab" data-v="hero">${svgA()}<span><strong>${esc(selfN())}</strong>Level ${level(S.xp)}, skills and achievements</span></button>`:'')
 +(fk.length?`<div class="folk">${fk.map(x=>`<button data-a="who" data-v="${x.id}">${svgP(x)}${esc(x.n)}</button>`).join('')}</div>`:'')
 +l.map(q=>card(q,true,false)).join('')
 +`<div class="row"><button class="alt" data-a="new">New quest here</button><button class="alt" data-a="newp" data-v="${p}">Add person</button><button class="alt" data-a="editb" data-v="${p}">Edit building</button>${way(p)}</div>`
 +(go?sect('On your way',mid)+`<div class="row"><button class="alt" data-a="cancel" ${walking?'hidden':''}>Cancel route</button></div>`
 :`<h3>Where are you going?</h3><p class="muted">Tap a building on the map, or look at a whole area.</p><div class="row">${ZN.filter(z=>ids.some(i=>P[i].z==z)).map(z=>`<button class="alt" data-a="zone" data-v="${z}">${z} (${ids.filter(i=>P[i].z==z).reduce((s,i)=>s+at(i).length,0)})</button>`).join('')}</div>`)},
who(){const x=S.pp.find(p=>p.id==openP),l=S.q.filter(q=>q.who==x.id&&!isDone(q)&&!locked(q)).sort(ord);
 return`<div class="top"><button class="alt" data-a="cancel">Back</button><button class="alt" data-a="editp" data-v="${x.id}">Edit person</button></div><div class="who">${svgP(x)}<div><h2>${esc(x.n)}</h2><p class="muted">${x.r?esc(x.r)+'. ':''}Lives in ${esc(P[x.b].n)}.</p></div></div>${l.length?l.map(q=>card(q,true,false)).join(''):`<p class="muted" style="margin-top:14px">You have nothing pending with ${esc(x.n)}.</p>`}<div class="row"><button class="go" data-a="new">New quest with ${esc(x.n)}</button></div>`},
zone(){const z=sel,l=ids.filter(i=>P[i].z==z);return`<div class="top"><div><h2>Going to: ${z}</h2><p class="muted">${mis(l.flatMap(at).length)} in this area. Choose the first stop.</p></div><button class="alt" data-a="cancel">Back</button></div>`+l.filter(i=>at(i).length).map(i=>`<div class="top"><h3>${esc(P[i].n)}</h3><button class="alt" data-a="pick" data-v="${i}">See route</button></div>${at(i).map(q=>card(q,false,false)).join('')}`).join('')},
list(){const o=S.q.filter(q=>!isDone(q)&&!locked(q)).sort(ord),k=x=>o.filter(q=>q.k==x&&!(q.g&&x=='side')),B=S.g.filter(g=>g.type=='boss').sort((a,b)=>!!a.done-!!b.done),d=S.q.filter(isDone);
 return`<h2>Quests</h2><p class="muted">${o.length?mis(o.length)+' to do':'All done. Create another with the + button.'}</p><h3>Final bosses</h3>${B.length?B.map(gc).join(''):'<p class="muted">A final boss is something big, split into quests.</p>'}<div class="row"><button class="alt" data-a="newgoal" data-v="boss">New final boss</button></div>`+sect('Main',k('main'))+sect('Side quests, whenever it suits you',k('side'))+sect('Daily',k('daily'))+sect('Completed',d)},
cal(){const b=toD(day),mon=-((b.getDay()+6)%7),w=[...Array(7)].map((_,i)=>plus(mon+i,b)),on=d=>S.q.filter(q=>q.k=='main'&&q.day==d).sort(ord),l=on(day);
 return`<div class="top"><h2 style="text-transform:capitalize">${b.toLocaleDateString('en',{month:'long',year:'numeric'})}</h2><div><button class="alt" data-a="day" data-v="${plus(-7,b)}" aria-label="Previous week">‹</button> <button class="alt" data-a="day" data-v="${plus(7,b)}" aria-label="Next week">›</button></div></div>
 <div class="week">${w.map(d=>`<button data-a="day" data-v="${d}" aria-pressed="${d==day}" aria-label="${dayName(d)}, ${mis(on(d).length)}">${'MTWTFSS'[(toD(d).getDay()+6)%7]}<b>${toD(d).getDate()}</b>${on(d).slice(0,3).map(()=>'<i></i>').join('')}</button>`).join('')}</div>
 <h3>${dayName(day)}</h3>${l.length?l.map(q=>card(q,true)).join(''):'<p class="muted">Nothing scheduled this day. A good time for a side quest.</p>'}${day==plus(0)?sect('Overdue',S.q.filter(late).sort(ord)):''}
 <div class="row"><label class="alt" for="ics">${I('cal')}Import calendar (.ics)</label><input type="file" id="ics" accept=".ics,text/calendar" hidden></div><p class="muted" style="margin-top:8px">Google Calendar, Apple and Outlook export this format.</p>`},
hero(){const L=level(S.xp),K=S.g.filter(g=>g.type=='skill').sort((a,b)=>!!a.done-!!b.done);
 return`<div class="me"><button class="avb" data-a="av" aria-label="Change avatar">${svgA()}</button><div><h2>${esc(selfN())}</h2><p>Level ${L}</p><div class="bar"><i style="width:${S.xp%200/2}%"></i></div><p style="margin:6px 0 0">${200-S.xp%200} XP to level up</p></div><div class="row wide"><button class="alt" data-a="av">Change avatar</button><button class="alt" data-a="self">Change character</button></div></div>
 <div class="stats"><div><b>${S.xp}</b>total XP</div><div><b>${beat('boss')}</b>${beat('boss')==1?'boss defeated':'bosses defeated'}</div><div><b>${total()}</b>completed</div></div>
 <h3>Attributes</h3>${Object.keys(CAT).map(c=>{const x=S.st[c]||0;return`<div class="pl"><span>${CAT[c]}</span><div class="bar"><i style="width:${x%100}%"></i></div><b>Lv ${(x/100|0)+1}</b></div>`}).join('')}
 <h3>Skill tree</h3>${K.length?K.map(gc).join(''):'<p class="muted">Choose something you want to learn and unlock it step by step.</p>'}<div class="row"><button class="alt" data-a="newgoal" data-v="skill">New skill</button></div>
 <h3>Achievements: ${S.ach.length} of ${ACH.length}</h3><div class="ach">${ACH.map(a=>{const got=S.ach.includes(a.n);return`<div class="${got?'got':''}"><b>${a.n}</b>${a.d}${got?'':` (${Math.min(a.f(),a.m)} of ${a.m})`}</div>`}).join('')}</div>
 <h3>Place mastery</h3><p class="muted" style="margin-bottom:8px">Every 5 quests in a place earn you a star.</p>${ids.map(i=>{const c=S.cnt[i]||0;return`<div class="pl"><span>${esc(P[i].n)}</span><div class="bar"><i style="width:${c%5*20}%"></i></div><b>${c/5|0} ★</b></div>`}).join('')}
 <h3>Design</h3><p class="muted">Change the map world, font, colours and buttons.</p><div class="row"><button class="alt" data-a="ui">Change the design</button><button class="alt" data-a="tu">Replay the tutorial</button></div>
 <h3>Data</h3><p class="muted">${S.ex?'You are seeing sample quests and progress. ':''}Everything is saved only in this browser.</p><div class="row"><button class="alt" data-a="zero">Start from scratch</button><button class="alt" data-a="demo">Load sample</button></div>`}};
const isZone=()=>ZN.includes(sel);
function draw(){
 if(sel&&!isZone()&&!P[sel])sel=null;if(!S.pp.some(p=>p.id==openP))openP=null;
 document.body.dataset.tab=tab;const zone=isZone();
 $('panel').innerHTML=V[S.g.some(g=>g.id==openG)?'goal':tab=='map'&&openP?'who':tab=='map'&&zone?'zone':tab]();
 $('avh').innerHTML=svgA();$('lvt').textContent='Level '+level(S.xp);$('lvx').textContent='Streak: '+days(streak());$('lvb').style.width=S.xp%200/2+'%';
 $('nav').innerHTML=[['map','Map','map'],['list','Quests','list'],0,['cal','Calendar','cal'],['hero','Character','hero']].map(n=>n?`<button data-a="tab" data-v="${n[0]}" ${n[0]==tab?'aria-current="page"':''}>${I(n[2])}${n[1]}</button>`:`<button class="new" data-a="new" aria-label="New quest">${I('plus')}Quest</button>`).join('');
 for(const i of ids){const l=at(i),b=$('pin-'+i);b.setAttribute('aria-pressed',zone?P[i].z==sel:i==(sel||S.at));b.setAttribute('aria-label',P[i].n+', '+mis(l.length));
  b.innerHTML=(l.length?`<span class="${l.some(q=>q.k=='main')?'m':l.some(q=>goal(q)?.type=='boss')?'b':l.every(q=>q.g)?'s':''}"><i>${l.length>1?l.length:'!'}</i></span>`:'<i></i>')+`<b>${esc(P[i].n)}</b>`}
 $('me').innerHTML=People.g(selfO(level(S.xp),walking?{p:'walk'}:{}),true)+(S.av.map?`<g transform="translate(-58 ${-Gente.tall(selfO(1))-4})scale(.62)"><path d="M22 34L58 46 38 18z" fill="#fff"/>${Avatar.g(S.av,meO(),fin())}</g>`:'');
 $('bosses').innerHTML=S.g.filter(g=>g.type=='boss'&&!g.done).slice(0,4).map(g=>{const l=steps(g),f=l.find(q=>q.fin)||l.at(-1);return f?`<g transform="translate(${P[f.p].x+(P[f.p].x>700?-128:128)} ${P[f.p].y-18})scale(.62)">${beast(g.t)}</g>`:''}).join('');
 if(!walking){const r=sel&&!zone?route(P[S.at].s,P[sel].s):[];$('way').setAttribute('d',r.slice(1).map((n,i)=>seg(r[i],n)).join(''));put(P[S.at].x,P[S.at].y)}
 if(TU)tDraw()}
const put=(x,y)=>$('me').setAttribute('transform',`translate(${x} ${y+6})scale(.9)`);
function look(x,y,smooth){const m=$('map'),k=$('world').clientWidth/W;m.scrollTo({left:x*k-m.clientWidth/2,top:(y-50)*k-m.clientHeight/2,behavior:smooth&&!calm()?'smooth':'auto'})}
const calm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
const hop=(a,b)=>new Promise(ok=>{const p=document.createElementNS('http://www.w3.org/2000/svg','path');p.setAttribute('d',seg(a,b));
 const L=p.getTotalLength(),T=calm()?0:L*3.4,t0=performance.now();let end=false;const fin=()=>{if(!end){end=true;put(...SL[b]);ok()}};setTimeout(fin,T+300);
 const f=t=>{if(end)return;const k=Math.min(1,Math.max(0,(t-t0)/(T||1))),q=p.getPointAtLength(L*k);put(q.x,q.y-Math.abs(Math.sin(k*L/14))*5);look(q.x,q.y);k<1?requestAnimationFrame(f):fin()};requestAnimationFrame(f)});
async function walk(){if(walking||!sel||isZone())return;const to=sel,r=route(P[S.at].s,P[to].s);walking=true;draw();
 for(let i=1;i<r.length;i++){await hop(r[i-1],r[i]);const b=on(r[i]);if(!b)continue;S.at=b;const l=at(b);if(l.length)toast((b==to?'You arrived at ':'Passing by ')+P[b].n+': '+l[0].t+(l.length>1?' and '+(l.length-1)+' more':''))}
 walking=false;if(P[to])S.at=to;sel=null;save();draw();$('panel').scrollTop=0}

// --- Free-text input ---
function parse(raw){let s=raw.normalize('NFC'),o={k:'side',day:'',time:'',items:[]},m;
 const cut=re=>{const m=norm(s).match(re);if(m)s=s.slice(0,m.index)+s.slice(m.index+m[0].length);return m};
 if(m=cut(/\bat (\d{1,2})(?:[:.](\d{2}))?\s*(am|pm)?\b/)||cut(/\b(\d{1,2})(?:[:.](\d{2}))?\s*(am|pm)\b/)){let h=+m[1];if(m[3]=='pm'&&h<12||!m[3]&&h>0&&h<8)h+=12;else if(m[3]=='am'&&h==12)h=0;if(h<24&&+(m[2]||0)<60)o.time=String(h).padStart(2,'0')+':'+(m[2]||'00')}
 if(cut(/\b(every day|each day|daily)\b/))o.k='daily';
 else if(cut(/\b(the )?day after tomorrow\b/))o.day=plus(2);else if(cut(/\btomorrow\b/))o.day=plus(1);else if(cut(/\b(today|tonight)\b/))o.day=plus(0);
 else if(m=cut(/\b(?:on |this |next )?(sunday|monday|tuesday|wednesday|thursday|friday|saturday)\b/)){const w=['sunday','monday','tuesday','wednesday','thursday','friday','saturday'].indexOf(m[1]);o.day=plus((w-new Date().getDay()+7)%7||7)}
 if(o.k!='daily'&&o.time&&!o.day)o.day=plus(0);if(o.day)o.k='main';
 if(m=s.match(/:\s*(.+)$/)){o.items=m[1].split(/,| and /).map(x=>x.trim()).filter(Boolean);s=s.slice(0,m.index)}
 o.t=s.replace(/\s+/g,' ').replace(/[\s,:]+$/,'').trim()||raw.trim();o.v=val(guess(raw));return o}
// Looks for a person, a building by name or a building type in the text
function guess(s){const n=norm(s),has=w=>w.length>1&&(' '+n.replace(/[^a-z0-9]+/g,' ')+' ').includes(' '+w.replace(/[^a-z0-9]+/g,' ').trim()+' ');
 const w=S.pp.find(x=>has(norm(x.n))||has(norm(x.r||'').replace(/^(my|the) /,'')));if(w)return{p:w.b,who:w.id};
 return{p:ids.find(i=>i!='house'&&has(norm(P[i].n)))||ids.find(i=>KW[P[i].m]?.test(n))||(/shopping|buy|milk|bread|eggs|fruit|grocer/.test(n)&&ids.find(i=>P[i].m=='market'))||'house',who:''}}
const val=o=>o.who?'p:'+o.who:'b:'+o.p,unval=v=>v[0]=='p'?{p:S.pp.find(x=>x.id==v.slice(2)).b,who:v.slice(2)}:{p:v.slice(2),who:''};
const opts=v=>`<optgroup label="Buildings">${ids.map(i=>`<option value="b:${i}" ${v=='b:'+i?'selected':''}>${esc(P[i].n)}</option>`).join('')}</optgroup>${S.pp.length?`<optgroup label="People">${S.pp.map(x=>`<option value="p:${x.id}" ${v=='p:'+x.id?'selected':''}>${esc(x.n)}</option>`).join('')}</optgroup>`:''}`;
const num=(e,a,b,d)=>{const n=Math.round(+e);return e!==''&&Number.isFinite(n)?Math.min(b,Math.max(a,n)):d};
const lines=()=>$('fi').value.split('\n').map(x=>x.trim()).filter(Boolean);
let fxT=false;const fxA=()=>{if(!fxT)$('fx').value=({main:50,side:30,daily:20})[kind()]+lines().length*5};
const kind=()=>document.querySelector('[name=k]:checked').value;
const when=()=>{$('when').hidden=kind()!='main';$('fd').required=kind()=='main'};
function fill(o){$('fp').innerHTML=opts(o.v);$({side:'ks',main:'km',daily:'kd'}[o.k]).checked=true;$('fd').value=o.day;$('fh').value=o.time;$('fi').value=o.items.map(i=>i.t||i).join('\n');when();fxA()}
function open(q){edit=q||null;auto=!q;$('dt').textContent=q?'Edit quest':'New quest';$('hint').hidden=!!q;$('del').hidden=!q;$('big').hidden=!!q;$('ft').value=q?q.t:'';
 fxT=!!q;if(q)$('fx').value=xpOf(q);
 fill(q?{...q,v:val(q)}:{v:openP?'p:'+openP:'b:'+(sel&&!isZone()?sel:S.at),k:'side',day:'',time:'',items:[]});$('dlg').showModal();$('ft').focus()}
$('fx').oninput=()=>fxT=true;
$('ft').oninput=e=>{if(auto&&e.target.value.trim())fill(parse(e.target.value))};
$('f').onchange=e=>{if(e.target.id=='fx')return;if(e.target.id!='ft'){if(auto)$('ft').value=parse($('ft').value||' ').t;auto=false}when();fxA();if(kind()=='main'&&!$('fd').value)$('fd').value=plus(0)};
$('f').onsubmit=e=>{e.preventDefault();const raw=$('ft').value.trim();if(!raw)return;const k=kind(),old=edit?.items||[];
 const o={t:auto?parse(raw).t:raw,...unval($('fp').value),x:num($('fx').value,5,500,30),k,day:k=='main'?$('fd').value:'',time:k=='main'?$('fh').value:'',items:lines().map(t=>({t,d:!!old.find(i=>i.t==t)?.d}))};
 const id=edit?.id;$('dlg').close();act(()=>{id?Object.assign(S.q.find(q=>q.id==id),o):S.q.push({id:uid(),done:'',...o})},id?'Quest updated':'New quest at '+P[o.p].n)};

// --- Challenges: templates and editing ---
const gk=()=>document.querySelector('[name=gk]:checked').value;
// D is the editor draft:{t,cat,w,s:[steps],id?,old?}
function openGoal(type,t='',g){D={id:g?.id,w:g?.w||'',s:g?steps(g).map(q=>({id:q.id,t:q.t,how:q.how,p:q.p,who:q.who,x:xpOf(q),after:q.after||[],ok:isDone(q)})):[]};
 $(type=='boss'?'gb':'gs').checked=true;$('gt').textContent=g?'Edit challenge':'New challenge';$('gok').textContent=g?'Save':'Create challenge';$('gen').hidden=!!g;$('gn').value=g?g.t:t;$('gx').value=g?.x??(type=='boss'?200:150);
 $('gc').innerHTML=Object.keys(CAT).map(c=>`<option value="${c}">${CAT[c]}</option>`).join('');$('gc').value=g?.cat||'life';say('');if(!g)addS();rows();$('gd').showModal();$('gd').scrollTop=0;if(!g)$('gn').focus()}
const say=m=>{$('gm').textContent=m;$('gm').hidden=!m;$('gback').hidden=!D.old};
const addS=()=>D.s.push({id:uid(),t:'',how:'',p:'house',who:'',x:30,after:[],nu:true,gp:true});
function rows(){const n=D.s.length;$('gl').innerHTML=D.s.map((x,i)=>`<div class="st ${i==n-1?'end':''}" data-s="${x.id}"><input id="st-${x.id}" data-f="t" maxlength="90" aria-label="Step ${i+1}" placeholder="Write a step" value="${esc(x.t)}"><div class="sr"><select id="sw-${x.id}" data-f="w" aria-label="Where or with whom">${opts(val(x))}</select><span class="xpi"><input id="sx-${x.id}" type="number" inputmode="numeric" min="5" max="500" data-f="x" aria-label="Experience" value="${x.x}"></span></div><div class="sb"><span>${i==n-1?'Goal':'Step '+(i+1)}${x.ok?', done':''}</span><div><button type="button" data-a="sup" data-v="${x.id}" aria-label="Move up" ${i?'':'disabled'}>${I('up')}</button><button type="button" data-a="sdown" data-v="${x.id}" aria-label="Move down" ${i<n-1?'':'disabled'}>${I('down')}</button><button type="button" data-a="sdel" data-v="${x.id}" aria-label="Remove" ${n>1?'':'disabled'}>${I('x')}</button></div></div></div>`).join('');$('sadd').hidden=n>=MAXS}
const MAXS=15;
$('gl').addEventListener('input',e=>{const x=D.s.find(x=>x.id==e.target.closest('[data-s]').dataset.s),f=e.target.dataset.f,v=e.target.value;
 if(f=='t'){x.t=v;if(x.gp){Object.assign(x,guess(v));$('sw-'+x.id).value=val(x)}}if(f=='w'){Object.assign(x,unval(v));x.gp=false}if(f=='x')x.x=num(v,5,500,30)});
function shift(id,d){if(D.s.every((x,i)=>x.nu||(i?x.after.length==1&&x.after[0]==D.s[i-1].id:!x.after.length)))D.s.forEach(x=>{x.nu=true;x.after=[]}); // plain list: the visible order wins
 const i=D.s.findIndex(x=>x.id==id),[x]=D.s.splice(i,1);D.s.splice(i+d,0,x);x.nu=true;x.after=[];rows();$('st-'+id).focus()}
// Fixes dependencies: moved or new steps go in sequence and loose ones lead to the goal
function tidy(s){const z=s.length-1,pos=new Map(s.map((x,i)=>[x.id,i]));
 s.forEach((x,i)=>{const had=x.after.length;x.after=x.after.filter(j=>pos.get(j)<i);if(i&&!x.after.length&&(had||x.nu))x.after=[s[i-1].id];
  const n=s[i+1];if(x.nu&&n&&!n.nu&&(i?n.after.length==1&&n.after[0]==s[i-1].id:!n.after.length))n.after=[x.id]});
 const used=new Set(s.flatMap(x=>x.after));s.forEach((x,i)=>{if(i<z&&!used.has(x.id))s[z].after.push(x.id)});return s}
function put2(d,m){if(D.s.some(x=>x.t))D.old={w:D.w,s:D.s};D.w=d.w||'';D.s=d.s;$('gc').value=d.cat;if(d.t)$('gn').value=d.t;say(m);rows()}
function template(){const t=$('gn').value.trim();if(!t){say('First write what you want to achieve.');$('gn').focus();return}
 const tp=TPL.find(x=>x.re.test(norm(t)));if(!tp)return say('No template for this one yet. Write your own steps below.');const d=fromT(tp);put2({...d,s:tidy(d.s)},'Template loaded: change anything you like.')}
document.querySelectorAll('[name=gk]').forEach(r=>r.onchange=()=>{if(!D.id)$('gx').value=gk()=='boss'?200:150});
// Takes back the reward of a challenge that is no longer complete
function reopen(g){S.xp=Math.max(0,S.xp-g.won);S.st[g.cat]=Math.max(0,(S.st[g.cat]||0)-g.won);g.done='';g.won=0}
$('gf').onsubmit=e=>{e.preventDefault();const t=$('gn').value.trim(),s=D.s.map(x=>({...x,t:x.t.trim()})).filter(x=>x.t);if(!t||!s.length){say('Write the name and at least one step.');$('gm').scrollIntoView({block:'center'});return}
 tidy(s);const type=gk(),d={t,cat:$('gc').value,w:D.w,x:num($('gx').value,0,1000,150),s},id=D.id;$('gd').close();
 act(()=>{if(!id){openG=addGoal(d,type).id;tab=type=='boss'?'list':'hero';return}
  const g=S.g.find(g=>g.id==id),old=steps(g);if(g.done&&(g.cat!=d.cat||s.some(x=>!x.ok)))reopen(g);Object.assign(g,{t,type,cat:d.cat,x:d.x});
  const l=s.map((x,i)=>{const q=old.find(q=>q.id==x.id)||stepQ(x,id);return Object.assign(q,{t:x.t,p:x.p,who:x.who||'',x:x.x,after:x.after,fin:i==s.length-1})});
  S.q=S.q.filter(q=>q.g!=id).concat(l);settle(g)},id?'Challenge updated':type=='boss'?'A final boss appears':'New skill in your tree');$('panel').scrollTop=0};

// --- Mini quests: an easier step right before another one ---
function halve(t){const m=t.match(/\d+/);if(!m||+m[0]<2)return'Spend 5 minutes on: '+t[0].toLowerCase()+t.slice(1);const n=Math.ceil(m[0]/2),s=t.replace(m[0],n);return n>1?s:s.replace(/(\b1 )(.*)$/,(x,a,b)=>a+b.replace(/^(\S+?)s\b/,'$1'))}
function mprop(id){$('mt').value=halve(S.q.find(q=>q.id==id).t).slice(0,90);$('mm').textContent='It’s a quick idea: change it as you like.'}
$('nd').addEventListener('submit',e=>{e.preventDefault();const id=e.target.dataset.mini,t=$('mt').value.trim(),x=num($('mx').value,5,500,15);if(!t)return;$('nd').close();
 act(()=>{const i=S.q.findIndex(q=>q.id==id),q=S.q[i],n=stepQ({id:uid(),t,how:'',p:q.p,who:q.who,x,after:q.after||[]},q.g);q.after=[n.id];S.q.splice(i,0,n)},'Mini quest added')});

// --- Buildings and people ---
let eb=null,ep=null,slot=null;
const rv=n=>document.querySelector(`[name=${n}]:checked`)?.value;
const near=()=>{const a=SL[P[sel&&!isZone()?sel:S.at].s];return free().sort((x,y)=>Math.hypot(SL[x][0]-a[0],SL[x][1]-a[1])-Math.hypot(SL[y][0]-a[0],SL[y][1]-a[1]))[0]};
// --- Building editor: each with its model, style, colours and decoration ---
// --- Start tutorial: everything is chosen step by step; each change shows and saves at once ---
let TU=null;
const TT=[['Hi','This is SideQuest'],['Character','Your character'],['Avatar','Your avatar'],['Buildings','Your buildings'],['World','Your world'],['Colours','Colours and buttons'],['Start','All set']];
function tDraw(){const{i}=TU,G=People,K=Theme,F=Worlds,u=S.ui,o=S.self,a=S.av,dk=isDark(),f=fin(),house={house:S.be||'iso'},
 b=(k,v,x,on,al='',c='xo')=>`<button type="button" class="${c}" data-a="ts" data-v="${k}:${v}" aria-pressed="${!!on}" ${al?`aria-label="${al}"`:''}>${x}</button>`,
 sw=(k,n,l,v,N)=>`<h3>${n}</h3><div class="xc">${l.map((c,j)=>b(k,j,`<i style="background:${c}"></i>`,v==j,n+' '+(N?N[j].toLowerCase():j+1),'')).join('')}</div>`,
 cho=(k,n,l,v)=>`<h3>${n}</h3><div class="cho">${Object.entries(l).map(([x,t])=>b(k,x,Array.isArray(t)?t[0]:t,v==x,'','')).join('')}</div>`,
 wr=(k,v,x)=>`<button type="button" class="xo tx" data-a="ts" data-v="ui.${k}:${v}" aria-pressed="${u[k]==v}" ${K.attrs({...u,[k]:v})} style="${K.css({...u,[k]:v})}">${x}</button>`,more=(x,n)=>`<div class="row"><button type="button" class="alt" data-a="${x}">${n}</button></div>`;
 $('tt').textContent=TT[i][1];$('tn').textContent=`Step ${i+1} of ${TT.length}`;$('tp').style.width=(i+1)/TT.length*100+'%';
 const me=p=>`<g transform="translate(520 836)scale(${i==1?1.15:.95})">${G.g(selfO(1,{p,m:i==6?'happy':'normal'}))}</g>`;
 $('tv').innerHTML=i==2?`<div class="tav">${svgA()}<span>${svgA()}</span></div>`:F.svg({...u,...house},dk,i==1?'310 695 420 165':i==3?'70 640 560 340':i==5?'250 592 540 412':'300 665 440 230',i==3||i==5?'':me(i==6?'cheer':'wave'))+(i==5?'<div class="pin" style="left:50%;top:86%"><span class="m"><i>3</i></span><b>Supermarket</b></div>':'');
 $('tb').innerHTML=[()=>`<p>Your tasks become quests in a town you build. Each quest gives experience, and big things are split into steps until you beat the final boss.</p><label>What should we call you?<input id="tname" maxlength="30" autocomplete="off" placeholder="You can leave it empty" value="${esc(o.n||'')}"></label><p class="muted">Now choose how everything looks. You can change it any time.</p>`,
 ()=>`<div class="xg">${G.PRE.map((p,j)=>b('pre',j,G.svg(G.ready({...p.o,s:'behwa'.split('').every(k=>p.o[k]==o[k])?o.s:p.o.s},f)),'behwa'.split('').every(k=>p.o[k]==o[k]),(j<4?'Man ':'Woman ')+(j%4+1))).join('')}</div>${sw('self.s','Skin',G.SK,o.s,G.SN)+sw('self.hc','Hair colour',G.HC,o.hc)+sw('self.c','Clothes colour',G.CC,o.c)}<h3>Drawing style</h3><div class="xg five">${Object.entries(G.FI).map(([v,n])=>b('fi',v,G.svg(G.ready(o,v))+`<span>${n[0]}</span>`,f==v)).join('')}</div>${more('self','Change face, hair and clothes')}`,
 ()=>`<div class="row" style="margin:0 0 12px"><button type="button" class="alt" data-a="av">${a.ph?'Change my photo':'Use my own photo'}</button></div><div class="xg">${[...(a.ph?[['photo','My photo']]:[]),...Object.entries(Avatar.IM)].map(([v,n])=>b('av.k',v,svgA({...a,k:v}),a.k==v,n)).join('')}</div>${a.k=='photo'?'':`<h3>Skin</h3><div class="xc">${Avatar.PL.map(([v,n])=>b('av.p',v,v<0?'<i class="own"></i>':`<i style="background:${G.SK[v]}"></i>`,a.p==v,n,'')).join('')}</div>`}<h3>Border</h3><div class="xg av3">${Object.entries(Avatar.BO).map(([v,n])=>b('av.b',v,svgA({...a,b:v})+`<span>${n}</span>`,a.b==v)).join('')}</div>${sw('av.bc','Border colour',Avatar.BC,a.bc)}${a.k=='photo'?'':`<h3>Background</h3><div class="xg av3">${Object.entries(Avatar.FN).map(([v,n])=>b('av.f',v,svgA({...a,f:v})+`<span>${n}</span>`,a.f==v)).join('')}</div>`+sw('av.fc','Background colour',Avatar.FC,a.fc)}`,
 ()=>`<div class="wd">${Object.entries(Buildings.ES).map(([v,n])=>b('be',v,`<span class="duo">${Buildings.svg({m:'house',e:v,c:COL[0],w:0,x:'none'})+Buildings.svg({m:'tower',e:v,c:COL[5],w:0,x:'none'})}</span><span>${n[0]}</span>`,house.house==v)).join('')}</div><p class="muted">Later you can give each building its own style, colour and decoration.</p>`,
 ()=>`<div class="wd">${Object.entries(F.MUN).map(([v,n])=>b('ui.f',v,F.svg({...u,...house,f:v},dk,'300 600 480 320')+`<span>${n[0]}</span>`,u.f==v)).join('')}</div>${cho('ui.e','Season',F.EST,u.e)+cho('ui.l','Map light',F.LUZ,u.l)}`,
 ()=>`<h3>Colour</h3><div class="wd">${Object.entries(K.CO).map(([v,n])=>wr('c',v,`<span class="dots"><i style="background:${n[1]}"></i><i style="background:${n[2]}"></i></span><small>${n[0]}</small>`)).join('')}</div><h3>Buttons</h3><div class="wd">${Object.entries(K.BO).map(([v,n])=>wr('b',v,`<span class="sm"><span class="go">Save</span></span><small>${n[0]}</small>`)).join('')}</div><h3>Map markers</h3><div class="wd">${Object.entries(K.PI).map(([v,n])=>wr('p',v,`<span class="sm"><span class="pin"><span class="m"><i>3</i></span></span></span><small>${n[0]}</small>`)).join('')}</div><h3>Icons</h3><div class="wd">${Object.entries(K.IC).map(([v,n])=>wr('i',v,`<span class="sm">${I('map')+I('cal')+I('hero')}</span><small>${n[0]}</small>`)).join('')}</div>`,
 ()=>`<ul class="how"><li>Tap a building to see its quests and walk there.</li><li>The Quest button adds something new. Write it your way.</li><li>The Create button adds buildings and people to your town.</li></ul>${S.ex?`<h3>How do you want to start?</h3><div class="wd two2">${b('go','empty','<strong>Empty town</strong><small>The buildings are there, with no quests or experience.</small>',TU.go=='empty','','xo op')+b('go','demo','<strong>With samples</strong><small>Quests, a boss and skills to try out.</small>',TU.go=='demo','','xo op')}</div>`:''}<p class="muted">The font, the avatar shape and everything else can be changed in Character.</p>`][i]();
 $('tbk').hidden=!i;$('tgo').textContent=i==TT.length-1?'Enter the town':'Next'}
const tStep=n=>{TU.i=n;draw();$('tb').scrollTop=0;$('tt').focus()};
$('tf').onsubmit=e=>{e.preventDefault();if(TU.i<TT.length-1)return tStep(TU.i+1);const v=TU.go=='empty'&&S.ex;S.tu=1;$('td').close();if(v)A.zero();look(P[S.at].x,P[S.at].y)};
$('td').addEventListener('input',e=>{if(e.target.id=='tname'){S.self.n=e.target.value.trim();save()}});
// Closing or skipping keeps what was chosen so far
$('td').addEventListener('close',()=>{TU=null;S.tu=1;save();draw()});
let Z=null;const ZT={m:'Model',e:'Style',c:'Colour',x:'Decoration',o:'More'};
function openB(id,s){eb=id||null;slot=s??near();if(!id&&slot==null)return toast('No free plots left. Move or demolish a building.');
 const b=id?S.b[id]:{n:'',m:'house',c:COL[Math.random()*COL.length|0],a:''};Z={o:houseOf(b),n:b.n,a:b.a||'',t:'m',all:false};$('bt').textContent=id?'Edit building':'Create building';$('bok').textContent=id?'Save':'Create';$('bn').value=b.n;zDraw();$('bd').showModal();if(!id)$('bn').focus()}
function zDraw(){const{o,t}=Z,K=Buildings,card=(k,v,n,d='')=>`<button type="button" class="xo" data-a="zs" data-v="${k}:${v}" aria-pressed="${o[k]==v}">${svgM({...o,[k]:v})}<span>${n}</span>${d}</button>`,sw=(k,n,l,f)=>`<h3>${n}</h3><div class="xc">${l.map((c,i)=>`<button type="button" data-a="zs" data-v="${k}:${f?i:c}" aria-label="${n} ${i+1}" aria-pressed="${o[k]==(f?i:c)}"><i style="background:${c}"></i></button>`).join('')}</div>`;
 $('zv').innerHTML=svgM(o);$('zn').innerHTML=Object.entries(ZT).map(([k,n])=>`<button type="button" data-a="zt" data-v="${k}" aria-pressed="${k==t}">${n}</button>`).join('');
 $('zb').innerHTML=t=='m'?`<div class="xg t3">${Object.entries(K.MOD).map(([k,n])=>card('m',k,n)).join('')}</div>`
 :t=='e'?`<div class="xg five">${Object.entries(K.ES).map(([k,n])=>card('e',k,n[0])).join('')}</div><label class="xe"><input type="checkbox" id="za" ${Z.all?'checked':''}>Use this style for the whole town</label>`
 :t=='c'?sw('c','Colour',COL)+sw('w','Wall',K.PAR,1):t=='x'?`<div class="xg t3">${Object.entries(K.AD).map(([k,n])=>card('x',k,n)).join('')}</div>`
 :`<label>Real address, if it has one<input id="ba" maxlength="120" placeholder="Street, number and city" value="${esc(Z.a)}"></label><p class="muted">Only used to open real-world directions.</p>${eb?`<div class="row"><button type="button" class="alt" data-a="move">Move on the map</button>${eb=='house'?'':'<button type="button" class="alt" data-a="bdel">Demolish</button>'}</div>`:''}`}
$('bd').addEventListener('input',e=>{if(e.target.id=='ba')Z.a=e.target.value;if(e.target.id=='za')Z.all=e.target.checked});
$('bf').onsubmit=e=>{e.preventDefault();const n=$('bn').value.trim();if(!n)return $('bn').focus();const{x,...k}=Z.o,o={n,...k,d:x,a:Z.a.trim()},id=eb||'u'+uid(),all=Z.all;$('bd').close();
 act(()=>{S.b[id]={...(S.b[id]||{s:slot}),...o};if(all){S.be=o.e;for(const i in S.b)S.b[i].e=o.e}},all?'The whole town changes style':eb?'Building updated':n+' is now in your town');if(!eb)A.pick(id)};
let pLook=null;const pShow=()=>$('pm').innerHTML=svgP({o:pLook});
function openPd(id,b){ep=id||null;const x=id?S.pp.find(p=>p.id==id):{n:'',r:'',o:People.PRE[Math.random()*8|0].o,b:b||(free().length?'new':'house')};pLook={...lookOf(x)};$('pt').textContent=id?'Edit person':'Create person';$('pok').textContent=id?'Save':'Create';$('pdel').hidden=!id;$('pn').value=x.n;$('pr').value=x.r||'';pShow();
 $('pb').innerHTML=(free().length?'<option value="new">Build them a new house</option>':'')+ids.map(i=>`<option value="${i}">${esc(P[i].n)}</option>`).join('');$('pb').value=x.b;$('pd').showModal();$('pd').scrollTop=0;if(!id)$('pn').focus()}
// --- Character editor: your own (me) or a townsperson ---
let X=null;
const XT={per:'Ready-made',b:'Body',e:'Face',h:'Hair',w:'Clothes',f:'Paint'};
function openLook(me,o,ok){X={me,o:{...o},n:S.self?.n||'',f:fin(),t:'per',ok};$('ct').textContent=me?(S.self?'Your character':'Choose your character'):'Look';$('cc').textContent=me&&!S.self?'Decide later':'Cancel';xDraw();$('ch').showModal()}
function xDraw(){const{o,t,me}=X,G=People,R=(l,x)=>G.ready(l,X.f,x),pet=!!o.pet,T=pet?{per:XT.per,w:'Colour',f:XT.f}:XT;
 const card=(k,v,n,l,on,f,al)=>`<button type="button" class="xo" ${al?`aria-label="${al}"`:''} data-a="xs" data-v="${k}:${v}" aria-pressed="${on}">${G.svg(G.ready(l,f||X.f))}${n?`<span>${n}</span>`:''}</button>`;
 const grid=(k,T)=>`<div class="xg${Object.keys(T).length==5?' five':''}">${Object.entries(T).map(([v,n])=>card(k,v,n.n||(Array.isArray(n)?n[0]:n),{...o,[k]:v},o[k]==v)).join('')}</div>`;
 const sw=(k,n,l)=>`<h3>${n}</h3><div class="xc">${l.map((c,i)=>`<button type="button" data-a="xs" data-v="${k}:${i}" aria-label="${n} ${l==G.SK?G.SN[i].toLowerCase():i+1}" aria-pressed="${o[k]===i}"><i style="background:${c}"></i></button>`).join('')}</div>`;
 const chip=(k,n,T)=>`<h3>${n}</h3><div class="row" style="margin:0">${Object.entries(T).map(([v,x])=>`<button type="button" class="alt xh" data-a="xs" data-v="${k}:${v}" aria-pressed="${o[k]==v}">${x}</button>`).join('')}</div>`;
 const same=p=>Object.keys(p).every(k=>p[k]===o[k]),ps=(a,b)=>`<div class="xg">${G.PRE.slice(a,b).map((p,i)=>card('pre',a+i,'',p.o,same(p.o),0,(a?'Woman ':'Man ')+(i+1))).join('')}</div>`;
 $('cv').innerHTML=G.svg(R(o,me?{p:'wave'}:{p:'wave'}),true);
 $('cn').innerHTML=Object.entries(T).map(([k,n])=>`<button type="button" data-a="xt" data-v="${k}" aria-pressed="${k==t}">${n}</button>`).join('');
 $('cb').innerHTML=t=='per'?`${me?`<label>Your name<input id="xn" maxlength="30" autocomplete="off" placeholder="Whatever you like" value="${esc(X.n)}"></label>`:''}<h3>Men</h3>${ps(0,4)}<h3>Women</h3>${ps(4,8)}${me?'':`<h3>Pets</h3><div class="xg">${[['dog','Dog'],['cat','Cat']].map(([v,n])=>card('pet',v,n,{pet:v,s:pet?o.s:v=='cat'?4:1,c:pet?o.c:0},o.pet==v)).join('')}</div>`}<p class="muted">Pick one and change anything in the other tabs.</p>`
 :t=='b'?grid('b',G.BD)+chip('g','Age',G.AG):t=='e'?grid('e',G.EY)+sw('s','Skin',G.SK)+chip('a','Accessory',G.AC):t=='h'?grid('h',G.HS)+sw('hc','Hair colour',G.HC)
 :t=='w'?(pet?sw('s','Fur',G.FUR)+sw('c','Collar',G.CC):grid('w',G.WE)+sw('c','Clothes colour',G.CC))
 :`<p class="muted" style="margin-bottom:10px">Changes everyone in your town, so they match.</p><div class="xg five">${Object.entries(G.FI).map(([v,n])=>card('f',v,n[0],o,X.f==v,v)).join('')}</div>`}
const xSave=()=>{const{o,f,ok,n}=X;X=null;$('ch').close();ok(o,f,n.trim())};
const openSelf=()=>openLook(true,S.self||People.PRE[0].o,(o,f,n)=>act(()=>{S.self={...o,n};S.fi=f},n?'Character saved, '+n:'Character saved'));
$('ch').addEventListener('close',()=>{if(X?.me&&!S.self){S.self={...People.PRE[0].o};save()}X=null});
$('ch').addEventListener('input',e=>{if(e.target.id=='xn')X.n=e.target.value});
$('cf').onsubmit=e=>{e.preventDefault();xSave()};
$('pf').onsubmit=e=>{e.preventDefault();const n=$('pn').value.trim();if(!n)return;const id=ep||uid(),nw=!ep,hs=$('pb').value,o={n,r:$('pr').value.trim(),o:pLook};$('pd').close();
 act(()=>{let b=hs;if(b=='new'){b='u'+uid();S.b[b]=mk(('Home of '+n).slice(0,30),'house',COL[Math.random()*COL.length|0],near())}const x=S.pp.find(p=>p.id==id);if(x)Object.assign(x,o,{b});else S.pp.push({id,...o,b});S.q.forEach(q=>{if(q.who==id)q.p=b})},nw?n+' now lives in your town':'Person updated');
 const b=S.pp.find(p=>p.id==id).b;A.pick(b);if(!nw)A.who(id)};
function setMove(id){moving=id;$('mv').hidden=!id;$('make').hidden=!!id;document.body.classList.toggle('moving',!!id);if(id)$('mvt').textContent='Tap a plot to place '+P[id].n+', or a building to swap them.'}
function moveTo(s){const id=moving,o=on(s),from=S.b[id].s;setMove(null);if(s==from)return;act(()=>{if(o)S.b[o].s=from;S.b[id].s=s},'Building moved')}
function node(id){const q=S.q.find(q=>q.id==id),d=isDone(q),lk=locked(q);$('nt').textContent=q.t;
 $('nb').innerHTML=`<p style="margin:10px 0">${esc(q.how||'')}</p><p class="muted">${esc(whoOf(q)?.n||P[q.p].n)}, +${xpOf(q)} XP${lk?'. Locked: first complete '+q.after.map(i=>S.q.find(x=>x.id==i)).filter(x=>x&&!isDone(x)).map(x=>'«'+esc(x.t)+'»').join(' and '):''}</p><div class="row">${lk&&!d?'':`<button class="go" data-a="ndone" data-v="${id}">${d?'Reopen':'Completed'}</button>`}${d||lk?'':`<button class="alt" data-a="nmap" data-v="${q.p}">See on the map</button>`}<button class="alt" data-a="nedit" data-v="${id}">Edit</button><button class="alt" data-a="close">Close</button></div>${d||!q.g||steps(goal(q)).length>=MAXS?'':`<h3>Too big?</h3><p class="muted">Add an easier mini quest before it.</p><form class="mini" data-mini="${id}"><div class="sr"><input id="mt" maxlength="90" required autocomplete="off" aria-label="Mini quest" placeholder="Something smaller"><span class="xpi"><input id="mx" type="number" inputmode="numeric" min="5" max="500" aria-label="Experience" value="${Math.max(5,Math.round(xpOf(q)/10)*5)}"></span></div><p class="muted" id="mm" role="status"></p><div class="row" style="margin:0"><button type="button" class="alt" id="mp" data-a="mprop" data-v="${id}">Make it smaller</button><button class="go">Add</button></div></form>`}`;$('nd').showModal()}

// --- Calendar import ---
async function ics(file){const txt=(await file.text()).replace(/\r?\n[ \t]/g,''),un=s=>s.replace(/\\n/gi,' ').replace(/\\([,;\\])/g,'$1').trim();let l=[],rep=0;
 for(const b of txt.split('BEGIN:VEVENT').slice(1)){const g=k=>b.match(new RegExp('^'+k+'(?:;[^:\\r\\n]*)?:(.*)$','m'))?.[1]||'',m=g('DTSTART').match(/^(\d{4})(\d\d)(\d\d)(?:T(\d\d)(\d\d)(\d\d)?(Z)?)?/),t=un(g('SUMMARY'));if(!m||!t)continue;
  let d=`${m[1]}-${m[2]}-${m[3]}`,h=m[4]?m[4]+':'+m[5]:'';if(m[7]){const u=new Date(Date.UTC(m[1],m[2]-1,m[3],m[4],m[5]));d=iso(u);h=String(u.getHours()).padStart(2,'0')+':'+String(u.getMinutes()).padStart(2,'0')}
  if(g('RRULE'))rep++;if(d<plus(0)||S.q.some(q=>q.t==t&&q.day==d&&q.time==h))continue;{const w=guess(t+' '+un(g('LOCATION')));l.push({...Q(t,w.p,'main',d,h),who:w.who})}}
 l=l.sort(ord).slice(0,60);if(!l.length)return toast(rep?'Only recurring events found: they cannot be imported yet.':'No new future events found in that file.');
 act(()=>S.q.push(...l),(l.length==1?'1 event turned':l.length+' events turned')+' into quests'+(rep?'. Recurring ones are added only once':''))}

// --- Events ---
// --- Design editor: world, font, colour, buttons and icons, with a preview ---
let U=null;const UT={f:'World',t:'Font',c:'Colour',b:'Buttons',p:'Markers'};
function uDraw(){const{o,t}=U,F=Worlds,K=Theme,dk=isDark(),on=(k,v)=>`type="button" data-a="us" data-v="${k}:${v}" aria-pressed="${o[k]==v}"`,cho=(k,n,l)=>`<h3>${n}</h3><div class="cho">${Object.entries(l).map(([v,x])=>`<button ${on(k,v)}>${Array.isArray(x)?x[0]:x}</button>`).join('')}</div>`,
 wrap=(k,v,x,c='')=>`<button class="xo tx ${c}" ${on(k,v)} ${K.attrs({...o,[k]:v})} style="${K.css({...o,[k]:v})}">${x}</button>`,pin='<span class="pin" aria-hidden="true"><span class="m"><i>3</i></span></span>',house={house:S.be||'iso'};
 $('uv').style.cssText=K.css(o);for(const k of'bpi')$('uv').dataset[k]=o[k];
 $('uv').innerHTML=`<div class="fv">${F.svg({...o,...house},dk,'250 592 540 412')}</div><div class="bar2"><h2 id="ut">Your design</h2><button type="button" class="alt" data-a="ur">Random</button></div><div class="pin" style="left:50%;top:82%"><span class="m"><i>3</i></span><b>Supermarket</b></div><span class="go demo">Go there</span>`;
 $('un').innerHTML=Object.entries(UT).map(([k,n])=>`<button type="button" data-a="ut" data-v="${k}" aria-pressed="${k==t}">${n}</button>`).join('');
 $('ub').innerHTML=t=='f'?`<div class="wd">${Object.entries(F.MUN).map(([k,n])=>`<button class="xo" ${on('f',k)}>${F.svg({...o,...house,f:k},dk,'300 600 480 320')}<span>${n[0]}</span></button>`).join('')}</div>`+cho('e','Season',F.EST)+cho('l','Map light',F.LUZ)
 :t=='t'?`<div class="wd">${Object.entries(K.FU).map(([k,n])=>wrap('t',k,`<strong>${n[0]}</strong><small>Buy bread, 18:30</small>`)).join('')}</div>`
 :t=='c'?`<div class="wd">${Object.entries(K.CO).map(([k,n])=>wrap('c',k,`<span class="dots"><i style="background:${n[1]}"></i><i style="background:${n[2]}"></i></span><small>${n[0]}</small>`)).join('')}</div>`
 :t=='b'?`<div class="wd">${Object.entries(K.BO).map(([k,n])=>wrap('b',k,`<span class="sm"><span class="go">Save</span></span><small>${n[0]}</small>`)).join('')}</div>`
 :`<h3>Map markers</h3><div class="wd">${Object.entries(K.PI).map(([k,n])=>wrap('p',k,`<span class="sm">${pin}</span><small>${n[0]}</small>`)).join('')}</div><h3>Icons</h3><div class="wd">${Object.entries(K.IC).map(([k,n])=>wrap('i',k,`<span class="sm">${I('map')+I('cal')+I('hero')}</span><small>${n[0]}</small>`)).join('')}</div>`}
$('uf').onsubmit=e=>{e.preventDefault();const o=U.o;$('ud').close();act(()=>{S.ui=o},'Design saved')};
// --- Avatar editor: image or photo, expression, frame and background. The photo is cropped here and never leaves the browser ---
let AV=null;const VT={k:'Image',p:'Skin',g:'Expression',s:'Frame',f:'Background'};
function vShow(){const x=svgA(AV.o);$('vv').innerHTML=x+`<span class="mini2">${x}</span>`;const m=$('vb').querySelector('[data-v="k:photo"]');if(m&&AV.o.k=='photo')m.innerHTML=x}
function vDraw(){const{o,t}=AV,K=Avatar,photo=o.k=='photo',creature=photo||/^(m\d|dog|cat)/.test(o.k),T=Object.entries(VT).filter(([k])=>k=='g'?!creature:k!='p'||!photo),
 card=(k,v,n,hide)=>`<button type="button" class="xo" data-a="vs" data-v="${k}:${v}" aria-pressed="${o[k]==v}" ${hide?`aria-label="${n}"`:''}>${svgA({...o,[k]:v})}${hide?'':`<span>${n}</span>`}</button>`,
 sw=(k,n,l)=>`<h3>${n}</h3><div class="xc">${l.map((c,i)=>`<button type="button" data-a="vs" data-v="${k}:${i}" aria-label="${n} ${i+1}" aria-pressed="${o[k]==i}"><i style="background:${c}"></i></button>`).join('')}</div>`,
 grid=(k,l)=>`<div class="xg av3">${Object.entries(l).map(([v,n])=>card(k,v,Array.isArray(n)?n[0]:n)).join('')}</div>`,rg=(k,n,a,b)=>`<label>${n}<input type="range" data-z="${k}" min="${a}" max="${b}" step=".01" value="${AV.z[k]}"></label>`;
 $('vn').innerHTML=T.map(([k,n])=>`<button type="button" data-a="vt" data-v="${k}" aria-pressed="${k==t}">${n}</button>`).join('');vShow();
 $('vb').innerHTML=t=='k'?`<h3>Your character or your photo</h3><div class="fot">${card('k','self',K.IM.self,1)}${o.ph?`<button type="button" class="xo" data-a="vs" data-v="k:photo" aria-pressed="${photo}" aria-label="Use my photo">${svgA({...o,k:'photo'})}</button>`:''}<div><label class="alt" for="vf">${o.ph?'Change photo':'Upload a photo'}</label><input type="file" id="vf" accept="image/*" class="vh">${o.ph?'<button type="button" class="alt" data-a="vx">Remove photo</button>':''}</div></div><p class="muted" id="vm" role="status">The photo is saved only in this browser.</p>`
 +(photo&&AV.im?`<div class="enc"><p><strong>Framing</strong></p>${rg('z','Zoom in',1,4)+rg('x','Move sideways',-1,1)+rg('y','Move up or down',-1,1)}</div>`:'')
 +`<h3>People</h3><div class="xg">${['p0','p1','p2','p3','p4','p5','p6','p7'].map(v=>card('k',v,K.IM[v],1)).join('')}</div><h3>Animals and monsters</h3><div class="xg">${['dog','cat','m0','m1','m2','m3','m4'].map(v=>card('k',v,K.IM[v],1)).join('')}</div><label class="xe"><input type="checkbox" id="vmap" ${o.map?'checked':''}>Show my avatar above my character on the map</label>`
 :t=='p'?`<div class="xg">${K.PL.map(([v,n])=>card('p',v,n)).join('')}</div><p class="muted">Only changes the avatar. Your character’s colour is chosen in “Change character”.</p>`:t=='g'?grid('g',K.GE):t=='s'?'<h3>Shape</h3>'+grid('s',K.FO)+'<h3>Border</h3>'+grid('b',K.BO)+sw('bc','Border colour',K.BC)
 :(photo?'<p class="muted">With a photo, the background is covered.</p>':'')+grid('f',K.FN)+sw('fc','Background colour',K.FC)}
const vTab=()=>{if(AV.t=='p'&&AV.o.k=='photo'||!VT[AV.t]||AV.t=='g'&&/^(photo|m\d|dog|cat)/.test(AV.o.k))AV.t='k'};
// Crops the chosen square to 320 px
function vCrop(){const{im,z}=AV,s=Math.min(im.width,im.height)/z.z,c=document.createElement('canvas');c.width=c.height=320;const q=c.getContext('2d');q.fillStyle='#fff';q.fillRect(0,0,320,320);q.drawImage(im,(im.width-s)*(1+z.x)/2,(im.height-s)*(1+z.y)/2,s,s,0,0,320,320);AV.o.ph=c.toDataURL('image/jpeg',.86);AV.o.k='photo'}
async function vFile(f){const me=AV;if(!f)return;const im=new Image,u=URL.createObjectURL(f);try{im.src=u;await im.decode();if(AV!=me)return;
  const k=Math.min(1,1400/Math.max(im.naturalWidth,im.naturalHeight)),c=document.createElement('canvas');c.width=Math.max(1,im.naturalWidth*k);c.height=Math.max(1,im.naturalHeight*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);AV.im=c;AV.z={z:1,x:0,y:0};vCrop();vDraw()}
 catch{if(AV==me)$('vm').textContent='That image could not be opened. Try another JPG or PNG.'}finally{URL.revokeObjectURL(u)}}
$('vd').addEventListener('change',e=>{if(e.target.id=='vf')vFile(e.target.files[0]);if(e.target.id=='vmap')AV.o.map=e.target.checked});
$('vd').addEventListener('input',e=>{const k=e.target.dataset.z;if(k){AV.z[k]=+e.target.value;vCrop();vShow()}});
// The photo can also be dragged with a finger
{let p=null;const el=$('vv');el.addEventListener('pointerdown',e=>{if(AV.o.k=='photo'&&AV.im){p=[e.clientX,e.clientY];el.setPointerCapture(e.pointerId)}});
 el.addEventListener('pointermove',e=>{if(!p)return;const w=el.querySelector('svg').clientWidth,s=Math.min(AV.im.width,AV.im.height)/AV.z.z;[['x',0,AV.im.width],['y',1,AV.im.height]].forEach(([k,i,l])=>{const d=(i?e.clientY:e.clientX)-p[i];if(l>s)AV.z[k]=Math.max(-1,Math.min(1,AV.z[k]-2*d/w*s/(l-s)))});p=[e.clientX,e.clientY];vCrop();vShow()});
 for(const n of['pointerup','pointercancel'])el.addEventListener(n,()=>{if(p){p=null;vDraw()}})}
$('vfm').onsubmit=e=>{e.preventDefault();const o=AV.o;$('vd').close();act(()=>{S.av=o},'Avatar saved')};
const A={
tu(){S.self??={...People.PRE[0].o};TU={i:0,go:'demo'};draw();$('td').showModal();$('tt').focus()},tbk(){tStep(TU.i-1)},tskip(){$('td').close()},
ts(v){const[k,x]=v.split(':'),[g,p]=k.split('.'),at=$('tb').scrollTop;if(k=='pre')S.self={...People.PRE[x].o,n:S.self.n};else if(k=='go')TU.go=x;else if(p)S[g]={...S[g],[p]:/^(s|hc|c|bc|fc|p)$/.test(p)&&g!='ui'?+x:x};else S[k]=x;fix();save();draw();$('tb').scrollTop=at;$('tb').querySelector(`[data-v="${v}"]`)?.focus({preventScroll:true})},
av(){AV={o:{...S.av},t:'k',im:null,z:{z:1,x:0,y:0}};vDraw();$('vd').showModal()},vt(v){AV.t=v;vDraw();$('vb').scrollTop=0;$('vn').querySelector(`[data-v=${v}]`).focus()},
vs(v){const[k,x]=v.split(':');AV.o[k]=/^([bf]c|p)$/.test(k)?+x:x;vTab();vDraw();$('vb').querySelector(`[data-v="${v}"]`)?.focus({preventScroll:true})},vx(){AV.o.ph='';AV.im=null;if(AV.o.k=='photo')AV.o.k='self';vDraw()},
vr(){const K=Avatar,p=t=>{const k=Object.keys(t);return k[Math.random()*k.length|0]};AV.o={...AV.o,k:AV.o.k=='photo'?'photo':p(K.IM),p:Math.random()<.5?-1:+p(People.SK),g:p(K.GE),s:p(K.FO),b:p(K.BO),bc:+p(K.BC),f:p(K.FN),fc:+p(K.FC)};vTab();vDraw()},
ui(){U={o:{...S.ui},t:'f'};uDraw();$('ud').showModal()},ut(v){U.t=v;uDraw();$('ub').scrollTop=0;$('un').querySelector(`[data-v=${v}]`).focus()},us(v){const[k,x]=v.split(':');U.o[k]=x;uDraw();$('ub').querySelector(`[data-v="${v}"]`)?.focus({preventScroll:true})},
ur(){const p=t=>{const k=Object.keys(t);return k[Math.random()*k.length|0]},K=Theme;U.o={f:p(Worlds.MUN),e:p(Worlds.EST),l:U.o.l,t:p(K.FU),c:p(K.CO),b:p(K.BO),p:p(K.PI),i:p(K.IC)};uDraw();$('uv').querySelector('[data-a=ur]').focus()},
zt(v){Z.t=v;zDraw();$('zb').scrollTop=0;$('zn').querySelector(`[data-v=${v}]`).focus()},zs(v){const i=v.indexOf(':'),k=v.slice(0,i),x=v.slice(i+1);Z.o[k]=k=='w'?+x:x;zDraw();$('zb').querySelector(`[data-v="${v}"]`)?.focus({preventScroll:true})},
zr(){const p=t=>{const k=Object.keys(t);return k[Math.random()*k.length|0]};Z.o={...Z.o,e:p(Buildings.ES),c:COL[p(COL)],w:+p(Buildings.PAR),x:p(Buildings.AD)};zDraw()},
self:openSelf,xt(v){X.t=v;xDraw();$('cb').scrollTop=0;$('cn').querySelector('[data-v='+v+']').focus()},
xs(v){const[k,x]=v.split(':'),o=X.o;if(k=='pre')X.o={...People.PRE[x].o};else if(k=='pet')X.o={pet:x,s:o.pet?o.s:x=='cat'?4:1,c:o.pet?o.c:0};else if(k=='f')X.f=x;else o[k]=['s','hc','c'].includes(k)?+x:x;xDraw();$('cb').querySelector(`[data-v="${v}"]`)?.focus({preventScroll:true})},
xr(){X.o=People.random();if(X.t=='per')X.t='b';xDraw()},xc(){$('ch').close()},
plook(){openLook(false,pLook,(o,f)=>{pLook=o;if(f!=fin()){S.fi=f;save();sync();draw()}pShow()})},
menu(){const m=$('menu'),o=m.hidden;m.hidden=!o;$('mk').setAttribute('aria-expanded',o)},newb(){openB()},newp(v){openPd(null,v)},editb(v){openB(v)},editp(v){openPd(v)},
plot(v){if(walking)return;moving?moveTo(+v):openB(null,+v)},move(){const id=eb;$('bd').close();tab='map';openP=null;draw();setMove(id)},nomove(){setMove(null)},
bdel(){const id=eb;$('bd').close();act(()=>{S.q.forEach(q=>{if(q.p==id)q.p='house'});S.pp.forEach(p=>{if(p.b==id)p.b='house'});if(S.at==id)S.at='house';delete S.b[id];sel=null},'Demolished. Its quests and people move to your house')},
pdel(){const id=ep;$('pd').close();act(()=>{S.pp=S.pp.filter(p=>p.id!=id);S.q.forEach(q=>{if(q.who==id)q.who=''});openP=null},'Person deleted')},
who(v){openP=v;draw();$('panel').scrollTop=0},dif(v){$('fx').value=v;fxT=true},gedit(v){const g=S.g.find(g=>g.id==v);openGoal(g.type,g.t,g)},mprop,
sup(v){shift(v,-1)},sdown(v){shift(v,1)},sdel(v){D.s=D.s.filter(x=>x.id!=v);rows()},sadd(){addS();rows();$('st-'+D.s.at(-1).id).focus()},gback(){const o=D.old;D.old=null;D.s=o.s;D.w=o.w;say('');rows()},
goal(v){openG=v;draw();$('panel').scrollTop=0},back(){openG=null;draw()},newgoal(v){openGoal(v)},template,node,
big(){const t=$('ft').value.trim();$('dlg').close();openGoal('boss',t)},
ndone(v){$('nd').close();A.done(v)},nmap(v){$('nd').close();openG=null;v==S.at?A.tab('map'):A.pick(v)},nedit(v){$('nd').close();A.edit(v)},
delgoal(v){act(()=>{S.g=S.g.filter(g=>g.id!=v);S.q=S.q.filter(q=>q.g!=v);openG=null},'Challenge deleted')},
tab(v){openG=openP=null;if(moving)setMove(null);tab=v;draw();$('panel').scrollTop=0;if(v=='map')look(P[S.at].x,P[S.at].y)},
pick(v){if(walking)return;if(moving)return moveTo(P[v].s);openG=openP=null;tab='map';sel=v==S.at?null:v;draw();$('panel').scrollTop=0;look(P[v].x,P[v].y,true)},
zone(v){sel=v;draw();$('panel').scrollTop=0},cancel(){if(openP)openP=null;else sel=null;draw()},walk,new(){open()},close(){for(const d of document.querySelectorAll('dialog[open]'))d.close()},
edit(v){open(S.q.find(q=>q.id==v))},day(v){day=v;draw()},
del(){const id=edit.id;$('dlg').close();act(()=>{const g=goal(S.q.find(q=>q.id==id));S.q=S.q.filter(q=>q.id!=id);settle(g)},'Quest deleted')},
undo(){if(prev){S=JSON.parse(prev);prev=null;fix();if(!P[S.at])S.at='house';save();draw()}$('toast').hidden=true},
done(v){const q=S.q.find(q=>q.id==v),d=isDone(q),x=xpOf(q),c=catOf(q),l0=level(S.xp),l1=level(S.xp+x);
 if(d)act(()=>{q.done='';const g=goal(q);if(g?.done)reopen(g);const m=q.won||x;S.xp=Math.max(0,S.xp-m);S.st[c]=Math.max(0,(S.st[c]||0)-m);S.cnt[q.p]=Math.max(0,(S.cnt[q.p]||0)-1)},'Quest reopened');
 else act(()=>{q.done=plus(0);q.won=x;S.xp+=x;S.st[c]=(S.st[c]||0)+x;S.cnt[q.p]=(S.cnt[q.p]||0)+1;if(!S.log.includes(plus(0)))S.log.push(plus(0));if(q.k=='daily')q.items.forEach(i=>i.d=false);settle(goal(q))},l1>l0?`You reached level ${l1}! +${x} XP`:`Quest complete, +${x} XP`)},
zero(){act(()=>{S={at:'house',xp:0,log:[],cnt:{},q:[],g:[],tu:S.tu,self:S.self,fi:S.fi,be:S.be,ui:S.ui,av:S.av};openG=null},'New game');sel=null;draw()},demo(){act(()=>{S={...seed(),tu:S.tu,self:S.self,fi:S.fi,be:S.be,ui:S.ui,av:S.av};openG=null},'Sample loaded');sel=null;draw()}};
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b?.id!='mk'){$('menu').hidden=true;$('mk').setAttribute('aria-expanded',false)}if(b)A[b.dataset.a](b.dataset.v)});
$('panel').addEventListener('change',e=>{const c=e.target;if(c.id=='ics'&&c.files[0])ics(c.files[0]);else if(c.dataset.c){const q=S.q.find(q=>q.id==c.dataset.c);q.items[c.dataset.j].d=c.checked;save();const s=c.closest('.q').querySelector('small');s.lastChild.textContent=s.lastChild.textContent.replace(/\d+ de/,q.items.filter(i=>i.d).length+' of')}});
$('panel').addEventListener('submit',e=>{e.preventDefault();const id=e.target.dataset.add,v=$('add-'+id).value.trim();if(!v)return;S.q.find(q=>q.id==id).items.push({t:v,d:false});save();draw();$('add-'+id)?.focus()});
fix();$('mk').innerHTML=I('plus')+'Create';$('menu').innerHTML=`<button data-a="newb">${svgM({m:'house',c:COL[0],e:S.be||'iso'})}Create building</button><button data-a="newp">${svgP({o:People.PRE[6].o})}Create person</button><button data-a="ui">${Worlds.svg({...S.ui,house:S.be},isDark(),"420 640 200 190")}Change design</button>`;
draw();look(P[S.at].x,P[S.at].y);if(!S.tu)A.tu();
const repaint=()=>{sync();draw()};setInterval(sync,300000);dark.addEventListener('change',repaint);new MutationObserver(repaint).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
}
