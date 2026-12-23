{
const $=id=>document.getElementById(id), KEY='questby',ES=I18n.lang=='es',LOC=I18n.lang=='en'?'en-GB':I18n.lang;
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const plus=(n,b=new Date())=>iso(new Date(b.getFullYear(),b.getMonth(),b.getDate()+n));
const toD=s=>{const[y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d)};
const norm=s=>s.normalize('NFC').toLowerCase().replace(/[\u00e0-\u00ff]/g,c=>c.normalize('NFD')[0]);
const ic={note:'<path d="M5 4h14v10.500L14.500 19H5z"/><path d="M19 14.500h-4.500V19"/><path d="M8.500 8.500h7M8.500 12h4"/>',padd:'<circle cx="9" cy="8" r="3.8"/><path d="M2 20.500c0-4 3-6.500 7-6.500s7 2.500 7 6.500"/><path d="M19 8v6M16 11h6"/>',no:'<circle cx="12" cy="12" r="8.5"/><path d="M6 18L18 6"/>',hang:'<path d="M12 9.2V8.4a2.3 2.3 0 1 0-2.3-2.3"/><path d="M12 9.2l8.3 6c1.3.9.7 2.9-.9 2.9H4.6c-1.6 0-2.2-2-.9-2.9z"/>',shirt:'<path d="M8.5 4L3.5 7l2 4.2L8 10v10h8V10l2.5 1.2 2-4.2-5-3c-.5 1.7-1.8 2.6-3.5 2.6S9 5.7 8.5 4z"/>',hat:'<path d="M5 14.5c0-4.7 2.8-7.5 7-7.5s7 2.8 7 7.5"/><rect x="3.5" y="14.5" width="17" height="4.8" rx="2"/><circle cx="12" cy="4.9" r="1.9"/>',foot:'<ellipse cx="7.8" cy="7.6" rx="2.7" ry="3.8"/><path d="M5.8 14.2h4v.8a2 2 0 0 1-4 0z"/><ellipse cx="16.2" cy="11" rx="2.7" ry="3.8"/><path d="M14.2 17.6h4v.8a2 2 0 0 1-4 0z"/>',aura:'<path d="M11 3.5l2 5.5 5.5 2-5.5 2-2 5.5-2-5.5-5.5-2L9 9z"/><path d="M18.5 15.5v5M16 18h5"/>',mask:'<path d="M5 5.5c4.5 1.6 9.5 1.6 14 0V12c0 4.5-3 7.3-7 8.5-4-1.2-7-4-7-8.5z"/><path d="M8.3 10.3H10M14 10.3h1.7M9.3 14.3c1.6 1.5 3.8 1.5 5.4 0"/>',paw:'<ellipse cx="6" cy="11" rx="1.7" ry="2.2"/><ellipse cx="18" cy="11" rx="1.7" ry="2.2"/><ellipse cx="9.7" cy="6.5" rx="1.8" ry="2.4"/><ellipse cx="14.3" cy="6.5" rx="1.8" ry="2.4"/><path d="M12 12c-2.7 0-5 2.5-5 5 0 1.7 1.2 2.7 2.6 2.7 1 0 1.6-.5 2.4-.5s1.4.5 2.4.5c1.4 0 2.6-1 2.6-2.7 0-2.5-2.3-5-5-5z"/>',bow:'<path d="M10.4 12L4 7.5v9zM13.6 12L20 7.5v9z"/><circle cx="12" cy="12" r="1.9"/>',brush:'<path d="M20 4c-4.5 1.3-8.5 5-10.5 8.8l1.9 1.9C15.2 12.7 18.8 8.6 20 4z"/><path d="M8.7 14c-2.2 0-3.2 1.5-3.2 3 0 1.3-.7 2.2-1.9 2.7 3 1 7 .3 7.4-3.4"/>',tree:'<path d="M12 3l4.5 6.5H14l4 6H6l4-6H7.5z"/><path d="M12 15.5V21"/>',house:'<path d="M4 11.5L12 5l8 6.5V20h-5.5v-5h-5v5H4z"/>',bag:'<path d="M5 8h14l-1 12H6z"/><path d="M9 8V7a3 3 0 016 0v1"/>',star:'<path d="M12 3.6l2.5 5.2 5.7.8-4.1 4 1 5.7L12 16.6l-5.1 2.7 1-5.7-4.1-4 5.7-.8z"/>',move:'<path d="M12 3v18M3 12h18M9 6l3-3 3 3M9 18l3 3 3-3M6 9l-3 3 3 3M18 9l3 3-3 3"/>',next:'<path d="M9 6l6 6-6 6"/>',search:'<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4 4"/>',filter:'<path d="M4 6h16M7 12h10M10 18h4"/>',prev:'<path d="M15 6l-6 6 6 6"/>',sets:'<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>',pen:'<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13 7l4 4"/>',undo:'<path d="M9 14L4 9l5-5"/><path d="M4 9h11a5 5 0 010 10h-3"/>',minus:'<path d="M5 12h14"/>',map:'<path d="M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15M15 6v15"/>',list:'<path d="M9 6h12M9 12h12M9 18h12M4 6h.01M4 12h.01M4 18h.01"/>',cal:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/>',fr:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-8 13-8 13 0"/><circle cx="17" cy="7" r="2.8"/><path d="M16 13c4 0 6 2.5 6 6.5"/>',hero:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-9 16-9 16 0"/>',plus:'<path d="M12 5v14M5 12h14"/>',ok:'<path d="M5 13l5 5 9-11"/>',up:'<path d="M12 19V5M6 11l6-6 6 6"/>',down:'<path d="M12 5v14M6 13l6 6 6-6"/>',x:'<path d="M6 6l12 12M18 6L6 18"/>'};
const I=n=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${ic[n]}</svg>`;

// --- World: 20 plots joined by streets. Buildings (S.b) take up plots ---
const{W,H,C,SL}=Worlds,seg=(a,b)=>Worlds.way(RD,a,b).d;
let P={},ids=[],drawn='',RD=new Set; // P: buildings in the state with their position
const ZN=[_t('Centre'),_t('Neighbourhood'),_t('Outskirts')],on=s=>ids.find(i=>P[i].s==s),free=()=>SL.map((_,i)=>i).filter(i=>on(i)==null&&Worlds.buildable(S.map,i));
// Shortest path between plots; on a tie, the one that passes more quests
// The plots on the way between two buildings, following the streets
function route(a,b){return a==b?[a]:[a,...Worlds.way(RD,a,b).pass.filter(s=>on(s)!=null),b]}
const via=r=>r.slice(1,-1).map(on).filter(Boolean);

const rect=(x,y,w,h,f,r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}"/>`;
const MOD=Buildings.MOD;
const COL=['#d8452b','#e8643c','#f0b400','#3f9a5a','#2f8f9d','#1765c4','#6b5bd2','#e2476f'];
const lookOf=p=>p.lo||p.o;
const fin=()=>Object.hasOwn(People.FI,S.fi)?S.fi:'flat';
const svgP=p=>People.svg(People.ready(lookOf(p),fin())),houseOf=b=>({m:b.m,e:b.e||S.be||'iso',c:b.c,w:b.w||0,x:b.d||'none'}),svgM=b=>Buildings.svg(b);
// At night buildings have dim walls and lit windows
const dark=matchMedia('(prefers-color-scheme:dark)'),setAp=()=>{const r=document.documentElement;if(S.ap=='auto')delete r.dataset.theme;else r.dataset.theme=S.ap},isDark=()=>{const t=document.documentElement.dataset.theme;return t?t=='dark':dark.matches},night=()=>Worlds.light(wxLook(),isDark())=='night',
 // What the town has lit: nothing by day, 'dusk' at sunset, 'night' at night
 lit=()=>{const l=Worlds.light(wxLook(),isDark());return l=='day'?false:l};
// How much a building has grown (0 to 5): one level for every 5 tasks done in it. In a friend's town it comes with the building
const gwOf=i=>visit?Math.max(0,Math.min(5,P[i]?.gw|0)):Math.min(5,(S.cnt?.[i]||0)/5|0);
// The Christmas corner: the big tree that opens the snow path until the season ends and, from 22 to 25 December, the Tió beside it. It stands on the free plot
// nearest to your home (better above or below, with nothing painted and on this side of the water) and moves by itself if you build there.
// Neither is there while you build, move or decorate, so every plot is in sight. With no free plot there is no tree, and the Tió waits in the street by your home
function crn(){if(!dmReady||visit||!inSea()||deco||moving||placing!=null||!P.house)return null;const h=P.house;let b=null,m=1e9;
 for(const s of free()){const[x,y]=SL[s],n=Math.ceil(Math.hypot(x-h.x,y-h.y)/35);let c=Math.hypot((x-h.x)*1.3,y-h.y)+(y<h.y?6:0)+(x<h.x?3:0);for(const t of Worlds.siteT(s))c+={t:45,T:70,f:10,g:30}[S.map[t]]||0;
  for(let i=1;i<n;i++)if('wd'.includes(S.map[Worlds.at(h.x+(x-h.x)*i/n,h.y-30+(y-h.y)*i/n)])){c+=170;break}if(c<m){m=c;b=s}}return b}
// Where people stand: beside the door of their building, clear of you, of your pet, of each other and of the neighbours. The hidden animal looks for a gap too
const FSP=[[54,4],[-88,8],[92,14],[-124,2],[130,6]],HSP=[62,-92,112,-132,140],clr=(l,[x,y],d)=>!l.some(([a,b])=>Math.abs(a-x)<d&&Math.abs(b-y)<44);
function folkAt(L){const l=[];for(const i of L)for(const p of S.pp.filter(p=>p.b==i).slice(0,4)){const c=FSP.map(([a,b])=>[P[i].x+a,P[i].y+b]);l.push([...(c.find(s=>clr(l,s,36))||c.find(s=>clr(l,s,9))||c[0]),p])}return l}
// Draws buildings, people and plots. Only when the town changes
function sync(){P={};ids=Object.keys(S.b);for(const i of ids){const b=S.b[i],r=b.s/C|0;P[i]={...b,x:SL[b.s][0],y:SL[b.s][1],z:ZN[r<3?0:r<6?1:2]}}
 const occ=ids.map(i=>P[i].s),cl=Worlds.clear(S.map,occ);if(cl!=S.map)S.map=cl;RD=Worlds.roads(S.map,occ,S.b.house?.s);
 const hd=dmReady?hidAt():null,cr=crn(),tn=dmReady&&tioOn()&&!deco&&!moving&&placing==null,k=JSON.stringify([cr,S.b,S.pp,S.fi,S.be,wxLook(),S.map,S.brg,Worlds.light(wxLook(),isDark()),placing,hd,ids.map(gwOf),tn&&tioSay()+tioDay().length]);if(k==drawn)return;drawn=k;paint();const by=[...ids].sort((a,b)=>P[a].y-P[b].y);
 const lt=lit();$('pool').innerHTML=lt?[...by.map(i=>[P[i].x,P[i].y]),...(cr!=null?[SL[cr]]:[])].map(p=>Worlds.pool(...p,lt,'lgp')).join(''):'';
 $('blds').innerHTML=[...Worlds.things(wxLook(),cr!=null?Worlds.clear(S.map,[cr]):S.map,lt,S.be,RD),...(cr!=null?[[SL[cr][1],`<g data-bl="xmas" transform="translate(${SL[cr][0]} ${SL[cr][1]-19})scale(.8)">${Worlds.fir(lt,tn?-34:0)}</g>`]]:[]),...by.map(i=>[P[i].y,`<g data-bl="${i}" transform="translate(${P[i].x} ${P[i].y-19})scale(.8)">${Buildings.draw(houseOf(P[i]),lt)}</g>`]),...by.flatMap((i,n)=>Worlds.grown(gwOf(i),P[i].x,P[i].y,wxLook(),lt,S.be,n)),...(placing!=null?[[SL[placing][1],ghost(SL[placing])]]:[])].sort((a,b)=>a[0]-b[0]).map(x=>x[1]).join('');
 const fo=folkAt([...by].sort((a,b)=>(b=='house')-(a=='house'))),hs=hd&&P[hd.b]?HSP.map(a=>[P[hd.b].x+a,P[hd.b].y]):[],hp=hs.find(s=>clr(fo,s,46))||hs[0];
 $('folk').innerHTML=[...fo].sort((a,b)=>a[1]-b[1]).map(([x,y,p])=>`<g transform="translate(${x} ${y})scale(.56)">${People.g(People.ready(lookOf(p),fin()),true)}</g>`).join('');
 const pos=([x,y],dy)=>`left:${x/W*100}%;top:${(y+dy)/H*100}%`;
 $('pins').innerHTML=by.map(i=>`<button class="pin" id="pin-${i}" data-a="pick" data-v="${i}" style="${pos(SL[P[i].s],28)}"></button>`).join('')+free().filter(s=>s!=placing).map(s=>`<button class="plot" data-a="plot" data-v="${s}" aria-label="${_t('Free plot')}" style="${pos(SL[s],-32)}"><i>${I('plus')}</i></button>`).join('')+(hp?`<button class="hid" data-a="hid" aria-label="${_t('Something is hiding here')}" style="${pos(hp,-2)}">${People.svg(People.ready({pet:hd.k},fin()))}</button>`:'')+(cr!=null?`<button class="pin" id="pin-xmas" data-a="snowgo" style="${pos(SL[cr],28)}"></button>`:'')+(tn?`<button class="tio ${cr!=null?'sd':'st'}" data-a="tio" aria-label="${_t('The Tió de Nadal')}" style="${cr!=null?pos([SL[cr][0]+44,SL[cr][1]],4):pos([P.house.x-100,P.house.y],78)}"><b>${tioSay()}</b>${tioSvg()}</button>`:'');if(dmReady)pinH()}
$('world').innerHTML=`<svg viewBox="0 0 ${W} ${H}" aria-hidden="true"><defs><radialGradient id="lgp">${Worlds.POOL}</radialGradient></defs><g id="bg"></g><g id="pool"></g><g id="grid"></g><path id="way" fill="none" stroke="var(--way)" stroke-width="8" stroke-dasharray="18 14"/><g id="blds"></g><g id="folk"></g><g id="me"></g><g id="tint"></g></svg><div id="pins"></div>`;$('world').style.aspectRatio=W+'/'+H;
// Applies the chosen design (S.ui): map world, font, colour, buttons, markers and icons
let world='';
function paint(){const u=wxLook(),d=document.body.dataset;Theme.put(document.documentElement,u);d.b=u.b;d.i=u.i;for(const x of Worlds.vars(u,isDark()).split(';')){const[k,v]=x.split(':');$('map').style.setProperty(k,v)}
 $('map').style.setProperty('--way',u.f=='treasure'?'var(--route)':'var(--acc)');$('map').style.background=u.f=='islands'?'var(--water)':u.f=='treasure'?'var(--paper)':'';$('tint').innerHTML=Worlds.tint(Worlds.light(u,isDark()));const wk=u.f+u.e+S.map+[...RD]+JSON.stringify(S.brg);if(world!=wk){world=wk;$('bg').innerHTML=Worlds.draw(u,S.map,RD,S.brg)}if(deco)palDraw()}

// Your pet: it walks behind you on the map, stands beside you in Character and peeks out in the header
const petO=()=>S.pet.sk?People.ready({sk:S.pet.sk,v:S.pet.v,so:S.pet.so},S.pet.f):People.ready({pet:S.pet.k,pa:S.pet.pa},S.pet.f),
 // While you walk, pets and skins waddle; their shadow stays on the ground
 mapG=(o,w)=>People.shd(o)+`<g${w?' class="wk"':''}>${People.g({...o,ns:1},true)}</g>`,petMap=w=>S.pet?`<g transform="translate(-50 3)scale(-1.06 1.06)">${mapG(petO(),w)}</g>`:'';
const selfO=(l,x)=>People.ready(S.ws||S.self||People.PRE[0].o,fin(),x),selfN=()=>S.self?.n||_t('My character');
// A boss has a shape, a theme and a colour, and its size follows its number of steps
const boOf=g=>g.bo||{s:'drop',th:'std',c:Bosses.oldColour(g.t)},bossO=(g,dead)=>({...boOf(g),tier:Bosses.tierOf(steps(g).length),dead});
const svgB=(g,d,fit)=>Bosses.svg({...bossO(g,d),fit}),svgH=(l,x)=>People.svg(selfO(l,x)),meO=()=>S.ws||S.self||People.PRE[0].o,svgA=a=>Avatar.svg(a||S.av,meO(),fin());

// --- Challenge templates: [text, how, place, previous steps by index] ---
const TPL=[
{re:/postal|postcard/,t:_t('Send a postcard to the family'),cat:'social',s:[[_t('Buy an envelope and a stamp'),_t('A plain envelope is enough. Ask for the stamp too if they sell it.'),'shop',[]],[_t('Write the postcard'),_t('Share something nice about your week and double-check the address.'),'house',[0]],[_t('Send the postcard'),_t('Drop it in the mailbox or hand it in at the counter.'),'post',[1]]]},
{re:/dominada|pull-?ups?/,t:_t('Do a pull-up'),cat:'body',w:_t('Warm up shoulders and elbows first, and rest a day between sessions.'),s:[[_t('Hang for 60 s'),_t('Start with short sets until you reach 60 seconds in a row.'),'park',[]],[_t('Do 3 negative pull-ups'),_t('Jump up and lower yourself over 5 seconds.'),'park',[0]],[_t('Do 10 inverted rows'),_t('Straight body, chest to the bar.'),'park',[0]],[_t('Do 5 with a resistance band'),_t('Use the thinnest band that lets you finish them.'),'park',[1,2]],[_t('Do one pull-up'),_t('From straight arms to chin over the bar.'),'park',[3]]]},
{re:/backflip|mortal|somersault/,t:_t('Do a backflip'),cat:'body',w:_t('A bad flip can injure your neck. Learn it with a coach and mats, never alone.'),s:[[_t('Find an acrobatics gym with a coach'),_t('With a foam pit or mats. From here on, always train with supervision.'),'gym',[]],[_t('Do 3 sets of 10 jump squats'),_t('Land softly with your knees aligned.'),'gym',[0]],[_t('Master 10 tuck jumps'),_t('Knees to chest at the highest point.'),'gym',[1]],[_t('Do a smooth backward roll'),_t('On a mat and with your coach watching.'),'gym',[0]],[_t('Do the flip with a spotter'),_t('Into a pit or on a trampoline, with your coach holding you.'),'gym',[2,3]],[_t('Land a backflip'),_t('Only when your coach gives you the go-ahead.'),'gym',[4]]]},
{re:/signos|signar|sign language|signing/,t:_t('Speak a sign language'),cat:'mind',s:[[_t('Choose which sign language you will learn'),_t('There is no universal one: Spanish, Swedish and British sign languages are different. Look for a course in your country’s.'),'house',[]],[_t('Learn the fingerspelling alphabet'),_t('Spell your name without looking at notes.'),'house',[0]],[_t('Introduce yourself in signs'),_t('Name, where you are from and what you like.'),'house',[1]],[_t('Learn 30 everyday signs'),_t('Five a day: family, food, weather.'),'library',[1]],[_t('Chat for 2 minutes'),_t('With someone from a class or an association.'),'square',[2,3]],[_t('Chat for 10 minutes'),_t('With someone who uses sign language daily.'),'square',[4]]]},
{re:/pino\b|handstand/,t:_t('Do a handstand'),cat:'body',w:_t('Warm up your wrists, clear the space around you and stop if they hurt.'),s:[[_t('Hold a plank for 45 s'),_t('Straight body, belly tight.'),'house',[]],[_t('Hold a wall walk for 20 s'),_t('Walk your feet up the wall, chest facing it, as high as you feel safe.'),'house',[0]],[_t('Learn to come out sideways'),_t('Practise 10 gentle exits by the wall. It is what keeps you from falling badly.'),'house',[0]],[_t('Hold a wall handstand for 40 s'),_t('Push the floor away and look between your hands.'),'house',[1,2]],[_t('Hold 5 s without the wall'),_t('On grass or a mat. Correct the balance with your fingers.'),'park',[3]]]},
{re:/pistol/,t:_t('Do a pistol squat'),cat:'body',w:_t('If your knee hurts, go back one step or ask a physiotherapist.'),s:[[_t('Do 3 sets of 15 squats'),_t('All the way down, with your heels on the floor.'),'park',[]],[_t('Hold a deep squat for 60 s'),_t('Loosens your ankles, which is where most people get stuck.'),'house',[]],[_t('Do 8 sit-downs per leg'),_t('Sit on a chair and stand up on one leg.'),'house',[0]],[_t('Do 5 assisted pistols per leg'),_t('Hold on to a post or a door frame, pulling as little as you can.'),'park',[1,2]],[_t('Do one pistol squat per leg'),_t('Arms in front to balance, slowly on the way down.'),'park',[3]]]},
{re:/idioma|ingles|frances|aleman|italiano|japones|language|english|french|german|italian|japanese|spanish/,t:_t('Learn a language'),cat:'mind',s:[[_t('Choose the language and your reason'),_t('Write down what you want it for: a trip, work, a person.'),'house',[]],[_t('Learn the 100 most common words'),_t('Ten a day with cards, reviewing the old ones.'),'library',[0]],[_t('Introduce yourself in 5 sentences'),_t('Out loud and without reading.'),'house',[0]],[_t('Watch an episode with subtitles'),_t('Audio and subtitles in the language you are learning.'),'house',[1]],[_t('Talk for 5 minutes with someone'),_t('A language exchange or a class. Mistakes are part of it.'),'square',[1,2]],[_t('Hold a 15-minute conversation'),_t('About your day, without switching language.'),'square',[3,4]]]},
{re:/carpinter|madera|carpentry|woodwork/,t:_t('Learn carpentry'),cat:'art',w:_t('Wear safety glasses and, with power tools, learn next to someone with experience.'),s:[[_t('Get the basic tools'),_t('At a hardware or DIY store: saw, square, tape measure, sandpaper, clamps and glue. Borrowed is fine.'),'house',[]],[_t('Learn to use the tools safely'),_t('With someone experienced or at a workshop: how to hold the piece and the saw, and glasses always on.'),'house',[0]],[_t('Make 10 straight cuts'),_t('On scrap wood, marking the line with the square.'),'house',[1]],[_t('Sand and varnish a board'),_t('From coarse to fine grit, following the grain.'),'house',[1]],[_t('Join two pieces at a right angle'),_t('Glue, clamp and check it with the square.'),'house',[2]],[_t('Build a simple shelf'),_t('Draw it with measurements before you cut.'),'house',[3,4]]]}];
const CAT={body:_t('Body'),mind:_t('Mind'),social:_t('Social'),art:_t('Creativity'),life:_t('Practical life')};
const KW=ES?{office:/reunion|informe|jefe|oficina|trabajo|cliente/,shop:/imprim|fotocopi|copister|escanear|encuadern|sobre/,post:/paquete|correos|carta|enviar|devol|certificad/,library:/libro|bibliotec|estudi|examen/,bank:/banco|transferencia|pagar|factura|recibo|alquiler|cajero/,school:/cole|clase|profe|escuela|tutor/,square:/cafe|cena|queda|plaza|cumple|regalo/,clinic:/farmacia|receta medica|medic|pastilla|crema|dentista/,park:/parque|correr|perro|pase(ar|o)|entren|gim|gym/}:
{office:/meeting|report|boss|office|work|client/,shop:/print|photocop|copy shop|scan|envelope/,post:/parcel|package|post office|letter|send|mail|certified/,library:/book|librar|stud(y|ies)|exam/,bank:/bank|transfer|pay\b|bill|invoice|rent\b|atm/,school:/school|class|teacher|tutor/,square:/coffee|dinner|meet |square|birthday|gift/,clinic:/pharmac|prescription|doctor|pill|sunscreen|dentist/,park:/park|run\b|running|dog|walk|train|gym/};
// Attribute bars: the five starting ones can be renamed or deleted, and the player can add their own (up to 12)
const BAR0=[['body','#e8613c'],['mind','#3f8fd8'],['social','#e2476f'],['art','#8a5cd6'],['life','#3fae7e']],BMAX=12;
// Colours for attributes, the most different ones first
const BCOL=['#e8613c','#3f8fd8','#e2476f','#8a5cd6','#3fae7e','#e89a1c','#2fb3b0','#b07a58','#5d5a73','#f08a5d','#d8452b','#9a6be8'];
const barOf=id=>S.bars.find(b=>b.id==id),barN=b=>b.n||CAT[b.id]||_t('Attribute'),atsOf=o=>(o?.ats||[]).filter(barOf);
// Splits x XP between the bars: in equal parts, or by the percentages the player chose (sp)
const share=(x,a,sp)=>{if(!a.length)return{};let w=a.map(id=>sp&&typeof sp=='object'?Math.max(0,+sp[id]||0):1);if(!w.some(v=>v))w=a.map(()=>1);
 const t=w.reduce((m,v)=>m+v,0),o={};let left=x;a.forEach((id,i)=>{const v=i==a.length-1?Math.max(0,left):Math.round(x*w[i]/t);o[id]=v;left-=v});return o};
const give=(wa,k=1)=>{for(const[id,v]of Object.entries(wa||{}))S.st[id]=Math.max(0,(S.st[id]||0)+k*v)};

// --- State ---
const uid=()=>Math.random().toString(36).slice(2,9);
const Q=(t,p,k,day,time,items=[])=>({id:uid(),t,p,k,day:day||'',time:time||'',items:items.map(x=>({t:x,d:false})),done:''});
const seed=()=>({ex:true,at:'house',xp:340,log:[plus(-2),plus(-1)],cnt:{market:3,house:4,park:2,office:2},q:[
 Q(_t('Do the shopping'),'market','side','','',[_t('Milk'),_t('Eggs'),_t('Wholemeal bread'),_t('Tomatoes'),_t('Detergent')]),
 Q(_t('Print the flat contract'),'shop','side','','',[_t('Bring the USB stick'),_t('Two colour copies')]),
 Q(_t('Pick up the parcel'),'post','main',plus(1),'17:30',[_t('ID card'),_t('Pickup code')]),
 Q(_t('Coffee with a friend'),'square','main',plus(0),'19:00'),
 Q(_t('Buy sunscreen'),'clinic','side'),
 Q(_t('Return both books'),'library','main',plus(3)),
 Q(_t('Present the report'),'office','main',plus(2),'10:00'),
 {...Q(_t('Water the plants'),'house','daily'),n:2},
 Q(_t('Go for a 20-minute walk'),'park','daily')]});
const mk=(n,m,c,s)=>({n,m,c,s,a:''});
const BASE=()=>({house:mk(_t('House'),'house','#d8452b',8),market:mk(_t('Supermarket'),'market','#1765c4',9),gym:mk(_t('Gym'),'school','#e8643c',7)});
const bOf=m=>S.b[m]?m:ids.find(i=>P[i].m==m)||'house';
// Rows [text, how, place, previous indices, xp] -> editable steps
const toSteps=a=>{const id=a.map(()=>uid());return a.map((x,i)=>({id:id[i],t:x[0],how:x[1],p:bOf(x[2]),who:'',x:x[4]||(i==a.length-1?50:30),after:x[3].map(j=>id[j])}))};
const fromT=d=>({...d,s:toSteps(d.s)}),stepQ=(x,g)=>({...Q(x.t,x.p,x.day?'main':'side',x.day,x.day&&x.time),id:x.id,g,how:x.how||'',who:x.who||'',x:x.x,after:x.after});
// A challenge is a set of normal quests joined by q.g (challenge id) and q.after (previous quests)
function addGoal(d,doneN=0){const g={id:uid(),type:'boss',t:d.t,ats:d.ats||(d.cat?[d.cat]:[]),sp:d.sp||'eq',learn:d.learn?1:0,w:d.w||'',x:d.x??200,done:'',won:0,c:plus(0)},qs=d.s.map(x=>stepQ(x,g.id));
 qs.forEach((q,i)=>{q.fin=i==qs.length-1;if(i<doneN){q.done=plus(-1);q.won=30}});S.g.push(g);S.q.push(...qs);return g}
// Fills in whatever a new or imported save is missing
const fix=()=>{S.st??={};if(!S.gid&&S.fr?.code)S.gid=gidOf(S);
 // Pets that arrived as presents were kept with the things, where nobody could see them
 if(S.own){S.own.i??={};S.own.p??={};for(const i of Object.keys(S.own.i))if(i.startsWith('p:')&&Pets.PETS[i.slice(2)]){S.own.p[i.slice(2)]??=['flat'];(S.own.g??={})[i.slice(2)]=1;delete S.own.i[i]}}
 if(S.fr&&!S.fr.nt){S.fr.nt=(S.fr.cheers||[]).map(c=>({k:'c',u:c.from,n:c.n,c:c.k,at:c.at||0}));S.fr.ntAt=Date.now()}if(S.pet&&!((Pets.PETS[S.pet.k]||Skins.SK[S.pet.sk]?.k=='pet')&&People.FI[S.pet.f]))S.pet=null;if(S.fit&&!Array.isArray(S.fit))S.fit=[];S.brg??={};if(!['dark','light','auto'].includes(S.ap))S.ap='dark';S.fz??=[];S.wc??=0;cover();earn();S.ach??=[];S.bars??=BAR0.map(([id,c])=>({id,n:'',c}));
 // The Alive building style is gone: those towns become Miniature
 if(S.be=='life')S.be='iso';for(const b of Object.values(S.b||{}))if(b.e=='life')b.e='iso';
 // Older challenges: skills become bosses marked as learning, and the one attribute becomes a list
 (S.g||[]).forEach(g=>{if(g.type=='skill'){g.type='boss';g.learn=1}if(g.cat){g.ats??=[g.cat];if(g.won&&!g.wa)g.wa={[g.cat]:g.won};delete g.cat}});
 if(!S.b){S.b=BASE();S.pp=[];if(S.ex){S.b.bank=mk(_t('Bank'),'bank','#2f8f9d',3);S.b.cbro=mk(_t('My brother’s house'),'cabin','#6b5bd2',11);S.pp.push({id:'bro',n:_t('My brother'),r:_t('Brother'),o:{b:'balanced',e:'shiny',h:'short',hc:1,s:1,w:'tshirt',c:1,a:'beard',g:'adult'},b:'cbro'});S.q.push(Q(_t('Pay the rent by transfer'),'bank','main',plus(1)),{...Q(_t('Wish my brother a happy birthday'),'cbro','main',plus(4)),who:'bro'})}}
 if(typeof S.map!='string'||S.map.length%Worlds.CN){if(S.map==null)Object.values(S.b).forEach(b=>b.s=Worlds.old2new(b.s));S.map=Worlds.fresh()}else if(S.map.length!=Worlds.N)S.map=Worlds.fit(S.map);
 // After making the map smaller, buildings that were at the bottom move to the nearest free plot
 const used=new Set(Object.values(S.b).map(b=>b.s)),gap=(a,b)=>Math.abs(a%C-b%C)+Math.abs((a/C|0)-(b/C|0));
 for(const b of Object.values(S.b))if(b.s>=SL.length){const at=b.s%1e4,sp=SL.map((_,i)=>i).filter(i=>!used.has(i)).sort((x,y)=>gap(x,at)-gap(y,at)),i=sp.find(i=>Worlds.buildable(S.map,i))??sp[0];if(i!=null){used.add(i);b.s=i}}
 S.av=Avatar.norm(S.av);
 // The season follows the date unless you choose one in Design. Towns where it had stayed fixed go back to the date once (ui.sn)
 {const u=S.ui,by=!u?.e||u.e=='real'||!u.sn&&S.wx?.on!==0;S.ui={...Worlds.norm(u),...Theme.norm(u),sn:1,...(by?{e:'real'}:{})}}
 sync();if(!S.g){S.g=[];if(S.ex){S.st={life:120,body:90,mind:60,social:40};addGoal(fromT(TPL[0]));addGoal({...fromT(TPL[1]),learn:1},1);addGoal({...fromT(TPL[3]),learn:1})}S.ach=ACH.filter(a=>a.f()>=a.m).map(a=>a.n)}};
// Changes the language. Default names and sample texts are translated; whatever the user wrote stays
function setLang(l){if(l==I18n.lang)return;const m=I18n.map(l),f=x=>Object.hasOwn(m,x)?m[x]:x,long=x=>x&&(S.ex||x.includes(' '))?f(x):x;
 Object.values(S.b).forEach(b=>b.n=f(b.n));S.pp.forEach(p=>{p.n=f(p.n);p.r=f(p.r)});S.g.forEach(g=>{g.t=long(g.t);g.w=long(g.w)});
 S.q.forEach(q=>{q.t=long(q.t);q.how=long(q.how);q.items.forEach(i=>i.t=long(i.t))});if(TU)S.tu=0;save();I18n.set(l);location.reload()}
const APP={dark:_t('Dark|appearance'),light:_t('Light|appearance'),auto:_t('Like the phone')},apSet=()=>`<h3>${_t('Appearance')}</h3><div class="apg">${Object.entries(APP).map(([k,n])=>`<button type="button" data-a="ap" data-v="${k}" aria-pressed="${k==S.ap}"><i class="apv ${k}"></i>${n}</button>`).join('')}</div>`,langs=()=>`<h3>${_t('Language')}</h3><div class="cho">${[['en','English'],['es','Español']].map(([k,n])=>`<button type="button" data-a="lang" data-v="${k}" lang="${k}" aria-pressed="${k==I18n.lang}">${n}</button>`).join('')}</div>`;
// What is kept in this browser: AK whose game it is, SK the moment of the last save this device and the account agreed on, BSK that game,
// DK something still has to go up, PNK what is on its way up, VRK the last version opened here, OUK someone logged out in another window
const AK='questby-account',SK='questby-sync',DK='questby-dirty',IK='questby-intro',DRK='questby-drive',BSK='questby-base',PNK='questby-sent',VRK='questby-version',OUK='questby-out',getL=k=>{try{return localStorage.getItem(k)}catch{}},setL=(k,v)=>{try{v==null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch{}};
const RAW=getL(KEY),T0=Date.now(),jp=j=>{try{return JSON.parse(j)}catch{return null}};
// lastJ: the game as this window last read or wrote it
let S=jp(RAW),lastJ=RAW;
let hset=false,placing=null,shown=false,openG=null,openP=null,moving=null,D=null,tab='map',sel=null,day=plus(0),walking=false,prev=null,edit=null,auto=false,tt;
let onSave=()=>{};
// Copies in this browser. The first save of each day keeps the game as it was (the last 7 days stay), and there is another one before anything that replaces it (w): an update, another game, going back
const BK='questby-copies',bkList=()=>{const l=jp(getL(BK));return Array.isArray(l)?l:[]},
 // Writes in this browser. If there is no room the oldest copies go first: the game itself always comes before them
 wr=(k,v)=>{for(;;)try{localStorage.setItem(k,v);return true}catch{if(k==BK)return false;const l=bkList();if(l.pop())try{l.length?localStorage.setItem(BK,JSON.stringify(l)):localStorage.removeItem(BK)}catch{setL(BK,null)}else if(k==KEY&&getL(BSK))setL(BSK,null);else return false}},
 bkAdd=(s,w='')=>{if(!jp(s)?.q)return;const l=bkList(),d=plus(0),u=getL(AK),n={};if(l.some(c=>(c.w||'')==w&&(w?c.s==s||w=='up'&&c.d==d:c.d==d)))return;l.unshift({d,s,...(w?{w,at:Date.now()}:{}),...(u&&u!='guest'?{u}:{})});
  const k=l.filter(c=>{const x=c.w||'';return(n[x]=(n[x]||0)+1)<=(x?3:7)});while(k.length&&!wr(BK,JSON.stringify(k)))k.pop()};
// A game that cannot be read (it should never happen): the newest copy takes its place, and the damaged one is kept apart
if(RAW&&!S?.q){setL('questby-damaged',RAW);for(const c of bkList())if(jp(c.s)?.q){S=jp(c.s);break}}
const newG=()=>'g'+Date.now().toString(36)+Math.random().toString(36).slice(2,8);if(!S?.q)S={at:'house',xp:0,log:[],cnt:{},q:[],gid:newG()};
// Which game is it? A new game has an id of its own (gid); older ones are told apart by their friend code. rst: when the player last put another game in place on purpose
const gidOf=g=>g?.gid||(g?.fr?.code?'c'+g.fr.code:''),lessG=(n,o)=>(o?.xp||0)>=150&&(n?.xp||0)<o.xp/2,
 // n is not what o has become but another game (a new one, for example), and nobody chose it: it must never take its place
 alien=(n,o)=>(+n?.rst||0)<=(+o?.rst||0)&&(gidOf(n)&&gidOf(o)?gidOf(n)!=gidOf(o):lessG(n,o)),
 bare=g=>!(g.xp>0)&&!['q','g','pp','tg'].some(k=>g[k]?.length)&&Object.keys(g.b||{}).length<=3&&!Object.values(g.b||{}).some(b=>b.nt?.length),
 // Two different games put together: everything from both stays, and where they differ the one with more in it (f) decides. A new game with nothing in it (o) adds nothing, not even the buildings every town starts with
 whole=(l,c)=>{const w=(l.xp||0)>=(c.xp||0),f=w?l:c,o=w?c:l,m=bare(o)?JSON.parse(JSON.stringify(f)):Merge.join(null,l,c,w?'l':'c');
  if(f.b&&o.b&&m.b)for(const k in BASE())if(!f.b[k]&&o.b[k]&&!o.b[k].nt?.length&&!(o.q||[]).some(q=>q.p==k)&&!(o.pp||[]).some(x=>x.b==k))delete m.b[k];
  m.gid=gidOf(w?l:c)||gidOf(w?c:l)||newG();m.rst=Date.now();return m};
// The page is about to start again with another game (j). From then on it writes nothing: the game it still has in memory would end up on top of the new one
let gone=false;const leave=j=>{if(j!=null){if(!wr(KEY,j)){toast(_t('There is no room left on this device and your game could not be saved. Free some space.'));return false}lastJ=j}gone=true;location.reload();return true};
// The coin counters (header, shop and wardrobe) follow every change at once, counting up or down. What comes out of a chest or a present waits until it opens
let coHold=0,coV=null,coA=0;const coN=()=>Math.max(0,(S.co||0)-coHold),coB=()=>`🪙 <b>${coF(coV??coN())}</b>`,
 coF=n=>n<1e6?n.toLocaleString(LOC):new Intl.NumberFormat(LOC,{notation:'compact',maximumFractionDigits:1}).format(n);
function coDraw(){const to=coN(),set=v=>{coV=v;document.querySelectorAll('.coh>b').forEach(b=>b.textContent=coF(v))};cancelAnimationFrame(coA);
 if(coV==null||coV==to||document.hidden||matchMedia('(prefers-reduced-motion:reduce)').matches)return set(to);
 const from=coV,t0=performance.now();document.querySelectorAll('.coh').forEach(e=>{e.classList.remove('cup','cdn');void e.offsetWidth;e.classList.add(to>from?'cup':'cdn')});
 const go=t=>{const p=Math.min(1,Math.max(0,(t-t0)/450));set(Math.round(from+(to-from)*(1-(1-p)**3)));if(p<1)coA=requestAnimationFrame(go)};coA=requestAnimationFrame(go)}
// Every change ends here. If another window of the app saved meanwhile (the installed one and a browser tab, for example), its changes come in first
const save=()=>{if(visit||gone)return;if(+getL(OUK)>T0)return location.reload();catchUp();keep();coDraw();onSave()};
let noRoom=0;const keep=()=>{if(gone)return;const j=JSON.stringify(S);bkAdd(lastJ||j);if(wr(KEY,j))lastJ=j;else if(!noRoom++)setTimeout(()=>toast(_t('There is no room left on this device and your game could not be saved. Free some space.')),900)};
function catchUp(){const j=getL(KEY);if(!j||j==lastJ||visit||gone)return false;const c=jp(j),b=jp(lastJ);if(!c?.q)return false;lastJ=j;take(Merge.join(b?.q?b:null,JSON.parse(JSON.stringify(S)),c),b?.q?b:null,c);return true}
// The game becomes m without breaking what is open on screen. b and c are what it was joined from: what can still be undone gets the same changes
function take(m,b,c){if(visit){visit.S=JSON.stringify(m);return}
 // Another size of town needs the app to start again
 if((m.ms||10)!=Worlds.SR)return leave(JSON.stringify(m));
 if(edit?.id&&S.q.some(q=>q.id==edit.id)&&!m.q.some(q=>q.id==edit.id))m.q.push(edit);
 if(prev)prev=JSON.stringify(Merge.join(b,JSON.parse(prev),c));
 Merge.into(S,m);fix();if(openG&&!S.g.some(g=>g.id==openG))openG=null;if(openP&&!S.pp.some(x=>x.id==openP))openP=null;if(sel&&!isZone()&&!P[sel])sel=null}
// Draws again as soon as nobody is writing
const typing=()=>{const e=document.activeElement;return!!e&&(e.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(e.tagName)&&!/^(checkbox|radio|button|range|file|color)$/.test(e.type))};
let calmT;const calmDraw=()=>{clearTimeout(calmT);if(typing())calmT=setTimeout(calmDraw,1500);else{draw();if($('shp').open)shopDraw(1)}};
addEventListener('storage',e=>{if(e.key==OUK&&e.newValue)location.reload();else if(e.key==KEY&&catchUp())calmDraw()});
addEventListener('visibilitychange',()=>{if(!document.hidden&&catchUp())calmDraw()});
// A repeating quest stays done for n days, or, on chosen days of the week, until the next of those days
const wkly=q=>q.k=='daily'&&q.rp=='w'&&q.wd?.length,lastOcc=q=>{for(let i=0;i<7;i++){const d=plus(-i);if(q.wd.includes(toD(d).getDay()))return d}return plus(-6)};
const isDone=q=>q.k=='daily'?!!q.done&&(wkly(q)?q.done>=lastOcc(q):q.done>plus(-(q.n||1))):!!q.done;
// A moment from a day and an optional time
const atT=(d,t,def='09:00')=>{const x=toD(d),[h,m]=(t||def).split(':');x.setHours(+h,+m,0,0);return+x};
// Late: past its deadline, or, without one, past the day it was planned for
const late=q=>!isDone(q)&&(q.dl?atT(q.dl,q.dlt,'23:59')<Date.now():q.k=='main'&&q.day<plus(0));
// --- Deadlines, days of the week and reminders ---
const WD=[1,2,3,4,5,6,0],wdShort=d=>new Date(2024,0,7+d).toLocaleDateString(LOC,{weekday:'short'}),wdLong=d=>new Date(2024,0,7+d).toLocaleDateString(LOC,{weekday:'long'});
const REM=()=>[[0,_t('At the time')],[10,_t('10 min before')],[30,_t('30 min before')],[60,_t('1 hour before')],[1440,_t('1 day before')],[2880,_t('2 days before')],[10080,_t('1 week before')]];
const remUI=(l=[])=>REM().map(([m,n])=>`<button type="button" class="rmc" data-a="rem" data-v="${m}" aria-pressed="${l.includes(m)}">${n}</button>`).join('');
const remOf=el=>[...el.querySelectorAll('.rmc[aria-pressed=true]')].map(b=>+b.dataset.v);
const wdUI=(l=[])=>WD.map(d=>`<button type="button" class="wdc" data-a="wd" data-v="${d}" aria-pressed="${l.includes(d)}" aria-label="${wdLong(d)}">${wdShort(d).replace('.','').slice(0,ES?2:3)}</button>`).join('');
const dlTxt=o=>o.dl?_t('Deadline')+' '+dayName(o.dl).toLowerCase()+(o.dlt?' '+o.dlt:''):'';
const rpTxt=q=>(wkly(q)?WD.filter(d=>q.wd.includes(d)).map(d=>wdShort(d).replace('.','')).join(', '):every(q.n))+(q.time?' · '+q.time:'');
const ord=(a,b)=>((a.day||'9')+(a.time||'99')).localeCompare((b.day||'9')+(b.time||'99'));
const goal=q=>q?.g&&S.g.find(g=>g.id==q.g), steps=g=>S.q.filter(q=>q.g==g.id);
const before=q=>{const o=[],seen=new Set,go=id=>{const a=S.q.find(x=>x.id==id);if(!a||isDone(a)||seen.has(id))return;seen.add(id);(a.after||[]).forEach(go);o.push(id)};(q.after||[]).forEach(go);return o};
const locked=q=>(q.after||[]).some(i=>{const a=S.q.find(x=>x.id==i);return a&&!isDone(a)});
const ordF=(a,b)=>(b.fav|0)-(a.fav|0)||ord(a,b),at=p=>S.q.filter(q=>q.p==p&&!q.shop&&!isDone(q)&&!locked(q)).sort(ordF);
const whoOf=q=>q.who&&S.pp.find(p=>p.id==q.who),barSrc=q=>goal(q)||q,awardOf=(q,x)=>{const o=barSrc(q);return share(x,atsOf(o),o.sp)};
const xpOf=q=>q.x??({main:50,side:30,daily:20})[q.k]+q.items.length*5;
const level=x=>Math.floor(x/200)+1;
// Coins, for the shop. Quests pay by difficulty, not by XP, and playing pays at most CO.day a day, so made-up quests can't make anyone rich.
// Bosses pay only if they are CO.age days old, at most CO.wk a week. There is no limit to how many you can have
const CO={day:70,boss:50,wk:2,age:3,medal:10,lvl:25,dif:{1:2,2:3,3:5,4:8}};
function coin(n,play){if(n<=0)return 0;if(play){const t=plus(0);if(S.cd?.d!=t)S.cd={d:t,n:0};n=Math.min(n,CO.day-S.cd.n);if(n<=0)return 0}
 S.co=(S.co||0)+n;if(play)S.cd.n+=n;return n}
function uncoin(n,day){if(!n)return;S.co=Math.max(0,(S.co||0)-n);if(S.cd?.d==day)S.cd.n=Math.max(0,S.cd.n-n)}
const bossPays=g=>{const wk=(S.bw||[]).filter(d=>d>plus(-7)).length;return wk<CO.wk&&(!g.c||g.c<=plus(-CO.age))};
// A day counts when you finished something that day; days do not need to be in a row
const onDay=d=>S.log.includes(d),nDays=(from='')=>new Set(S.log.filter(d=>d>=from)).size;
const cover=()=>0,earn=()=>{};

// --- Calendar: a month with the days you did something, and birthdays ---
let cm=0;
const MON=i=>new Date(2000,i,1).toLocaleDateString(LOC,{month:'long'}),WDN=()=>[...Array(7)].map((_,i)=>new Date(2024,0,1+i).toLocaleDateString(LOC,{weekday:'narrow'}));
const bdOk=b=>b&&b.d>=1&&b.d<=31&&b.m>=1&&b.m<=12,bdays=()=>[...(bdOk(S.bd)?[{n:_t('You'),bd:S.bd,me:1}]:[]),...S.pp.filter(p=>bdOk(p.bd)).map(p=>({n:p.n,bd:p.bd})),...(typeof FR!='undefined'?FR.f:[]).filter(f=>bdOk(f.bd)&&!S.pp.some(p=>p.lk==f.u)).map(f=>({n:nick(f.u)+' 👥',bd:{d:f.bd.d,m:f.bd.m}}))];
const bdOn=(B,y,m,d)=>B.filter(x=>x.bd.m==m&&(x.bd.d==d||x.bd.d==29&&m==2&&d==28&&new Date(y,1,29).getMonth()!=1)),ageIn=(x,y)=>x.bd.y>1800&&y>x.bd.y?y-x.bd.y:0;
const bdTxt=(x,y)=>(x.me?_t('Your birthday'):_t('Birthday of')+' '+x.n)+(ageIn(x,y)?` (${ageIn(x,y)})`:'');
function calBox(){const t=toD(plus(0)),f=new Date(t.getFullYear(),t.getMonth()+cm,1),Y=f.getFullYear(),M=f.getMonth(),n=new Date(Y,M+1,0).getDate(),B=bdays(),now=plus(0);let h='',bl=[];
 for(let i=0;i<(f.getDay()+6)%7;i++)h+='<span></span>';
 for(let d=1;d<=n;d++){const k=iso(new Date(Y,M,d)),c=S.log.includes(k)?'on':'',b=bdOn(B,Y,M+1,d);b.forEach(x=>bl.push([d,x]));
  const lb=toD(k).toLocaleDateString(LOC,{day:'numeric',month:'long'})+(c=='on'?', '+_t('something done'):'')+b.map(x=>', '+bdTxt(x,Y)).join('');
  h+=`<button type="button" class="cd${c?' '+c:''}${k==now?' td':''}${k>now?' fu':''}" data-a="cday" data-v="${k}" aria-label="${esc(lb)}">${d}${b.length?'<i class="ck" aria-hidden="true">🎂</i>':''}</button>`}
 return`<div class="calb"><div class="calh"><button type="button" class="ib" data-a="calm" data-v="-1" aria-label="${_t('Previous month')}">${I('prev')}</button><b>${MON(M)} ${Y}</b><button type="button" class="ib" data-a="calm" data-v="1" aria-label="${_t('Next month')}">${I('next')}</button></div>
 <div class="calg">${WDN().map(w=>`<small aria-hidden="true">${w}</small>`).join('')}${h}</div>
 <div class="cleg"><span><u class="on"></u>${_t('Done|calendar')}</span><span>🎂 ${_t('Birthday')}</span><span><u class="td"></u>${_t('Today')}</span></div>
 ${bl.map(([d,x])=>`<p class="cln">🎂 ${esc(bdTxt(x,Y))} · ${d} ${MON(M)}</p>`).join('')}<p class="cln">${_t('Days with something done:')} ${nDays()}</p>
 <p class="muted cfr">${linked()?_t('Your friends’ birthdays show here when they add theirs.'):_t('Sign in and add friends to see their birthdays here.')}</p></div>`}
// What you did on one day: the log kept from now on, or the quests finished that day
function cdayOpen(k){const d=toD(k),B=bdOn(bdays(),d.getFullYear(),d.getMonth()+1,d.getDate()),l=S.dh?.[k]||S.q.filter(q=>q.k!='daily'&&q.done==k).map(q=>({t:q.t,x:q.won||0}));
 xOpen(`<h2 class="mkh">${esc(d.toLocaleDateString(LOC,{weekday:'long',day:'numeric',month:'long',year:'numeric'}))}</h2>${B.map(x=>`<p class="cln">🎂 ${esc(bdTxt(x,d.getFullYear()))}</p>`).join('')}
 ${l.length?`<ul class="cdl">${l.map(x=>`<li><span>${esc(x.t)}</span>${x.x?`<b>+${x.x} XP</b>`:''}</li>`).join('')}</ul>`:S.log.includes(k)?`<p class="muted">${_t('You did something this day.')}</p>`:S.fz?.includes(k)||B.length?'':`<p class="muted">${_t('Nothing done this day.')}</p>`}
 <div class="xb"><button type="button" class="go" data-a="xclose">${_t('Got it')}</button></div>`)}

// --- Real weather (Settings): season by date, light by the clock, rain, snow or fog over the map and the temperature ---
// Each part can be turned off, and all of it at once. Off: the season and light chosen in Design
const wxOn=k=>S.wx?.on!==0&&S.wx?.p?.[k]!==0,wxC=()=>S.wx?.on===0?null:S.wx?.city;
const wxLook=()=>({...S.ui,...(!S.ui.e||S.ui.e=='real'?{e:Weather.season(new Date(),S.wx?.city?.lat??40)}:{}),...(!S.ui.l?{l:'clock'}:{})});
let WX=null,wxRes=[];
async function wxGet(){const c=wxC();if(!c||!(wxOn('fx')||wxOn('temp'))){WX=null;return wxPaint()}try{WX=await Weather.now(c.lat,c.lon)}catch{WX=Weather.last()}wxPaint()}
function wxPaint(){const c=wxC(),w=WX,b=$('wxb');$('wxl').innerHTML=w&&c&&wxOn('fx')?Weather.layer(w):'';b.hidden=!(w&&c&&wxOn('temp'));
 if(!b.hidden){b.innerHTML=`<span aria-hidden="true">${Weather.icon(w)}</span><b>${w.c}°</b>`;b.setAttribute('aria-label',`${_t('Weather')}: ${Weather.NAME[w.k]}, ${w.c}°, ${c.n}`)}}
setInterval(()=>{wxGet();draw()},10*6e4);document.addEventListener('visibilitychange',()=>{if(!document.hidden){wxGet();draw()}});
const WXP=()=>[['fx',_t('Rain, snow and fog'),_t('Over the map, as it is outside now.')],['temp',_t('Temperature'),_t('A bubble over the zoom buttons. Tap it to see the weather.')]];
const wxBox=()=>{const w=S.wx||{},c=w.city,on=w.on!==0;return`<h3>${_t('Real weather')}</h3><p class="muted">${_t('The town follows the weather of your city. To know it, the city name is sent to Open-Meteo, a free weather service. Nothing else.')}</p>
<label class="lrc"><input type="checkbox" id="wxon" ${on?'checked':''}><span><b>${_t('Real weather in the town')}</b><small>${_t('The season and the light are chosen in Design.')}</small></span></label>
${on?`${c?`<p class="cln">📍 <b>${esc(c.n)}</b> <small class="muted">${esc(c.a)}</small></p>`:`<p class="muted">${_t('Write your city to see its weather.')}</p>`}<div class="wxs"><input id="wxq" type="search" enterkeyhint="search" placeholder="${c?_t('Change city'):_t('Your city')}" aria-label="${_t('Your city')}"><button type="button" class="alt" data-a="wxfind">${_t('Search')}</button></div><div id="wxr" aria-live="polite"></div>
${WXP().map(([k,n,d])=>`<label class="lrc"><input type="checkbox" data-wx="${k}" ${wxOn(k)?'checked':''}><span><b>${n}</b><small>${d}</small></span></label>`).join('')}<p class="muted wxa">${_t('Weather data:')} <a href="https://open-meteo.com/" target="_blank" rel="noopener">Open-Meteo</a></p>`:''}`};
addEventListener('change',e=>{const t=e.target;if(t.id=='wxon')S.wx={...S.wx,on:t.checked?1:0};else if(t.dataset.wx)S.wx={...S.wx,p:{...S.wx?.p,[t.dataset.wx]:t.checked?1:0}};else return;save();draw();wxGet()});
addEventListener('keydown',e=>{if(e.target.id=='wxq'&&e.key=='Enter'){e.preventDefault();A.wxfind()}});
// Birthday: day and month, the year is optional (then the age shows)
const bdIn=(p,b)=>`<div class="bdf" role="group" aria-label="${_t('Birthday')}"><select id="${p}bd" aria-label="${_t('Day')}"><option value="">${_t('Day')}</option>${[...Array(31)].map((_,i)=>`<option${b?.d==i+1?' selected':''}>${i+1}</option>`).join('')}</select><select id="${p}bm" aria-label="${_t('Month')}"><option value="">${_t('Month')}</option>${[...Array(12)].map((_,i)=>`<option value="${i+1}"${b?.m==i+1?' selected':''}>${MON(i)}</option>`).join('')}</select><input id="${p}by" type="number" inputmode="numeric" min="1900" max="2100" placeholder="${_t('Year')}" aria-label="${_t('Year (optional)')}" value="${b?.y||''}"></div>`;
const bdOut=p=>{const d=+$(p+'bd').value,m=+$(p+'bm').value,y=+$(p+'by').value;return d&&m?{d,m,...(y>1800&&y<2200?{y}:{})}:null};
addEventListener('change',e=>{if(/^sb[dmy]$/.test(e.target.id)){const b=bdOut('s');if(b)S.bd=b;else delete S.bd;save();if(!$('td')?.open)draw();frPubSoon()}});
const every=n=>n>1?`${_t('Every')} ${n} ${_t('days')}`:_t('Every day'),NUM={dos:2,tres:3,cuatro:4,cinco:5,seis:6,siete:7,two:2,three:3,four:4,five:5,six:6,seven:7};
const days=n=>n+(n==1?(' '+_t('day')):(' '+_t('days'))), mis=n=>n+(n==1?(' '+_t('task')):(' '+_t('tasks')));
const total=()=>Object.values(S.cnt).reduce((a,b)=>a+b,0),beat=()=>S.g.filter(g=>g.done).length;
// What the player has learned: finished challenges and quests marked as learning, newest first
const learned=()=>[...S.g.filter(g=>g.learn&&g.done).map(g=>({g,t:g.t,d:g.done})),...S.q.filter(q=>q.learn&&!q.g&&q.k!='daily'&&isDone(q)).map(q=>({q,t:q.t,d:q.done}))].sort((a,b)=>a.d<b.d?1:-1);
// Medals: each one climbs five levels, from bronze to galactic. Every level reached counts as an achievement
const TIER=[_t('Bronze'),_t('Silver'),_t('Gold'),_t('Diamond'),_t('Galactic')],TCOL=['#c77b3f','#aab4c3','#f4b400','#5fd0f0','#9b6bff'],mc=k=>S.mc?.[k]||0,mcUp=k=>{(S.mc??={})[k]=mc(k)+1};
const MED=[['hunt',_t('Goal hunter'),_t('Goals reached'),[1,3,5,10,50],beat],
 ['chal',_t('Challenger'),_t('Goals created'),[1,3,5,10,50],()=>S.g.filter(g=>g.type=='boss').length],
 ['build',_t('Builder'),_t('Buildings built'),[1,3,5,10,20],()=>ids.filter(i=>!['house','market','gym'].includes(i)).length],
 ['app',_t('App challenges'),_t('Daily and season challenges done'),[1,10,50,100,500],()=>mc('rc')],
 ['tasks',_t('Tasks done'),_t('Your own tasks completed'),[1,10,50,100,500],total],
 ['step',_t('Step by step'),_t('Steps of goals completed'),[5,25,50,100,500],()=>S.q.filter(q=>q.g&&isDone(q)).length],
 ['days',_t('Consistency'),_t('Days with something done, in a row or not'),[3,7,14,30,100],()=>nDays()],
 ['folk',_t('Neighbourhood'),_t('People in your town'),[1,3,5,10,20],()=>S.pp.length],
 ['expl',_t('Explorer'),_t('Different places where you complete something'),[3,5,8,12,20],()=>ids.filter(i=>S.cnt[i]>0).length],
 ['mast',_t('Mastery'),_t('Place stars'),[1,5,10,25,50],()=>ids.reduce((a,i)=>a+((S.cnt[i]||0)/5|0),0)],
 ['lrn',_t('Apprentice'),_t('Skills learned'),[1,3,5,10,25],()=>learned().length],
 ['bal',_t('Balance'),_t('Level of all your attributes at once'),[2,3,5,8,12],()=>S.bars.length?Math.min(...S.bars.map(b=>1+((S.st[b.id]||0)/100|0))):0],
 ['lvl',_t('Experience'),_t('Your character’s level'),[5,10,20,35,50],()=>level(S.xp)],
 ['mini',_t('Divide and conquer'),_t('Mini tasks created with «Too big?»'),[1,5,10,25,50],()=>mc('mini')],
 ['fav',_t('Organiser'),_t('Tasks and goals in favourites'),[1,3,5,10,25],()=>S.q.filter(q=>q.fav).length+S.g.filter(g=>g.fav).length],
 ['time',_t('Punctual'),_t('Tasks with a date done on time'),[1,10,25,50,200],()=>S.q.filter(q=>q.k=='main'&&q.day&&isDone(q)&&typeof q.done=='string'&&q.done<=q.day).length],
 ['with',_t('In company'),_t('Tasks done with someone from your town'),[1,5,10,25,100],()=>S.q.filter(q=>q.who&&isDone(q)).length]];
const ACH=MED.flatMap(([id,n,d,v,f])=>v.map((m,i)=>({n:n+' · '+TIER[i],k:id+i,d,m,f,med:id,ti:i})));
const medTier=([id,,,v,f])=>{const x=f();return v.filter(m=>x>=m).length};
function dayName(s){const d=Math.round((toD(s)-toD(plus(0)))/864e5);return d==0?_t('Today'):d==1?_t('Tomorrow'):d==-1?_t('Yesterday'):toD(s).toLocaleDateString(LOC,{weekday:'short',day:'numeric',month:'short'})}
let noteQ=null;
// Notices go inside the window that is open: behind it they could not be seen or tapped. They stay when it closes or draws again
const tstE=$('toast'),TOPD=['ad','win','td','xd','nd','gd','dlg','ud','vd','ch','bd','pd','bard','ward','shp'],noteBox=()=>TOPD.map($).find(d=>d?.open)||document.body;
const fillD=(X,h)=>{const k=[tstE,flE].filter(n=>n&&X.contains(n));X.innerHTML=h;X.append(...k)};
document.addEventListener('close',e=>{for(const n of[tstE,flE])if(n&&e.target.contains(n))noteBox().append(n)},true);
// What cannot be undone (a chest, a present, a prize) takes the undo button away: going back would erase it
const noUndo=()=>{prev=null;tstE.hidden=true;rcE.querySelector('[data-a=undo]')?.remove()};
function toast(m,undo){clearTimeout(tt);rcHide();const t=tstE,n=noteQ;noteBox().append(t);noteQ=null;t.innerHTML=`<span>${esc(m)}</span>`+(n?`<button data-a="note" data-v="q:${n}">${_t('Add a note')}</button>`:'')+(undo?`<button data-a="undo">${_t('Undo')}</button>`:'');t.hidden=false;tt=setTimeout(()=>t.hidden=true,n?8000:undo?6000:3500)}
function act(fn,msg,show){if(visit)return toast(_t('You are visiting. Go back home to change things.'));rcHide();prev=JSON.stringify(S);const mk0=S.mk?[]:ACH.filter(a=>a.f()>=a.m).map(a=>a.k),w0=S.wc||0,l0=level(S.xp),fs0=dmReady&&S.fr?frSnap():null;fn();fix();if(dmReady){if(S.dm)dmCount();seaCheck()}if(typeof msg=='function')msg=msg();
 S.mk??=ACH.filter(a=>S.ach.includes(a.n)||mk0.includes(a.k)).map(a=>a.k);const nw=ACH.filter(a=>!S.mk.includes(a.k)&&a.f()>=a.m);S.mk.push(...nw.map(a=>a.k));S.ach.push(...nw.map(a=>a.n));if(nw.length)coin(nw.length*CO.medal);if(fs0)frAfter(fs0);if(dmReady)fdCheck();save();draw();
 if(show)return show(nw,l0);if(msg)toast(msg,true);medNote(nw);if(level(S.xp)>l0)afterWin(f=>lvUp(l0,[],0).then(f))}
// --- Rewards: finishing something shows a card with what you won, and going up a level fills the screen ---
const MEDI={hunt:'🎯',chal:'🚩',build:'🔨',app:'☀️',tasks:'✅',step:'🪜',days:'🔥',folk:'🏘️',expl:'🧭',mast:'⭐',lrn:'🎓',bal:'⚖️',lvl:'📈',mini:'✂️',fav:'🗂️',time:'⏰',with:'🤝'};
const medI=(id,t,c='')=>`<i class="mdl${t<0?' no':''} ${c}" style="--t:${TCOL[t]||'#777'}"><span>${MEDI[id]}</span></i>`,medGo=()=>{hT='m';A.tab('hero');$('panel').scrollTop=0};
// New medals: a short notice that takes you to them
function medNote(l){if(!l.length||!dmReady)return;if(l.length>2)flash(`🏅 ${l.length} ${_t('new medals')} · +${l.length*CO.medal} 🪙`,medGo);else l.forEach(a=>flash(`${MEDI[a.med]} ${_t('Medal|won')}: ${a.n} · +${CO.medal} 🪙`,medGo))}
const conf=(n,sd=7)=>{if(calm())return'';let s=sd;const r=()=>(s=s*16807%2147483647)/2147483647,C=['#ffc629','#ff8a70','#7db8ff','#62d8c8','#c79bff','#ff6f9f'];return`<div class="conf" aria-hidden="true">${[...Array(n)].map((_,i)=>`<i style="left:${(3+r()*94).toFixed(1)}%;--y:${(r()*100).toFixed(0)}%;--r:${r()*360|0}deg;--x:${(r()*80-40).toFixed(0)}px;background:${C[i%6]};animation-delay:${(r()*.5).toFixed(2)}s;animation-duration:${(1.5+r()*1.4).toFixed(2)}s"></i>`).join('')}</div>`};
let rcT=0,winGo=null;const rcE=document.createElement('div');rcE.id='rcd';rcE.hidden=true;rcE.setAttribute('role','status');document.body.append(rcE);
const rcHide=()=>{clearTimeout(rcT);rcE.hidden=true};
// What comes after the window of a goal: first the level, then the memory
$('win').onkeydown=e=>{if(e.key=='Enter'){e.preventDefault();$('win').close()}};
$('win').addEventListener('close',()=>{const f=winGo;winGo=null;f?.()});
const afterWin=f=>{if($('win').open){const g=winGo;winGo=()=>f(g||(()=>{}))}else f(()=>{})};
const DONEW=[_t('Done!|task'),_t('One less!'),_t('Well done!'),_t('Great job!'),_t('Keep it up!')];
function doneCard(q,o){clearTimeout(rcT);const x1=S.xp%200/2,x0=o.up?0:Math.max(0,x1-q.won/2),n=(S.dh?.[plus(0)]||[]).length,wa=Object.entries(q.wa||{}).filter(([id,v])=>v&&barOf(id)).slice(0,2);
 rcE.innerHTML=`${conf(18,n*31+5)}<div class="f">${People.svg(selfO(1,{p:'cheer',m:'happy'}))}</div><b class="t">${DONEW[(n-1+DONEW.length)%DONEW.length]}</b><span class="n">${esc(q.t)}</span><div class="g"><b>+${q.won} XP</b>${o.c?`<b class="co">+${o.c} 🪙</b>`:''}${wa.map(([id])=>`<b class="at"><i style="background:${barOf(id).c}"></i>${esc(barN(barOf(id)))}</b>`).join('')}</div>
 ${o.gw?`<div class="mw"><button type="button" data-a="rcgw" data-v="${q.p}"><i class="gwi">${GW[o.gw-1][0]}</i><span><b>${GW[o.gw-1][1]}</b><small>${_t('New in')} ${esc(P[q.p].n)}</small></span></button></div>`:''}${o.nw.length?`<div class="mw">${o.nw.slice(0,2).map(a=>`<button type="button" data-a="medgo">${medI(a.med,a.ti)}<span><b>${esc(a.n)}</b><small>${_t('New medal')} · +${CO.medal} 🪙</small></span></button>`).join('')}${o.nw.length>2?`<small>${_t('and {n} more').replace('{n}',o.nw.length-2)}</small>`:''}</div>`:''}
 <div class="lb"><i style="width:${x0}%"></i><em style="left:${x0}%;width:0"></em></div><div class="b"><button type="button" class="alt" data-a="rcmem" data-v="${q.id}">📷 ${_t('Memory|keep')}</button><button type="button" class="u" data-a="undo">${_t('Undo')}</button><button type="button" class="u x" data-a="rcx" aria-label="${_t('Close')}">${I('x')}</button></div>`;
 rcE.hidden=false;void rcE.offsetWidth;rcE.querySelector('em').style.width=(x1-x0)+'%';rcT=setTimeout(rcHide,o.nw.length||o.gw?10000:7000)}
function lvUp(l0,nw,c){return new Promise(res=>{const l=level(S.xp);let d=$('lvu');if(!d){d=document.createElement('dialog');d.id='lvu';d.setAttribute('aria-labelledby','lvh');document.body.append(d)}
 const n=nDays(),pz=[c?`<div><i>🪙</i><b>+${c}</b>${_t('coins')}</div>`:'',...nw.slice(0,1).map(a=>`<div class="m">${medI(a.med,a.ti)}<b>${esc(a.n.split(' · ')[0])}</b>${esc(TIER[a.ti])}</div>`),`<div><i>🔥</i><b>${n}</b>${n==1?_t('day with something done'):_t('days with something done')}</div>`].join('');
 d.innerHTML=`<div class="ray" aria-hidden="true"></div>${conf(46,l*17+3)}<div class="lvm">${People.svg(selfO(1,{p:'cheer',m:'happy'}))}</div><div class="rib">${_t('LEVEL')} ${l}</div><div class="lvt"><h2 id="lvh">${_t('You have levelled up!')}</h2><p>${_t('{a} XP to level {b}.').replace('{a}',200-S.xp%200).replace('{b}',l+1)}</p><div class="pz">${pz}</div><button type="button" class="go wide" data-a="lvx">${_t('Keep going!')}</button></div>`;
 d.onclose=()=>{d.innerHTML='';res()};d.onkeydown=e=>{if(e.key=='Enter'){e.preventDefault();d.close()}};d.tabIndex=-1;d.showModal();d.focus({preventScroll:true})})}
// Closes a challenge when no steps are left
function settle(g){if(!g||g.done)return;const l=steps(g);if(!l.length){S.g=S.g.filter(x=>x!=g);openG=null;return}
 if(l.every(isDone)){const l0=level(S.xp);g.done=plus(0);g.won=g.x??200;g.wa=share(g.won,atsOf(g),g.sp);S.xp+=g.won;give(g.wa);
 g.co=coin((level(S.xp)-l0)*CO.lvl,1);if(bossPays(g)){g.co+=coin(CO.boss);(S.bw??=[]).push(plus(0))}
 $('wb').innerHTML=svgB(g,true)+`${conf(34,g.won+9)}<h2>${_t('Goal reached!')}</h2><p>${esc(g.t)}</p><div class="wg"><b>+${g.won} ${_t('bonus XP')}</b>${g.co?`<b class="co">+${g.co} 🪙</b>`:''}${Object.entries(g.wa||{}).filter(([id,v])=>v&&barOf(id)).map(([id,v])=>`<b><i style="background:${barOf(id).c}"></i>${esc(barN(barOf(id)))} +${v}</b>`).join('')}</div>${g.learn?`<p class="wl">${_t('Added to what you have learned, in Character.')}</p>`:''}`;winGo=()=>recAsk('g',g.id);$('win').tabIndex=-1;$('win').showModal();$('win').focus({preventScroll:true})}}
const waTxt=wa=>{const t=Object.entries(wa||{}).filter(([id,v])=>v&&barOf(id)).map(([id,v])=>`${esc(barN(barOf(id)))} +${v}`).join(', ');return t?': '+t:''},barsT=o=>atsOf(o).map(id=>esc(barN(barOf(id)))).join(', ');

// --- Views ---
const card=(q,open,where=true,inT)=>{const d=isDone(q),n=q.items.filter(i=>i.d).length,G=goal(q),jl=jtOf(q),day=q.k=='main'?dayName(q.day)+(q.time?' '+q.time:''):q.dl?dlTxt(q):q.k=='daily'?rpTxt(q):'',hot=!d&&(late(q)||q.k=='main'&&q.day==plus(0)||q.dl==plus(0)),
  tx=[day&&(hot?`<em>${esc(day)}</em>`:esc(day)),whoOf(q)?_t('with')+' '+esc(whoOf(q).n):where?esc(P[q.p].n):'',G?esc(G.t):'',q.items.length?d&&q.shop?lsC(q.items.length):`${n} ${_t('of')} ${q.items.length}`:'',d&&q.sby?_t('Done by')+' '+esc(jtN(q.sby,jl)):'',tagsOf(q).filter(t=>t.id!=inT).map(tI).join(' ')].filter(Boolean).join(' · ');
 return`<article class="q ${d?'done':''}"><div class="qh"><button class="tick" data-a="done" data-v="${q.id}" aria-label="${d?_t('Reopen'):_t('Complete')}: ${esc(q.t)}"><i>${I('ok')}</i></button>
 <button class="qt" data-a="${d?'edit':'tsk'}" data-v="${q.id}"><strong>${q.shop?`<i class="lic">${lsI(q)}</i>`:''}${esc(q.t)}</strong>${tx?`<small>${tx}</small>`:''}${!d&&q.how?`<small class="qcm">💬 ${esc(q.how)}</small>`:''}${d&&q.note?`<small class="qcm">${esc(q.note)}</small>`:''}</button>${!d&&(q.hoy||q.fav||jl)?`<span class="qmk">${q.hoy?'☀️':''}${q.fav?'⭐':''}${jl?jtFs(jl,2):''}</span>`:''}</div></article>`};
// --- Tags (S.tg: id, name, icon and the buildings where they were made) work like folders, and one thing can have several.
// HOY (hoy:1) is what you want to do today: it stays until you do it or take it off ---
const TGI=['📁','🧾','🧹','🎄','🔧','🍳','🐾','💊','📚','🎁','🚗','🎨'];
// The paw is nearly black: it gets a light version for the dark mode
const tI=t=>t.i=='🐾'?'<i class="paw">🐾</i>':t.i;
const tagsOf=o=>(o.tg||[]).map(i=>(S.tg||[]).find(t=>t.id==i)).filter(Boolean);
const dueOf=o=>o.dl||(o.k=='main'?o.day:''),isToday=q=>!!(q.hoy||q.k=='daily'&&(!wkly(q)||q.wd.includes(new Date().getDay()))||late(q)||dueOf(q)&&dueOf(q)<=plus(0)),isSoon=o=>{const d=dueOf(o);return!!d&&d>plus(0)&&d<=plus(7)};
const goalsAt=p=>S.g.filter(g=>!g.done&&(steps(g)[0]?.p||'house')==p);
const anyRow=(o,w,inT)=>o.type?gc(o):o.shop&&!isDone(o)?lsRow(o,w):card(o,false,!!w,inT);
let grpO=new Set((()=>{try{return JSON.parse(localStorage.getItem('questby-open'))||[]}catch{return[]}})()),NT=null,tsk=null;const grpS=()=>{try{localStorage.setItem('questby-open',JSON.stringify([...grpO].slice(-80)))}catch{}};
const grp=(k,i,n,l,f)=>{if(!l.length)return'';const on=grpO.has(k);return`<section class="fol"><button type="button" class="folh" data-a="tgop" data-v="${k}" aria-expanded="${on}"><i>${i}</i><span>${esc(n)}</span><small>${l.length}</small>${I('next')}</button>${on?`<div class="folb">${f?f():l.map(o=>anyRow(o,1)).join('')}</div>`:''}</section>`};
// The row of tags of a form: st={tg:[ids],hoy} changes as you tap; cb runs after each change
function tagRow(el,st,cb){const L=S.tg||[];el.className='tgc';el.innerHTML=`<button type="button" data-g="hoy" class="hy" aria-pressed="${!!st.hoy}">☀️ ${_t('TODAY|tag')}</button>`+L.map(t=>`<button type="button" data-g="${t.id}" aria-pressed="${st.tg.includes(t.id)}">${tI(t)} ${esc(t.n)}</button>`).join('')+`<button type="button" data-g="+" class="nw">＋ ${_t('Tag')}</button>`;
 el.onclick=e=>{const b=e.target.closest('[data-g]');if(!b)return;const g=b.dataset.g;if(g=='+')return tagForm('',id=>{if(!st.tg.includes(id))st.tg.push(id);tagRow(el,st,cb);cb?.()});
  if(g=='hoy')st.hoy=st.hoy?0:1;else st.tg=st.tg.includes(g)?st.tg.filter(x=>x!=g):[...st.tg,g];tagRow(el,st,cb);cb?.()}}
const tagSt=o=>{const t=NT;NT=null;return{tg:o?tagsOf(o).map(t=>t.id):t?[t]:[],hoy:o?.hoy?1:0}},TGS={};
function tagForm(id,cb,b){const t=id&&S.tg.find(x=>x.id==id);let ic=t?t.i:TGI[0],X=$('tgd');if(!X){X=document.createElement('dialog');X.id='tgd';X.className='xsh';document.body.append(X)}
 X.innerHTML=`<h2 class="mkh">${t?_t('Edit tag'):_t('New tag')}</h2><form><label>${_t('Name')}<input required maxlength="30" autocomplete="off" value="${esc(t?.n||'')}" placeholder="${_t('For example: Bills')}"></label><fieldset class="pl0"><legend>${_t('Icon')}</legend><div class="lsi">${TGI.map(e=>`<button type="button" data-e="${e}" aria-pressed="${e==ic}">${tI({i:e})}</button>`).join('')}</div></fieldset>${t?`<p class="muted">${_t('If you delete it, what is inside is not lost: it only loses the tag.')}</p>`:''}<div class="xb"><button class="go">${t?_t('Save'):_t('Create tag')}</button>${t?`<button type="button" class="alt red" data-x="del">${_t('Delete tag')}</button>`:''}<button type="button" class="alt" data-x="no">${_t('Cancel')}</button></div></form>`;
 X.onclick=e=>{const i=e.target.closest('[data-e]'),x=e.target.closest('[data-x]')?.dataset.x;if(i){ic=i.dataset.e;X.querySelectorAll('[data-e]').forEach(k=>k.setAttribute('aria-pressed',String(k==i)))}
  if(x)X.close();if(x=='del')act(()=>{S.tg=S.tg.filter(k=>k.id!=id);for(const o of[...S.q,...S.g])if(o.tg)o.tg=o.tg.filter(k=>k!=id)},_t('Tag deleted'))};
 X.querySelector('form').onsubmit=e=>{e.preventDefault();const n=X.querySelector('input').value.trim();if(!n)return;let k=t||(S.tg||[]).find(x=>fold(x.n)==fold(n));if(!k){k={id:uid(),n,i:ic,b:{}};(S.tg??=[]).push(k)}if(t){t.n=n;t.i=ic}if(b){(k.b??={})[b]=1;grpO.add(b+':'+k.id)}save();X.close();draw();cb?.(k.id)};
 if(!X.open)X.showModal()}
// What you can do with a task: opens when you tap it
function tskOpen(id){const q=S.q.find(q=>q.id==id);if(!q)return;if(q.shop)return listaOpen(id);tsk=id;const G=goal(q),jl=jtOf(q),st={tg:tagsOf(q).map(t=>t.id),hoy:q.hoy?1:0},w=q.k=='main'?dayName(q.day)+(q.time?' '+q.time:''):q.k=='daily'?rpTxt(q):_t('No date');
 xOpen(`<div class="lsh"><h2 class="mkh">${esc(q.t)}</h2><span class="tsi"><button type="button" class="ib" data-a="tskf" data-v="${id}" aria-pressed="${!!q.fav}" aria-label="${q.fav?_t('Remove from favourites'):_t('Add to favourites')}">${I('star')}</button><button type="button" class="ib" data-a="tske" data-v="${id}" aria-label="${_t('Edit task')}">${I('pen')}</button></span></div>
 <p class="muted tsw">${[esc(whoOf(q)?_t('with')+' '+whoOf(q).n:P[q.p].n),esc(w),q.dl?esc(dlTxt(q)):'',G?'🏆 '+esc(G.t):''].filter(Boolean).join(' · ')} · <b>+${xpOf(q)} XP</b></p>${q.how?`<p class="tsh">💬 ${esc(q.how)}</p>`:''}<div id="tskt"></div>${G?jl?jtChip('g',G):'':jtChip('t',q)}${jl?.m=='all'&&!G?jtList(jl,q):''}
 ${q.items.length?`<ul class="shl">${q.items.map((i,j)=>`<li class="${i.d?'on':''}"><label><input type="checkbox" data-tj="${j}" ${i.d?'checked':''}><span>${esc(i.t)}</span></label>${i.d&&i.by&&jl?`<span class="jtb" title="${esc(jtN(i.by,jl))}">${jtF(i.by,jl)}</span>`:''}</li>`).join('')}</ul>`:''}
 <div class="xb"><button type="button" class="go" data-a="tskd" data-v="${id}">✓ ${_t('Task done')}</button></div>${focRow(q)}${q.k=='daily'?'':`<div class="ts2"><button type="button" class="alt" data-a="tskm" data-v="${id}">${_t('Tomorrow')}</button><button type="button" class="alt" data-a="tsko" data-v="${id}">${_t('Another day')}</button></div>`}<div class="xb"><button type="button" class="alt" data-a="xclose">${_t('Close')}</button></div>`);
 tagRow($('tskt'),st,()=>{q.tg=st.tg;q.hoy=st.hoy;save();draw()});
 const u=$('xd').querySelector('.shl');if(u)u.onchange=e=>{const j=e.target.dataset.tj;if(j==null)return;q.items[j].d=e.target.checked;delete q.items[j].by;save();draw();tskOpen(id)};$('xd').dataset.v='t:'+id}
const mrow=(a,i,n,c)=>`<button type="button" class="mrow" data-a="xgo" data-v="${a}"><i>${i}</i><span>${n}</span>${c?`<b>${c}</b>`:''}${I('next')}</button>`;
const sect=(h,l,open)=>l.length?`<h3>${h}</h3>`+l.map(q=>card(q,open)).join(''):'';
// Health in pieces, one for each step left
const hp=(n,of)=>`<span class="hp" aria-hidden="true">${[...Array(of)].map((_,i)=>`<i${i<n?'':' class="off"'}></i>`).join('')}</span>`;
// The boss stands on a grass tile under the sky
const tileS='<svg class="tile" viewBox="-100 -40 200 124" aria-hidden="true"><path class="s" d="M-100 0L0 58L100 0V14L0 72L-100 14z"/><path class="t" d="M-100 0L0-58L100 0L0 58z"/><path d="M-60 6l8 4.6M30-20l8 4.6M50 18l8 4.6M-20 30l8 4.6" stroke="#fff5" stroke-width="3" stroke-linecap="round"/></svg>';
const arena=(g,l,n)=>{const nx=l.find(q=>!isDone(q)&&!locked(q));return`<div class="arena boss"><i class="cl"></i><i class="cl"></i><div class="stage">${tileS}${svgB(g,g.done)}</div><span class="chip">${barsT(g)?barsT(g)+' · ':''}${l.length} ${l.length==1?_t('step'):_t('steps')}</span><h2>${esc(g.t)}</h2>${hp(l.length-n,l.length)}<p class="hpt"><span>${g.done?_t('Reached|goal'):`${_t('Health:')} ${l.length-n} ${_t('of')} ${l.length}`}</span>${nx&&!g.done?`<span>${_t('Now:')} ${esc(nx.t)}</span>`:''}</p></div>`};
const gc=g=>{const l=steps(g),n=l.filter(isDone).length,nx=l.find(q=>!isDone(q)&&!locked(q)),b=g.type=='boss';
 return`<button class="bc ${g.type}" data-a="goal" data-v="${g.id}">${b?`<span class="pic">${svgB(g,g.done,1)}</span>`:svgH(level(S.xp))}<span><strong>${esc(g.t)}</strong><small>${g.done?(b?_t('Reached|goal'):_t('Mastered')):(_t('Now:')+' ')+esc(nx?nx.t:'')}</small>${g.dl&&!g.done?`<small class="${atT(g.dl,g.dlt,'23:59')<Date.now()?'lt':''}">${dlTxt(g)}</small>`:''}${b?hp(l.length-n,l.length):`<span class="bar"><i style="width:${n/(l.length||1)*100}%"></i></span>`}<small style="margin:5px 0 0">${b?`${_t('Health')} ${l.length-n} ${_t('of')} ${l.length}`:`${n} ${_t('of')} ${l.length} ${_t('done')}`}</small></span>${!g.done&&(g.hoy||g.fav||jtOf(g))?`<span class="qmk">${g.hoy?'☀️':''}${g.fav?'⭐':''}${jtOf(g)?jtFs(jtOf(g),2):''}</span>`:''}</button>`};
// The tree places each step by how many previous steps it needs
function goalTree(g){const l=steps(g),jl=jtOf(g),dp={},dep=q=>{if(q.id in dp)return dp[q.id];dp[q.id]=0;const a=(q.after||[]).map(i=>l.find(x=>x.id==i)).filter(Boolean);return dp[q.id]=a.length?1+Math.max(...a.map(dep)):0},R=[];l.forEach(q=>(R[dep(q)]??=[]).push(q));
 const pos={};R.forEach((r,y)=>r.forEach((q,x)=>pos[q.id]=[(x+.5)/r.length*100,(y+.5)/R.length*100]));
 const ln=l.flatMap(q=>(q.after||[]).filter(i=>pos[i]).map(i=>{const[a,b]=pos[i],[c,d]=pos[q.id],m=(b+d)/2;return`<path d="M${a} ${b}C${a} ${m} ${c} ${m} ${c} ${d}" fill="none" stroke="${isDone(l.find(x=>x.id==i))?'var(--k)':'var(--line)'}" stroke-width="4" vector-effect="non-scaling-stroke"/>`})).join('');
 return`<div class="tree ${g.type}"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${ln}</svg>${R.map(r=>`<div class="tr">${r.map(q=>`<div><button class="nd ${isDone(q)?'ok':locked(q)?'lock':''} ${q.fin?'fin':''}" data-a="node" data-v="${q.id}" aria-label="${esc(q.t)}, ${isDone(q)?_t('done|step'):locked(q)?_t('locked'):_t('available')}">${esc(q.t)}</button>${jl&&q.sby&&isDone(q)?`<span class="jtb" title="${esc(jtN(q.sby,jl))}">${jtF(q.sby,jl)}</span>`:''}</div>`).join('')}</div>`).join('')}</div>`}
const way=p=>P[p].a?`<a class="alt" target="_blank" rel="noopener" href="https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(P[p].a)}">${_t('Real-world directions')}</a>`:'';
// --- Search and filters for the Quests list ---
let FQ={s:'',w:'',p:'',a:'',k:'',x:'',g:''},qSrch=false;
const FW={today:_t('Today'),late:_t('Overdue'),week:_t('This week'),none:_t('No date'),rep:_t('Repeats')},FK={boss:_t('Goal steps'),learn:_t('Learning'),list:_t('With a list')},
 FX={1:_t('Easy'),2:_t('Normal'),3:_t('Hard'),4:_t('Epic')},dif=q=>{const x=xpOf(q);return x<=30?1:x<=60?2:x<=120?3:4},
 fOn=()=>'wpakxg'.split('').filter(k=>FQ[k]).length,fold=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
function fMatch(q){const s=fold(FQ.s.trim()),G=goal(q),w=FQ.w,inW=d=>d&&d>=plus(0)&&d<=plus(6);
 if(s&&!fold([q.t,q.how||'',...q.items.map(i=>i.t),P[q.p]?.n||'',whoOf(q)?.n||'',G?.t||'',...tagsOf(q).map(t=>t.n)].join(' ')).includes(s))return false;
 if(w=='today'&&q.day!=plus(0)&&q.dl!=plus(0)||w=='late'&&!late(q)||w=='week'&&!inW(q.day)&&!inW(q.dl)||w=='none'&&(q.k!='side'||q.dl)||w=='rep'&&q.k!='daily')return false;
 if(FQ.p&&(FQ.p[0]=='p'?q.who!=FQ.p.slice(2):q.p!=FQ.p.slice(2)))return false;
 if(FQ.g&&!(q.tg||[]).includes(FQ.g))return false;
 if(FQ.a&&!atsOf(barSrc(q)).includes(FQ.a))return false;
 if(FQ.k=='boss'&&G?.type!='boss'||FQ.k=='learn'&&!(q.learn||G?.learn)||FQ.k=='list'&&!q.items.length)return false;
 return!FQ.x||dif(q)==+FQ.x}
// Planned for a day that has passed: these can move to today. A deadline does not move
const moved=q=>q.k=='main'&&!q.dl&&q.day<plus(0)&&!isDone(q);
function qres(){if(FQ.s.trim()||fOn()){const l=S.q.filter(q=>!isDone(q)&&!locked(q)&&fMatch(q)).sort(ordF),f1=fold(FQ.s.trim()),gl='wpakx'.split('').some(k=>FQ[k])?[]:S.g.filter(g=>!g.done&&(!FQ.g||(g.tg||[]).includes(FQ.g))&&(!f1||fold([g.t,...tagsOf(g).map(t=>t.n)].join(' ')).includes(f1)));
  return`<p class="muted" role="status">${l.length+gl.length==1?_t('1 result'):l.length+gl.length+' '+_t('results')}</p>${gl.map(gc).join('')+l.map(q=>anyRow(q,1)).join('')||`<p class="muted">${_t('Nothing matches. Try other words or filters.')}</p>`}`+(fOn()?`<div class="row"><button class="alt" data-a="qfc">${_t('Clear filters')}</button></div>`:'')}
 // Today first (what you marked, what is due, what is late), your favourites, then the dates of the next 7 days; the rest is folded
 const o=S.q.filter(q=>!q.shop&&!isDone(q)&&!locked(q)).sort(ord),G=S.g.filter(g=>g.type=='boss'&&!g.done),L=lists(),gT=g=>g.hoy||g.dl&&g.dl<=plus(0),
  T=[...o.filter(isToday),...L.filter(q=>q.hoy),...G.filter(gT)],N=[...o.filter(q=>!isToday(q)&&isSoon(q)),...G.filter(g=>!gT(g)&&isSoon(g))].sort((a,b)=>dueOf(a).localeCompare(dueOf(b))),R=o.filter(q=>!isToday(q)&&!isSoon(q)).sort(ordF),
  d=[...S.g.filter(g=>g.type=='boss'&&g.done),...S.q.filter(q=>isDone(q)&&!q.g)],fv=[...S.g.filter(g=>g.fav&&!g.done),...S.q.filter(q=>q.fav&&!isDone(q)&&!locked(q)).sort(ord)],od=o.filter(moved);
 return`<div class="tdh"><h3>☀️ ${_t('TODAY|tag')}</h3>${od.length>1?`<button type="button" class="alt" data-a="late2">${_t('Move {n} late ones to today').replace('{n}',od.length)}</button>`:''}</div>${T.map(x=>anyRow(x,1)).join('')||(o.length||G.length||L.length?`<p class="muted">${_t('Nothing for today. Tap a task and mark it with ☀️ TODAY.')}</p>`:emp('🌱',_t('Nothing to do yet'),_t('Write down the first thing you have to do. It will wait for you in your town.'),'new',_t('Create a task')))}`+(fv.length?`<div class="fols">${grp('fav','⭐',_t('Favourites'),fv)}</div>`:'')+(N.length?`<h3>${_t('Next 7 days')}</h3>`+N.map(x=>anyRow(x,1)).join(''):'')+'<div class="fols">'
  +grp('later','📆',_t('Later on'),R.filter(dueOf))+grp('none','🌙',_t('No date'),R.filter(q=>q.k=='side'&&!q.dl&&!q.g))+grp('rep','🔁',_t('Repeating'),R.filter(q=>q.k=='daily'))+grp('lists','📋',_t('Lists'),L)+grp('goals','🏆',_t('Goals'),G)+grp('done','✅',_t('Completed'),d)+'</div>'}
// Completed quests stay hidden until you ask for them; the app's own missions have their own page
let qView='mine';
const qvs=()=>`<div class="ftb qvs" role="tablist">${[['mine',_t('My tasks')],['app',_t('Challenges|season')+(claimN()?` <i class="nun pz" aria-label="${claimN()} ${_t('to collect')}">${claimN()}</i>`:'')],['dia','📖 '+_t('Diary')]].map(([k,n])=>`<button type="button" role="tab" data-a="qv" data-v="${k}" aria-selected="${(tab=='cal'?'mine':qView)==k}">${n}</button>`).join('')}</div>`;
function qfDraw(){const o=S.q.filter(q=>!isDone(q)&&!locked(q)),ch=(k,v,n)=>`<button type="button" data-a="qfs" data-v="${k}:${v}" aria-pressed="${FQ[k]==v}">${esc(n)}</button>`,fg=(h,l)=>l.length?`<h3>${h}</h3><div class="cho qfc">${l.join('')}</div>`:'',
 pl=ids.filter(i=>o.some(q=>q.p==i&&!q.who)).map(i=>ch('p','b:'+i,P[i].n)),pp=S.pp.filter(x=>o.some(q=>q.who==x.id)).map(x=>ch('p','p:'+x.id,x.n));
 xOpen(`<h2 class="mkh">${_t('Filters')}</h2>`+fg(_t('When'),Object.entries(FW).map(([v,n])=>ch('w',v,n)))+fg(_t('Tags'),(S.tg||[]).map(t=>ch('g',t.id,t.i+' '+t.n)))+fg(_t('Place or person'),[...pl,...pp])+fg(_t('Attribute it raises'),S.bars.map(b=>ch('a',b.id,barN(b))))+fg(_t('Type'),Object.entries(FK).map(([v,n])=>ch('k',v,n)))+fg(_t('Difficulty'),Object.entries(FX).map(([v,n])=>ch('x',v,n)))
  +`<div class="top qfb"><button type="button" class="alt" data-a="qfc">${_t('Clear')}</button><button type="button" class="go" data-a="xclose">${_t('See tasks')}</button></div>`)}
// Tasks can be seen as a list or as a calendar: the same header in both, with a switch
const cap1=s=>s?s[0].toUpperCase()+s.slice(1):s;
const thd=cal=>`<div class="thd"><h2>${cal?_t('Calendar|tasks'):_t('Tasks')}</h2>${cal?'':`<button class="ib" data-a="qsh" aria-expanded="${!!(qSrch||FQ.s||fOn())}" aria-label="${_t('Search tasks')}">${I('search')}</button>`}<div class="vsw" role="group" aria-label="${_t('View|tasks')}">${[['list',_t('List'),'list'],['cal',_t('Calendar|tasks'),'cal']].map(([k,n,i])=>`<button type="button" data-a="tab" data-v="${k}" aria-pressed="${(cal?'cal':'list')==k}" aria-label="${n}" title="${n}">${I(i)}</button>`).join('')}</div></div>`;
const V={
goal(){const g=S.g.find(g=>g.id==openG),l=steps(g),n=l.filter(isDone).length,b=g.type=='boss';
 return`<div class="top gtop"><button class="ib" data-a="back" aria-label="${_t('Back|return')}" title="${_t('Back|return')}">${I('prev')}</button><div class="gacts">${g.done?'':`<button class="ib hyb" data-a="hoy" data-v="g:${g.id}" aria-pressed="${!!g.hoy}" aria-label="${_t('Mark for today')}" title="${_t('TODAY|tag')}">☀️</button><button class="ib fav" data-a="fav" data-v="g:${g.id}" aria-pressed="${!!g.fav}" aria-label="${g.fav?_t('Favourite'):_t('Add to favourites')}" title="${g.fav?_t('Favourite'):_t('Add to favourites')}">${I('star')}</button>`}<button class="ib" data-a="gedit" data-v="${g.id}" aria-label="${_t('Edit steps')}" title="${_t('Edit steps')}">${I('pen')}</button><button class="ib red" data-a="delgoal" data-v="${g.id}" aria-label="${_t('Delete')}" title="${_t('Delete')}">${I('x')}</button></div></div>${b?arena(g,l,n):`<div class="arena skill">${svgH(level(S.xp))}<h2>${esc(g.t)}</h2><p>${CAT[g.cat]}. ${g.done?_t('Mastered'):`${n} ${_t('of')} ${l.length} ${_t('done')}`}</p><div class="bar"><i style="width:${n/(l.length||1)*100}%"></i></div></div>`}${jtChip('g',g)}${jtOf(g)?.m=='all'?jtList(jtOf(g),g):''}${g.w?`<p class="warn">${esc(g.w)}</p>`:''}${goalTree(g)}${goalRec(g)}`},
map(){const p=sel||S.at,fk=S.pp.filter(x=>x.b==p),gs=goalsAt(p),ts=at(p).filter(q=>!gs.includes(goal(q))),L=lists(p),all=[...ts,...L,...gs],has=t=>all.filter(o=>o.tg?.includes(t.id)),n=[ts.length&&mis(ts.length),gs.length&&gs.length+' '+(gs.length==1?_t('goal|one'):_t('goals|many')),L.length&&lsN(L.length)].filter(Boolean).join(' · ');
 return`<div class="bph"><h2>${esc(P[p].n)}</h2>${visit?'':`<button class="ib" data-a="pstb" data-v="b:${p}" style="margin-left:auto" aria-label="${_t('Notes|post')}" title="${_t('Notes|post')}">${I('note')}</button>`}<button class="ib" data-a="bmenu" data-v="${p}"${visit?' style="margin-left:auto"':''} aria-label="${_t('More options')}">⋯</button><button class="ib cls" data-a="hide" aria-label="${_t('Close')}">${I('x')}</button></div><div class="bpn"><span class="muted">${n||_t('Nothing pending')}${walking&&p!=S.at?' · '+_t('On the way'):''}</span>${visit?'':gwBtn(p)}</div>`
 +(fk.length?`<div class="folk">${fk.map(x=>`<button data-a="who" data-v="${x.id}">${svgP(x)}${esc(x.n)}${pstM('p:'+x.id)}</button>`).join('')}</div>`:'')+pstRow(p)
 +all.filter(o=>!tagsOf(o).length).map(o=>anyRow(o)).join('')+'<div class="fols">'
 +(S.tg||[]).filter(t=>t.b?.[p]||has(t).length).map(t=>{const l=has(t),k=p+':'+t.id,on=grpO.has(k);return`<section class="fol"><button type="button" class="folh" data-a="tgop" data-v="${k}" aria-expanded="${on}"><i>${tI(t)}</i><span>${esc(t.n)}</span>${l.some(o=>o.hoy||!o.type&&!o.shop&&o.k=='main'&&o.day<=plus(0)||o.dl&&o.dl<=plus(0))?'<em></em>':''}<small>${l.length}</small>${I('next')}</button>${on?`<div class="folb">${l.map(o=>anyRow(o,0,t.id)).join('')}<div class="folx"><button type="button" data-a="tgadd" data-v="${t.id}">＋ ${_t('Add here')}</button><button type="button" data-a="tgedit" data-v="${t.id}">${_t('Edit tag')}</button></div></div>`:''}</section>`}).join('')
 +`<button type="button" class="fnew" data-a="tgnew" data-v="${p}">＋ ${_t('New tag')}</button></div><button class="go wide" data-a="addm">${I('plus')}${_t('Create at')} ${esc(P[p].n)}</button>`},
who(){const x=S.pp.find(p=>p.id==openP),l=S.q.filter(q=>q.who==x.id&&!isDone(q)&&!locked(q)).sort(ord);
 return`<div class="gtop"><button type="button" class="ib" data-a="cancel" aria-label="${_t('Back|return')}" title="${_t('Back|return')}">${I('prev')}</button><div class="gacts"><button type="button" class="ib" data-a="editp" data-v="${x.id}" aria-label="${_t('Edit person')}" title="${_t('Edit person')}">${I('pen')}</button></div></div><div class="who">${svgP(x)}<div><h2>${esc(x.n)}</h2><p class="muted">${x.r?esc(x.r)+'. ':''}${_t('Lives in')} ${esc(P[x.b].n)}.${bdOk(x.bd)?`<br>🎂 ${new Date(2000,x.bd.m-1,x.bd.d).toLocaleDateString(LOC,{day:'numeric',month:'long'})}${ageIn(x,new Date().getFullYear())?' · '+ageIn(x,new Date().getFullYear())+' '+_t('years old this year'):''}`:''}</p>${lkPill(x)}</div></div><div class="ftb qvs" role="tablist">${[['p',_t('Pending')],['n',_t('Notes|post')+(x.nt?.length?' · '+x.nt.length:'')],['m',_t('Memories')+(recOfP(x.id).length?' · '+recOfP(x.id).length:'')]].map(([k,n])=>`<button type="button" role="tab" data-a="ptab" data-v="${k}" aria-selected="${pTab==k}">${n}</button>`).join('')}</div>${pTab=='n'?pstBoard('p:'+x.id):pTab=='m'?recGrid(recOfP(x.id),x.n):l.length?l.map(q=>card(q,true,false)).join(''):`<p class="muted" style="margin-top:14px">${_t('You have nothing pending with')} ${esc(x.n)}.</p>`}${pTab=='n'?'':`<div class="row"><button class="go" data-a="new">${_t('New task with')} ${esc(x.n)}</button></div>`}`},
zone(){const z=sel,l=ids.filter(i=>P[i].z==z);return`<div class="top"><div><h2>${_t('Going to:')} ${z}</h2><p class="muted">${mis(l.flatMap(at).length)} ${_t('in this area. Choose the first stop.')}</p></div><button class="alt" data-a="cancel">${_t('Back|return')}</button></div>`+l.filter(i=>at(i).length).map(i=>`<div class="top"><h3>${esc(P[i].n)}</h3><button class="alt" data-a="pick" data-v="${i}">${_t('See route')}</button></div>${at(i).map(q=>card(q,false,false)).join('')}`).join('')},
list(){
 if(qView=='app')return`${qvs()}${claimN()>1?`<button type="button" class="go wide gold" data-a="clall">🎁 ${_t('Collect everything')} (${claimN()})</button>`:''}${dmCard()}${inSea()?smBox():''}`;
 if(qView=='dia')return qvs()+diaView();
 const sr=qSrch||FQ.s||fOn();
 return`${qvs()}${thd()}${sr?`<div class="fsel"><label class="msr">${I('search')}<input id="qs" type="search" autocomplete="off" placeholder="${_t('Search…')}" aria-label="${_t('Search tasks')}" value="${esc(FQ.s)}"></label><button class="alt" data-a="qf" aria-haspopup="dialog">${I('filter')}${fOn()?_t('Filters')+' · '+fOn():_t('All|filter')}</button></div>`:''}<div id="qres">${qres()}</div>`},
cal(){const b=toD(day),mon=-((b.getDay()+6)%7),w=[...Array(7)].map((_,i)=>plus(mon+i,b)),on=d=>S.q.filter(q=>q.k=='main'&&q.day==d||q.dl==d||wkly(q)&&q.wd.includes(toD(d).getDay())).sort(ord),l=on(day);
 return`${qvs()}${thd(1)}<div class="wkh"><button type="button" class="ib" data-a="day" data-v="${plus(-7,b)}" aria-label="${_t('Previous week')}">${I('prev')}</button><b>${cap1(b.toLocaleDateString(LOC,{month:'long',year:'numeric'}))}</b><button type="button" class="ib" data-a="day" data-v="${plus(7,b)}" aria-label="${_t('Next week')}">${I('next')}</button></div>
 <div class="week">${w.map(d=>`<button data-a="day" data-v="${d}" aria-pressed="${d==day}" aria-label="${dayName(d)}, ${mis(on(d).length)}">${(ES?'LMXJVSD':'MTWTFSS')[(toD(d).getDay()+6)%7]}<b>${toD(d).getDate()}</b><u>${on(d).slice(0,3).map(()=>'<i></i>').join('')}</u></button>`).join('')}</div>
 <h3>${dayName(day)}</h3>${l.length?l.map(q=>card(q,true)).join(''):('<p class="muted">'+_t('Nothing scheduled this day. A good time for a task with no date.')+'</p>')}${day==plus(0)?sect(_t('Overdue'),S.q.filter(q=>late(q)&&!l.includes(q)).sort(ord)):''}
 <div class="row"><label class="alt" for="ics">${I('cal')}${_t('Import calendar (.ics)')}</label><input type="file" id="ics" accept=".ics,text/calendar" hidden></div><p class="muted" style="margin-top:8px">${_t('Google Calendar, Apple and Outlook export this format.')}</p>`},
hero(){if(hset)return setsV();const L=level(S.xp);
 return`<div class="hc"><div class="hst"><i class="gr"></i>${svgH(L,{p:'wave',m:'happy'})}${S.pet?`<button type="button" class="spet" data-a="pat" aria-label="${_t('Pet your pet')}">${People.svg(petO())}</button>`:''}</div><div class="hin"><h2>${esc(selfN())}</h2><p>${_t('Level')} ${L} · ${200-S.xp%200} ${_t('XP to level up')}</p><div class="bar"><i style="width:${S.xp%200/2}%"></i></div><button class="go wbt" data-a="collo">${I('hang')}${_t('Wardrobe')}</button></div></div>
 <div class="hbs"><button class="alt" data-a="self">${I('pen')}${_t('Character')}</button><button class="alt" data-a="av"><i class="avm">${svgA()}</i>${_t('Avatar')}</button><button class="alt" data-a="sett">${I('sets')}${_t('Settings')}</button></div>
 <div class="htb" role="tablist" aria-label="${_t('Character')}">${[['p',_t('Progress')],['m',_t('Medals')],['h',_t('History')]].map(([k,n])=>`<button type="button" role="tab" data-a="ht" data-v="${k}" aria-selected="${hT==k}">${n}</button>`).join('')}</div>${hT=='m'?hMed():hT=='h'?hHis():hPro()}`}};
// The three tabs of Character
let hT='p';
const hPro=()=>{const K=S.g.filter(g=>g.learn&&!g.done);return`<div class="chips fl"><div><b>${S.xp}</b>${_t('total XP')}</div><div><b>${beat()}</b>${beat()==1?_t('goal reached'):_t('goals reached')}</div><div><b>${total()}</b>${total()==1?_t('task done'):_t('tasks done')}</div><div><b>${nDays()}</b>${_t('days with something done')}</div></div>
 <div class="hh"><h3>${_t('Attributes')}</h3><button class="alt" data-a="bars">${I('pen')}${_t('Edit')}</button></div>${S.bars.map(b=>{const x=S.st[b.id]||0;return`<div class="pl" style="--bc:${b.c}"><span>${esc(barN(b))}</span><div class="bar"><i style="width:${x%100}%"></i></div><b>${_t('Lv')} ${(x/100|0)+1}</b></div>`}).join('')||`<p class="muted">${_t('You have no attributes. Add one with Edit.')}</p>`}
 <h3>${_t('Learning now')}</h3>${K.length?K.map(gc).join(''):`<p class="muted">${_t('Choose something you want to learn and unlock it step by step.')}</p>`}<div class="row"><button class="alt" data-a="newlearn">${_t('Learn something new')}</button></div>
 <h3>${_t('Your places')}</h3><p class="muted" style="margin-bottom:8px">${_t('Every 5 tasks in a place earn you a star and make it prettier.')}</p>${ids.map(i=>{const c=S.cnt[i]||0;return`<button type="button" class="pl" data-a="grow" data-v="${i}"><span>${esc(P[i].n)}</span><div class="bar"><i style="width:${c%5*20}%"></i></div><b>${c/5|0} ★</b></button>`}).join('')}`};
const shyN=n=>esc(n).replace('Neighbourhood','Neighbour&shy;hood').replace('Cazaobjetivos','Caza&shy;objetivos');
const hMed=()=>{const T=MED.map(medTier),n=T.filter(Boolean).length;return`<p class="muted mdn">${_t('{a} of {b} started. Tap one to see what is next.').replace('{a}',n).replace('{b}',MED.length)}</p><div class="mdg">${MED.map((M,i)=>`<button type="button" class="${T[i]?'':'no'}" data-a="med" data-v="${M[0]}">${medI(M[0],T[i]-1)}<b>${shyN(M[1])}</b><small>${T[i]?TIER[T[i]-1]:_t('Not yet')}</small></button>`).join('')}</div>`};
// --- Your week: what you did in the last whole week. S.wk is the Monday of the last week collected and S.wkS the one that opened by itself ---
const WKC=20,monOf=(k=plus(0))=>{const d=toD(k);return plus(-((d.getDay()+6)%7),d)},wkLast=()=>plus(-7,toD(monOf())),dhAt=k=>S.dh?.[k]||S.q.filter(q=>q.k!='daily'&&q.done==k).map(q=>({t:q.t,x:q.won||0,a:q.wa}));
function wkData(m){const D=[...Array(7)].map((_,i)=>dhAt(plus(i,toD(m)))),n=D.map(l=>l.length),at={};let xp=0;for(const e of D.flat()){xp+=e.x||0;for(const[k,v]of Object.entries(e.a||{}))if(barOf(k))at[k]=(at[k]||0)+v}
 const best=Math.max(...n);return{n,xp,best,bi:n.indexOf(best),tot:n.reduce((a,b)=>a+b,0),days:n.filter(Boolean).length,top:Object.entries(at).sort((a,b)=>b[1]-a[1])[0]}}
const wkDue=()=>{const m=wkLast();return S.wk!==m&&wkData(m).tot>0};
function weekOpen(){const m=wkLast(),w=wkData(m),b=wkData(plus(-7,toD(m))).tot,due=wkDue(),L=LOC,a=toD(m),z=toD(plus(6,a)),mo={month:'long'},d1=a.getMonth()==z.getMonth()?a.getDate():a.toLocaleDateString(L,{day:'numeric',...mo}),d2=z.toLocaleDateString(L,{day:'numeric',...mo}),dn=toD(plus(w.bi,a)).toLocaleDateString(L,{weekday:'long'}),n=w.tot-b,T=w.top&&barOf(w.top[0]);
 xOpen(w.tot?`<div class="wko"><h2>${_t('Your week')}</h2><p class="muted">${_t('{a} to {b}').replace('{a}',d1).replace('{b}',d2)}</p>
 <div class="w7" role="img" aria-label="${w.n.map((x,i)=>toD(plus(i,a)).toLocaleDateString(L,{weekday:'long'})+' '+x).join(', ')}">${w.n.map((x,i)=>`<div><u>${x||''}</u><i class="${x&&x==w.best?'b':x?'':'z'}" style="--h:${x?Math.max(14,Math.round(x/w.best*100)):5}%;--d:${i*60}ms"></i><small>${WDN()[i]}</small></div>`).join('')}</div>
 <div class="k3"><div><b>${w.tot}</b>${w.tot==1?_t('task done'):_t('tasks done')}</div><div><b>${_t('{n} of 7').replace('{n}',w.days)}</b>${_t('days with something')}</div><div>${T?`<b>+${w.top[1]}</b>${_t('{a}, what grew most').replace('{a}',esc(barN(T)))}`:`<b>+${w.xp}</b>${_t('XP earned')}`}</div></div>
 <div class="wkb"><div>${People.svg(selfO(1,{p:'cheer',m:'happy'}))}</div><p><b>${_t('Your best day: {d}').replace('{d}',esc(dn))}</b><span>${!b?_t('Every day counts.'):n>1?_t('{n} tasks more than the week before.').replace('{n}',n):n==1?_t('1 task more than the week before.'):n?_t('The week before you did {n}.').replace('{n}',b):_t('The same as the week before.')}</span></p></div>
 <div class="xb">${due?`<button class="go" data-a="wkget">${_t('Collect')} +${WKC} 🪙</button>`:`<button class="alt" data-a="xclose">${_t('Close')}</button>`}</div></div>`
 :`<div class="wko">${emp('📊',_t('Your week'),_t('On Mondays you will see here what you did the week before.'))}<div class="xb"><button class="alt" data-a="xclose">${_t('Close')}</button></div></div>`)}
// Opens by itself the first time you come in a new week, never over another window. The first time ever it only takes note, so it does not surprise anyone in the middle of a week
let wkT=0;function wkTry(){clearTimeout(wkT);if(visit||!S.tu||!S.self?.n)return;const m=wkLast();if(S.wkS==m)return;if($('spl')||document.hidden||document.querySelector('dialog[open]')){wkT=setTimeout(wkTry,1500);return}
 const first=!S.wkS;S.wkS=m;save();if(!first&&wkDue())weekOpen()}
document.addEventListener('visibilitychange',()=>{if(!document.hidden)wkT=setTimeout(wkTry,1200)});
const hHis=()=>{const W=learned(),dt=d=>toD(d).toLocaleDateString(LOC,{day:'numeric',month:'short',year:'numeric'});return`${calBox()}<button type="button" class="wkr" data-a="week"><i>📊</i><span><b>${_t('Your week')}</b><small>${wkDue()?_t('You have +{n} 🪙 to collect').replace('{n}',WKC):_t('What you did last week')}</small></span>${wkDue()?'<em>1</em>':''}${I('next')}</button>
 <h3>${_t('What I have learned')}</h3>${W.length?`<div class="lrn">${W.map(w=>{const tg=`button type="button" data-a="mem" data-v="${w.g?'g:'+w.g.id:'q:'+w.q.id}"`,c=barOf(atsOf(w.q)[0])?.c;return`<${tg} class="li"><span class="lp">${skIc(w.g||w.q)||(w.g?svgB(w.g,true,1):`<i class="md"${c?` style="background:${c}"`:''}>${esc(([...w.t.trim()][0]||'★').toUpperCase())}</i>`)}</span><strong>${esc(w.t)}</strong><small>${dt(w.d)}</small></button>`}).join('')}</div>`:`<p class="muted">${_t('When you finish a goal or task marked “It’s something I’m learning”, it appears here.')}</p>`}
 <div class="row"><button class="alt" data-a="qv" data-v="dia">📖 ${_t('Open the diary')}</button></div>`};
// One medal: its five levels, how far you are and what comes next
function medOpen(id){const M=MED.find(m=>m[0]==id);if(!M)return;const[,n,d,v,f]=M,t=medTier(M),x=f(),nx=v[t];
 xOpen(`<div class="mds">${medI(id,t-1,'xl')}<h2>${n}</h2><p class="muted">${d}</p><div class="mdt">${v.map((m,i)=>`<div class="${i<t?'ok':''}">${medI(id,i<t?i:-1)}<b>${m}</b><small>${TIER[i]}</small></div>`).join('')}</div>${nx!=null?`<div class="bar"><i style="width:${Math.min(x,nx)/nx*100}%"></i></div><p><b>${Math.min(x,nx)} ${_t('of')} ${nx}</b> · ${_t('next:')} ${TIER[t]} · +${CO.medal} 🪙</p>`:`<p><b>${_t('Highest level!')}</b></p>`}<div class="xb"><button class="go" data-a="xclose">${_t('Close')}</button></div></div>`)}
// Settings: a list where each row says how it is set, and its own page behind it
const setRows=()=>{const u=me1(),m=morn(),b=S.bd,l=bkMine()[0]?.[0],on=canN()&&Notification.permission=='granted'&&getL(PK);return[[
 ['acc','👤',_t('Account'),u?u.email||_t('Signed in|state'):_t('No account')],['ntf','🔔',_t('Notices'),m.on?_t('Summary')+' '+m.h:on?_t('On|state'):_t('Off|state')],['lang','🌍',_t('Language'),I18n.lang.startsWith('es')?'Español':'English']],[
 ['look','🎨',_t('Appearance'),APP[S.ap]],['town','🏘️',_t('Town and weather'),S.wx?.on===0?_t('No weather'):S.wx?.city?.n||_t('No city')],['bd','🎂',_t('Your birthday'),b?`${b.d} ${toD(`2000-${String(b.m).padStart(2,'0')}-01`).toLocaleDateString(LOC,{month:'short'})}`:_t('Not set')]],[
 ['pho','📷',_t('My photos|settings'),Media.on()?_t('In your Drive'):_t('On this phone')],['bk','💾',_t('Backups'),l?_t('Last one:')+' '+dayName(l.d).toLowerCase():_t('None yet')]],[
 ['sug','💡',_t('Send a suggestion'),''],['tut','🎓',_t('Replay the tutorial'),''],...(maker()?[['mk','🔧',_t('Maker'),'+1000 🪙']]:[])]]};
const no1=h=>h.replace(/^\s*<h3>.*?<\/h3>/,''),setP={
 acc:()=>no1(acct()),lang:()=>no1(langs()),pho:()=>no1(photoBox()),sug:()=>no1(suggBox()),
 ntf:()=>no1(ntfBox())+`<h3>${_t('What you want to hear')}</h3><label class="lrc"><input type="checkbox" id="moon" ${morn().on?'checked':''}><span><b>${_t('Morning summary')}</b><small>${_t('A reminder with your tasks and goals of the day.')}</small></span></label>${morn().on?`<label class="moh">${_t('At')} <input type="time" id="moh" value="${morn().h}"></label>`:''}<label class="lrc"><input type="checkbox" id="nwon" ${S.nw?.off===1?'':'checked'}><span><b>${_t('News notices')}</b><small>${_t('A number on the ☰ button and a short notice when something new arrives.')}</small></span></label>`,
 look:()=>no1(apSet())+`<h3>${_t('Design')}</h3><button type="button" class="lkc" data-a="ui">${Worlds.svg({...wxLook(),house:S.be||'iso'},isDark(),'300 560 640 300')}<span><b>${Worlds.MUN[S.ui.f][0]}</b><small>${_t('Change the map world, font, colours and buttons.')}</small></span>${I('next')}</button>`,
 town:()=>`${no1(wxBox())}<h3>${_t('Moving around the town')}</h3><div class="seg3">${[['walk','🚶 '+_t('Walk')],['tp','✨ '+_t('Teleport')]].map(([k,n])=>`<button type="button" aria-pressed="${(S.mv||'walk')==k}" data-a="mvset" data-v="${k}">${n}</button>`).join('')}</div><h3>${_t('Map size')}</h3><p class="muted">${_t('A smaller map runs better on slow phones.')}</p><div class="cho">${Worlds.SZ.map((r,i)=>`<button type="button" data-a="msz" data-v="${r}" aria-pressed="${r==Worlds.SR}">${[_t('Small'),_t('Medium size'),_t('Large')][i]} <small>${r*C} ${_t('plots')}</small></button>`).join('')}</div>`,
 bd:()=>`<p class="muted">${_t('It shows in your calendar.')}</p>${bdIn('s',S.bd)}`,
 bk:()=>`<p class="muted">${_t('Every day this browser keeps a copy of your game as it was when the day began, the last 7. Go back to one if something went wrong.')}</p><div class="row">${bkMine().filter(([c])=>!c.w).map(([c,i])=>`<button class="alt" data-a="bkback" data-v="${i}">${dayName(c.d)}</button>`).join('')||`<span class="muted">${_t('No copies yet.')}</span>`}</div>${bkMine().some(([c])=>c.w)?`<h3>${_t('Before a big change')}</h3><div class="kp">${bkMine().filter(([c])=>c.w).map(([c,i])=>`<button class="alt" data-a="bkback" data-v="${i}"><b>${BKW()[c.w]||''}</b><span>${dayName(c.d)}${c.at?', '+new Date(c.at).toLocaleTimeString(LOC,{hour:'2-digit',minute:'2-digit'}):''} · ${_t('Level')} ${level(jp(c.s)?.xp||0)}</span></button>`).join('')}</div>`:''}${cpRow()}<h3>${_t('In a file')}</h3><p class="muted">${_t('Save a copy of your game in a file, to keep it safe or take it to another phone.')}</p><div class="row"><button class="alt" data-a="bkup">${_t('Save a copy')}</button><label class="alt" for="bkf">${_t('Load a copy')}</label><input type="file" id="bkf" accept=".json,application/json" hidden></div><h3>${_t('Start again')}</h3>${S.ex?`<p class="muted">${_t('You are seeing sample tasks and progress.')}</p>`:''}<div class="row"><button class="alt danger" data-a="zero">${_t('Start from scratch')}</button></div>`};
function setsV(){const R=setRows(),x=setP[hset]&&R.flat().find(r=>r[0]==hset);return`<div class="sth"><button class="ib" data-a="setb" aria-label="${_t('Back|return')}">${I('prev')}</button><h2>${x?x[2]:_t('Settings')}</h2></div>`+(x?`<div class="setp">${setP[hset]()}</div>`:R.map(g=>`<div class="setl">${g.map(([k,i,n,v])=>`<button type="button" data-a="${k=='tut'?'tu':k=='mk'?'mkco':'sett'}" data-v="${k}"><i>${i}</i><b>${n}</b>${v?`<small>${esc(v)}</small>`:''}${k=='mk'?'':I('next')}</button>`).join('')}</div>`).join('')+`<p class="muted setv">Questby ${esc(verName)}</p>`)}
// The town grows with you: what each building earns every 5 tasks, and its window
const GW=[['🌷',_t('Flowers'),_t('the flowers arrive')],['📮',_t('Letterbox and fence'),_t('the letterbox and the fence arrive')],['🌳',_t('Garden'),_t('the garden grows')],['✨',_t('Lights'),_t('the lights arrive')],['⛲',_t('Fountain'),_t('the fountain arrives')]];
const gwStars=n=>`<span class="gws" aria-hidden="true">${'★'.repeat(n)}<u>${'★'.repeat(5-n)}</u></span>`,gwLeft=i=>5-(S.cnt[i]||0)%5,gwTxt=i=>{const n=gwOf(i),k=gwLeft(i);return n>4?_t('It has everything. How lovely!'):(k==1?_t('1 more task here and {x}.'):_t('{n} more tasks here and {x}.').replace('{n}',k)).replace('{x}',GW[n][2])};
const gwBtn=i=>`<button type="button" class="gwb" data-a="grow" data-v="${i}" aria-label="${_t('How this place grows')}: ${gwOf(i)} ${_t('of')} 5">${gwStars(gwOf(i))}</button>`;
const gwPic=(i,n)=>{const o=wxLook(),l=[...Worlds.grown(n,0,0,o,night(),S.be,ids.indexOf(i)),[0,`<g transform="translate(0 -19)scale(.8)">${Buildings.draw(houseOf(P[i]),night())}</g>`]].sort((a,b)=>a[0]-b[0]).map(x=>x[1]).join('');return`<svg class="gwp" viewBox="-130 -126 260 194" style="${Worlds.vars(o,isDark())}" aria-hidden="true"><path d="M0-84L128-16 0 52-128-16z" fill="var(--grass)"/><path d="M-128-16L0 52v12L-128-4zM128-16L0 52v12l128-68z" fill="#0003"/>${l}</svg>`};
function growOpen(i){if(!P[i]||visit)return;const n=gwOf(i),c=S.cnt[i]||0;
 xOpen(`<div class="gwo">${gwPic(i,n)}<div class="gwh"><h2>${esc(P[i].n)}</h2>${gwStars(n)}</div><p class="muted">${gwTxt(i)}</p><div class="bar"><i style="width:${n>4?100:c%5*20}%"></i></div><div class="gwl">${GW.map(([e,t],k)=>`<div class="${k<n?'ok':k==n?'nx':'no'}"><i>${e}</i>${t}<small>${k<n?'✓':(k+1)*5}</small></div>`).join('')}</div><p class="muted fine">${_t('{n} tasks done here. Every 5, something new.').replace('{n}',c)}</p><div class="xb"><button class="go" data-a="xclose">${_t('Close')}</button></div></div>`)}
const isZone=()=>ZN.includes(sel);
function navDraw(){$('nav').innerHTML=[['map',_t('Map'),'map'],['list',_t('Tasks'),'list'],0,['fr',_t('Friends'),'fr'],['shop',_t('Shop'),'bag']].map(n=>n?`<button data-a="${n[0]=='shop'?'shop':'tab'}" data-v="${n[0]}" ${n[0]==tab||n[0]=='list'&&tab=='cal'?'aria-current="page"':''}>${I(n[2])}${n[1]}${n[0]=='list'&&claimN()?`<i class="nbd pz" aria-label="${claimN()} ${_t('to collect')}">🎁</i>`:''}${n[0]=='fr'&&dmReady&&ntN()?`<i class="nbd" aria-label="${_t('new')}">${ntN()}</i>`:''}</button>`:`<button class="new" data-a="addm" aria-haspopup="dialog" aria-label="${_t('Create a task or a goal')}">${I('plus')}${_t('Create|new')}</button>`).join('');}
function draw(){
 if(sel&&!isZone()&&!P[sel])sel=null;if(!S.pp.some(p=>p.id==openP))openP=null;
 document.body.dataset.tab=tab;const zone=isZone();document.body.classList.toggle('clean',tab=='map'&&!shown&&!openP&&!S.g.some(g=>g.id==openG));
 $('panel').innerHTML=V[S.g.some(g=>g.id==openG)?'goal':tab=='map'&&openP?'who':tab=='map'&&zone?'zone':tab]();
 $('avh').innerHTML=svgA()+(S.pet?`<i class="hpet">${People.svg(petO())}</i>`:'');$('lvt').textContent=(_t('Level')+' ')+level(S.xp);$('lvx').textContent=`${S.xp%200} / 200 XP`;$('lvb').style.width=S.xp%200/2+'%';$('coh').innerHTML=coB();$('coh').setAttribute('aria-label',_t('Coins: open the shop'));if(dmReady){seaBtn();bell()}
 navDraw();fdCard();
 for(const i of ids){const l=at(i),b=$('pin-'+i);b.setAttribute('aria-pressed',zone?P[i].z==sel:i==(sel||S.at));b.setAttribute('aria-label',P[i].n+', '+mis(l.length));
  // Small marks over the building: your boss's face if a boss step is here, a tick for other missions (red when late)
  const bq=l.find(q=>goal(q)?.type=='boss'),tk=l.filter(q=>goal(q)?.type!='boss');
  b.innerHTML=(l.length?`<span class="mki">${bq?`<i class="bf">${Bosses.svg({...bossO(goal(bq)),fit:1})}</i>`:''}${tk.length?`<i class="tk${tk.some(late)?' late':''}">${I('ok')}</i>`:''}</span>`:'<i></i>')+`<b>${dmReady?pstM('b:'+i):''}${esc(P[i].n)}</b>`+fdBub(i,l)}
 {const b=$('pin-xmas');if(b){const c=seaCan();b.setAttribute('aria-label',_t('Snow path')+(c?', '+_t('Collect!'):''));b.innerHTML=(c?'<span class="mki"><i class="xgf">🎁</i></span>':'<i></i>')+`<b>${_t('Snow path')}</b>`}}
 const FX=Extras.fx(S.fx?.tr,S.fx?.au,People.tall(selfO(1)),walking);
 $('me').innerHTML=`<g class="bn">${FX.b}</g>${petMap(walking)}<g class="bn"><g id="meb">${mapG(selfO(level(S.xp),walking?{p:'walk'}:{}),walking&&S.ws?.sk)}</g>`+FX.f+(S.av.map?`<g transform="translate(-58 ${-People.tall(selfO(1))-4})scale(.62)"><path d="M22 34L58 46 38 18z" fill="#fff"/>${Avatar.g(S.av,meO(),fin())}</g>`:'')+'</g>';
 if(!walking){$('way').setAttribute('d','');put(P[S.at].x,P[S.at].y)}
 if(TU)tDraw();if($('ward').open)wDraw()}
// Tapping the map outside a building or plot leaves only the map
$('map').addEventListener('click',e=>{if(!e.target.closest('[data-a],button')&&!deco&&inSea()){const t=tAt(e);if([t,t+Worlds.CN].some(i=>(S.map||'')[i]=='X'))return A.season()}if(!e.target.closest('[data-a],button')&&tab=='map'&&shown&&!walking&&!moving&&!deco)A.hide()});
// --- Zoom: + and − buttons, two fingers like a maps app, or Ctrl and the wheel ---
const kNow=()=>$('world').clientWidth/W,kMin=()=>{const m=$('map');return Math.min(m.clientWidth/W,(m.clientHeight-80)/H)};
// The marks sit on each building's roof and its name under it, at any zoom: the button is as tall as the drawing
function pinH(){const w=$('world');w.style.setProperty('--k',w.clientWidth/W);document.querySelectorAll('#blds>[data-bl]').forEach(g=>{const p=$('pin-'+g.dataset.bl);if(!p)return;const b=g.getBBox();if(b.height)p.style.setProperty('--h',Math.round(47-.8*b.y))})}
new ResizeObserver(pinH).observe($('world'));
function zoom(k,cx,cy){const m=$('map'),w=$('world'),o=kNow();cx??=m.clientWidth/2;cy??=m.clientHeight/2;k=Math.min(1.6,Math.max(kMin(),k));
 const ux=(m.scrollLeft+cx-w.offsetLeft)/o,uy=(m.scrollTop+cy-w.offsetTop)/o;w.style.width=W*k+'px';w.style.setProperty('--k',k);m.scrollLeft=ux*k+w.offsetLeft-cx;m.scrollTop=uy*k+w.offsetTop-cy;document.body.classList.toggle('far',k<.5)}
let pz=null;const mid=e=>{const[a,b]=e.touches;return[(a.clientX+b.clientX)/2,(a.clientY+b.clientY)/2,Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY)]};
$('map').addEventListener('touchstart',e=>{if(e.touches.length!=2)return;e.preventDefault();if(stroke){S.map=undo.pop();stroke=false;repaint()}const[x,y,d]=mid(e);pz={x,y,d,k:kNow()}},{passive:false});
$('map').addEventListener('touchmove',e=>{if(!pz||e.touches.length!=2)return;e.preventDefault();const[x,y,d]=mid(e),m=$('map'),r=m.getBoundingClientRect();m.scrollLeft-=x-pz.x;m.scrollTop-=y-pz.y;pz.x=x;pz.y=y;zoom(pz.k*d/pz.d,x-r.left,y-r.top)},{passive:false});
$('map').addEventListener('touchend',e=>{if(e.touches.length<2)pz=null});
$('map').addEventListener('wheel',e=>{if(!e.ctrlKey)return;e.preventDefault();const r=$('map').getBoundingClientRect();zoom(kNow()*Math.exp(-e.deltaY/250),e.clientX-r.left,e.clientY-r.top)},{passive:false});
// --- Decorate: pick a piece and paint tiles. Tapping a tile that already has it takes it away ---
let deco=false,brush='t',pg='nature',stroke=false,mode='.',lastT=-1,undo=[];
let palMin=false;
function palDraw(){const st=`style="${Worlds.vars(wxLook(),isDark())}" `,pb=(k,svg,n)=>`<button type="button" data-a="brush" data-v="${k}" aria-pressed="${brush==k}">${svg.replace('<svg ','<svg '+st)}<span>${n}</span></button>`;
 $('pal').classList.toggle('min',palMin);$('pal').innerHTML=`<button type="button" class="pmin" data-a="palmin" aria-expanded="${!palMin}">${I(palMin?'up':'down')}${palMin?_t('Show decorations'):_t('Lower the bar')}</button><div class="ptabs">${Object.entries(Worlds.GR).map(([g,n])=>`<button type="button" data-a="pgrp" data-v="${g}" aria-pressed="${g==pg}">${n}</button>`).join('')}</div><p class="phint">${pg=='ground'?_t('Terrain changes where the streets go.'):pg=='bridges'?_t('Pick one and tap a bridge on the map. Streets get a bridge wherever they cross water.'):_t('Decorations never move the streets.')}</p><div class="pgrid">${pg=='bridges'?Object.entries(Worlds.BRG).map(([k,n])=>pb('B'+k,Worlds.brIcon(k),n)).join(''):Worlds.PC.filter(p=>p[2]==pg).map(([k,n])=>DECO_SHOP.has(k)&&!has('d:'+k)?`<button type="button" class="lk" data-a="buy" data-v="d:${k}">${Worlds.icon(S.ui,k).replace('<svg ','<svg '+st)}<span>🔒 ${n}</span></button>`:pb(k,Worlds.icon(S.ui,k),n)).join('')+`<button type="button" data-a="brush" data-v="x" aria-pressed="${brush=='x'}"><svg viewBox="-38 -50 76 76" aria-hidden="true"><rect x="-34" y="-30" width="68" height="52" rx="12" fill="var(--grass)"/><g transform="translate(0 -4)rotate(-30)"><rect x="-20" y="-11" width="40" height="22" rx="5" fill="#f48fb0"/><rect x="-20" y="-11" width="15" height="22" rx="5" fill="#6aa6e8"/></g></svg><span>${_t('Erase')}</span></button>`}</div>`;$('dundo').disabled=!undo.length}
function setDeco(v){deco=v;document.body.classList.toggle('deco',v);$('dbar').hidden=$('pal').hidden=!v;if(v){sel=null;shown=false;openP=openG=null;$('grid').innerHTML=`<path d="${Array.from({length:Worlds.CN+1},(_,i)=>`M${i*Worlds.T} 0V${H}`).join('')+Array.from({length:Worlds.RN+1},(_,i)=>`M0 ${i*Worlds.T}H${W}`).join('')}" stroke="#ffffff" stroke-opacity=".35" stroke-width="2" fill="none"/>`;palDraw()}else $('grid').innerHTML='';sync();draw()}
// Where the finger is, in map units. A fast drag skips tiles, so the stroke is filled in between
let lastU=null;const uAt=e=>{const r=$('world').getBoundingClientRect(),k=r.width/W;return[(e.clientX-r.left)/k,(e.clientY-r.top)/k]},tAt=e=>Worlds.at(...uAt(e));
function paintT(t){lastT=t;if(t<0)return;const s=Worlds.siteOf(t);if(s>=0&&on(s)!=null||S.map[t]==mode)return;S.map=Worlds.put(S.map,t,mode);if(!rq){rq=1;requestAnimationFrame(()=>{rq=0;repaint()})}}let rq=0;
$('world').addEventListener('pointerdown',e=>{if(!deco||pz||e.button>0)return;const t=tAt(e);if(t<0)return;e.preventDefault();if(brush[0]=='B'){const l=Worlds.span(S.map,RD,t);if(!l.length)return toast(_t('Tap a bridge: where a street crosses water.'));act(()=>{for(const u of l)delete S.brg[u];S.brg[l[0]]=brush.slice(1)});return}stroke=true;undo.push(S.map);if(undo.length>40)undo.shift();mode=brush=='x'||S.map[t]==brush?'.':brush;lastU=uAt(e);paintT(t);$('world').setPointerCapture(e.pointerId)});
$('world').addEventListener('pointermove',e=>{if(!stroke||pz)return;const u=uAt(e),[a,b]=lastU,n=Math.ceil(Math.hypot(u[0]-a,u[1]-b)/20);for(let i=1;i<=n;i++){const t=Worlds.at(a+(u[0]-a)*i/n,b+(u[1]-b)*i/n);if(t!=lastT)paintT(t)}lastU=u});
const endStroke=()=>{if(!stroke)return;stroke=false;lastT=-1;if(undo.at(-1)==S.map)undo.pop();save();palDraw()};
$('world').addEventListener('pointerup',endStroke);$('world').addEventListener('pointercancel',endStroke);
// Tasks are filtered as you type in the search box
$('panel').addEventListener('input',e=>{if(e.target.id=='qs'){FQ.s=e.target.value;$('qres').innerHTML=qres()}});
const put=(x,y)=>$('me').setAttribute('transform',`translate(${x} ${y+6})scale(.68)`);
// Your character is not a button: a tap on it goes to the building it stands at (its profile opens from the picture in the header)
document.addEventListener('click',e=>{if(tab!='map'||!e.target.closest?.('#world')||document.body.classList.contains('visit'))return;const r=$('meb')?.getBoundingClientRect();if(!r?.width)return;
 if(e.clientX>r.left+r.width*.2&&e.clientX<r.right-r.width*.2&&e.clientY>r.top+r.height*.1&&e.clientY<r.bottom){if(e.target.closest('[data-a],button')||walking||deco||moving||placing!=null)return;e.stopPropagation();e.preventDefault();A.pick(S.at)}},true);
function look(x,y,smooth){const m=$('map'),w=$('world'),k=w.clientWidth/W;m.scrollTo({left:x*k-m.clientWidth/2,top:(y-50)*k+w.offsetTop-m.clientHeight/2,behavior:smooth&&!calm()?'smooth':'auto'})}
const calm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
const hop=(a,b)=>new Promise(ok=>{const p=document.createElementNS('http://www.w3.org/2000/svg','path');p.setAttribute('d',seg(a,b));
 const L=p.getTotalLength(),T=calm()?0:Math.min(L*3.4,5000),t0=performance.now();let end=false;const fin=()=>{if(!end){end=true;put(...SL[b]);ok()}};setTimeout(fin,T+300);
 const f=t=>{if(end)return;const k=Math.min(1,Math.max(0,(t-t0)/(T||1))),q=p.getPointAtLength(L*k),b=S.ws?.sk?0:-Math.abs(Math.sin(k*L/14))*7.35;put(q.x,q.y);document.querySelectorAll('#me>.bn').forEach(e=>e.setAttribute('transform',`translate(0 ${b.toFixed(2)})`));look(q.x,q.y);k<1?requestAnimationFrame(f):fin()};requestAnimationFrame(f)});
let nextSel=null;
// You and your pet blink every few seconds where you see them big. It is a short animation each time: one that never stops would redraw the whole picture on every frame
setInterval(()=>{if(document.hidden||calm())return;document.querySelectorAll('.hst,.wst,.buy').forEach(e=>{e.classList.add('eyb');setTimeout(()=>e.classList.remove('eyb'),500)})},4200);
async function walk(){if(walking||!sel||isZone())return;const to=sel,a=P[S.at].s,z=P[to].s,r=[a,z];walking=true;draw();if(S.mv=='tp'&&a!=z){put(...SL[z]);look(...SL[z]);await new Promise(o=>setTimeout(o,150))}else
 for(let i=1;i<r.length;i++){await hop(r[i-1],r[i]);const b=on(r[i]);if(!b)continue;S.at=b;}
 walking=false;if(P[to])S.at=to;sel=null;save();if(nextSel&&P[nextSel]){const n=nextSel;nextSel=null;return A.pick(n)}draw()}

// --- Free-text input ---
function parse(raw){let s=raw.normalize('NFC'),o={k:'side',day:'',time:'',items:[]},m;
 const cut=re=>{const m=norm(s).match(re);if(m)s=s.slice(0,m.index)+s.slice(m.index+m[0].length);return m};
 if(ES){
 if(m=cut(/\ba las? (\d{1,2})(?:[:.](\d{2}))?(?: de la (tarde|noche|manana))?\b/)){let h=+m[1];if(h<12&&(/tarde|noche/.test(m[3])||!m[3]&&h>0&&h<8))h+=12;if(h<24&&+(m[2]||0)<60)o.time=String(h).padStart(2,'0')+':'+(m[2]||'00')}
 if(m=cut(/\bcada (\d{1,2}|dos|tres|cuatro|cinco|seis|siete) dias\b/))Object.assign(o,{k:'daily',n:+m[1]||NUM[m[1]]});
 else if(cut(/\b(un )?dia si,? (y )?(otro|dia) no\b/))Object.assign(o,{k:'daily',n:2});
 else if(cut(/\b(cada semana|todas las semanas|semanalmente)\b/))Object.assign(o,{k:'daily',n:7});
 else if(cut(/\b(cada dia|todos los dias|a diario)\b/))o.k='daily';
 else if(cut(/\bpasado manana\b/))o.day=plus(2);else if(cut(/(?<!la )\bmanana\b/))o.day=plus(1);else if(cut(/\bhoy\b/))o.day=plus(0);
 else if(m=cut(/\b(?:el |este )?(domingo|lunes|martes|miercoles|jueves|viernes|sabado)\b/)){const w=['domingo','lunes','martes','miercoles','jueves','viernes','sabado'].indexOf(m[1]);o.day=plus((w-new Date().getDay()+7)%7||7)}
 }else{
 if(m=cut(/\bat (\d{1,2})(?:[:.](\d{2}))?\s*(am|pm)?\b/)||cut(/\b(\d{1,2})(?:[:.](\d{2}))?\s*(am|pm)\b/)){let h=+m[1];if(m[3]=='pm'&&h<12||!m[3]&&h>0&&h<8)h+=12;else if(m[3]=='am'&&h==12)h=0;if(h<24&&+(m[2]||0)<60)o.time=String(h).padStart(2,'0')+':'+(m[2]||'00')}
 if(m=cut(/\bevery (\d{1,2}|two|three|four|five|six|seven) days\b/))Object.assign(o,{k:'daily',n:+m[1]||NUM[m[1]]});
 else if(cut(/\bevery other day\b/))Object.assign(o,{k:'daily',n:2});
 else if(cut(/\b(every week|each week|weekly)\b/))Object.assign(o,{k:'daily',n:7});
 else if(cut(/\b(every day|each day|daily)\b/))o.k='daily';
 else if(cut(/\b(the )?day after tomorrow\b/))o.day=plus(2);else if(cut(/\btomorrow\b/))o.day=plus(1);else if(cut(/\b(today|tonight)\b/))o.day=plus(0);
 else if(m=cut(/\b(?:on |this |next )?(sunday|monday|tuesday|wednesday|thursday|friday|saturday)\b/)){const w=['sunday','monday','tuesday','wednesday','thursday','friday','saturday'].indexOf(m[1]);o.day=plus((w-new Date().getDay()+7)%7||7)}
 }
 if(o.k!='daily'&&o.time&&!o.day)o.day=plus(0);if(o.day)o.k='main';
 if(m=s.match(/:\s*(.+)$/)){o.items=m[1].split(/,| y | and /).map(x=>x.trim()).filter(Boolean);s=s.slice(0,m.index)}
 o.t=s.replace(/\s+/g,' ').replace(/[\s,:]+$/,'').trim()||raw.trim();o.v=hereV();return o}
// The building (or person) you are looking at; the text you write never changes it
const hereV=()=>openP?'p:'+openP:'b:'+(sel&&!isZone()&&P[sel]?sel:P[S.at]?S.at:'house');
// Looks for a person, a building by name or a building type in the text
function guess(s){const n=norm(s),has=w=>w.length>1&&(' '+n.replace(/[^a-z0-9]+/g,' ')+' ').includes(' '+w.replace(/[^a-z0-9]+/g,' ').trim()+' ');
 const w=S.pp.find(x=>has(norm(x.n))||has(norm(x.r||'').replace(/^(mi|el|la|my|the) /,'')));if(w)return{p:w.b,who:w.id};
 return{p:ids.find(i=>i!='house'&&has(norm(P[i].n)))||(ES?/cocina|hornea|orden(ar|a) |limpia|friega|plancha(r| la ropa)/:/\bcook|\bbake|\btidy|\bclean|\biron /).test(n)&&'house'||ids.find(i=>KW[P[i].m]?.test(n))||((ES?/compra|leche|pan\b|super|huevos|fruta/:/shopping|buy|milk|bread|eggs|fruit|grocer/).test(n)&&ids.find(i=>P[i].m=='market'))||'house',who:''}}
const val=o=>o.who?'p:'+o.who:'b:'+o.p,unval=v=>v[0]=='p'?{p:S.pp.find(x=>x.id==v.slice(2)).b,who:v.slice(2)}:{p:v.slice(2),who:''};
const opts=v=>`<optgroup label="${_t('Buildings')}">${ids.map(i=>`<option value="b:${i}" ${v=='b:'+i?'selected':''}>${esc(P[i].n)}</option>`).join('')}</optgroup>${S.pp.length?`<optgroup label="${_t('People')}">${S.pp.map(x=>`<option value="p:${x.id}" ${v=='p:'+x.id?'selected':''}>${esc(x.n)}</option>`).join('')}</optgroup>`:''}`;
const num=(e,a,b,d)=>{const n=Math.round(+e);return e!==''&&Number.isFinite(n)?Math.min(b,Math.max(a,n)):d};
const lines=()=>$('fi').value.split('\n').map(x=>x.trim()).filter(Boolean);
let fxT=false;const fxA=()=>{if(!fxT)$('fx').value=({main:50,side:30,daily:20})[kind()]+lines().length*5};
const kind=()=>document.querySelector('[name=k]:checked').value;
const rpv=()=>document.querySelector('[name=rp]:checked').value;
const when=()=>{setTimeout(remVis);const k=kind(),w=rpv()=='w';$('when').hidden=k!='main';$('fd').required=k=='main';$('rep').hidden=k!='daily';$('every').hidden=w;$('wds').hidden=!w;$('dlw').hidden=k=='daily';
 $('frm').hidden=k=='side';$('fnd').textContent=+$('fn').value==1?_t('day'):_t('days')};
function fill(o){$('fp').innerHTML=opts(o.v);$({side:'ks',main:'km',daily:'kd'}[o.k]).checked=true;$('fd').value=o.k=='main'?o.day:'';$('fh').value=o.k=='main'?o.time:'';$(o.rp=='w'?'rpw':'rpn').checked=true;$('wds').innerHTML=wdUI(o.wd||[]);$('frt').value=o.k=='daily'?o.time||'':'';$('fdl').value=o.dl||'';$('fdlt').value=o.dlt||'';$('frms').innerHTML=remUI(o.rem||[]);$('fn').value=o.n||1;$('fi').value=o.items.map(i=>i.t||i).join('\n');when();fxA();qkDraw()}
// Creating is quick: one line that reads the day and the time, and a few chips. «More» opens the whole form, with the same fields
let qkE='';
const qkOn=()=>$('dlg').classList.contains('quick');
function qkDraw(){const el=$('qk');if(!el||!qkOn())return;const k=kind(),d=$('fd').value,h=$('fh').value,on=k=='main'&&d,rp=k=='daily',st=TGS.f||{tg:[]},tn=st.tg.map(i=>(S.tg||[]).find(t=>t.id==i)).filter(Boolean),fp=$('fp'),
  c=(a,v,t,on,o)=>`<button type="button" data-a="${a}" data-v="${v}" aria-pressed="${!!on}"${o!=null?` aria-expanded="${qkE==v}"`:''}>${t}</button>`,rt=rp?rpTxt({k,n:+$('fn').value||1,rp:rpv(),wd:[...$('wds').querySelectorAll('[aria-pressed=true]')].map(b=>+b.dataset.v),time:$('frt').value}):'';
 el.innerHTML=`<div class="qkr">${c('qkh','','☀️ '+_t('TODAY|tag'),st.hoy)}${c('qke','d','📅 '+(on?dayName(d)+(h?' '+h:''):_t('Date')),on,1)}${c('qke','r','🔁'+(rt?' '+esc(rt[0].toUpperCase()+rt.slice(1)):''),rp,1)}</div>
 <div class="qkr"><label class="qkp"><span>${fp.value[0]=='p'?'👤':'🏠'} ${esc(fp.selectedOptions[0]?.textContent.trim()||'')}</span>${I('next')}<select id="qkp" aria-label="${_t('Place or person')}">${fp.innerHTML}</select></label>${c('qke','t','🏷️ '+(tn.length?tn.map(t=>esc(t.n)).join(', '):_t('Tag')),tn.length,1)}${linked()&&!JT.off&&FR.f.length?c('jtq','','👥 '+_t('Share'),JT.nx):''}${S.tp?.length?`<button type="button" data-a="tpl">📋 ${_t('Template')}</button>`:''}<button type="button" class="m" data-a="qkm">${_t('More')}${I('next')}</button></div>`;
 $('qkp').value=fp.value;$('dlg').dataset.e=qkE;const x=$('qkx');x.hidden=!(qkE=='d'&&on||qkE=='r'&&rp);x.textContent=qkE=='r'?_t('Do not repeat'):_t('Remove the date')}
// Choosing something by hand keeps the title as it reads without the day and the time
const qkMan=()=>{if(auto){const t=$('ft').value;if(t.trim())$('ft').value=parse(t).t}auto=false};
const qkFull=()=>{$('dlg').classList.remove('quick');$('dlg').dataset.e=qkE=''};
function openQ(q){JT.nx=0;edit=q||null;auto=!q;qkE='';$('dlg').dataset.e='';$('dlg').classList.toggle('quick',!q);$('dlg').querySelector('.qkt .ib').innerHTML=I('x');$('dt').textContent=q?_t('Edit task'):_t('New task');$('hint').hidden=!!q;$('del').hidden=!q;$('tpb').hidden=!!q;$('tps').hidden=!q||!!q.g;$('ft').value=q?q.t:'';$('fc').value=q?.how||'';
 fxT=!!q;if(q)$('fx').value=xpOf(q);
 TGS.f=tagSt(q);tagRow($('ftg'),TGS.f,qkDraw);fill(q?{...q,v:val(q)}:{v:hereV(),k:'side',day:'',time:'',items:[]});
 BS.fat=bsOf(q);barUI('fat');$('fab').hidden=!!q?.g;$('flr').checked=!!q?.learn;lrnV();jtLine('jtno',$('ft'),q);$('dlg').showModal();kbOk()&&$('ft').focus()}
// A line under the name of something shared, in its form
function jtLine(id,el,o){let p=$(id);const t=o?jtNote(o):'';if(!t){p?.remove();return}if(!p){p=document.createElement('p');p.id=id;p.className='jtno';(el.closest('label')||el).after(p)}p.innerHTML=t}
// A quest that is a step of a challenge takes its attributes from the challenge; repeating quests cannot be learned
const lrnV=()=>{$('flr').closest('label').hidden=!!edit?.g||kind()=='daily'};
$('fx').oninput=()=>fxT=true;$('fn').oninput=when;
$('ft').oninput=e=>{if(auto&&e.target.value.trim())fill({...parse(e.target.value),v:$('fp').value})};
$('f').onchange=e=>{if(e.target.id=='qkp'){$('fp').value=e.target.value;return qkDraw()}if(e.target.id=='fx'||e.target.id=='fc'||e.target.closest('.bars'))return;lrnV();if(e.target.id!='ft'){if(auto)$('ft').value=parse($('ft').value||' ').t;auto=false}when();fxA();if(kind()=='main'&&!$('fd').value)$('fd').value=plus(0);qkDraw()};
// The lines of a task keep what they had (done or not and, if it is shared, who did them), also when you only change one
const keepIt=(L,old)=>{const u=new Set(),r=L.map(t=>{const i=old.find(i=>i.t==t&&!u.has(i));if(i)u.add(i);return[t,i]});return r.map(([t,i],j)=>{if(!i&&old.length==L.length&&!u.has(old[j])){i=old[j];u.add(i)}return i?{...i,t}:{t,d:false}})};
$('f').onsubmit=e=>{e.preventDefault();const raw=$('ft').value.trim();if(!raw)return;const k=kind(),old=edit?.items||[];
 const rp=k=='daily'?rpv():'n',wd=[...$('wds').querySelectorAll('[aria-pressed=true]')].map(b=>+b.dataset.v),dl=k!='daily'?$('fdl').value:'';
 if(!edit?.g&&!spOk(BS.fat)){qkFull();return spBad('fat')}
 const o={tg:TGS.f.tg,hoy:TGS.f.hoy,t:auto?parse(raw).t:raw,how:$('fc').value.trim(),...(edit?.g?{}:{ats:BS.fat.ats,sp:spOut(BS.fat),learn:k!='daily'&&$('flr').checked?1:0}),...unval($('fp').value),x:num($('fx').value,5,500,30),k,n:k=='daily'?num($('fn').value,1,30,1):1,rp,wd:rp=='w'?(wd.length?wd:[new Date().getDay()]):[],day:k=='main'?$('fd').value:'',time:k=='main'?$('fh').value:k=='daily'?$('frt').value:'',dl,dlt:dl?$('fdlt').value:'',rem:remOf($('frm')),items:keepIt(lines(),old)};
 const id=edit?.id;$('dlg').close();act(()=>{id?Object.assign(S.q.find(q=>q.id==id),o):(S.q.push({id:uid(),done:'',...o}),setTimeout(()=>dmHit('newq')))},id?_t('Task updated'):(_t('New task at')+' ')+P[o.p].n);if(!id)jtAfter('t',S.q.at(-1)?.id)};

// --- Your own quest templates: saved from a quest, used to fill a new one ---
const TPF=['t','p','who','k','n','rp','wd','time','dlt','x','ats','sp','learn','rem','how','tg'];
function tplDraw(){const l=S.tp||[];xOpen(`<h2 class="mkh">${_t('Your templates')}</h2>`+(l.length?`<div class="tpl">${l.map(o=>`<div class="tpr"><button type="button" class="alt" data-a="tpu" data-v="${o.id}"><b>${esc(o.t)}</b><small>${esc(whoOf(o)?.n||P[o.p]?.n||'')}${o.items.length?' · '+o.items.length+' '+_t('on the list'):''}</small></button><button type="button" class="alt" data-a="tpd" data-v="${o.id}" aria-label="${_t('Delete template')}: ${esc(o.t)}">${I('x')}</button></div>`).join('')}</div>`
 :`<p class="muted">${_t('You have no templates yet. Open a task, tap Edit and then «Save as a template».')}</p>`)+`<div class="top"><span></span><button type="button" class="alt" data-a="xclose">${_t('Close')}</button></div>`)}

// --- Challenges: templates and editing ---
// --- Attribute picker for quests and challenges: up to 3, with the XP in equal parts or in chosen percentages ---
const BS={},bsOf=o=>({ats:[...atsOf(o)],sp:o?.sp&&typeof o.sp=='object'?{...o.sp}:'eq'});
const even=a=>Object.fromEntries(a.map((id,i)=>[id,(100/a.length|0)+(i<100%a.length?1:0)]));
const spSum=B=>B.ats.reduce((m,a)=>m+(+B.sp[a]||0),0),spOk=B=>B.ats.length<2||B.sp=='eq'||spSum(B)==100;
const spOut=B=>B.ats.length>1&&B.sp!='eq'?Object.fromEntries(B.ats.map(a=>[a,+B.sp[a]||0])):'eq';
const spTxt=B=>`${_t('Total:')} ${spSum(B)} %`+(spSum(B)!=100?` · ${_t('it has to be 100 %')}`:'');
function spBad(id){const i=$(id).querySelector('[data-bp]');i.setCustomValidity(_t('The percentages must add up to 100.'));i.reportValidity();i.addEventListener('input',()=>i.setCustomValidity(''),{once:true})}
function barUI(id){const B=BS[id],on=B.ats=B.ats.filter(barOf),full=on.length>=3;
 $(id).innerHTML=`<div class="bch">${S.bars.map(b=>{const p=on.includes(b.id);return`<button type="button" class="bk" data-a="bk" data-v="${b.id}" aria-pressed="${p}" ${full&&!p?'disabled':''} style="--bc:${b.c}"><i></i>${esc(barN(b))}</button>`}).join('')}${S.bars.length<BMAX?(B.nw?`<span class="bnw"><input data-bn maxlength="24" aria-label="${_t('Name of the new attribute')}" placeholder="${_t('Guitar')}"><button type="button" class="alt" data-a="bnadd">${_t('Add')}</button></span>`:`<button type="button" class="bk bnx" data-a="bnew">+ ${_t('New attribute')}</button>`):''}</div>
 <p class="muted bhint">${on.length?(full?_t('You have chosen the maximum: 3.'):`${on.length} ${_t('of')} 3`):_t('Choose up to 3. If you choose none, it only adds to your total XP.')}</p>`+
 (on.length>1?`<div class="seg sm2"><label><input type="radio" name="${id}-sp" value="eq" ${B.sp=='eq'?'checked':''}>${_t('Equal parts')}</label><label><input type="radio" name="${id}-sp" value="my" ${B.sp!='eq'?'checked':''}>${_t('My way')}</label></div>`+
 (B.sp!='eq'?`<div class="bsp">${on.map(a=>{const b=barOf(a);return`<label><span><i style="background:${b.c}"></i>${esc(barN(b))}</span><span class="pct"><input type="number" min="0" max="100" inputmode="numeric" data-bp="${a}" value="${B.sp[a]??0}"><b>%</b></span></label>`}).join('')}<p class="muted" data-bsum role="status">${spTxt(B)}</p></div>`:''):'')}
const bsId=b=>b.closest('.bars').id;
document.addEventListener('input',e=>{const t=e.target;if(t.dataset.bp){const B=BS[bsId(t)];B.sp[t.dataset.bp]=num(t.value,0,100,0);t.closest('.bars').querySelector('[data-bsum]').textContent=spTxt(B)}
 if(t.dataset.bi)BD[+t.dataset.bi].nm=t.value});
document.addEventListener('change',e=>{const t=e.target;if(t.name?.endsWith('-sp')&&t.closest('.bars')){const id=bsId(t),B=BS[id];B.sp=t.value=='eq'?'eq':even(B.ats);barUI(id);$(id).querySelector(`[name="${id}-sp"]:checked`).focus()}});
document.addEventListener('keydown',e=>{if(e.key=='Enter'&&e.target.dataset?.bn!=null){e.preventDefault();e.target.nextElementSibling.click()}});
const bk=(v,b)=>{const id=bsId(b),B=BS[id];B.ats=B.ats.includes(v)?B.ats.filter(x=>x!=v):B.ats.length<3?[...B.ats,v]:B.ats;if(B.sp!='eq')B.sp=even(B.ats);barUI(id);$(id).querySelector(`[data-v="${v}"]`)?.focus()};
const bnew=(v,b)=>{const id=bsId(b);BS[id].nw=1;barUI(id);$(id).querySelector('[data-bn]').focus()};
const freeC=()=>{const C=BCOL,u=(BD||S.bars).map(b=>b.c);return C.find(c=>!u.includes(c))||C[(BD||S.bars).length%C.length]};
const bnadd=(v,b)=>{const id=bsId(b),i=$(id).querySelector('[data-bn]'),n=i.value.trim();if(!n)return i.focus();const nb={id:'a'+uid(),n,c:freeC()},B=BS[id];
 S.bars.push(nb);save();B.nw=0;if(B.ats.length<3)B.ats.push(nb.id);if(B.sp!='eq')B.sp=even(B.ats);barUI(id);$(id).querySelector(`[data-v="${nb.id}"]`)?.focus()};
// --- Editing the attributes: rename, change colour, delete or add ---
let BD=null;
function barsOpen(){BD=S.bars.map(b=>({...b,nm:barN(b)}));BD.gone=[];barsDraw();$('bard').showModal()}
function barsDraw(){$('barl').innerHTML=BD.map((b,i)=>`<div class="brw"><button type="button" class="bcol" data-a="bcol" data-v="${i}" style="background:${b.c}" aria-label="${_t('Change the colour of')} ${esc(b.nm||_t('Attribute'))}"></button><input data-bi="${i}" value="${esc(b.nm)}" maxlength="24" aria-label="${_t('Name')}" placeholder="${_t('Name')}"><small>${S.st[b.id]||0} XP</small><button type="button" class="alt" data-a="bdel" data-v="${i}" aria-label="${_t('Delete')} ${esc(b.nm||_t('Attribute'))}">${I('x')}</button></div>`).join('')||`<p class="muted">${_t('No attributes. Add one below.')}</p>`;
 $('badd').hidden=BD.length>=BMAX;const g=BD.gone.filter(b=>S.st[b.id]);$('bgone').hidden=!g.length;$('bgone').textContent=`${_t('When you save, these lose their points:')} ${g.map(b=>`${b.nm||_t('Attribute')} (${S.st[b.id]} XP)`).join(', ')}. ${_t('You can undo it right after.')}`}
const bcol=v=>{const C=BCOL,b=BD[+v],u=BD.filter(x=>x!=b).map(x=>x.c),k=C.indexOf(b.c);b.c=[...C.slice(k+1),...C.slice(0,k+1)].find(c=>!u.includes(c))||b.c;barsDraw();$('barl').querySelector(`[data-a=bcol][data-v="${v}"]`).focus()};
const bdel=v=>{BD.gone.push(...BD.splice(+v,1));barsDraw();($('barl').querySelector('[data-a=bdel]')||$('badd')).focus()};
const badd=()=>{BD.push({id:'a'+uid(),n:'',nm:'',c:freeC()});barsDraw();[...$('barl').querySelectorAll('[data-bi]')].at(-1).focus()};
$('barf').onsubmit=e=>{e.preventDefault();const nb=BD.map((b,i)=>{const nm=b.nm.trim()||CAT[b.id]||`${_t('Attribute')} ${i+1}`;return{id:b.id,n:nm==CAT[b.id]?'':nm,c:b.c}});$('bard').close();
 act(()=>{S.bars=nb;for(const b of BD.gone)delete S.st[b.id]},_t('Attributes saved'))};
// D is the editor draft:{t,cat,w,s:[steps],id?,old?}
function openGoal(t='',g){JT.nx=0;jtLine('jtng',$('gn'),g);const s0=g&&steps(g)[0];D={pl:s0?val(s0):hereV(),id:g?.id,w:g?.w||'',s:g?steps(g).map(q=>({id:q.id,t:q.t,how:q.how,p:q.p,who:q.who,x:xpOf(q),day:q.day||'',time:q.time||'',after:q.after||[],ok:isDone(q)})):[]};
 D.bo=g?{f:'flat',...boOf(g),man:1}:{s:boRnd(),th:boTh(t),c:'',f:fin(),man:0};$('gbo').classList.add('cl');$('gbe').setAttribute('aria-expanded','false');$('gbe').textContent='✏️ '+_t('Edit look');$('gbe').previousElementSibling.textContent='🎲 '+_t('Another one');boDraw();BS.gat=bsOf(g);barUI('gat');$('glr').checked=!!g?.learn;
 TGS.g=tagSt(g);tagRow($('gtg'),TGS.g);$('gpl').innerHTML=opts(D.pl);$('gt').textContent=g?_t('Edit goal'):_t('New goal');$('gok').textContent=g?_t('Save'):_t('Create goal');$('gen').hidden=!!g;$('gn').value=g?g.t:t;$('gx').value=g?.x??200;
 $('gdl').value=g?.dl||'';$('gdlt').value=g?.dlt||'';$('grms').innerHTML=remUI(g?.rem||[]);say('');if(!g){slots();ideas()}rows();page(1);$('gd').showModal();$('gd').scrollTop=0;if(!g)kbOk()&&$('gn').focus()}
// The challenge is made in two pages: first the steps, then the experience each one gives
function page(n){$('g1').hidden=n==2;$('g2').hidden=n!=2;$('gpg').textContent=n==2?_t('2 of 2: experience, place and day'):_t('1 of 2: steps');if(n==2)xpRows();$('gd').scrollTop=0}
const when2=x=>x.day?dayName(x.day)+(x.time?' '+x.time:''):_t('No date');
function xpRows(){const n=D.s.length;$('gxl').innerHTML=D.s.map((x,i)=>`<li data-i="${i}"><div class="xt"><strong>${esc(x.t)}</strong>${i==n-1&&n>1?`<small class="gl2">${_t('Goal')}</small>`:''}<details><summary id="xw-${i}">${when2(x)}</summary><div class="xw"><div class="two"><label>${_t('Day')}<input type="date" data-f="d" value="${x.day}"></label><label>${_t('Time')}<input type="time" data-f="h" value="${x.time}"></label></div></div></details></div><span class="xpi"><input type="number" min="5" max="500" inputmode="numeric" data-f="x" aria-label="${_t('Experience for')} ${esc(x.t)}" value="${x.x}"></span></li>`).join('');same(true);sum()}
const same=(set)=>{const v=D.s[0]?.x,eq=D.s.every(x=>x.x==v);if(set)$('ga').value=eq?v:'';document.querySelectorAll('[data-a=gall]').forEach(b=>b.setAttribute('aria-pressed',eq&&v==b.dataset.v))};
const sum=()=>{const a=D.s.reduce((t,x)=>t+x.x,0),w=num($('gx').value,0,1000,0);$('gsum').textContent=`${_t('In total:')} ${a+w} XP (${a} ${_t('for the steps')} + ${w} ${_t('reward')})`};
function allXp(v){D.s.forEach(x=>x.x=v);document.querySelectorAll('#gxl input').forEach(e=>e.value=v);same();sum()}
$('ga').oninput=e=>{if(e.target.value!=='')allXp(num(e.target.value,5,500,30))};$('ga').onchange=e=>{if(e.target.value!=='')e.target.value=num(e.target.value,5,500,30)};
$('gxl').oninput=e=>{const i=e.target.closest('li').dataset.i,x=D.s[i],v=e.target.value,f=e.target.dataset.f;
 if(f=='x'){x.x=num(v,5,500,30);same(true);sum();return}
 if(f=='d')x.day=v;if(f=='h')x.time=v;$('xw-'+i).textContent=when2(x)};$('gx').oninput=sum;
const say=m=>{$('gm').textContent=m;$('gm').hidden=!m;$('gback').hidden=!D.old};
const addS=()=>D.s.push(inPl({id:uid(),t:'',how:'',x:30,day:'',time:'',after:[],nu:true}));
$('gpl').onchange=()=>{D.pl=$('gpl').value;D.s.forEach(inPl);autoTh();boDraw();rows()};
// Two ways to write the steps: one box each, or a text where every comma (or new line) is a step
const asText=()=>S.em=='text';
function rows(){const n=D.s.length,tx=asText();bview();$(tx?'mt2':'mb2').checked=true;$('gl').hidden=tx;$('gq').hidden=!tx;$('sadd').hidden=tx||n>=MAXS;
 if(tx){D.base=D.s.map(x=>({...x,after:[...x.after]}));$('gw').value=D.s.map(x=>x.t).filter(Boolean).join(', ');return preview()}
 $('gl').innerHTML=D.s.map((x,i)=>`<div class="st ${i==n-1?'end':''}" data-s="${x.id}"><div class="s1"><b>${i+1}</b><input id="st-${x.id}" data-f="t" maxlength="90" enterkeyhint="next" autocomplete="off" aria-label="${_t('Step')} ${i+1}" placeholder="${i==n-1&&n>1?_t('The goal'):_t('Write a step')}" value="${esc(x.t)}"></div><details ${x.op?'open':''}><summary><span><span>${_t('Options')}</span>${i==n-1?', '+_t('Goal').toLowerCase():''}${x.ok?_t(', done'):''}</span></summary><div class="sb"><button type="button" data-a="sup" data-v="${x.id}" aria-label="${_t('Move up')}" ${i?'':'disabled'}>${I('up')}</button><button type="button" data-a="sdown" data-v="${x.id}" aria-label="${_t('Move down')}" ${i<n-1?'':'disabled'}>${I('down')}</button><button type="button" data-a="sdel" data-v="${x.id}" aria-label="${_t('Remove')}" ${n>1?'':'disabled'}>${I('x')}</button></div></details></div>`).join('')}
// Splits a text into step titles. Keeps decimals such as 1,5 and the commas of steps that already had them
function split(s,known=[]){known=known.filter(t=>/[,;]/.test(t)).sort((x,y)=>y.length-x.length);known.forEach((t,i)=>s=s.split(t).join(`\u0001${i}\u0002`));
 return s.split(/[\n;]|,(?!\d)|(?<!\d),/).map(x=>x.replace(/\u0001(\d+)\u0002/g,(m,i)=>known[i]).replace(/^\s*(?:[-*•]|\d+[.)])\s+/,'').replace(/\s+/g,' ').trim().replace(/\.$/,'').slice(0,90)).filter(Boolean).map(x=>x[0].toUpperCase()+x.slice(1))}
function fromText(){const l=split($('gw').value,D.base.map(x=>x.t)),b=D.base.filter(x=>x.t),left=new Set(b),s=l.slice(0,MAXS);D.over=l.length>MAXS;
 if(s.length==b.length&&s.every((t,i)=>t==b[i].t)){D.s=b.map(x=>({...x,after:[...x.after]}));return preview()}
 const hit=s.map(t=>{const x=b.find(x=>left.has(x)&&x.t==t);left.delete(x);return x});
 D.s=s.map((t,i)=>{const x=hit[i]||(D.id&&s.length==b.length&&left.has(b[i])&&b[i]);const y=x?{...x,t}:inPl({id:uid(),t,how:'',x:30});return{...y,nu:true,after:[]}});preview()}
function preview(){const l=D.s.filter(x=>x.t);bview();$('gr').innerHTML=l.map(x=>`<li><strong>${esc(x.t)}</strong></li>`).join('');$('gk2').textContent=D.over?_t('The limit is 15 steps: the rest will not be saved.'):l.length?l.length+' '+(l.length==1?_t('step'):_t('steps')):_t('Your steps will appear here.')}
$('gw').oninput=fromText;
document.querySelectorAll('[name=sm]').forEach(e=>e.onchange=()=>{S.em=e.value;save();D.over=false;if(!D.s.length)slots();rows()});
const slots=()=>{while(D.s.length<3)addS()};
$('gl').addEventListener('toggle',e=>{const x=D.s.find(x=>x.id==e.target.closest('[data-s]')?.dataset.s);if(x)x.op=e.target.open},true);
// Enter goes to the next box instead of sending the form
$('gl').addEventListener('keydown',e=>{if(e.key!='Enter'||e.target.dataset.f!='t'||e.isComposing)return;e.preventDefault();const i=D.s.findIndex(x=>'st-'+x.id==e.target.id),n=D.s[i+1];if(n)$('st-'+n.id).focus();else if(D.s[i].t.trim()&&D.s.length<MAXS)A.sadd()});
const MAXS=15;
$('gl').addEventListener('input',e=>{const x=D.s.find(x=>x.id==e.target.closest('[data-s]').dataset.s),f=e.target.dataset.f,v=e.target.value;
 if(f=='t'){x.t=v;bview();}if(f=='x')x.x=num(v,5,500,30)});
function shift(id,d){if(D.s.every((x,i)=>x.nu||(i?x.after.length==1&&x.after[0]==D.s[i-1].id:!x.after.length)))D.s.forEach(x=>{x.nu=true;x.after=[]}); // plain list: the visible order wins
 const i=D.s.findIndex(x=>x.id==id),[x]=D.s.splice(i,1);D.s.splice(i+d,0,x);x.nu=true;x.after=[];rows();$('st-'+id).focus()}
// Fixes dependencies: moved or new steps go in sequence and loose ones lead to the goal
function tidy(s){const z=s.length-1,pos=new Map(s.map((x,i)=>[x.id,i]));
 s.forEach((x,i)=>{const had=x.after.length;x.after=x.after.filter(j=>pos.get(j)<i);if(i&&!x.after.length&&(had||x.nu))x.after=[s[i-1].id];
  const n=s[i+1];if(x.nu&&n&&!n.nu&&(i?n.after.length==1&&n.after[0]==s[i-1].id:!n.after.length))n.after=[x.id]});
 const used=new Set(s.flatMap(x=>x.after));s.forEach((x,i)=>{if(i<z&&!used.has(x.id))s[z].after.push(x.id)});return s}
// Every step goes where the goal is
const inPl=x=>Object.assign(x,unval(D.pl),{gp:false});
function put2(d,m){d.s.forEach(inPl);if(D.s.some(x=>x.t))D.old={w:D.w,s:D.s};D.w=d.w||'';D.s=d.s;if(d.t)$('gn').value=d.t;autoTh();say(m);rows()}
// --- Boss look: shape, theme and colour, with a preview. The size follows the number of steps ---
const bN=()=>D.s.filter(x=>x.t.trim()).length;
function bview(){if(!D.bo)return;const n=bN(),t=Bosses.tierOf(n);$('gbv').innerHTML=tileS+Bosses.svg({...D.bo,tier:t})+`<span class="sz">${[_t('Small|goal'),_t('Medium|goal'),_t('Big|goal')][t]}${n?` · ${n} ${n==1?_t('step'):_t('steps')}`:''}</span>`}
function boDraw(){const o=D.bo,B=Bosses,b=(v,svg,on,l)=>`<button type="button" data-a="bo" data-v="${v}" aria-pressed="${on}">${svg}<span>${l}</span></button>`,cs=[...new Set([...B.PALETTE,...(o.c?[o.c]:[])])].filter(c=>c!=B.COL[o.th]),sw=(v,c,on,l)=>`<button type="button" data-a="bo" data-v="c:${v}" aria-label="${l}" aria-pressed="${on}"><i style="background:${c}"></i></button>`;
 $('gbs').innerHTML=B.SHAPES.map(s=>b('s:'+s,B.svg({...o,s,fit:1}),o.s==s,B.SNAME[s])).join('');
 $('gbf').innerHTML=Object.entries(People.FI).map(([f,n])=>b('f:'+f,B.svg({...o,f,fit:1}),o.f==f,n[0])).join('');
 $('gbt').innerHTML=B.THEMES.map(th=>b('th:'+th,B.svg({...o,th,fit:1}),o.th==th,B.NAME[th])).join('');
 $('gbc').innerHTML=sw('',B.COL[o.th],!o.c,_t('Colour of the theme'))+cs.map((c,i)=>sw(c,c,o.c==c,`${_t('Colour')} ${i+1}`)).join('');bview()}
// While the theme was not chosen by hand, it follows the words of the goal
const autoTh=()=>{if(D.bo&&!D.bo.man){const th=boTh($('gn').value);if(th!=D.bo.th){D.bo.th=th;boDraw()}}};$('gn').addEventListener('input',autoTh);
// Ready-made goals shown when creating a challenge. [index in TPL], in display order
const IDEAS=[4,1,2,5,6,3,7,0];
const ideaCard=i=>{const x=TPL[i];return`<button type="button" data-a="ideax" data-v="${i}" aria-pressed="${D.idea==i}">${Bosses.svg({s:D.bo.s,f:D.bo.f,th:Bosses.theme(x.t),tier:Bosses.tierOf(x.s.length),fit:1})}<span><strong>${x.t}</strong><small>${CAT[x.cat]}, ${x.s.length} ${_t('steps')}</small></span></button>`};
// The ideas open in their own window, with a search box and a filter by attribute
function ideas(){$('gi').innerHTML=`${D.idea!=null&&TPL[D.idea]?ideaCard(D.idea):''}<button type="button" class="alt" data-a="ideasopen">💡 ${_t('See ideas')} · ${IDEAS.length}</button>`}
let idQ={s:'',c:''};
function idDraw(){const n=norm(idQ.s.trim()),l=IDEAS.filter(i=>(!idQ.c||TPL[i].cat==idQ.c)&&(!n||norm(TPL[i].t+' '+TPL[i].s.map(x=>x[0]).join(' ')).includes(n)));
 $('idl').innerHTML=l.map(ideaCard).join('')||`<p class="muted">${_t('Nothing matches. Try other words or filters.')}</p>`;
 $('idc').innerHTML=[['',_t('All|filter')],...Object.entries(CAT)].map(([k,v])=>`<button type="button" data-a="idc" data-v="${k}" aria-pressed="${idQ.c==k}">${v}</button>`).join('')}
function ideasOpen(){xOpen(`<h2 class="mkh">${_t('Ideas to get you started')}</h2><p class="muted">${_t('Tap one to load its steps. You can change everything.')}</p><label class="msr">${I('search')}<input id="ids" type="search" autocomplete="off" placeholder="${_t('Search…')}" value="${esc(idQ.s)}"></label><div class="seg3 wrap" id="idc"></div><div id="idl" class="gi"></div><div class="row"><button type="button" class="alt" data-a="xclose">${_t('Close')}</button></div>`);$('xd').classList.add('coll');idDraw();$('ids').oninput=e=>{idQ.s=e.target.value;idDraw()}}
function idea(i){D.idea=i;load(TPL[i]);ideas();$('gm').scrollIntoView({block:'nearest'})}
const load=(tp,t)=>{const d=fromT(tp);put2({...d,t:t||d.t,s:tidy(d.s)},_t('Template loaded: change anything you like.'))};
function template(){const t=$('gn').value.trim();if(!t){say(_t('First write what you want to achieve.'));kbOk()&&$('gn').focus();return}
 const tp=TPL.find(x=>x.re.test(norm(t)));if(!tp)return say(_t('No template for this one yet. Write your own steps below.'));D.idea=TPL.indexOf(tp);const own=t.replace(/^(quiero|i want to|i’d like to) /i,'');load(tp,own[0].toUpperCase()+own.slice(1));ideas()} // keeps the user's own title
// Takes back the reward of a challenge that is no longer complete
function reopen(g){S.xp=Math.max(0,S.xp-g.won);give(g.wa,-1);g.done='';g.won=0;g.wa=null;delete g.sby}
$('gf').onsubmit=e=>{e.preventDefault();const t=$('gn').value.trim(),s=D.s.map(x=>({...x,t:x.t.trim()})).filter(x=>x.t);if(!t||!s.length){say(_t('Write the name and at least one step.'));page(1);$('gm').scrollIntoView({block:'center'});return}
 if(!spOk(BS.gat)){page(1);return spBad('gat')}
 if($('g2').hidden){D.s=D.s.filter(x=>x.t.trim());return page(2)}
 tidy(s);const d={t,ats:BS.gat.ats,sp:spOut(BS.gat),learn:$('glr').checked?1:0,w:D.w,x:num($('gx').value,0,1000,200),s},id=D.id,dd={dl:$('gdl').value,dlt:$('gdl').value?$('gdlt').value:'',rem:remOf($('grm')),tg:TGS.g.tg,hoy:TGS.g.hoy,bo:{s:D.bo.s,th:D.bo.th,c:D.bo.c,f:D.bo.f}};$('gd').close();
 act(()=>{if(!id){const ng=Object.assign(addGoal(d),dd);openG=ng.id;tab='list';return}
  const g=S.g.find(g=>g.id==id),old=steps(g);if(g.done&&(JSON.stringify([atsOf(g),g.sp||'eq'])!=JSON.stringify([d.ats,d.sp])||s.some(x=>!x.ok)))reopen(g);Object.assign(g,{t,ats:d.ats,sp:d.sp,learn:d.learn,x:d.x,...dd});
  const l=s.map((x,i)=>{const q=old.find(q=>q.id==x.id)||stepQ(x,id);return Object.assign(q,{t:x.t,p:x.p,who:x.who||'',x:x.x,after:x.after,fin:i==s.length-1,k:x.day?'main':'side',day:x.day||'',time:x.day&&x.time||''})});
  S.q=S.q.filter(q=>q.g!=id).concat(l);settle(g)},id?_t('Goal updated'):_t('A goal appears'));$('panel').scrollTop=0;if(!id)jtAfter('g',openG)};

// --- Mini quests: an easier step right before another one ---
function halve(t){const m=t.match(/\d+/);if(!m||+m[0]<2)return(_t('Spend 5 minutes on:')+' ')+t[0].toLowerCase()+t.slice(1);const n=Math.ceil(m[0]/2),s=t.replace(m[0],n);return n>1?s:s.replace(/(\b1 )(.*)$/,(x,a,b)=>a+(ES?b.replace(/([aeo])s\b/g,'$1'):b.replace(/^(\S+?)s\b/,'$1')))}
function mprop(id){$('mt').value=halve(S.q.find(q=>q.id==id).t).slice(0,90);$('mm').textContent=_t('It’s a quick idea: change it as you like.')}
$('nd').addEventListener('submit',e=>{e.preventDefault();const id=e.target.dataset.mini,t=$('mt').value.trim(),x=num($('mx').value,5,500,15);if(!t)return;$('nd').close();
 act(()=>{const i=S.q.findIndex(q=>q.id==id),q=S.q[i],n=stepQ({id:uid(),t,how:'',p:q.p,who:q.who,x,after:q.after||[]},q.g);q.after=[n.id];S.q.splice(i,0,n);mcUp('mini')},_t('Mini task added'))});

// --- Buildings and people ---
// Names cannot be empty: marks the field and explains why
function askName(e){if(!e.parentNode.querySelector('.err'))e.insertAdjacentHTML('afterend',`<span class="err" role="alert" style="display:block">${_t('Write a name to continue.')}</span>`);e.setAttribute('aria-invalid',true);e.focus()}
document.addEventListener('input',e=>{if(e.target.getAttribute('aria-invalid')&&e.target.value.trim()){e.target.removeAttribute('aria-invalid');e.target.parentNode.querySelector('.err')?.remove()}});
let eb=null,ep=null,slot=null;
// --- The first day: who you are, your first task, and five first steps with coins on the map (S.fs: d done, w and c things done elsewhere, m folded, x finished) ---
const FDI=()=>[['🧹',_t('Tidy my desk')],['📞',_t('Call Mum')],['💧',_t('Drink some water')],['🏃',_t('Go for a walk')],['📚',_t('Read for 10 minutes')]];
let FD=null;
const fdTown=(v,x,y,o)=>Worlds.svg({...S.ui,e:'real',house:S.be||'iso'},isDark(),v,`<g transform="translate(${x} ${y})scale(1.05)">${People.g(selfO(1,o))}</g>`);
function fdOpen(){let d=$('dia1');if(!d){d=document.createElement('dialog');d.id='dia1';d.setAttribute('aria-labelledby','d1t');document.body.append(d);d.addEventListener('cancel',e=>{e.preventDefault();if(FD?.i)fdStep(0)})}
 S.self??={...People.PRE[0].o};S.self.pr??='n';FD={i:0};flQ.length=0;
 // Whoever starts today does not need the news from before
 if(!S.nw&&!S.log.length){S.nw={r:Object.fromEntries(NEWS.map(n=>[n.id,1]))}}fdStep(0);if(!d.open){d.tabIndex=-1;d.showModal();d.focus({preventScroll:true})}}
function fdStep(i){const d=$('dia1'),dots=`<div class="fdd" aria-hidden="true"><i class="on"></i><i class="${i?'on':''}"></i></div>`;FD.i=i;save();
 if(!i){const o=S.self,ex=k=>'behwa'.split('').every(x=>People.PRE[k].o[x]==o[x]),any=People.PRE.some((_,k)=>ex(k));
  d.innerHTML=`<form class="fdw" novalidate>${dots}<h2 id="d1t">${_t('Who are you?')}</h2><input id="d1n" maxlength="30" autocomplete="off" placeholder="${_t('Your name or nickname')}" aria-label="${_t('Your name or nickname')}" value="${esc(o.n||'')}"><div class="cho" role="group" aria-label="${_t('How should we refer to you?')}">${[['m',_t('He')],['f',_t('She')],['n',_t('Neutral')]].map(([k,n])=>`<button type="button" data-a="fdpr" data-v="${k}" aria-pressed="${o.pr==k}">${n}</button>`).join('')}</div>
  <h3>${_t('Choose your character')}</h3><div class="fdp">${People.PRE.map((p,k)=>`<button type="button" data-a="fdpre" data-v="${k}" aria-pressed="${any?ex(k):!k}" aria-label="${_t('Character')} ${k+1}">${People.svg(People.ready({...p.o,g:o.g||'adult'},fin()))}</button>`).join('')}</div><p class="muted">${_t('You can change the clothes, the town and the colours later, whenever you like.')}</p><div class="fdf"><button class="go wide">${_t('Next')}</button></div></form>`;
  $('d1n').oninput=e=>{S.self.n=e.target.value.trim();save()};d.querySelector('form').onsubmit=e=>{e.preventDefault();if(!S.self.n)return askName($('d1n'));fdStep(1)}}
 else{d.innerHTML=`<form class="fdw t" novalidate><div class="fda">${fdTown('300 640 440 352',470,812,{p:'wave',m:'happy'})}</div><button type="button" class="alt fdx" data-a="fdskip">${_t('Not now|skip')}</button><div class="fdb">${dots}<h2 id="d1t">${_t('What do you have to do today?')}</h2><input id="d1q" maxlength="200" autocomplete="off" enterkeyhint="done" placeholder="${_t('Buy bread')}" aria-labelledby="d1t"><p class="muted">${_t('Or tap one to start:')}</p><div class="fdc">${FDI().map(([e,t])=>`<button type="button" data-a="fdi" data-v="${esc(t)}">${e} ${t}</button>`).join('')}</div><button class="go wide">${_t('Put it in my house')}</button></div></form>`;
  d.querySelector('form').onsubmit=e=>{e.preventDefault();const t=$('d1q').value.trim();if(!t)return $('d1q').focus();fdEnd(t)}}
 d.scrollTop=0}
function fdEnd(t){FD=null;S.tu=1;setL(IK,'1');S.fs??={d:{}};if(t){const o=parse(t);S.q.push({...Q(o.t,'house',o.k,o.day,o.time,o.items),n:o.n,hoy:1})}$('dia1').close();sel=null;tab='map';flash('👋 '+byPr(_t('Welcome, |m'),_t('Welcome, |f'),_t('Welcome, |n'))+S.self.n+'!');fix();save();draw();look(P[S.at].x,P[S.at].y+60);}
const FS=()=>[['t',_t('Create your first task'),10,()=>S.q.length>0,()=>A.new()],['d',_t('Complete it|task'),10,()=>total()>0,()=>{const q=S.q.find(q=>!isDone(q)&&!q.shop&&!locked(q));if(q)A.pick(q.p);else A.new()}],
 ['w',_t('Put on something from the wardrobe'),10,()=>S.fs.w,()=>A.collo()],['c',_t('Choose the colours of your town'),10,()=>S.fs.c,()=>{A.ui();A.ut('c')}],['g',_t('Create your first goal'),20,()=>S.g.length>0,()=>A.newgoal()]];
// Gives the coins of each step the moment it is done, wherever you do it
function fdCheck(){const f=S.fs;if(!f||f.x||visit)return;let n=0;for(const[k,t,c,ok]of FS())if(!f.d[k]&&ok()){f.d[k]=1;coin(c);n++;flash(`🌱 ${t} · +${c} 🪙`)}if(FS().every(([k])=>f.d[k])){f.x=1;flash('🎉 '+_t('First steps done! The town is yours.'))}if(n)save()}
function fdCard(){let b=$('fsc');const f=S.fs,on=f&&!f.x&&S.tu&&!visit&&!deco&&placing==null&&!moving&&document.body.classList.contains('clean');if(!on){b?.remove();return}fdCheck();if(f.x)return b?.remove();
 if(!b){b=document.createElement('section');b.id='fsc';b.className='fsc';$('mw').append(b)}const l=FS(),n=l.filter(([k])=>f.d[k]).length,now=l.find(([k])=>!f.d[k])[0];
 b.innerHTML=`<button type="button" class="h" data-a="fsm" aria-expanded="${!f.m}"><b>🌱 ${_t('First steps')}</b><small>${n} ${_t('of')} ${l.length}</small>${I('next')}</button>${f.m?'':l.map(([k,t,c])=>f.d[k]?`<div class="r ok"><i>✓</i>${t}<b>+${c} 🪙</b></div>`:`<button type="button" class="r${k==now?' now':''}" data-a="fsgo" data-v="${k}"><i></i>${t}<b>+${c} 🪙</b></button>`).join('')}`}
// While the first task waits, a bubble over its building says what to do
const fdBub=(i,l)=>S.fs&&!S.fs.x&&S.fs.d.t&&!S.fs.d.d&&l.length&&i==(S.q.find(q=>!isDone(q)&&!q.shop&&!locked(q))?.p)?`<em class="fsb">👇 ${_t('Tap me and complete it')}</em>`:'';
const rv=n=>document.querySelector(`[name=${n}]:checked`)?.value;
const near=()=>{const a=SL[P[sel&&!isZone()?sel:S.at].s];return free().sort((x,y)=>Math.hypot(SL[x][0]-a[0],SL[x][1]-a[1])-Math.hypot(SL[y][0]-a[0],SL[y][1]-a[1]))[0]};
// --- Building editor: each with its model, style, colours and decoration ---
// --- Start tutorial: everything is chosen step by step; each change shows and saves at once ---
let TU=null;
const TT=[[_t('Hi'),_t('This is Questby')],[_t('Character'),_t('Your character')],[_t('Look'),_t('Face, hair and clothes')],[_t('Avatar'),_t('Your avatar')],[_t('Buildings'),_t('Your buildings')],[_t('World'),_t('Your world')],[_t('Colours'),_t('Colours and buttons')],[_t('Start'),_t('All set')]];
function tDraw(){const{i}=TU,G=People,K=Theme,F=Worlds,u=S.ui,o=S.self,a=S.av,dk=isDark(),f=fin(),house={house:S.be||'iso'},
 b=(k,v,x,on,al='',c='xo')=>`<button type="button" class="${c}" data-a="ts" data-v="${k}:${v}" aria-pressed="${!!on}" ${al?`aria-label="${al}"`:''}>${x}</button>`,
 sw=(k,n,l,v,N)=>`<h3>${n}</h3><div class="xc">${l.map((c,j)=>b(k,j,`<i style="background:${c}"></i>`,v==j,n+' '+(N?N[j].toLowerCase():j+1),'')).join('')}</div>`,
 cho=(k,n,l,v,id='')=>`<h3>${n}</h3><div class="cho" ${id?`id="${id}"`:''}>${Object.entries(l).map(([x,t])=>b(k,x,Array.isArray(t)?t[0]:t,v==x,'','')).join('')}</div>`,
 wr=(k,v,x)=>`<button type="button" class="xo tx" data-a="ts" data-v="ui.${k}:${v}" aria-pressed="${u[k]==v}" ${K.attrs({...u,[k]:v})} style="${K.css({...u,[k]:v})}">${x}</button>`,dice=`<div class="row" style="margin:0 0 12px"><button type="button" class="alt" data-a="ts" data-v="rnd:1">🎲 ${_t('Random character')}</button></div>`,nm=n=>n.n||(Array.isArray(n)?n[0]:n),
 grid=(k,T)=>`<div class="xg${Object.keys(T).length==5?' five':''}">${Object.entries(T).map(([v,n])=>b('self.'+k,v,G.svg(G.ready({...o,[k]:v},f))+`<span>${nm(n)}</span>`,o[k]==v)).join('')}</div>`;
 $('tt').textContent=TT[i][1];$('tn').textContent=`${_t('Step')} ${i+1} ${_t('of')} ${TT.length}`;$('tp').style.width=(i+1)/TT.length*100+'%';
 const me=p=>`<g transform="translate(470 812)scale(${i==1||i==2?1.15:.95})">${G.g(selfO(1,{p,m:i==7?'happy':'normal'}))}</g>`,V={1:'290 700 420 165',2:'290 700 420 165',4:'280 470 560 420',6:'500 610 540 290'};
 $('tv').innerHTML=i==3?`<div class="tav">${svgA()}<span>${svgA()}</span></div>`:F.svg({...u,...house},dk,V[i]||'300 665 440 230',i==4||i==6?'':me(i==7?'cheer':'wave'))+(i==6?(`<div class="pin" style="left:50%;top:82%;height:136px"><span class="mki"><i class="tk">${I('ok')}</i></span><b>${_t('Supermarket')}</b></div>`):'');
 $('tb').innerHTML=[()=>`<p>${_t('Write down what you have to do and place it in a town you build. Each task gives experience, and big things become goals with steps.')}</p><label>${_t('What should we call you?')}<input id="tname" maxlength="30" autocomplete="off" placeholder="${_t('Your name or nickname')}" value="${esc(o.n||'')}"></label><label>${_t('Your birthday (optional)')}</label>${bdIn('s',S.bd)}<p class="fine">${_t('Your friends will see the day and month, never the year.')}</p>${langs()}${cho('self.pr',_t('How should we refer to you?'),{m:_t('He'),f:_t('She'),n:_t('Neutral')},o.pr,'tpr')}<p class="muted">${_t('Now choose how everything looks. You can change it any time.')}</p>`,
 ()=>`${dice}<div class="xg">${G.PRE.map((p,j)=>b('pre',j,G.svg(G.ready({...p.o,g:o.g||'adult',s:'behwa'.split('').every(k=>p.o[k]==o[k])?o.s:p.o.s},f)),'behwa'.split('').every(k=>p.o[k]==o[k]),_t('Example')+' '+(j+1))).join('')}</div>${cho('self.g',_t('Age'),G.AG,o.g||'adult')+sw('self.s',_t('Skin'),G.SK,o.s,G.SN)}<h3>${_t('Drawing style')}</h3><div class="xg six">${Object.entries(G.FI).map(([v,n])=>b('fi',v,G.svg(G.ready(o,v))+`<span>${n[0]}</span>`,f==v)).join('')}</div><p class="muted">${_t('On the next page you choose the face, hair and clothes.')}</p>`,
 ()=>`${dice}<h3>${_t('Body')}</h3>${grid('b',G.BD)}<h3>${_t('Face')}</h3>${grid('e',G.EY)}${cho('self.a',_t('Accessory'),G.AC,o.a)}<h3>${_t('Hair')}</h3>${grid('h',G.HS)}${sw('self.hc',_t('Hair colour'),G.HC,o.hc)}<h3>${_t('Clothes')}</h3>${grid('w',Object.fromEntries(Object.entries(G.WE).filter(([k])=>has('w:'+k))))}${sw('self.c',_t('Clothes colour'),G.CC,o.c)}`,
 ()=>`<div class="row" style="margin:0 0 12px"><button type="button" class="alt" data-a="av">${a.ph?_t('Change my photo'):_t('Use my own photo')}</button></div><div class="xg">${[...(a.ph?[['photo',_t('My photo')]]:[]),...Object.entries(Avatar.IM)].map(([v,n])=>b('av.k',v,svgA({...a,k:v}),a.k==v,n)).join('')}</div>${a.k=='photo'?'':`<h3>${_t('Skin')}</h3><div class="xc">${Avatar.PL.map(([v,n])=>b('av.p',v,v<0?'<i class="own"></i>':`<i style="background:${G.SK[v]}"></i>`,a.p==v,n,'')).join('')}</div>`}<h3>${_t('Border')}</h3><div class="xg av3">${Object.entries(Avatar.BO).map(([v,n])=>b('av.b',v,svgA({...a,b:v})+`<span>${n}</span>`,a.b==v)).join('')}</div>${sw('av.bc',_t('Border colour'),Avatar.BC,a.bc)}${a.k=='photo'?'':`<h3>${_t('Background')}</h3><div class="xg av3">${Object.entries(Avatar.FN).map(([v,n])=>b('av.f',v,svgA({...a,f:v})+`<span>${n}</span>`,a.f==v)).join('')}</div>`+sw('av.fc',_t('Background colour'),Avatar.FC,a.fc)}`,
 ()=>`<div class="wd">${Object.entries(Buildings.ES).map(([v,n])=>b('be',v,`<span class="duo">${Buildings.svg({m:'house',e:v,c:COL[0],w:0,x:'none'})+Buildings.svg({m:'tower',e:v,c:COL[5],w:0,x:'none'})}</span><span>${n[0]}</span>`,house.house==v)).join('')}</div><p class="muted">${_t('Later you can give each building its own style, colour and decoration.')}</p>`,
 ()=>`<div class="wd">${Object.entries(F.MUN).map(([v,n])=>b('ui.f',v,F.svg({...u,...house,f:v},dk)+`<span>${n[0]}</span>`,u.f==v)).join('')}</div>${cho('ui.e',_t('Season'),F.EST,u.e)+cho('ui.l',_t('Map light'),F.LUZ,u.l)}`,
 ()=>`<h3>${_t('Colour')}</h3><div class="wd">${Object.entries(K.CO).map(([v,n])=>wr('c',v,`<span class="dots"><i style="background:${n[1]}"></i><i style="background:${n[2]}"></i></span><small>${n[0]}</small>`)).join('')}</div><h3>${_t('Buttons')}</h3><div class="wd">${Object.entries(K.BO).map(([v,n])=>wr('b',v,`<span class="sm"><span class="go">${_t('Save')}</span></span><small>${n[0]}</small>`)).join('')}</div><h3>${_t('Icons')}</h3><div class="wd">${Object.entries(K.IC).map(([v,n])=>wr('i',v,`<span class="sm">${I('map')+I('cal')+I('hero')}</span><small>${n[0]}</small>`)).join('')}</div>`,
 ()=>`<ul class="how"><li>${_t('Tap a building to see its tasks and walk there.')}</li><li>${_t('With Create, in the middle of the bar, you add tasks, goals, lists, people and buildings.')}</li><li>${_t('In Tasks you have what is for today, your favourites and everything else.')}</li></ul>${S.ex?`<h3>${_t('How do you want to start?')}</h3><div class="wd two2">${b('go','empty',('<strong>'+_t('Empty town')+'</strong><small>'+_t('The buildings are there, with no tasks or experience.')+'</small>'),TU.go=='empty','','xo op')+b('go','demo',('<strong>'+_t('With samples')+'</strong><small>'+_t('Tasks, a goal and skills to try out.')+'</small>'),TU.go=='demo','','xo op')}</div>`:''}<p class="muted">${_t('The font, the avatar shape and everything else can be changed in Character: tap your photo, top left.')}</p>`][i]();
 $('tbk').hidden=!i;$('tgo').textContent=i==TT.length-1?_t('Enter the town'):_t('Next')}
const tStep=n=>{TU.i=n;TU.max=Math.max(TU.max||0,n);draw();$('tb').scrollTop=0;$('tt').focus()};
// The tutorial cannot be left or continued without a name and a form of address
const named=()=>{if(S.self.n&&S.self.pr)return true;if(TU.i)tStep(0);if(!S.self.n)askName($('tname'));else{const e=$('tpr');if(!e.querySelector('.err'))e.insertAdjacentHTML('beforeend',`<span class="err" role="alert" style="display:block;width:100%">${_t('Choose how we should refer to you.')}</span>`);e.querySelector('button').focus()}return false};
$('td').addEventListener('cancel',e=>{e.preventDefault();if(named())$('skd').showModal()});
// Skipping: whatever was not chosen yet is picked at random
function surprise(){const p=t=>{const k=Object.keys(t);return k[Math.random()*k.length|0]},m=TU?.max||0,K=Avatar,T=Theme;
 if(m<1){S.self={...People.random(),n:S.self.n,pr:S.self.pr};S.fi=p(People.FI)}
 if(m<3)S.av={...S.av,k:p(K.IM),p:Math.random()<.5?-1:+p(People.SK),g:p(K.GE),s:p(K.FO),b:p(K.BO),bc:+p(K.BC),f:p(K.FN),fc:+p(K.FC)};
 if(m<4)S.be=p(Buildings.ES);if(m<5)S.ui={...S.ui,f:p(Worlds.MUN),e:'real'};if(m<6)S.ui={...S.ui,t:p(T.FU),c:p(T.CO),b:p(T.BO),i:p(T.IC)};fix();save()}
const byPr=(m,f,n)=>({m,f}[S.self?.pr]??n);
$('tf').onsubmit=e=>{e.preventDefault();if(!named())return;if(TU.i<TT.length-1)return tStep(TU.i+1);const v=TU.go=='empty'&&S.ex;S.tu=1;$('td').close();if(v)A.zero();look(P[S.at].x,P[S.at].y)};
$('td').addEventListener('input',e=>{if(e.target.id=='tname'){S.self.n=e.target.value.trim();save()}});
// Closing or skipping keeps what was chosen so far
$('td').addEventListener('close',()=>{if(!S.self.n||!S.self.pr){$('td').showModal();return void named()}TU=null;S.tu=1;save();draw();toast(byPr(_t('Welcome, |m'),_t('Welcome, |f'),_t('Welcome, |n'))+S.self.n+'!')});
let Z=null,newM='';const ZT={m:_t('Model'),e:_t('Style'),c:_t('Colour'),x:_t('Decoration'),o:_t('More')};
function openB(id,s){eb=id||null;slot=s??near();if(!id&&slot==null)return toast(_t('No free plots left. Move or demolish a building.'));
 const b=id?S.b[id]:{n:'',m:newM||'house',c:COL[Math.random()*COL.length|0],a:''};newM='';Z={o:houseOf(b),n:b.n,a:b.a||'',t:'m',all:false};$('bt').textContent=id?_t('Edit building'):_t('Create building');$('bok').textContent=id?_t('Save'):_t('Create');$('bn').value=b.n;zDraw();$('bd').showModal();if(!id&&kbOk())$('bn').focus()}
function zDraw(){const{o,t}=Z,K=Buildings,card=(k,v,n,d='')=>`<button type="button" class="xo" data-a="zs" data-v="${k}:${v}" aria-pressed="${o[k]==v}">${svgM({...o,[k]:v})}<span>${n}</span>${d}</button>`,sw=(k,n,l,f)=>`<h3>${n}</h3><div class="xc">${l.map((c,i)=>`<button type="button" data-a="zs" data-v="${k}:${f?i:c}" aria-label="${n} ${i+1}" aria-pressed="${o[k]==(f?i:c)}"><i style="background:${c}"></i></button>`).join('')}</div>`;
 $('zv').innerHTML=svgM(o);$('zn').innerHTML=Object.entries(ZT).map(([k,n])=>`<button type="button" data-a="zt" data-v="${k}" aria-pressed="${k==t}">${n}</button>`).join('');
 $('zb').innerHTML=t=='m'?`<div class="xg t3">${Object.entries(K.MOD).map(([k,n])=>K.PREM.includes(k)&&!has('b:'+k)?`<button type="button" class="xo lk" data-a="buy" data-v="b:${k}">${svgM({...o,m:k})}<span>🔒 ${n}</span></button>`:card('m',k,n)).join('')}</div>`
 :t=='e'?`<div class="xg five">${Object.entries(K.ES).map(([k,n])=>card('e',k,n[0])).join('')}</div><label class="xe"><input type="checkbox" id="za" ${Z.all?'checked':''}>${_t('Use this style for the whole town')}</label>`
 :t=='c'?sw('c',_t('Colour'),COL)+sw('w',_t('Wall'),K.PAR,1):t=='x'?`<div class="xg t3">${Object.entries(K.AD).map(([k,n])=>card('x',k,n)).join('')}</div>`
 :`<label>${_t('Real address, if it has one')}<input id="ba" maxlength="120" placeholder="${_t('Street, number and city')}" value="${esc(Z.a)}"></label><p class="muted">${_t('Only used to open real-world directions.')}</p>${eb?`<div class="row"><button type="button" class="alt" data-a="move">${_t('Move on the map')}</button>${eb=='house'?'':('<button type="button" class="alt" data-a="bdemo">'+_t('Demolish')+'</button>')}</div>`:''}`}
$('bd').addEventListener('input',e=>{if(e.target.id=='ba')Z.a=e.target.value;if(e.target.id=='za')Z.all=e.target.checked});
$('bf').onsubmit=e=>{e.preventDefault();const n=$('bn').value.trim();if(!n)return askName($('bn'));const{x,...k}=Z.o,o={n,...k,d:x,a:Z.a.trim()},id=eb||'u'+uid(),all=Z.all;$('bd').close();
 act(()=>{S.b[id]={...(S.b[id]||{s:slot}),...o};if(all){S.be=o.e;for(const i in S.b)S.b[i].e=o.e}},all?_t('The whole town changes style'):eb?_t('Building updated'):n+(' '+_t('is now in your town')));if(!eb)A.pick(id)};
let pLook=null;const pShow=()=>$('pm').innerHTML=svgP({o:pLook});
function openPd(id,b){ep=id||null;const x=id?S.pp.find(p=>p.id==id):{n:'',r:'',o:People.PRE[Math.random()*People.PRE.length|0].o,b:b||(free().length?'new':'house')};pLook={...lookOf(x)};$('pt').textContent=id?_t('Edit person'):_t('Create person');$('pok').textContent=id?_t('Save'):_t('Create');$('pdel').hidden=!id;$('pn').value=x.n;$('pr').value=x.r||'';$('pbdw').innerHTML=bdIn('p',x.bd);pShow();
 $('pb').innerHTML=(free().length?('<option value="new">'+_t('Build them a new house')+'</option>'):'')+ids.map(i=>`<option value="${i}">${esc(P[i].n)}</option>`).join('');$('pb').value=x.b;const fl=FR.f;$('pfrw').hidden=!fl.length&&!x.fr;$('pfr').innerHTML=`<option value="">${_t('No one')}</option>`+fl.map(f=>`<option value="${f.u}">${esc(nick(f.u))}</option>`).join('')+(x.fr&&!fl.some(f=>f.u==x.fr)?`<option value="${esc(x.fr)}">?</option>`:'');$('pfr').value=x.fr||'';$('pd').showModal();$('pd').scrollTop=0;if(!id&&kbOk())$('pn').focus()}
// --- Character editor: your own (me) or a townsperson ---
let X=null;
const XT={per:_t('Ready-made'),b:_t('Body'),e:_t('Face'),h:_t('Hair'),w:_t('Clothes'),f:_t('Paint')},{w:XTW,...XTM}=XT; // XTM: yours, without clothes (they are in the wardrobe)
function openLook(me,o,ok){X={me,o:{...o},n:S.self?.n||'',f:fin(),t:'per',ok};$('ct').textContent=me?(S.self?_t('Your character'):_t('Choose your character')):_t('Look');$('cc').textContent=me&&!S.self?_t('Decide later'):_t('Cancel');xDraw();$('ch').showModal();xTip()}
function xTip(){$('xtip')?.remove();const c=$('cc');if(X?.me&&c.textContent==_t('Decide later')){c.parentElement.style.position='relative';c.insertAdjacentHTML('beforebegin',`<div id="xtip" class="xtip" role="note">${_t('Not sure? Skip it and change it later in Character.')}</div>`)}}
function xFoot(){const c=$('cc'),f=c.parentElement,g=f.querySelector('button.go');g.dataset.t??=g.textContent;$('xmod')?.remove();
 if(X?.me&&X.t=='per'){c.insertAdjacentHTML('afterend',`<button type="button" id="xmod" class="alt" data-a="xt" data-v="b">${_t('Modify')}</button>`);g.textContent=_t('This one!')}else g.textContent=g.dataset.t}
function xDraw(){setTimeout(xFoot);const{o,t,me}=X,G=People,R=(l,x)=>G.ready(l,X.f,x),pet=!!o.pet,T=pet?{per:XT.per,w:_t('Colour'),f:XT.f}:me?XTM:XT;
 const card=(k,v,n,l,on,f,al)=>`<button type="button" class="xo" ${al?`aria-label="${al}"`:''} data-a="xs" data-v="${k}:${v}" aria-pressed="${on}">${G.svg(G.ready(l,f||X.f))}${n?`<span>${n}</span>`:''}</button>`;
 const lk=(id,l,n,f)=>`<button type="button" class="xo lk" data-a="buy" data-v="${id}">${G.svg(G.ready(l,f||X.f))}<span>🔒 ${n}</span></button>`;
 const pets=(l=x=>({pet:x}))=>`<div class="xg">${Object.entries(Pets.PETS).map(([v,p])=>card('pet',v,p.n,l(v),o.pet==v)).join('')}</div>`;
 const grid=(k,T)=>`<div class="xg${Object.keys(T).length==5?' five':''}">${Object.entries(T).map(([v,n])=>card(k,v,n.n||(Array.isArray(n)?n[0]:n),{...o,[k]:v},o[k]==v)).join('')}</div>`;
 const nat=(k,n)=>`<h3>${n}</h3><div class="row" style="margin:0 0 6px"><button type="button" class="alt xh" data-a="xs" data-v="${k}:-1" aria-pressed="${o[k]==null||o[k]<0}">${_t('Its own colour')}</button></div>`;
 const sw=(k,n,l)=>`${n?`<h3>${n}</h3>`:''}<div class="xc">${l.map((c,i)=>`<button type="button" data-a="xs" data-v="${k}:${i}" aria-label="${n} ${l==G.SK?G.SN[i].toLowerCase():i+1}" aria-pressed="${o[k]===i}"><i style="background:${c}"></i></button>`).join('')}</div>`;
 const chip=(k,n,T)=>`<h3>${n}</h3><div class="row" style="margin:0">${Object.entries(T).map(([v,x])=>`<button type="button" class="alt xh" data-a="xs" data-v="${k}:${v}" aria-pressed="${o[k]==v}">${x}</button>`).join('')}</div>`;
 const same=p=>Object.keys(p).every(k=>p[k]===o[k]),ps=()=>`<div class="xg">${G.PRE.map((p,i)=>card('pre',i,'',p.o,same(p.o),0,_t('Example')+' '+(i+1))).join('')}</div>`;
 $('cv').innerHTML=G.svg(R(o,me?{p:'wave'}:{p:'wave'}),true);
 $('cn').innerHTML=Object.entries(T).map(([k,n])=>`<button type="button" data-a="xt" data-v="${k}" aria-pressed="${k==t}">${n}</button>`).join('');
 $('cb').innerHTML=t=='per'&&me?`<p class="muted">${_t('Press one. Then you can change anything you like.')}</p><div class="xg four">${G.PRE.map((p,i)=>card('pre',i,'',p.o,same(p.o),0,_t('Example')+' '+(i+1))).join('')}</div>
 <div class="row"><button type="button" class="alt" data-a="xr">🎲 ${_t('Random character')}</button></div>
 <label>${_t('Your name')}<input id="xn" maxlength="30" autocomplete="off" placeholder="${_t('Your name or nickname')}" value="${esc(X.n)}"></label>${chip('pr',_t('How should we refer to you?'),{m:_t('He'),f:_t('She'),n:_t('Neutral')})}`
 :t=='per'?`${me?`<label>${_t('Your name')}<input id="xn" maxlength="30" autocomplete="off" placeholder="${_t('Your name or nickname')}" value="${esc(X.n)}"></label>${chip('pr',_t('How should we refer to you?'),{m:_t('He'),f:_t('She'),n:_t('Neutral')})}`:''}<div class="row"><button type="button" class="alt" data-a="xr">🎲 ${_t('Random character')}</button></div>${ps()}${me?'':`<h3>${_t('Pets')}</h3>${pets(v=>({pet:v,c:pet?o.c:undefined}))}`}<p class="muted">${_t('Pick one and change anything in the other tabs.')}</p>`
 :t=='b'?grid('b',G.BD)+chip('g',_t('Age'),G.AG):t=='e'?grid('e',G.EY)+sw('s',_t('Skin'),G.SK)+chip('a',_t('Accessory'),G.AC):t=='h'?grid('h',G.HS)+sw('hc',_t('Hair colour'),G.HC)
 :t=='w'?(pet?nat('s',_t('Fur'))+sw('s','',G.FUR)+nat('c',_t('Collar'))+sw('c','',G.CC):`${me?`<p class="muted" style="margin-bottom:10px">${_t('What you win or buy is also in Character › Wardrobe.')}</p>`:''}<div class="xg">${Object.entries(G.WE).map(([v,n])=>IT['w:'+v]&&!has('w:'+v)?lk('w:'+v,{...o,w:v},n[0]):card('w',v,n[0],{...o,w:v},o.w==v)).join('')}</div>`+sw('c',_t('Clothes colour'),G.CC)+`<h3>${_t('Hat')}</h3><div class="xg">${Object.entries(G.HT).map(([v,n])=>v=='none'||has('h:'+v)?card('t',v,n,{...o,t:v},(o.t||'none')==v):lk('h:'+v,{...o,t:v},n)).join('')}</div>`)
 :`<p class="muted" style="margin-bottom:10px">${_t('Changes everyone in your town, so they match.')}</p><div class="xg six">${Object.entries(G.FI).map(([v,n])=>card('f',v,n[0],o,X.f==v,v)).join('')}</div>`}
const xSave=()=>{const{o,f,ok,n,me}=X;if(me&&!n.trim()){X.t='per';xDraw();return askName($('xn'))}X=null;$('ch').close();ok(o,f,n.trim())};
const openSelf=()=>openLook(true,S.self||People.PRE[0].o,(o,f,n)=>act(()=>{S.self={...o,n};S.fi=f},n?(_t('Character saved,')+' ')+n:_t('Character saved')));
$('ch').addEventListener('close',()=>{if(X?.me&&!S.self){S.self={...People.PRE[0].o};save()}X=null});
$('ch').addEventListener('input',e=>{if(e.target.id=='xn')X.n=e.target.value});
$('cf').onsubmit=e=>{e.preventDefault();xSave()};
$('pf').onsubmit=e=>{e.preventDefault();const n=$('pn').value.trim();if(!n)return askName($('pn'));const id=ep||uid(),nw=!ep,hs=$('pb').value,o={n,r:$('pr').value.trim(),o:pLook,bd:bdOut('p'),fr:$('pfr').value};if(!o.bd)delete o.bd;$('pd').close();
 act(()=>{let b=hs;if(b=='new'){b='u'+uid();S.b[b]=mk(((_t('Home of')+' ')+n).slice(0,30),'house',COL[Math.random()*COL.length|0],near())}const x=S.pp.find(p=>p.id==id);if(x)Object.assign(x,o,{b});else S.pp.push({id,...o,b});S.q.forEach(q=>{if(q.who==id)q.p=b})},nw?n+(' '+_t('now lives in your town')):_t('Person updated'));
 const b=S.pp.find(p=>p.id==id).b;A.pick(b);if(!nw)A.who(id)};
const ghost=([x,y])=>`<g class="ghost" transform="translate(${x} ${y-26})scale(.95)"><ellipse cy="22" rx="74" ry="22" fill="#211c4422"/><g fill="#ffffff66" stroke="#fff" stroke-width="4" stroke-dasharray="10 7" stroke-linejoin="round"><path d="M-62-10L0 24 62-10V-62L0-96-62-62z"/><path d="M-62-62L0-28 62-62M0-28V24"/><path d="M-70-58L-6-118 70-62"/></g><g transform="translate(0 -40)"><circle r="24" fill="#ffc629" stroke="#fff" stroke-width="4"/><path d="M-11 0h22M0-11v22" stroke="#211c44" stroke-width="6" stroke-linecap="round"/></g></g>`;
function setPlace(s){placing=s;$('mv').hidden=s==null;$('tbar').hidden=s!=null;$('mvok').hidden=s==null;document.body.classList.toggle('moving',s!=null);sync();draw();if(s!=null){$('mvt').textContent=_t('Here it goes. Tap another free spot to change it.');look(SL[s][0],SL[s][1],true)}}
function setMove(id){moving=id;$('mvok').hidden=true;$('mv').hidden=!id;$('tbar').hidden=!!id;document.body.classList.toggle('moving',!!id);if(id)$('mvt').textContent=(_t('Tap a plot to place')+' ')+P[id].n+_t(', or a building to swap them.');sync();draw()}
function moveTo(s){const id=moving,o=on(s),from=S.b[id].s;setMove(null);if(s==from)return;act(()=>{if(o)S.b[o].s=from;S.b[id].s=s},_t('Building moved'))}
function node(id){const q=S.q.find(q=>q.id==id),d=isDone(q),lk=locked(q);$('nt').textContent=q.t;
 $('nb').innerHTML=`<button type="button" class="shut" data-a="close" aria-label="${_t('Close')}">${I('x')}</button><p style="margin:10px 0">${esc(q.how||'')}</p><p class="muted">${d&&q.sby&&jtOf(q)?_t('Done by')+' '+esc(jtN(q.sby,jtOf(q)))+' · ':''}${esc(whoOf(q)?.n||P[q.p].n)}, +${xpOf(q)} XP${lk?(_t('. Locked: first complete')+' ')+q.after.map(i=>S.q.find(x=>x.id==i)).filter(x=>x&&!isDone(x)).map(x=>'«'+esc(x.t)+'»').join((' '+_t('and')+' ')):''}</p>${d||!q.g||steps(goal(q)).length>=MAXS?'':`<h3>${_t('Too big?')}</h3><p class="muted">${_t('Add an easier mini task before it.')}</p><form class="mini" data-mini="${id}"><div class="sr"><input id="mt" maxlength="90" required autocomplete="off" aria-label="${_t('Mini task')}" placeholder="${_t('Something smaller')}"><span class="xpi"><input id="mx" type="number" inputmode="numeric" min="5" max="500" aria-label="${_t('Experience')}" value="${Math.max(5,Math.round(xpOf(q)/10)*5)}"></span></div><p class="muted" id="mm" role="status"></p><div class="row" style="margin:0"><button type="button" class="alt" id="mp" data-a="mprop" data-v="${id}">${_t('Make it smaller')}</button><button class="go">${_t('Add')}</button></div></form>`}<div class="row nact">${d?`<button class="alt" data-a="ndone" data-v="${id}">${_t('Reopen')}</button>`:lk?`<button class="go" data-a="nmany" data-v="${id}">${_t('Completed|one')}<small>${_t('and the {n} steps before').replace('{n}',before(q).length)}</small></button>`:`<button class="go" data-a="ndone" data-v="${id}">${_t('Completed|one')}</button>`}${d||lk?'':`<button class="alt" data-a="nmap" data-v="${q.p}">${_t('See on the map')}</button>`}<button class="alt" data-a="nedit" data-v="${id}">${_t('Edit')}</button></div>`;$('nd').showModal()}

// --- Backup file: the whole game in one JSON file, to keep it safe or move it to another phone ---
function bkup(){const b=new Blob([JSON.stringify({app:'questby',v:1,at:new Date().toISOString(),S})],{type:'application/json'}),a=document.createElement('a');
 a.href=URL.createObjectURL(b);a.download=`questby-${plus(0)}.json`;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4e3);toast(_t('Copy saved in your downloads'))}
async function restore(f){let d=null;try{d=JSON.parse(await f.text())}catch{}const o=(d?.app=='questby'||d?.app=='questby')&&d.S;
 if(!o||typeof o!='object'||!Array.isArray(o.q)||!Array.isArray(o.g)||typeof o.b!='object'){toast(_t('That file is not a Questby copy'));return}
 bkAdd(JSON.stringify(S),'sw');act(()=>{S={...o,rst:Date.now()}},_t('Copy loaded'))}

// --- Calendar import ---
async function ics(file){const txt=(await file.text()).replace(/\r?\n[ \t]/g,''),un=s=>s.replace(/\\n/gi,' ').replace(/\\([,;\\])/g,'$1').trim();let l=[],rep=0;
 for(const b of txt.split('BEGIN:VEVENT').slice(1)){const g=k=>b.match(new RegExp('^'+k+'(?:;[^:\\r\\n]*)?:(.*)$','m'))?.[1]||'',m=g('DTSTART').match(/^(\d{4})(\d\d)(\d\d)(?:T(\d\d)(\d\d)(\d\d)?(Z)?)?/),t=un(g('SUMMARY'));if(!m||!t)continue;
  let d=`${m[1]}-${m[2]}-${m[3]}`,h=m[4]?m[4]+':'+m[5]:'';if(m[7]){const u=new Date(Date.UTC(m[1],m[2]-1,m[3],m[4],m[5]));d=iso(u);h=String(u.getHours()).padStart(2,'0')+':'+String(u.getMinutes()).padStart(2,'0')}
  if(g('RRULE'))rep++;if(d<plus(0)||S.q.some(q=>q.t==t&&q.day==d&&q.time==h))continue;{const w=guess(t+' '+un(g('LOCATION')));l.push({...Q(t,w.p,'main',d,h),who:w.who})}}
 l=l.sort(ord).slice(0,60);if(!l.length)return toast(rep?_t('Only recurring events found: they cannot be imported yet.'):_t('No new future events found in that file.'));
 act(()=>S.q.push(...l),(l.length==1?_t('1 event turned'):l.length+(' '+_t('events turned')))+(' '+_t('into tasks'))+(rep?_t('. Recurring ones are added only once'):''))}

// --- Events ---
// --- Design editor: world, font, colour, buttons and icons, with a preview ---
let U=null;const UT={f:_t('World'),t:_t('Font'),c:_t('Colour'),b:_t('Buttons'),p:_t('Icons')};
function uDraw(){const{o,t}=U,F=Worlds,K=Theme,dk=isDark(),on=(k,v)=>`type="button" data-a="us" data-v="${k}:${v}" aria-pressed="${o[k]==v}"`,cho=(k,n,l)=>`<h3>${n}</h3><div class="cho">${Object.entries(l).map(([v,x])=>`<button ${on(k,v)}>${Array.isArray(x)?x[0]:x}</button>`).join('')}</div>`,
 wrap=(k,v,x,c='')=>`<button class="xo tx ${c}" ${on(k,v)} ${K.attrs({...o,[k]:v})} style="${K.css({...o,[k]:v})}">${x}</button>`,house={house:S.be||'iso'};
 $('uv').style.cssText=K.css(o);for(const k of'bi')$('uv').dataset[k]=o[k];
 $('uv').innerHTML=`<div class="fv">${F.svg({...o,...house},dk,'280 470 560 420')}</div><div class="bar2"><h2 id="ut">${_t('Your design')}</h2><button type="button" class="alt" data-a="ur">${_t('Random')}</button></div><div class="pin" style="left:50%;top:82%;height:136px"><span class="mki"><i class="tk">${I('ok')}</i></span><b>${_t('Supermarket')}</b></div><span class="go demo">${_t('Create task')}</span>`;
 $('un').innerHTML=Object.entries(UT).map(([k,n])=>`<button type="button" data-a="ut" data-v="${k}" aria-pressed="${k==t}">${n}</button>`).join('');
 $('ub').innerHTML=t=='f'?`<div class="wd">${Object.entries(F.MUN).map(([k,n])=>`<button class="xo" ${on('f',k)}>${F.svg({...o,...house,f:k},dk)}<span>${n[0]}</span></button>`).join('')}</div>`+cho('e',_t('Season'),F.EST)+cho('l',_t('Map light'),F.LUZ)
 :t=='t'?`<div class="wd">${Object.entries(K.FU).map(([k,n])=>wrap('t',k,`<strong>${n[0]}</strong><small>${_t('Buy bread, 18:30')}</small>`)).join('')}</div>`
 :t=='c'?`<div class="wd">${Object.entries(K.CO).map(([k,n])=>wrap('c',k,`<span class="dots"><i style="background:${n[1]}"></i><i style="background:${n[2]}"></i></span><small>${n[0]}</small>`)).join('')}</div>`
 :t=='b'?`<div class="wd">${Object.entries(K.BO).map(([k,n])=>wrap('b',k,`<span class="sm"><span class="go">${_t('Save')}</span></span><small>${n[0]}</small>`)).join('')}</div>`
 :`<div class="wd">${Object.entries(K.IC).map(([k,n])=>wrap('i',k,`<span class="sm">${I('map')+I('cal')+I('hero')}</span><small>${n[0]}</small>`)).join('')}</div>`}
$('uf').onsubmit=e=>{e.preventDefault();const o=U.o;$('ud').close();act(()=>{S.ui=o;if(S.fs)S.fs.c=1},_t('Design saved'))};
// --- Avatar editor: image or photo, expression, frame and background. The photo is cropped here and never leaves the browser ---
let AV=null;const VT={k:_t('Image'),p:_t('Skin'),g:_t('Expression'),s:_t('Frame'),f:_t('Background')};
function vShow(){const x=svgA(AV.o);$('vv').innerHTML=x+`<span class="mini2">${x}</span>`;const m=$('vb').querySelector('[data-v="k:photo"]');if(m&&AV.o.k=='photo')m.innerHTML=x}
function vDraw(){const{o,t}=AV,K=Avatar,photo=o.k=='photo',creature=photo||/^(m\d|dog|cat)/.test(o.k),T=Object.entries(VT).filter(([k])=>k=='g'?!creature:k!='p'||!photo),
 card=(k,v,n,hide)=>`<button type="button" class="xo" data-a="vs" data-v="${k}:${v}" aria-pressed="${o[k]==v}" ${hide?`aria-label="${n}"`:''}>${svgA({...o,[k]:v})}${hide?'':`<span>${n}</span>`}</button>`,
 sw=(k,n,l)=>`<h3>${n}</h3><div class="xc">${l.map((c,i)=>`<button type="button" data-a="vs" data-v="${k}:${i}" aria-label="${n} ${i+1}" aria-pressed="${o[k]==i}"><i style="background:${c}"></i></button>`).join('')}</div>`,
 grid=(k,l)=>`<div class="xg av3">${Object.entries(l).map(([v,n])=>card(k,v,Array.isArray(n)?n[0]:n)).join('')}</div>`,rg=(k,n,a,b)=>`<label>${n}<input type="range" data-z="${k}" min="${a}" max="${b}" step=".01" value="${AV.z[k]}"></label>`;
 $('vn').innerHTML=T.map(([k,n])=>`<button type="button" data-a="vt" data-v="${k}" aria-pressed="${k==t}">${n}</button>`).join('');vShow();
 $('vb').innerHTML=t=='k'?`<h3>${_t('Your character or your photo')}</h3><div class="fot">${card('k','self',K.IM.self,1)}${o.ph?`<button type="button" class="xo" data-a="vs" data-v="k:photo" aria-pressed="${photo}" aria-label="${_t('Use my photo')}">${svgA({...o,k:'photo'})}</button>`:''}<div><label class="alt" for="vf">${o.ph?_t('Change photo'):_t('Upload a photo')}</label><input type="file" id="vf" accept="image/*" class="vh">${o.ph?('<button type="button" class="alt" data-a="vx">'+_t('Remove photo')+'</button>'):''}</div></div><p class="muted" id="vm" role="status">${_t('The photo is saved only in this browser.')}</p>`
 +(photo&&AV.im?`<div class="enc"><p><strong>${_t('Framing')}</strong></p>${rg('z',_t('Zoom in'),1,4)+rg('x',_t('Move sideways'),-1,1)+rg('y',_t('Move up or down'),-1,1)}</div>`:'')
 +`<h3>${_t('People')}</h3><div class="xg">${['p0','p1','p2','p3','p4','p5','p6','p7'].map(v=>card('k',v,K.IM[v],1)).join('')}</div><h3>${_t('Animals and monsters')}</h3><div class="xg">${['dog','cat','m0','m1','m2','m3','m4'].map(v=>card('k',v,K.IM[v],1)).join('')}</div><label class="xe"><input type="checkbox" id="vmap" ${o.map?'checked':''}>${_t('Show my avatar above my character on the map')}</label>`
 :t=='p'?`<div class="xg">${K.PL.map(([v,n])=>card('p',v,n)).join('')}</div><p class="muted">${_t('Only changes the avatar. Your character’s colour is chosen in “Change character”.')}</p>`:t=='g'?grid('g',K.GE):t=='s'?('<h3>'+_t('Shape')+'</h3>')+grid('s',K.FO)+('<h3>'+_t('Border')+'</h3>')+grid('b',K.BO)+sw('bc',_t('Border colour'),K.BC)
 :(photo?('<p class="muted">'+_t('With a photo, the background is covered.')+'</p>'):'')+grid('f',K.FN)+sw('fc',_t('Background colour'),K.FC)}
const vTab=()=>{if(AV.t=='p'&&AV.o.k=='photo'||!VT[AV.t]||AV.t=='g'&&/^(photo|m\d|dog|cat)/.test(AV.o.k))AV.t='k'};
// Crops the chosen square to 320 px
function vCrop(){const{im,z}=AV,s=Math.min(im.width,im.height)/z.z,c=document.createElement('canvas');c.width=c.height=320;const q=c.getContext('2d');q.fillStyle='#fff';q.fillRect(0,0,320,320);q.drawImage(im,(im.width-s)*(1+z.x)/2,(im.height-s)*(1+z.y)/2,s,s,0,0,320,320);AV.o.ph=c.toDataURL('image/jpeg',.86);AV.o.k='photo'}
async function vFile(f){const me=AV;if(!f)return;const im=new Image,u=URL.createObjectURL(f);try{im.src=u;await im.decode();if(AV!=me)return;
  const k=Math.min(1,1400/Math.max(im.naturalWidth,im.naturalHeight)),c=document.createElement('canvas');c.width=Math.max(1,im.naturalWidth*k);c.height=Math.max(1,im.naturalHeight*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);AV.im=c;AV.z={z:1,x:0,y:0};vCrop();vDraw()}
 catch{if(AV==me)$('vm').textContent=_t('That image could not be opened. Try another JPG or PNG.')}finally{URL.revokeObjectURL(u)}}
$('vd').addEventListener('change',e=>{if(e.target.id=='vf')vFile(e.target.files[0]);if(e.target.id=='vmap')AV.o.map=e.target.checked});
$('vd').addEventListener('input',e=>{const k=e.target.dataset.z;if(k){AV.z[k]=+e.target.value;vCrop();vShow()}});
// The photo can also be dragged with a finger
{let p=null;const el=$('vv');el.addEventListener('pointerdown',e=>{if(AV.o.k=='photo'&&AV.im){p=[e.clientX,e.clientY];el.setPointerCapture(e.pointerId)}});
 el.addEventListener('pointermove',e=>{if(!p)return;const w=el.querySelector('svg').clientWidth,s=Math.min(AV.im.width,AV.im.height)/AV.z.z;[['x',0,AV.im.width],['y',1,AV.im.height]].forEach(([k,i,l])=>{const d=(i?e.clientY:e.clientX)-p[i];if(l>s)AV.z[k]=Math.max(-1,Math.min(1,AV.z[k]-2*d/w*s/(l-s)))});p=[e.clientX,e.clientY];vCrop();vShow()});
 for(const n of['pointerup','pointercancel'])el.addEventListener(n,()=>{if(p){p=null;vDraw()}})}
$('vfm').onsubmit=e=>{e.preventDefault();const o=AV.o;$('vd').close();act(()=>{S.av=o},_t('Avatar saved'))};
const A={qkh(){TGS.f.hoy=TGS.f.hoy?0:1;tagRow($('ftg'),TGS.f,qkDraw);qkDraw()},
 qke(v){const k=kind(),w={d:'main',r:'daily'}[v];qkE=qkE==v?'':v;if(qkE&&w&&k!=w){qkMan();$(v=='d'?'km':'kd').checked=true;if(v=='d'&&!$('fd').value)$('fd').value=plus(0);when();lrnV();fxA()}qkDraw()},
 qknone(){qkMan();$('ks').checked=true;qkE='';when();lrnV();fxA();qkDraw()},qkm(){qkFull();$('dlg').scrollTop=0},
async wxfind(){const q=$('wxq')?.value.trim(),r=$('wxr');if(!q)return $('wxq').focus();r.innerHTML=`<p class="muted">${_t('Searching…')}</p>`;
 try{wxRes=await Weather.find(q,I18n.lang);r.innerHTML=wxRes.length?`<div class="wxl">${wxRes.map((x,i)=>`<button type="button" class="alt" data-a="wxpick" data-v="${i}"><b>${esc(x.n)}</b><small>${esc(x.a)}</small></button>`).join('')}</div>`:`<p class="muted">${_t('No city with that name.')}</p>`}catch{r.innerHTML=`<p class="muted">${_t('Could not search. Check your connection.')}</p>`}},
wxpick(v){const c=wxRes[+v];if(!c)return;S.wx={...S.wx,city:c};save();draw();wxGet();toast(_t('Weather of')+' '+c.n)},
wx(){const c=wxC(),w=WX;if(!c||!w)return;xOpen(`<h2 class="mkh">${Weather.icon(w)} ${esc(c.n)}</h2><p class="wxt"><b>${w.c}°</b> ${Weather.NAME[w.k]}</p><p class="muted">${_t('Updated at')} ${new Date(w.t||Date.now()).toLocaleTimeString(LOC,{hour:'2-digit',minute:'2-digit'})} · ${_t('Weather data:')} Open-Meteo</p><div class="xb"><button type="button" class="alt" data-a="wxset">${_t('Weather settings')}</button><button type="button" class="go" data-a="xclose">${_t('Got it')}</button></div>`)},
wxset(){$('xd').close();A.tab('hero');A.sett('town')},
calm(v){cm=Math.max(-120,Math.min(24,cm+ +v));draw()},
cday(v){cdayOpen(v)},
bkup,
tpl(){tplDraw()},
tps(){const q=edit;if(!q)return;const o={id:uid(),items:q.items.map(i=>i.t)};for(const k of TPF)if(q[k]!=null)o[k]=q[k];o.x=xpOf(q);act(()=>{S.tp=[...(S.tp||[]).filter(x=>x.t!=o.t),o]},_t('Template saved'));const b=$('tps');b.textContent='✅ '+_t('Template saved');b.disabled=true;setTimeout(()=>{b.textContent=_t('Save as a template');b.disabled=false},2200)},
tpd(v){act(()=>{S.tp=(S.tp||[]).filter(x=>x.id!=v)},_t('Template deleted'));tplDraw()},
tpu(v,o0){const o=o0||S.tp.find(x=>x.id==v),v2=o.who&&S.pp.some(p=>p.id==o.who)?'p:'+o.who:'b:'+(P[o.p]?o.p:S.at);$('xd').close();auto=false;fxT=true;$('ft').value=o.t;$('fx').value=o.x||30;$('fc').value=o.how||'';TGS.f=tagSt(o);tagRow($('ftg'),TGS.f,qkDraw);
 fill({...o,v:v2,day:o.k=='main'?plus(0):'',items:o.items||[]});BS.fat=bsOf(o);barUI('fat');$('flr').checked=!!o.learn;lrnV();kbOk()&&$('ft').focus()},
late2(){const l=S.q.filter(q=>moved(q)&&!locked(q));if(l.length)act(()=>l.forEach(q=>{q.day=plus(0);q.time=''}),l.length+' '+_t('tasks moved to today'))},qf(){qfDraw()},qfs(v){const i=v.indexOf(':'),k=v.slice(0,i),x=v.slice(i+1);FQ[k]=FQ[k]==x?'':x;qfDraw();draw()},qfc(){FQ={s:FQ.s,w:'',p:'',a:'',k:'',x:'',g:''};if($('xd').open)qfDraw();draw()},
tu(){S.self??={...People.PRE[0].o};TU={i:0,go:'demo',max:0};draw();$('td').showModal();$('tt').focus()},tbk(){tStep(TU.i-1)},tskip(){if(named())$('skd').showModal()},skno(){$('skd').close()},skgo(){$('skd').close();surprise();$('td').close()},
ts(v){const[k,x]=v.split(':'),[g,p]=k.split('.'),at=$('tb').scrollTop;if(k=='pre'||k=='rnd')S.self={...(k=='pre'?People.PRE[x].o:People.random()),g:S.self.g||'adult',n:S.self.n,pr:S.self.pr};else if(k=='go')TU.go=x;else if(p)S[g]={...S[g],[p]:/^(s|hc|c|bc|fc|p)$/.test(p)&&g!='ui'?+x:x};else S[k]=x;fix();save();draw();$('tb').scrollTop=at;$('tb').querySelector(`[data-v="${v}"]`)?.focus({preventScroll:true})},
av(){AV={o:{...S.av},t:'k',im:null,z:{z:1,x:0,y:0}};vDraw();$('vd').showModal()},vt(v){AV.t=v;vDraw();$('vb').scrollTop=0;$('vn').querySelector(`[data-v=${v}]`).focus()},
vs(v){const[k,x]=v.split(':');AV.o[k]=/^([bf]c|p)$/.test(k)?+x:x;vTab();vDraw();$('vb').querySelector(`[data-v="${v}"]`)?.focus({preventScroll:true})},vx(){AV.o.ph='';AV.im=null;if(AV.o.k=='photo')AV.o.k='self';vDraw()},
vr(){const K=Avatar,p=t=>{const k=Object.keys(t);return k[Math.random()*k.length|0]};AV.o={...AV.o,k:AV.o.k=='photo'?'photo':p(K.IM),p:Math.random()<.5?-1:+p(People.SK),g:p(K.GE),s:p(K.FO),b:p(K.BO),bc:+p(K.BC),f:p(K.FN),fc:+p(K.FC)};vTab();vDraw()},
ui(){U={o:{...S.ui},t:'f'};uDraw();$('ud').showModal()},ut(v){U.t=v;uDraw();$('ub').scrollTop=0;$('un').querySelector(`[data-v=${v}]`).focus()},us(v){const[k,x]=v.split(':');U.o[k]=x;uDraw();$('ub').querySelector(`[data-v="${v}"]`)?.focus({preventScroll:true})},
ur(){const p=t=>{const k=Object.keys(t);return k[Math.random()*k.length|0]},K=Theme;U.o={...U.o,f:p(Worlds.MUN),t:p(K.FU),c:p(K.CO),b:p(K.BO),i:p(K.IC)};uDraw();$('uv').querySelector('[data-a=ur]').focus()},
zt(v){Z.t=v;zDraw();$('zb').scrollTop=0;$('zn').querySelector(`[data-v=${v}]`).focus()},zs(v){const i=v.indexOf(':'),k=v.slice(0,i),x=v.slice(i+1);Z.o[k]=k=='w'?+x:x;zDraw();$('zb').querySelector(`[data-v="${v}"]`)?.focus({preventScroll:true})},
zr(){const p=t=>{const k=Object.keys(t);return k[Math.random()*k.length|0]};Z.o={...Z.o,e:p(Buildings.ES),c:COL[p(COL)],w:+p(Buildings.PAR),x:p(Buildings.AD)};zDraw()},
bo(v){const i=v.indexOf(':'),k=v.slice(0,i);D.bo[k]=v.slice(i+1);if(k=='th')D.bo.man=1;boDraw();if(k=='s'&&!$('gen').hidden)ideas();$('gbo').querySelector(`[data-v="${v}"]`)?.focus({preventScroll:true})},
self:openSelf,xt(v){X.t=v;xDraw();$('cb').scrollTop=0;$('cn').querySelector('[data-v='+v+']').focus()},
xs(v){const[k,x]=v.split(':'),o=X.o;if(k=='pre')X.o={...People.PRE[x].o,g:o.g||'adult',...(o.pr?{pr:o.pr}:{}),...(X.me?{t:o.t,cp:o.cp}:{})};else if(k=='pet')X.o=x=='none'?{pet:''}:{pet:x,...(o.pet&&o.c>=0?{c:o.c}:{})};else if(k=='pa')o.pa=x;else if(k=='f')X.f=x;else o[k]=['s','hc','c'].includes(k)?+x:x;xDraw();$('cb').querySelector(`[data-v="${v}"]`)?.focus({preventScroll:true})},
xr(){const o=X.o;X.o={...People.random(),g:o.g||'adult',...(o.pr?{pr:o.pr}:{}),...(X.me?{t:o.t,cp:o.cp,w:o.w,c:o.c}:{})};if(X.t=='per')X.t='b';xDraw()},xc(){$('ch').close()},
plook(){openLook(false,pLook,(o,f)=>{pLook=o;if(f!=fin()){S.fi=f;save();sync();draw()}pShow()})},
menu(){const m=$('menu'),o=m.hidden;if(o)m.innerHTML=mkM();m.hidden=!o;$('mk').setAttribute('aria-expanded',o);if(o)m.querySelector('button').focus()},newb(){if(deco)setDeco(false);$('menu').hidden=true;$('mk').setAttribute('aria-expanded',false);const s=near();if(s==null)return toast(_t('No free plots left. Move or demolish a building.'));if(moving)setMove(null);tab='map';sel=null;openP=openG=null;shown=false;setPlace(s)},mvok(){const s=placing;setPlace(null);openB(null,s)},newp(v){openPd(null,v)},editb(v){openB(v)},editp(v){openPd(v)},
plot(v){if(walking)return;if(placing!=null)return setPlace(+v);moving?moveTo(+v):openB(null,+v)},move(){const id=eb;$('bd').close();tab='map';openP=null;draw();setMove(id)},nomove(){if(placing!=null)setPlace(null);setMove(null)},
// Any building but your house can be demolished; first a warning with what is there
 bdemo(v){const id=v||eb;if(!id||id=='house'||!S.b[id])return;const qs=S.q.filter(q=>q.p==id&&!isDone(q)),gs=new Set(qs.filter(q=>q.g).map(q=>q.g)),pp=S.pp.filter(p=>p.b==id).length,nn=S.b[id].nt?.length||0;
  $('bd').open&&$('bd').close();ask(_t('Demolish {n}?').replace('{n}',esc(P[id].n)),()=>{eb=id;A.bkill()},(qs.length||pp||nn?`<p>${_t('There is something here:')}</p><ul class="chl2">${qs.length?`<li>${qs.length} ${qs.length==1?_t('task'):_t('tasks')}</li>`:''}${gs.size?`<li>${gs.size==1?_t('A step of a goal'):_t('Steps of {n} goals').replace('{n}',gs.size)}</li>`:''}${pp?`<li>${pp} ${pp==1?_t('person|townsperson'):_t('people|townspeople')}</li>`:''}${nn?`<li>${nn} ${nn==1?_t('note'):_t('notes')}</li>`:''}</ul><p>${_t('They will move to your house. Nothing is lost.')}</p>`:`<p class="muted">${_t('There is nothing in it.')}</p>`))},
 bmove(v){eb=v;A.move()},
 bkill(){const id=eb;$('bd').open&&$('bd').close();const home=S.at==id;act(()=>{if(S.b[id].nt?.length)(S.b.house.nt??=[]).push(...S.b[id].nt);S.q.forEach(q=>{if(q.p==id)q.p='house'});S.pp.forEach(p=>{if(p.b==id)p.b='house'});if(S.at==id)S.at='house';delete S.b[id];sel=null},_t('Demolished. Its tasks and people move to your house'));if(home&&P.house)setTimeout(()=>{put?.(...SL[P.house.s]);look(P.house.x,P.house.y,true)},60)},
pdel(){const id=ep,x=S.pp.find(p=>p.id==id),n=x?.nt?.length||0,go=()=>act(()=>{S.pp=S.pp.filter(p=>p.id!=id);S.q.forEach(q=>{if(q.who==id)q.who=''});openP=null},_t('Person deleted'));$('pd').close();if(!n)return go();ask(_t('Delete {n}?').replace('{n}',esc(x.n)),go,`<p class="muted mkp">${n==1?_t('Their note is deleted too.'):_t('Their {n} notes are deleted too.').replace('{n}',n)}</p>`)},
who(v){openP=v;draw();$('panel').scrollTop=0},dif(v){$('fx').value=v;fxT=true;difMark()},gedit(v){const g=S.g.find(g=>g.id==v);openGoal(g.t,g)},mprop,
sup(v){shift(v,-1)},sdown(v){shift(v,1)},gall(v){$('ga').value=v;allXp(+v);difMark()},gprev(){page(1);rows()},sdel(v){D.s=D.s.filter(x=>x.id!=v);rows()},sadd(){addS();rows();$('st-'+D.s.at(-1).id).focus()},gback(){const o=D.old;D.old=null;D.s=o.s;D.w=o.w;say('');rows()},
goal(v){openG=v;draw();$('panel').scrollTop=0},back(){openG=null;draw()},newgoal(){openGoal()},addm(){const m=$('menu');if(m.parentNode!=document.body)document.body.append(m);m.innerHTML=addM();m.hidden=false;NT=null;m.querySelector('button').focus()},fav(v){const[k,id]=v.split(':'),x=(k=='q'?S.q:S.g).find(o=>o.id==id);if(!x)return;const on=!x.fav;act(()=>{x.fav=on},on?_t('Added to favourites: you have it in Tasks › Favourites'):_t('Removed from favourites'))},newlearn(){openGoal();$('glr').checked=true},bars:barsOpen,bk,bnew,bnadd,bcol,bdel,badd,sett(v){hset=v||'all';draw();$('panel').scrollTop=0},ht(v){hT=v;draw()},med(v){medOpen(v)},setb(){hset=hset!='all'&&setP[hset]?'all':false;draw();$('panel').scrollTop=0},lang(v){setLang(v)},
ap(v){act(()=>{S.ap=v});setAp()},idea,template,node,

ndone(v){$('nd').close();A.done(v)},
fd(){fdOpen()},fdpr(v){S.self.pr=v;save();$('dia1').querySelectorAll('[data-a=fdpr]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v==v))},fdpre(v){S.self={...People.PRE[v].o,g:S.self.g||'adult',n:S.self.n,pr:S.self.pr};S.fi??='flat';save();draw();$('dia1').querySelectorAll('[data-a=fdpre]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v==v))},fdi(v){$('d1q').value=v;$('dia1').querySelectorAll('[data-a=fdi]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v==v))},fdskip(){fdEnd('')},fsm(){S.fs.m=S.fs.m?0:1;save();fdCard()},fsgo(v){FS().find(([k])=>k==v)?.[4]()},
 // A locked step done in one go: the steps it waits for are done first, in order
 nmany(v){$('nd').close();for(const id of before(S.q.find(q=>q.id==v)))A.done(id);A.done(v)},nmap(v){$('nd').close();openG=null;v==S.at?A.tab('map'):A.pick(v)},nedit(v){$('nd').close();A.edit(v)},
delgoal(v){const m=jtBye(S.g.find(g=>g.id==v),_t('Goal deleted'));act(()=>{S.g=S.g.filter(g=>g.id!=v);S.q=S.q.filter(q=>q.g!=v);openG=null},m)},
tab(v){hset=false;if(deco)setDeco(false);openG=openP=null;if(moving)setMove(null);if(placing!=null)setPlace(null);if(v=='map'){shown=false;if(!walking)sel=null}tab=v;draw();$('panel').scrollTop=0;if(v=='map')look(P[S.at].x,P[S.at].y)},
pick(v){if(placing!=null)return;if(moving)return moveTo(P[v].s);if(walking){nextSel=v;return}openG=openP=null;tab='map';shown=true;sel=v==S.at?null:v;draw();$('panel').scrollTop=0;look(P[v].x,P[v].y,true);if(sel)walk()},
zin(){zoom(kNow()*1.35)},zout(){zoom(kNow()/1.35)},deco(){if(walking)return;if(moving)setMove(null);if(placing!=null)setPlace(null);tab='map';setDeco(!deco)},ddone(){setDeco(false)},dundo(){if(!undo.length)return;S.map=undo.pop();save();repaint();palDraw()},pgrp(v){pg=v;palDraw()},brush(v){brush=v;palDraw()},
rem(v,b){const on=b.getAttribute('aria-pressed')!='true';b.setAttribute('aria-pressed',on);if(on)askNotify()},
wd(v,b){b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!='true')},ntf(){askNotify(true)},
// Map size: a bigger map is changed at once; a smaller one only if every building still fits in the plots that stay
msz(v){v=+v;if(v==Worlds.SR)return;if(v>Worlds.SR)return reSize(v);const cap=v*C,n=ids.length,out=ids.filter(i=>P[i].s>=cap).length,room=SL.map((_,i)=>i).filter(i=>i<cap&&on(i)==null&&Worlds.buildable(S.map,i)).length;
 if(n>cap)return acDraw(`<h2>${_t('Your buildings do not fit')}</h2><p>${_t('You have {n} buildings and this map only has room for {m}. Remove {k} to make it smaller.').replace('{n}',n).replace('{m}',cap).replace('{k}',n-cap)}</p><div class="row"><button type="button" class="go" data-a="acx">${_t('OK')}</button></div>`);
 if(out>room)return acDraw(`<h2>${_t('Your buildings do not fit')}</h2><p>${_t('There are not enough free plots at the top of the map for the buildings at the bottom. Clear water, mountains or little houses there with Decorate, or remove some buildings.')}</p><div class="row"><button type="button" class="go" data-a="acx">${_t('OK')}</button></div>`);
 mszV=v;acDraw(`<h2>${_t('Make the map smaller?')}</h2><p>${_t('The bottom of the map goes, with what you painted there.')}${out?' '+_t('The buildings there move to the nearest free plots.'):''}</p><div class="row"><button type="button" class="alt" data-a="acx">${_t('Cancel')}</button><button type="button" class="go" data-a="mszok">${_t('Shrink the map')}</button></div>`)},
mszok(){reSize(mszV)},
hide(){shown=false;openP=null;nextSel=null;if(!walking)sel=null;draw()},zone(v){sel=v;draw();$('panel').scrollTop=0},cancel(){if(openP)openP=null;else sel=null;draw()},walk,new(){openQ()},close(){for(const d of document.querySelectorAll('dialog[open]'))d.close()},
edit(v){openQ(S.q.find(q=>q.id==v))},
// Postpone: dated quests and deadlines move to tomorrow, keeping their time
tmrw(v){const q=S.q.find(q=>q.id==v);act(()=>{if(q.k=='side'&&!q.dl)q.k='main';if(q.k=='main')q.day=plus(1);if(q.dl)q.dl=plus(1);q.hoy=0},_t('Moved to tomorrow'))},
oday(v){const q=S.q.find(q=>q.id==v);openQ(q);if(q.k=='side'){$('km').checked=true;when()}const f=$('fd');if(!f.value)f.value=plus(0);f?.focus();try{f?.showPicker()}catch{}},day(v){day=v;draw()},
del(){const id=edit.id;$('dlg').close();act(()=>{const g=goal(S.q.find(q=>q.id==id));S.q=S.q.filter(q=>q.id!=id);settle(g)},jtBye(edit,_t('Task deleted')))},
rcx(){rcHide()},rcgw(v){rcHide();growOpen(v)},grow(v){growOpen(v)},rcmem(v){rcHide();recAsk('q',v)},medgo(){rcHide();medGo()},lvx(){$('lvu').close()},undo(){rcHide();if(prev){const{jt,jtx}=S;S=JSON.parse(prev);prev=null;Object.assign(S,{jt,jtx});fix();if(!P[S.at])S.at='house';save();draw();if($('shp').open)shopDraw(1);if(shB&&$('xd').open)lsOf(shB)?listaOpen(shB):$('xd').close()}tstE.hidden=true},
done(v){const q=S.q.find(q=>q.id==v),d=isDone(q),x=xpOf(q),jl=d&&q.sby&&!q.shop&&jtOf(q);if(jl)return toast(_t('{n} did it, so only they can reopen it.').replace('{n}',jtN(q.sby,jl)));const gw0=gwOf(q.p),l0=level(S.xp),l1=level(S.xp+x);
 if(d)act(()=>{const dd=q.done,dl=S.dh?.[dd]||[],di=dl.map(e=>e.t).lastIndexOf(q.t);if(di>=0)dl.splice(di,1);q.done='';const g=goal(q);if(g?.done)reopen(g);const m=q.sby?0:q.won||x;S.xp=Math.max(0,S.xp-m);give(q.wa,-1);q.wa=null;uncoin(q.co,dd);q.co=0;if(!q.sby)S.cnt[q.p]=Math.max(0,(S.cnt[q.p]||0)-1);delete q.sby},q.shop?_t('The list is pending again'):_t('Task reopened'));
 else act(()=>{delete q.sby;q.done=plus(0);q.won=x;q.wa=awardOf(q,x);{const w=whoOf(q);if(w?.lk&&w.lks=='ok')(S.wt??={})[w.lk]=(S.wt[w.lk]||0)+1}S.xp+=x;give(q.wa);q.co=coin(CO.dif[dif(q)]+(l1-l0)*CO.lvl,1);S.cnt[q.p]=(S.cnt[q.p]||0)+1;if(!S.log.includes(plus(0)))S.log.push(plus(0));(S.dh??={})[plus(0)]=[...(S.dh[plus(0)]||[]),{t:q.t,x,a:q.wa||undefined}];if(q.k=='daily')q.items.forEach(i=>{i.d=false;delete i.by});settle(goal(q))},'',nw=>{const l=level(S.xp),up=l>l0,c=up?Math.min(q.co||0,(l1-l0)*CO.lvl):0,g=$('win').open;
  afterWin(async f=>{if(up)await lvUp(l0,nw,c);if(g){const n=P[q.p]?gwOf(q.p):0;if(n>gw0)flash(`${GW[n-1][0]} ${GW[n-1][1]} · ${P[q.p].n}`,()=>growOpen(q.p));return f()}doneCard(q,{c:(q.co||0)-c,nw:up?nw.slice(1):nw,up,gw:P[q.p]&&gwOf(q.p)>gw0?gwOf(q.p):0})})})},
zero(){if(!S.ex)bkAdd(JSON.stringify(S),'sw');act(()=>{S={at:'house',xp:0,log:[],cnt:{},q:[],g:[],gid:newG(),rst:Date.now(),tu:S.tu,self:S.self,fi:S.fi,be:S.be,ui:S.ui,av:S.av,em:S.em};openG=null},_t('New game'));sel=null;draw()},demo(){act(()=>{S={...seed(),gid:newG(),rst:Date.now(),tu:S.tu,self:S.self,fi:S.fi,be:S.be,ui:S.ui,av:S.av};openG=null},_t('Sample loaded'));sel=null;draw()}};
document.addEventListener('keydown',e=>{if(e.key=='Escape'&&!$('menu').hidden){$('menu').hidden=true;$('mk').setAttribute('aria-expanded',false);$('mk').focus()}});document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b?.id!='mk'&&!(e.target.closest('#menu .sh')&&!e.target.closest('button'))){$('menu').hidden=true;$('mk').setAttribute('aria-expanded',false)}if(b)A[b.dataset.a](b.dataset.v,b)});
$('panel').addEventListener('change',e=>{const c=e.target;if(c.id=='ics'&&c.files[0])ics(c.files[0]);else if(c.id=='bkf'&&c.files[0]){restore(c.files[0]);c.value=''}});
{const m=S.map;fix();if(S.map.length!=m?.length)save()}setAp();$('mk').innerHTML=I('plus')+_t('Create');$('dcb').innerHTML=I('pen')+_t('Decorate');$('zin').innerHTML=I('plus');$('zout').innerHTML=I('minus');$('zin').setAttribute('aria-label',_t('Zoom in'));$('zout').setAttribute('aria-label',_t('Zoom out'));$('dundo').innerHTML=I('undo')+_t('Undo');const TASKI='<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="9" y="5" width="30" height="38" rx="6" fill="#fffaf0" stroke="#d8cfe8" stroke-width="2"/><circle cx="17" cy="16" r="4.5" fill="#4fb37d"/><path d="M15 16l1.6 1.6 3-3.2" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M24 16h9M14 26h19M14 33h13" stroke="#b9aed3" stroke-width="3" stroke-linecap="round"/></svg>',mi=(a,p,t,d)=>`<button data-a="${a}" type="button"><span class="ic">${p}</span><span class="tx"><b>${_t(t)}</b><small>${_t(d)}</small></span>${I('next')}</button>`;const mkM=()=>`<div class="sh" role="group" aria-labelledby="mkh"><i class="hd"></i><h2 id="mkh">${_t('What do you want to create?')}</h2>${mi('newb',svgM({m:'house',c:COL[0],e:S.be||'iso'}),'Create building','A new place for your tasks')}${mi('newp',svgP({o:People.PRE[6].o}),'Create person','Someone to do tasks with')}${mi('ui',Worlds.svg({...S.ui,house:S.be},isDark(),"420 640 200 190"),'Change design','Colours, fonts and the look of your town')}<button type="button" class="alt">${_t('Cancel')}</button></div>`;
 const addM=()=>{const p=tab=='map'&&shown&&!openP&&!isZone()&&(sel||S.at),x=(a,i,n,v='')=>`<button type="button" data-a="${a}" data-v="${v}"><i>${i}</i>${n}</button>`;return`<div class="sh" role="group" aria-labelledby="mkh"><i class="hd"></i><h2 id="mkh">${p?_t('Create at')+' '+esc(P[p].n):_t('What do you want to add?')}</h2>${mi('new',TASKI,'Create task','Something to do: with or without a date')}${mi('newgoal',Bosses.svg({s:'drop',th:'std',c:Bosses.oldColour('Goal'),tier:1,fit:1}),'Create goal','Something big, split into steps')}${mi('newlist','<span style="font-size:30px">📋</span>','Create list','Shopping, a suitcase, presents… things to tick off')}<div class="mkx">${x('pstn','🗒️',_t('Note'),openP?'p:'+openP:p?'b:'+p:'')}${x('tgnew','🏷️',_t('Tag'),p||'')}${x('newp','🙂',_t('Person'),p||'')}${x('newb','🏠',_t('Building'))}${x('ideasm','💡',_t('Ideas'))}</div><button type="button" class="alt">${_t('Cancel')}</button></div>`};$('menu').innerHTML=mkM();
// --- Accounts: the game always lives in this browser, and also in the cloud once you sign in ---
const me1=()=>Cloud.ready?Cloud.user:null,linked=()=>me1()&&getL(AK)==me1().uid;
// The game of this device and the one in the account are the same
const agreed=(t,save)=>{setL(SK,t);setL(PNK,null);if(!wr(BSK,save))setL(BSK,null)},mineAc=()=>{const a=getL(AK);return!!a&&a!='guest'};
// cpL: the copies the account keeps, as last read
const metaG=j=>{const g=jp(j)||{};return{x:+g.xp||0,g:gidOf(g),n:String(g.self?.n||'').slice(0,40),r:+g.rst||0}};
let cpL=[],cloudD=null,pushT,pushing=null,pushF=0,pullAt=0,backT=0;
// Sends the game up, but only over the one this device already knows: if another device saved meanwhile, both are put together first. True when everything is up there
function push(){if(gone||cloudD||!linked()||navigator.onLine===false)return Promise.resolve(false);clearTimeout(pushT);return pushing??=(async()=>{try{for(let i=0;i<6;i++){const save=getL(KEY),seen=+getL(SK)||0,t=Math.max(Date.now(),seen+1),me=jp(save);if(!me?.q)return false;
  if(!wr(PNK,JSON.stringify({t,save})))setL(PNK,null);
  const o=await Cloud.swap({save,lang:I18n.lang,t,fn:S.fr?.notif??1,al:alarms(t,t+14*864e5).slice(0,300).map(({k,at,t,b})=>({k,at,t,b}))},seen,j=>!alien(me,jp(j)),metaG);
  if(gone)return false;if(o){if(+o.t!=+getL(SK)||alien(me,jp(o.save))){meet(o);calmDraw()}continue}
  pushF=0;agreed(t,save);if(getL(KEY)==save){setL(DK,null);return true}}}
 // No connection: again later, each time a little further
 catch{clearTimeout(pushT);pushT=setTimeout(push,Math.min(3e5,15e3*2**pushF++))}return false})().finally(()=>{pushing=null})}
function apply(d){if(S.tu)bkAdd(JSON.stringify(S),'sw');if(!wr(KEY,d.save)){setL(AK,null);return toast(_t('There is no room left on this device and your game could not be saved. Free some space.'))}lastJ=d.save;setL(DK,null);agreed(d.t,d.save);if(d.lang)setL('questby-lang',d.lang);leave()}
// Another device saved in this account: its game and this one are put together. o is what the account has
function meet(o){if(gone)return;const c=jp(o.save);if(!c?.q)return;const sent=jp(getL(PNK)),hs=o.hs?.[0]===o.t?o.hs:[o.t],l=JSON.parse(visit?visit.S:JSON.stringify(S));let seen=+getL(SK)||0,b=getL(BSK);
 // The last thing sent from here did arrive, although the answer got lost on the way
 if(sent&&hs.includes(sent.t)){seen=sent.t;b=sent.save}
 // An old version of the app writes without looking: then there is no game in common, and nothing counts as removed
 const sure=hs.includes(seen)||hs.length>=60,B0=sure?jp(b):null,
  // One of them is another game that got into the place of this one (a device where you had just signed in, for example): both are put together, nothing counts as removed
  al=B0?alien(c,B0)||alien(l,B0)||c.rst!=l.rst&&(+c.rst||0)>(+B0.rst||0)&&(+l.rst||0)>(+B0.rst||0):alien(c,l),B=al?null:B0,clean=!al&&(B?Merge.eq(l,B):!getL(DK));
 if(!clean||!sure||lessG(c,l)||gidOf(c)!=gidOf(l))bkAdd(JSON.stringify(l),'sy');if(al)bkAdd(o.save,'sw');
 const m=al?whole(l,c):clean&&sure?c:Merge.join(B,l,JSON.parse(o.save),clean?'c':'l');take(m,clean&&sure?l:B,c);
 const j=gone?getL(KEY):visit?visit.S:JSON.stringify(S);if(!gone&&wr(KEY,j))lastJ=j;if(al)setTimeout(()=>toast(_t('Another game had taken the place of yours. We put them together: nothing is lost.')),1500);agreed(o.t,o.save);setL(DK,Merge.eq(JSON.parse(j),jp(o.save))?null:'1');coDraw();if(S.jt)jtSoon()}
// After signing in: bring the cloud game here, send this one up, or ask which to keep when both have progress. 'off': the account could not be read, and nothing has changed
let linkP=null;const linkCloud=()=>linkP??=link1().finally(()=>{linkP=null});
async function link1(){const u=me1();let d;try{d=await Cloud.load()}catch{return'off'}if(gone)return;cpL=d?.cp||[];pullAt=Date.now();
 const mine=getL(AK)==u.uid,own=!!S.tu&&!S.ex&&(S.xp>0||S.q.length>0);if(!mine)for(const k of[SK,BSK,PNK])setL(k,null);setL(AK,u.uid);
 if(!d||!d.save)return push();if(d.save==getL(KEY)){agreed(d.t,d.save);setL(DK,null);return}
 if(mine){if(d.t==(+getL(SK)||0)){if(!getL(BSK))agreed(d.t,d.save);return getL(DK)||getL(BSK)!=getL(KEY)?push():undefined}if(own){meet(d);draw();return getL(DK)?push():undefined}}
 if(!own)return apply(d);
 cloudD=d;const lv=j=>{try{return level(JSON.parse(j).xp)}catch{return 1}};
 acDraw(`<h2>${_t('You have two games')}</h2><p>${_t('Your account already has a game, and this device has another one. Which one do you want to keep? A copy of the other one stays in Settings, in Backups.')}</p>
 <div class="kp"><button type="button" class="alt" data-a="kcloud"><b>${_t('The one in my account')}</b><span>${_t('Level')} ${lv(d.save)} · ${new Date(d.t).toLocaleDateString(LOC)}</span></button><button type="button" class="alt" data-a="klocal"><b>${_t('The one on this device')}</b><span>${_t('Level')} ${level(S.xp)}</span></button></div>`,false)}
// Back on screen: what another device saved meanwhile comes in, and what is waiting here goes up. Started without connection: the account is joined as soon as there is one
async function back(){if(gone||document.hidden||visit||cloudD||pushing)return;if(!linked()){if(!(mineAc()||me1())||!Cloud.ready||backT||linkP||typing()||$('ld').open)return;backT=1;try{if((me1()||await Cloud.init())&&await linkCloud()!='off'&&!gone){pushSetup();frStart();draw()}}catch{}finally{backT=0}return}
 if(getL(DK))return push();if(Date.now()-pullAt<15e3)return;pullAt=Date.now();let d;try{d=await Cloud.load()}catch{return}cpL=d?.cp||cpL;
 if(!d?.save||pushing||!linked()||d.t==(+getL(SK)||0))return;meet(d);calmDraw();if(getL(DK))push()}
onSave=()=>{if(!mineAc())return;setL(DK,'1');if(linked()&&!gone){clearTimeout(pushT);pushT=setTimeout(push,2500);jtSoon()}};
addEventListener('visibilitychange',()=>{if(document.hidden){if(getL(DK))push()}else back()});addEventListener('online',()=>back());setInterval(back,3e5);
// Messages for what can go wrong when signing in
const authErr=e=>({off:_t('Accounts are not set up yet.'),load:_t('We could not bring your game from your account. Check your connection and try again.'),'auth/invalid-email':_t('That email doesn’t look right.'),'auth/missing-password':_t('Write your password.'),'auth/invalid-credential':_t('Wrong email or password.'),'auth/wrong-password':_t('Wrong password.'),'auth/user-not-found':_t('There is no account with that email.'),
 'auth/email-already-in-use':_t('There is already an account with that email. Sign in instead.'),'auth/weak-password':_t('The password needs at least 6 characters.'),'auth/too-many-requests':_t('Too many tries. Wait a moment and try again.'),'auth/network-request-failed':_t('No connection. Check your internet and try again.'),
 'auth/popup-closed-by-user':'','auth/cancelled-popup-request':'','auth/user-cancelled':''}[e?.code]??(e?.code=='off'||!navigator.onLine?_t('No connection. Check your internet and try again.'):_t('Something went wrong. Try again.')));
// The sign-in page: Google, email and password, or play without an account
let lg={m:'in',free:false,email:''};
const G_ICON='<svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.5 30.3 0 24 0 14.6 0 6.6 5.4 2.7 13.3l7.9 6.2C12.5 13.6 17.8 9.5 24 9.5z"/><path fill="#4285F4" d="M46.1 24.6c0-1.6-.1-3.1-.4-4.6H24v9h12.4c-.5 2.9-2.2 5.3-4.6 6.9l7.4 5.8c4.3-4 6.9-9.9 6.9-17.1z"/><path fill="#FBBC05" d="M10.6 28.6c-.5-1.4-.8-3-.8-4.6s.3-3.2.8-4.6l-7.9-6.2C1 16.6 0 20.2 0 24s1 7.4 2.7 10.8l7.9-6.2z"/><path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.4-5.8c-2.1 1.4-4.8 2.3-8.5 2.3-6.2 0-11.5-4.1-13.4-9.8l-7.9 6.2C6.6 42.6 14.6 48 24 48z"/></svg>';
const svI=p=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`,
 LIC={mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',phone:'<rect x="6" y="2.5" width="12" height="19" rx="2.5"/><path d="M11 18h2"/>',folder:'<path d="M3 7a2 2 0 012-2h4l2 2h8a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z"/>',flask:'<path d="M9 3h6M10 3v6l-5 9a2 2 0 002 3h10a2 2 0 002-3l-5-9V3"/><path d="M7.5 15h9"/>',ok:'<path d="M5 12l5 5 9-10"/>',no:'<path d="M6 6l12 12M18 6L6 18"/>',dot:'<circle cx="12" cy="12" r="3" fill="currentColor"/>',cam:'<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',vid:'<rect x="3" y="6" width="13" height="12" rx="2"/><path d="M16 10l5-3v10l-5-3"/>',wifi:'<path d="M2 9a15 15 0 0120 0M5 12.5a10 10 0 0114 0M8.5 16a5 5 0 017 0"/><circle cx="12" cy="19" r="1" fill="currentColor"/>'};
const beta=()=>`<div class="beta"><i>${svI(LIC.flask)}</i><span><b>${_t('Questby is being tested')}</b>${_t('We recommend signing in with a new Google account, only for Questby. That way your photos and videos use that account’s space and not yours, and your usual email and Drive stay apart.')}</span></div>`;
// Notices about photos and videos, and what is not built yet
const drv=()=>Media.on(),chk=(c,i,t)=>`<li class="${c}"><i>${svI(LIC[i])}</i><span>${t}</span></li>`;
function xOpen(h){const X=$('xd');X.classList.remove('coll','full','snow');delete X.dataset.v;fillD(X,h);if(!X.open){X.tabIndex=-1;X.showModal();X.focus({preventScroll:true})}X.scrollTop=0}
const SOON={
 login:[_t('Accounts|soon'),[_t('Set up Firebase: create the project and paste its settings (you do this).'),_t('Turn on Google and email sign-in in Firebase.'),_t('Publish the app on a web address with HTTPS.')]],
 photo:[_t('Photos and videos|soon'),[_t('Take or choose a photo or video from your phone.'),_t('Make photos smaller (about 200 KB) and keep videos to 30 seconds.'),_t('Save them on this phone, or in your Drive if you signed in with Google.'),_t('See them in the diary notebook of each skill, next to your notes and by date.'),_t('Use a photo as the skill’s icon.')]],
 drive:[_t('Google Drive|soon'),[_t('Accounts working (Firebase).'),_t('Ask Google for permission to save in your Drive.'),_t('Create the «Questby» folder and upload the photos and videos there.'),_t('Upload them later if you have no connection.')]],
 export:[_t('Export memories|soon'),[_t('Photos and videos working.'),_t('Save a copy of all of them in a file on your phone.')]],
 folder:[_t('Open the folder in Drive|soon'),[_t('Google Drive connected.')]],
 friends:[_t('Friends’ birthdays|soon'),[_t('Accounts working (Firebase).'),_t('Add friends with their code.'),_t('Each friend chooses whether to show their birthday.')]],
 unlink:[_t('Disconnect Drive|soon'),[_t('Google Drive connected.'),_t('From then on, save new photos only on this phone.')]]};
function soon(k){const[t,l]=SOON[k];xOpen(`<span class="soon">${_t('Coming soon')}</span><h2 class="mkh">${t}</h2><p class="muted">${_t('This is not built yet. What is missing:')}</p><ul class="chk tdo">${l.map(x=>chk('','dot',x)).join('')}</ul><div class="xb"><button type="button" class="go" data-a="xclose">${_t('Got it')}</button></div>`)}
// Screen 3: just before Google's own permission window
const gperm=()=>xOpen(`<div class="hic">${G_ICON}</div><h2 class="mkh">${_t('Google will ask you for a permission')}</h2><p class="muted mkp">${_t('To save your photos and videos in your Drive, Google will ask if you let Questby save files there.')}</p>
 <ul class="chk">${chk('y','ok',_t('It creates a «Questby» folder in your Drive.'))}${chk('y','ok',_t('It can only see and change what it saves itself in that folder.'))}${chk('n','no',_t('It can’t see the rest of your Drive, your Google Photos or your email.'))}${chk('','dot',_t('It uses your Google space: 15 GB free, shared with Gmail and Google Photos.'))}</ul>
 <p class="warn">${_t('If you say no, your photos and videos will be saved only on this phone. You can give the permission later in Settings.')}</p>${beta()}
 <div class="xb"><button type="button" class="go" data-a="gpok" data-v="yes">${_t('Continue')}</button><button type="button" class="alt" data-a="gpok" data-v="no">${_t('Not now')}</button></div>`);
// Screens 4 and 5: the first time you add a photo
const memNote=()=>drv()?xOpen(`<div class="hic">${svI(LIC.folder)}</div><h2 class="mkh">${_t('Your memories go to your Drive')}</h2>
 <ul class="chk">${chk('','cam',_t('Photos are saved smaller so they take little space: about 200 KB each.'))}${chk('','vid',_t('Videos, up to 30 seconds.'))}${chk('','wifi',_t('Without internet they stay on the phone and upload by themselves when you are back online.'))}${chk('','folder',_t('If your Drive is full, we tell you and they stay on the phone until you free some space.'))}</ul>
 <p class="warn">${_t('If you delete something from the «Questby» folder in your Drive, it also disappears from the app.')}</p><div class="xb"><button type="button" class="go" data-a="xclose">${_t('Got it, add a photo')}</button></div>`)
 :xOpen(`<div class="hic">${svI(LIC.phone)}</div><h2 class="mkh">${_t('These photos stay only on this phone')}</h2>
 <p class="warn"><b>${_t('They will be lost')}</b> ${_t('if you clear the browser’s data, uninstall the app or change phone. Your email account doesn’t keep them.')}</p>
 <ul class="chk">${chk('','phone',_t('On iPhone, add Questby to the home screen so Safari doesn’t delete them if you don’t open it for a few days.'))}${chk('','folder',_t('Make copies whenever you want with «Export memories», in Settings.'))}${chk('','vid',_t('Videos, up to 30 seconds.'))}</ul>
 <div class="xb"><button type="button" class="go" data-a="xclose">${_t('Got it, add a photo')}</button><button type="button" class="alt" data-a="drvon">${_t('Save in Google Drive')}</button></div>`);
// Screen 6: photos and videos in Settings
// The diary of something learned: notes written when finishing its quests, and pages written from the memory.
// Photos and videos will go in the same notebook
const dEnt=(g,q)=>[...(g?steps(g):[q]).filter(x=>x?.note).map(x=>({d:x.nd||x.done,t:x.note,s:g?x.t:''})),...((g||q).di||[]).map(e=>({d:e.d,t:e.t}))].sort((a,b)=>a.d<b.d?-1:1),
 diary=(g,q)=>{const l=dEnt(g,q);return`<div class="nbk">${l.length?l.map(e=>`<p><i>${toD(e.d).toLocaleDateString(LOC,{day:'numeric',month:'short'})}${e.s?' · '+esc(e.s):''}</i> ${esc(e.t)}</p>`).join(''):`<p class="nbe">${_t('Nothing written yet. Tell yourself how it is going.')}</p>`}</div>`};
function noteOpen(v){const[k,...r]=v.split(':'),id=r.join(':'),q=k=='q'?S.q.find(x=>x.id==id):null,m=k=='m'?memOf(id):null,o=q||m?.g||m?.q;if(!o)return;
 xOpen(`<h2 class="mkh">${q?_t('Note'):_t('Diary')} · ${esc(o.t)}</h2><textarea id="ntx" rows="5" maxlength="600" aria-label="${_t('Note')}" placeholder="${_t('How did it go? Write what you want to remember…')}">${q?esc(q.note||''):''}</textarea>
 <div class="top"><button type="button" class="alt" data-a="${m?'mem':'xclose'}" data-v="${m?id:''}">${_t('Not now')}</button><button type="button" class="go" data-a="nsave" data-v="${v}">${_t('Save')}</button></div>`);$('ntx').focus()}
// What you learned: one sheet per skill, with its memories
const memOf=v=>{const[k,id]=v.split(':');return k=='g'?{g:S.g.find(x=>x.id==id)}:{q:S.q.find(x=>x.id==id)}};
function memOpen(v){const{g,q}=memOf(v),o=g||q;if(!o)return;const c=barOf(atsOf(o)[0])?.c;
 xOpen(`<div class="mpic">${skIc(o)||(g?svgB(g,!!g.done,1):`<i class="md"${c?` style="background:${c}"`:''}>${esc(([...o.t.trim()][0]||'★').toUpperCase())}</i>`)}</div><div class="row" style="justify-content:center"><label class="alt sm">🖼️ ${o.ic?_t('Change the photo'):_t('Use a photo as icon')}<input type="file" accept="image/*" hidden data-skic="${v}"></label>${o.ic?`<button type="button" class="alt sm" data-a="skicoff" data-v="${v}">${_t('Remove photo')}</button>`:''}</div><h2 class="mkh">${esc(o.t)}</h2><p class="muted mkp">${o.done?_t('Learned on')+' '+toD(o.done).toLocaleDateString(LOC,{day:'numeric',month:'long',year:'numeric'}):_t('Learning now')}</p>
 <h3>${_t('Diary')}</h3>${diary(g,q)}
 <div class="xb"><button type="button" class="go" data-a="note" data-v="m:${v}">${_t('Write in the diary')}</button><button type="button" class="alt" data-a="addmem" data-v="${v}">${_t('Add a photo or video')}</button>${g?`<button type="button" class="alt" data-a="xgoal" data-v="${g.id}">${_t('See the goal')}</button>`:''}<button type="button" class="alt" data-a="xclose">${_t('Close')}</button></div>`)}
// Before you start: what is saved and where, with Google, with email and without an account
const intro=()=>{const row=(k,v,c='')=>`<dt>${k}</dt><dd${c?` class="${c}"`:''}>${v}</dd>`,card=(i,t,r)=>`<div class="cd"><b class="t"><i>${i}</i>${t}</b><dl>${r}</dl></div>`;
 return`<div class="lgw"><h1>Questby</h1><h2 class="lgi">${_t('Before you start: what is saved and where')}</h2>
 ${beta()}
 <div class="ntc">${card(G_ICON,_t('With Google'),row(_t('Game'),_t('In your account. You can open it on any phone or computer.'))+row(_t('Photos and videos'),_t('In your Google Drive, in the «Questby» folder. They use your Google space.'))+row(_t('If you clear data'),_t('You lose nothing.'),'good'))}
 ${card(svI(LIC.mail),_t('With email'),row(_t('Game'),_t('In your account.'))+row(_t('Photos and videos'),_t('On this phone, or in your Drive if you connect it.'))+row(_t('If you clear data'),_t('Without Drive, you lose the photos and videos.'),'bad'))}
 ${card(svI(LIC.phone),_t('Without an account'),row(_t('Everything'),_t('Only on this phone.'))+row(_t('If you clear data'),_t('You lose everything.'),'bad'))}</div>
 <p class="fine">${_t('«Clearing data» means clearing the browser’s data, uninstalling the app or changing phone. We never see the rest of your Drive or share your data, and you can delete your account whenever you want.')}</p>
 <button type="button" class="go wide" data-a="lintro">${_t('Got it')}</button></div>`};
const hello=()=>{const o=ES?['en','English']:['es','Español'];return`<div class="hlo"><div class="art">${fdTown('262 440 500 587',470,812,{p:'wave',m:'happy'})}</div><button type="button" class="alt hll" data-a="lang" data-v="${o[0]}" lang="${o[0]}">🌍 ${o[1]}</button><div class="hlb"><h1>${_t('Your town awaits')}</h1><p>${_t('Write down what you have to do and watch it grow.')}</p><button type="button" class="gg" data-a="gperm">${G_ICON}${_t('Continue with Google')}</button><button type="button" class="alt" data-a="lmail">✉️ ${_t('Continue with email')}</button><button type="button" class="go wide" data-a="lguestok">${_t('Try it without an account')}</button><small>${_t('You can save your game later.')}<br><button type="button" class="lnk" data-a="linfo">${_t('What is saved and where')}</button></small></div></div>`};
function lgDraw(msg='',ok=false){if(msg&&lg.m=='hello')lg.m='in';const L=$('ld'),em=esc(lg.email);
 L.classList.toggle('hello',lg.m=='hello');
 L.innerHTML=lg.m=='hello'?hello():lg.m=='info'?intro():lg.m=='guest'?`<div class="lgw"><h2>${_t('Play without an account?')}</h2><p class="warn">${_t('Your game will be saved only in this browser. If you clear the browser’s data, use private browsing or change phone, you will lose it.')}</p><p class="muted">${_t('You can create an account later in Character (tap your photo, top left), and your game will go with you.')}</p>
  <div class="row"><button type="button" class="alt" data-a="lback">${_t('Back')}</button><button type="button" class="go" data-a="lguestok">${_t('Play without an account')}</button></div></div>`
 :`<form id="lf" class="lgw" novalidate>${lg.free?`<button type="button" class="shut" data-a="lclose" aria-label="${_t('Close')}">${I('x')}</button>`:`<button type="button" class="ib lbk" data-a="lback" aria-label="${_t('Back|return')}">${I('prev')}</button>`}<img class="lglogo" src="icons/icon.svg" alt="Questby"><h1 class="lgt">${_t('Your town awaits')}</h1><p class="muted">${lg.m=='up'?_t('Create your account to keep your game safe and play it on your phone and computer.'):_t('Sign in to keep your game safe and play it on your phone and computer.')}</p>
  <button type="button" class="gg" data-a="gperm">${G_ICON}${_t('Continue with Google')}</button><p class="gl">${svI(LIC.folder)}${_t('Your photos and videos will go to your Google Drive')}</p><p class="or"><span>${_t('or with your email')}</span></p>
  <label>${_t('Email')}<input id="lem" type="email" autocomplete="email" inputmode="email" value="${em}" required></label>
  <label>${_t('Password')}<input id="lpw" type="password" autocomplete="${lg.m=='up'?'new-password':'current-password'}" minlength="6" required>${lg.m=='up'?`<small class="muted">${_t('At least 6 characters.')}</small>`:''}</label>
  ${msg?`<p class="${ok?'okm':'err'}" role="alert">${esc(msg)}</p>`:''}<button class="go wide">${lg.m=='up'?_t('Create account'):_t('Sign in')}</button><p class="fine lgn">${_t('With email, your photos stay on this phone unless you connect Google Drive in Settings.')}</p>
  <div class="lgl">${lg.m=='up'?`<button type="button" data-a="lmode">${_t('I already have an account')}</button>`:`<button type="button" data-a="lmode">${_t('Create an account')}</button><button type="button" data-a="lforgot">${_t('Forgot your password?')}</button>`}<button type="button" data-a="linfo">${_t('What is saved and where')}</button></div>
  </form>`;
 $('lf')?.addEventListener('submit',lgMail)}
function lgOpen(free=false){lg={m:free?'in':'hello',free,email:lg.email};lgDraw();if(!$('ld').open){$('ld').tabIndex=-1;$('ld').showModal();$('ld').focus({preventScroll:true})}$('ld').scrollTop=0}
const lgVals=()=>{lg.email=$('lem').value.trim();return[lg.email,$('lpw').value]};
async function lgDone(){const u=me1();if(!u)return;lgDraw(_t('Bringing your town…'),true);
 // Without the game of the account the sign-in page stays, to try again: nobody should start a new town by mistake
 if(await linkCloud()=='off')throw{code:'load'};if(gone)return;$('ld').close();splOff();pushSetup();draw();frStart();toast(_t('Signed in as')+' '+u.email);if(!lg.free)start2();setTimeout(ntfAsk,1200)}
// After signing in, once: a sheet offers notifications (the browser only shows its own question after a tap)
const ntfAsk=()=>{if(!canN()||Notification.permission!='default'||getL('questby-nask'))return;setL('questby-nask','1');ask(_t('Shall we notify you?'),()=>askNotify(true),`<p>${_t('Reminders for your tasks, cheers from friends and gifts, even with the app closed. You can change it in Settings.')}</p>`,true)};
async function lgMail(e){e.preventDefault();if(!Cloud.ready){lgVals();return soon('login')}const[em,pw]=lgVals(),b=e.target.querySelector('.go');b.disabled=true;try{await(lg.m=='up'?Cloud.signUp(em,pw):Cloud.signIn(em,pw));await lgDone()}catch(x){lgDraw(authErr(x))}}
$('ld').addEventListener('cancel',e=>{if(!lg.free)e.preventDefault()});
// The account box in Character and its two dialogs: log out and delete the account
function acDraw(h,close=true){fillD($('ad'),(close?`<button type="button" class="shut" data-a="acx" aria-label="${_t('Close')}">${I('x')}</button>`:'')+h);if(!$('ad').open)$('ad').showModal()}
$('ad').addEventListener('cancel',e=>{if(cloudD)e.preventDefault()});
const acct=()=>{const u=me1();return`<h3>${_t('Account')}</h3>`+(u?`<p class="muted">${_t('Signed in as')} <b>${esc(u.email||'')}</b>. ${_t('Your game is saved in your account, so you can open it on any device.')}</p><div class="row"><button class="alt" data-a="lout">${_t('Log out')}</button><button class="alt danger" data-a="ldel">${_t('Delete account')}</button></div>`
 :emp(CLART,_t('Keep your town safe'),_t('Your game is saved only in this browser. If you clear the browser’s data or change phone, you will lose it.')+' '+_t('With an account you can open it on any phone.'),'login',_t('Sign in or create an account'),'go'))};
// This device forgets the game. The copies stay for when the same person signs in again; deleting the account (all) removes them too
function wipe(all){const u=getL(AK);if(all){const l=bkList().filter(c=>c.u&&c.u!=u);l.length?wr(BK,JSON.stringify(l)):setL(BK,null)}else if(u&&u!='guest'){const l=bkList();if(l.length){l.forEach(c=>c.u??=u);wr(BK,JSON.stringify(l))}}[KEY,AK,SK,DK,PK,FOCK,BSK,PNK].forEach(k=>setL(k,null));lastJ=null;setL(OUK,Date.now());leave()}
async function start(){let u=null,up=true;if(Cloud.ready)try{u=await Cloud.init()}catch{up=false}
 if(u){const r=await linkCloud();if(gone)return;if(r=='off'&&!mineAc()){lgOpen();return lgDraw(authErr({code:'load'}))}pushSetup();frStart();return splash()}setTimeout(frStart,50);const a=getL(AK);
 if(a=='guest'||a&&!up)return splash();lgOpen()}
// Start screen: your town behind, your character, who is signed in and a big Play. The event line and the version change with each release
let verName='';fetch('version.json',{cache:'no-store'}).then(r=>r.json()).then(j=>{verName=j.name||'';const e=$('splv');if(e)e.textContent='v'+verName}).catch(()=>{});
function splash(){const u=me1(),n=S.self?.n||'',d=document.createElement('div');d.id='spl';document.body.classList.add('spl');
 let sn='';for(let i=0;i<30;i++)sn+=`<i style="left:${(i*37)%100}%;animation-delay:-${(i*7)%10}s;animation-duration:${8+(i%5)*2}s"></i>`;
 d.innerHTML=`<div class="sn" aria-hidden="true">${inSea()?sn:''}</div><span class="vr" id="splv">${verName?'v'+verName:''}</span><div class="lg"><img src="icons/icon.svg" alt=""><h1>Questby</h1></div>${inSea()?`<span class="ev">❄ ${_t('Snow path')} ❄</span>`:''}`+
  `<div class="hero"><span class="pic">${svgA()}</span><b>${n?_t('Hi,')+' '+esc(n)+'!':_t('Hi!')}</b><small>${_t('Level')} ${level(S.xp)} · ${u?(u.google?_t('with Google'):_t('with email')):_t('without an account')}</small><button type="button" class="alt" data-a="splsw">${u?_t('Change account'):_t('Sign in')}</button></div>`+
  `<button type="button" class="go big" data-a="splgo">${_t('Play')}</button>`;document.body.append(d);d.querySelector('[data-a=splgo]').focus()}
const splOff=()=>{$('spl')?.remove();document.body.classList.remove('spl')};
// --- Focus: a timer for one task. It lives on this device only (FOCK) and keeps the end time, so closing the app does not stop it.
// foc = {id, m minutes, end time or left ms when paused, f: 1 time is up, 2 finished early, b coins given} ---
const FOCK='questby-focus',FOCM=[15,25,45],FOCB={15:3,25:5,45:8};let foc=null,focT=0,focW=null,focP=null;try{foc=JSON.parse(getL(FOCK)||'null')}catch{}
const focQ=()=>foc&&S.q.find(q=>q.id==foc.id),focLeft=()=>foc?.end?Math.max(0,foc.end-Date.now()):foc?.left||0,mmss=t=>{const s=Math.ceil(t/1000);return`${s/60|0}:${String(s%60).padStart(2,'0')}`},focSave=()=>setL(FOCK,foc?JSON.stringify(foc):null);
const coinLeft=n=>Math.min(n,Math.max(0,CO.day-(S.cd?.d==plus(0)?S.cd.n:0)));
function focRow(q){if(foc&&foc.id==q.id)return`<button type="button" class="fcs on" data-a="focgo"><span>⏱️ ${foc.f?_t('Time is up!'):foc.end?_t('Focusing'):_t('Paused')}</span>${foc.f?'':`<b>${mmss(focLeft())}</b>`}${I('next')}</button>`;
 return`<div class="fcs"><span>⏱️ ${_t('Focus')}</span>${FOCM.map(m=>`<button type="button" data-a="foc" data-v="${q.id}:${m}" aria-label="${_t('Focus for {n} minutes').replace('{n}',m)}">${m}</button>`).join('')}<small>min</small></div>`}
function focWake(on){if(!on){focW?.then?.(w=>w?.release()).catch(()=>{});focW=null}else if(!focW&&navigator.wakeLock&&!document.hidden)focW=navigator.wakeLock.request('screen').catch(()=>null)}
// The scene: the building of the task inside the ring, you beside it, and the time
function focOpen(){const q=focQ();if(!q)return focEnd();let d=$('foc');if(!d){d=document.createElement('dialog');d.id='foc';d.setAttribute('aria-labelledby','fch');document.body.append(d);d.addEventListener('close',()=>{focWake(0);focTick()})}
 const b=P[q.p]?houseOf(P[q.p]):{},f=foc.f,xc=coinLeft(CO.dif[dif(q)]+(f?0:FOCB[foc.m]||0)),dn=Math.max(1,Math.round(foc.m-focLeft()/6e4));
 d.className=f?'fin':'';d.innerHTML=`${f==1?conf(36,foc.m+3):''}<button type="button" class="shut" data-a="focx" aria-label="${_t('Hide the timer')}">${I('x')}</button><div class="fch"><h2 id="fch">${esc(q.t)}</h2><p>${P[q.p]?_t('{a} is in {b}').replace('{a}',esc(selfN())).replace('{b}',esc(P[q.p].n)):''}</p></div>
 <div class="fcr"><div class="fcb">${Buildings.svg(b,true)}</div><div class="fcm">${People.svg(selfO(1,{p:f?'cheer':'still',m:'happy'}))}</div></div>
 ${f?`<div class="fct"><b>${f==1?_t('Time is up!'):_t('Well done!')}</b><span>${dn==1?_t('1 minute focused.'):_t('{n} minutes focused.').replace('{n}',dn)}${foc.b?` · +${foc.b} 🪙`:''}</span></div><div class="fca"><p>${_t('Have you finished the task?')}</p><button type="button" class="go wide" data-a="focd">✓ ${_t('Yes, it is done')} · +${xpOf(q)} XP${xc?` +${xc} 🪙`:''}</button><div class="ts2"><button type="button" class="alt" data-a="focm">${_t('15 more minutes')}</button><button type="button" class="alt" data-a="focn">${_t('Not yet')}</button></div></div>`
 :`<div class="fct"><b id="fctm" role="timer"></b><span>${_t('of {n} minutes').replace('{n}',foc.m)}</span></div><div class="fca"><p>${_t('When you finish')}: +${xpOf(q)} XP${xc?` ${_t('and')} +${xc} 🪙`:''}</p><button type="button" class="go wide" data-a="focp">${foc.end?'⏸ '+_t('Pause'):'▶ '+_t('Carry on')}</button><button type="button" class="alt wide" data-a="foce">${_t('Finish early')}</button></div>`}`;
 if(!d.open){d.tabIndex=-1;d.showModal();d.focus({preventScroll:true})}focTick()}
// Once a second: the time, the ring and, with the window closed, the button that brings it back
function focTick(){clearTimeout(focT);const d=$('foc'),q=!visit&&focQ();if(foc&&!visit&&(!q||isDone(q)))return focEnd();
 if(q&&foc.end&&focLeft()<=0){foc={...foc,end:0,left:0,f:1,b:coin(FOCB[foc.m]||0,1)};focSave();save();draw();focWake(0);navigator.vibrate?.([180,90,180]);if(document.hidden&&window.Notification?.permission=='granted')navigator.serviceWorker?.ready.then(r=>r.showNotification('⏱️ '+_t('Time is up!'),{body:q.t,tag:'focus',icon:'icons/icon-192.png'})).catch(()=>{});
  if(d?.open||!document.querySelector('dialog[open]')&&!$('spl'))return focOpen()}
 if(d?.open&&q&&!foc.f){const l=focLeft();$('fctm').textContent=mmss(l);d.style.setProperty('--p',(100-l/foc.m/600).toFixed(2)+'%');if(foc.end)focWake(1)}
 if(!focP){focP=document.createElement('button');focP.id='focp';focP.dataset.a='focgo';document.body.append(focP)}focP.hidden=!q||!!d?.open;if(q&&!d?.open)focP.innerHTML=`⏱️ <b>${foc.f?_t('Time is up!'):mmss(focLeft())}</b>${foc.end||foc.f?'':' ⏸'}<span>${esc(q.t)}</span>`;
 if(foc)focT=setTimeout(focTick,foc.end?(foc.end-Date.now())%1000+20:5000)}
function focEnd(){foc=null;focSave();focWake(0);clearTimeout(focT);if(focP)focP.hidden=true;if($('foc')?.open)$('foc').close()}
const focBack=()=>{if(foc)setTimeout(()=>{if(foc.f&&!document.querySelector('dialog[open]')&&!$('spl'))focOpen();else focTick()},300)};
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&foc)focTick()});
const start2=()=>{if(lostOpen())return;ring();if(!S.tu||!S.self?.n)fdOpen();focBack();wkT=setTimeout(wkTry,1500)};
A.bkback=v=>{const c=bkList()[+v];if(!c)return;ask(_t('Go back to the copy of')+' '+dayName(c.d).toLowerCase()+'?',()=>{bkAdd(JSON.stringify(S),'bk');if(leave(JSON.stringify({...jp(c.s),rst:Date.now()}))&&mineAc())setL(DK,'1')},`<p>${_t('Your game becomes that copy, also in your account if you have one. How it is now stays as another copy, in case you change your mind.')}</p>`)};
// A game of yours that another one took the place of may still be among the copies here or in the account (z: packed). It offers to bring it back: both are put together. LFK: the ones you chose to leave
const LFK='questby-left',leftG=g=>setL(LFK,[gidOf(g)||'?',...(getL(LFK)||'').split(',')].slice(0,20).join(','));
const lostG=()=>{const no=(getL(LFK)||'').split(',');return[...bkMine().map(([c])=>({d:c.d,g:jp(c.s)})),...cpL.map(c=>({d:iso(new Date(c.t)),z:c.z,g:{q:[],xp:c.x,gid:c.g,rst:c.r,self:{n:c.n}}}))].filter(({g})=>g?.q&&(g.xp||0)>(S.xp||0)&&alien(S,g)&&!no.includes(gidOf(g)||'?')).sort((a,b)=>(b.g.xp||0)-(a.g.xp||0))[0]};
let lostQ=0;function lostOpen(){if(lostQ||visit||gone||cloudD)return false;const f=lostG();if(!f)return false;lostQ=1;$('xd').addEventListener('close',()=>{if(!gone)start2()},{once:true});const n=f.g.self?.n;
 xOpen(`<h2 class="mkh">${_t('We found your game')}</h2><p>${f.z?_t('Your account keeps a copy of another game, with more in it than this one:'):_t('This device keeps a copy of another game, with more in it than this one:')}</p><p><b>${n?esc(n)+' · ':''}${_t('Level')} ${level(f.g.xp||0)}</b> · ${dayName(f.d)}</p><p class="muted">${_t('If you bring it back, both are put together and nothing is deleted.')}</p><div class="row askb"><button type="button" class="alt" data-a="gmno">${_t('No, leave it')}</button><button type="button" class="go" data-a="gmok">${_t('Bring it back')}</button></div>`);return true}
A.gmno=()=>{const f=lostG();if(f)leftG(f.g);$('xd').close()};
const unz=async z=>{const g=jp(await Cloud.unpack(z).catch(()=>''));if(g?.q)return g;toast(_t('That copy could not be opened.'));return null};
A.gmok=async()=>{const f=lostG(),g=f?.z?await unz(f.z):f?.g;if(!g||gone)return;bkAdd(JSON.stringify(S),'bk');if(leave(JSON.stringify(whole(g,JSON.parse(JSON.stringify(S)))))&&mineAc())setL(DK,'1')};
A.cpback=v=>{const c=cpL[+v];if(c)ask(_t('Go back to the copy of')+' '+dayName(iso(new Date(c.t))).toLowerCase()+'?',async()=>{const g=await unz(c.z);if(!g||gone)return;bkAdd(JSON.stringify(S),'bk');if(leave(JSON.stringify({...g,rst:Date.now()})))setL(DK,'1')},`<p>${_t('Your game becomes that copy, also in your account if you have one. How it is now stays as another copy, in case you change your mind.')}</p>`)};
const cpRow=()=>linked()&&cpL.length?`<h3>${_t('In your account')}</h3><p class="muted">${_t('Your account keeps how your game was on the last days you played. They are there even if you lose this device.')}</p><div class="kp">${cpL.map((c,i)=>`<button class="alt" data-a="cpback" data-v="${i}"><b>${dayName(iso(new Date(c.t)))}, ${new Date(c.t).toLocaleTimeString(LOC,{hour:'2-digit',minute:'2-digit'})}</b><span>${c.w?_t('The game that was replaced')+' · ':''}${_t('Level')} ${level(c.x||0)}</span></button>`).join('')}</div>`:'';
// The copies of whoever plays now (another person may have used this device), with their place in the list
const bkMine=()=>{const u=getL(AK);return bkList().map((c,i)=>[c,i]).filter(([c])=>!c.u||c.u==u)},BKW=()=>({up:_t('Before an update'),sw:_t('The game that was replaced'),bk:_t('Before going back to a copy'),sy:_t('Before joining two devices')});
A.mkco=()=>{if(maker())act(()=>{S.co=(S.co||0)+1000},'+1000 🪙')};
A.ntfoff=async()=>{const t=getL(PK);setL('questby-noff','1');localStorage.removeItem(PK);try{if(t)await Cloud.untoken(t)}catch{}toast(_t('Notifications are off on this phone'));draw()};
// New versions: version.json says the latest version (v) and the oldest one still allowed (min).
// When the app comes back to the screen it checks: a newer one shows a bar to update; below min it cannot go on without updating
let verNow=0;const verGet=()=>fetch('version.json',{cache:'no-store'}).then(r=>r.json()).catch(()=>null);
verGet().then(j=>{if(!j)return;verNow=j.v;
 // The first time each version opens, the game stays in a copy exactly as the version before left it
 if(+getL(VRK)!=j.v){bkAdd(RAW,'up');setL(VRK,j.v)}});
async function verCheck(){if(!verNow||document.hidden)return;const j=await verGet();if(!j||j.v<=verNow)return;
 if(j.min>verNow){xOpen(`<h2 class="mkh">${_t('Update Questby')}</h2><p>${_t('There is an important new version. Your game is saved: it only takes a second.')}</p><div class="row"><button class="go wide" data-a="verup">${_t('Update')}</button></div>`);$('xd').oncancel=e=>e.preventDefault();return}
 let b=$('upd');if(!b){b=document.createElement('div');b.id='upd';b.innerHTML=`<span>${_t('There is a new version of Questby')}</span><button class="go" data-a="verup">${_t('Update')}</button><button class="alt" data-a="verno" aria-label="${_t('Close')}">${I('x')}</button>`;document.body.append(b)}}
document.addEventListener('visibilitychange',verCheck);setInterval(verCheck,30*60000);
A.verup=()=>{save();location.reload()};A.verno=()=>$('upd')?.remove();
// Add a friend: your code, an invite link and QR, or their code
const fAddBody=()=>{const s=frS();return`<h2 class="mkh">${_t('Add a friend')}</h2>`+`<div class="code"><small>${_t('Your friend code')}</small><b>${s.code||'…'}</b><div class="row"><button class="alt" data-a="fcopy">${_t('Copy')}</button><button class="alt" data-a="finv">${_t('Invite link and QR')}</button><button class="alt" data-a="fnewc">${_t('New code')}</button></div></div>
  <form class="fadd" id="fadd"><label>${_t('Add with their code')}<input id="fcode" autocomplete="off" autocapitalize="characters" placeholder="QB-XXXX-XX" maxlength="10"></label><button class="go">${_t('Send request')}</button></form>
  ${(s.out||[]).length?`<div class="fsh"><b>${_t('Waiting for an answer')}</b></div><ul class="chl2">${s.out.map(o=>`<li>${esc(o.c)}</li>`).join('')}</ul>`:''}`+`<div class="row"><button class="alt" data-a="xclose">${_t('Close')}</button></div>`};
A.faddw=()=>xOpen(fAddBody());
A.dmclaim=v=>dmClaim(v);const smClaim=(k,q)=>{const m=SM.find(x=>x[0]==k);if(!S.smU?.[k]||!m)return;noUndo();delete S.smU[k];S.sm[k]=1;mcUp('rc');S.ss=(S.ss||0)+m[2];save();if(q)return;flash(`⭐ ${m[1]} · +${m[2]}`);seaCheck();draw();if($('xd').open&&$('xd').querySelector('.sml'))seaOpen(1)};A.smclaim=k=>smClaim(k);
A.splgo=()=>{splOff();start2()};A.splsw=()=>me1()?A.lout():lgOpen(true);
// Linked character: one person of your town is a real friend. They accept; then it wears their look and what you do with them counts for both
function lkBox(u,p){const me=myUid(),mine=S.pp.find(x=>x.lk==u),n=(S.wt?.[u]||0)+(+p?.wt?.[me]||0);
 return`<div class="lkb">${n?`<p>🤝 <b>${n}</b> ${n==1?_t('task done together'):_t('tasks done together')}</p>`:''}${mine?`<p class="muted">${mine.lks=='ok'?_t('In your town as'):_t('Waiting for them to accept, as')} «${esc(mine.n)}»</p><div class="row"><button class="alt" data-a="lkoff" data-v="${u}">${_t('Unlink')}</button></div>`
  :S.pp.length?`<div class="row"><button class="alt" data-a="lkask" data-v="${u}">🤝 ${_t('Link to someone in my town')}</button></div>`:''}</div>`}
Object.assign(A,{
 lkask(u){const l=S.pp.filter(x=>!x.lk);if(!l.length)return toast(_t('Everyone in your town is already linked.'));xOpen(`<h2 class="mkh">🤝 ${_t('Who is')} ${esc(nick(u))} ${_t('in your town?')}</h2><p class="muted">${_t('They get a request. If they accept, that person takes their look, and what you do together shows in both profiles.')}</p><div class="pkl">${l.map(x=>`<button type="button" class="alt" data-a="lkask2" data-v="${u}|${x.id}">${esc(x.n)}</button>`).join('')}</div><div class="row"><button class="alt" data-a="xclose">${_t('Close')}</button></div>`)},
 async lkask2(v){const[u,id]=v.split('|'),x=S.pp.find(p=>p.id==id);if(!x)return;try{await fq(({F,db,uid})=>F.setDoc(F.doc(db,'links',u,'in',uid),{n:selfN().slice(0,40),pn:String(x.n).slice(0,40),at:Date.now()}));x.lk=u;x.lks='wait';save();$('xd').close();toast(_t('Request sent to')+' '+nick(u))}catch{}},
 async lkyes(u){try{await fq(async({F,db,uid})=>{await F.setDoc(F.doc(db,'links',u,'ok',uid),{at:Date.now()});await F.deleteDoc(F.doc(db,'links',uid,'in',u))});toast('🤝 '+_t('Now you are in the town of')+' '+nick(u));frLoad()}catch{}},
 async lkno(u){await fq(({F,db,uid})=>F.deleteDoc(F.doc(db,'links',uid,'in',u))).catch(()=>{});frLoad()},
 async lkoff(u){const x=S.pp.find(p=>p.lk==u);if(!x)return;ask(_t('Unlink')+' «'+x.n+'»?',async()=>{await fq(async({F,db,uid})=>{await F.deleteDoc(F.doc(db,'links',uid,'ok',u)).catch(()=>{});await F.deleteDoc(F.doc(db,'links',u,'in',uid)).catch(()=>{})}).catch(()=>{});delete x.lk;delete x.lks;delete x.lo;save();draw();toast(_t('Unlinked'))},'',true)}});
// In a person's sheet: a small pill to link them to a real friend, or who they are linked to
const UPL='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="4"/><path d="M2 21c0-4 3-6.5 7-6.5s7 2.5 7 6.5"/><path d="M19 8v6M16 11h6"/></svg>';
const lkPill=x=>x.lk?`<button type="button" class="lkC" data-a="fopen" data-v="${x.lk}">🤝 ${x.lks=='ok'?esc(nick(x.lk)):_t('Waiting for')+' '+esc(nick(x.lk))}</button>`:`<button type="button" class="lkC" data-a="lkpick" data-v="${x.id}">${UPL} ${_t('Link with a friend')}</button>`;
A.lkpick=id=>{if(!linked())return toast(_t('You need an account to link with friends.'));const l=FR.f.filter(f=>!S.pp.some(p=>p.lk==f.u));if(!l.length)return toast(_t('Add a friend first'));const x=S.pp.find(p=>p.id==id);
 xOpen(`<h2 class="mkh">🤝 ${_t('Who is')} ${esc(x.n)}?</h2><p class="muted">${_t('They get a request. If they accept, that person takes their look, and what you do together shows in both profiles.')}</p><div class="pkl">${l.map(f=>`<button type="button" class="alt" data-a="lkask2" data-v="${f.u}|${id}">${faceS(f?.look,f?.u)} ${esc(nick(f.u))}</button>`).join('')}</div><div class="row"><button class="alt" data-a="xclose">${_t('Close')}</button></div>`)};
// ---- Memories: photos, videos and diary notes on finished tasks and goals ----
// Each task or goal can hold: note (text), md (photos/videos [{id,v,did}]), dy (kept in the diary)
let pTab='p',recT=null,recM=[],recBusy=0;const RECMAX=12;
const recObj=(k,id)=>k=='g'?(S.g||[]).find(x=>x.id==id):S.q.find(x=>x.id==id);
const recOfP=pid=>S.q.filter(q=>q.who==pid&&q.md?.length).flatMap(q=>q.md.map(m=>({...m,q})));
const hasRec=o=>!!(o.note||o.md?.length);
// The diary and a goal's memories are the same thing: what the goal has plus what each of its steps has
const recsOf=g=>[g,...steps(g)].filter(hasRec),recDay=o=>o.done||o.nd||plus(0);
const recCard=(o,k)=>`<article class="dye"><small>${toD(recDay(o)).toLocaleDateString(LOC,{day:'numeric',month:'short',year:'numeric'})}</small><h3>${esc(o.t)}</h3>${o.note?`<p>${esc(o.note)}</p>`:''}${o.md?.length?`<div class="rgr">${o.md.map(m=>mThumb(m)).join('')}</div>`:''}<button type="button" class="alt sm" data-a="recedit" data-v="${k}:${o.id}">✍️ ${hasRec(o)?_t('Edit'):_t('Write in the diary')}</button></article>`;
const goalRec=g=>{const l=recsOf(g);return`<h3>📖 ${_t('Memories')}</h3>${l.length?l.map(o=>recCard(o,o==g?'g':'q')).join(''):`<p class="muted">${_t('Photos, videos and notes of this goal and its steps show here and in your diary.')}</p>`}${hasRec(g)?'':`<div class="row"><button class="alt" data-a="recedit" data-v="g:${g.id}">📷 ${_t('Add a memory')}</button></div>`}`};
// Shows thumbnails once they are read from the phone or from Drive
const thumbs=()=>document.querySelectorAll('[data-mid]:not([data-ok])').forEach(async e=>{e.dataset.ok=1;const m={id:e.dataset.mid,did:e.dataset.did||''};const u=await Media.url(m).catch(()=>null);
 if(!u){e.classList.add('gone');return}if(e.dataset.v2=='1'){const v=document.createElement('video');v.src=u;v.muted=true;v.playsInline=true;v.preload='metadata';e.prepend(v)}else e.style.backgroundImage=`url(${u})`});
const mThumb=(m,cap='')=>`<button type="button" class="rph${m.v?' v':''}" data-a="recview" data-v="${m.id}" data-mid="${m.id}" data-did="${m.did||''}" data-v2="${m.v?1:0}" aria-label="${m.v?_t('Video'):_t('Photo')}">${cap?`<i>${cap}</i>`:''}${m.did||!Media.on()?'':`<b class="pend" title="${_t('Only on this phone')}">📱</b>`}</button>`;
const recGrid=(l,n)=>l.length?`<div class="rgr">${l.map(m=>mThumb(m,toD(m.q.done||plus(0)).toLocaleDateString(LOC,{day:'numeric',month:'short'}))).join('')}</div><p class="muted">${_t('Press one to see it big.')}</p>`
 :emp('📷🌙',_t('No memories yet'),_t('When you finish a task with them, you can save one.'));
// The sheet after finishing: photo, gallery, video, a note and «Keep in the diary»
function recAsk(k,id){const o=recObj(k,id);if(!o)return;recT={k,id};recM=[];
 xOpen(`<div class="ok1">🎉</div><h2 class="mkh">${_t('Keep a memory?')}</h2><p class="muted mkp">${esc(o.t)}</p>
 <div class="rgr" id="rcm"></div>
 <div class="rbt"><label class="go">📷 ${_t('Take a photo')}<input type="file" accept="image/*" capture="environment" hidden data-rec="1"></label><label class="alt">🖼️ ${_t('From the gallery')}<input type="file" accept="image/*,video/*" multiple hidden data-rec="1"></label><label class="alt">🎬 ${_t('Video (30 s)')}<input type="file" accept="video/*" capture="environment" hidden data-rec="1"></label></div>
 <textarea id="rtx" rows="3" maxlength="1000" placeholder="${_t('How did it go? Write what you want to remember…')}">${esc(o.note||'')}</textarea>
 <label class="rdy"><input type="checkbox" id="rdy" ${o.dy||o.note?'checked':''}> 📖 ${_t('Keep in the diary')}</label>
 <p class="fine">${Media.on()?'☁️ '+_t('Saved in your Drive · «Questby» folder'):'📱 '+_t('Saved only on this phone.')+' <button type="button" class="lnk" data-a="drvon">'+_t('Save in Google Drive')+'</button>'}</p>
 <div class="xb"><button type="button" class="go" data-a="recok">${_t('Save')}</button><button type="button" class="alt" data-a="xclose">${_t('Not now')}</button></div>`);
 const t=$('rtx');t.addEventListener('input',()=>{if(t.value.trim())$('rdy').checked=true});
 document.querySelectorAll('[data-rec]').forEach(i=>i.addEventListener('change',()=>recAdd(i)))}
async function recAdd(inp){const f=[...inp.files];inp.value='';for(const x of f){if(recM.length>=RECMAX)break;recBusy++;
 try{recM.push(await Media.add(x));$('rdy').checked=true}catch(e){toast(e.code=='long'?_t('Videos can last up to 30 seconds.'):e.code=='big'?_t('That video is too big.'):_t('That file could not be read.'))}recBusy--}
 $('rcm').innerHTML=recM.map(m=>mThumb(m)).join('');thumbs()}
// Uploads what is only on the phone, when Drive is connected and there is internet
let upBusy=0;async function upAll(){if(upBusy||!Media.on()||!navigator.onLine)return;upBusy=1;let n=0;
 try{if(!await Media.token(false))return;for(const o of [...S.q,...(S.g||[])])for(const m of [...(o.md||[]),...(o.ic?[o.ic]:[])])if(!m.did){const d=await Media.upload(m.id,(o.t||'').slice(0,40)+' '+m.id+(m.v?'.mp4':'.jpg'));if(d){m.did=d;n++}}}
 catch(e){if(e.code=='full')toast(_t('Your Drive is full. The photos stay on this phone for now.'))}finally{upBusy=0;if(n)save()}}
addEventListener('online',()=>upAll());let thT;new MutationObserver(()=>{clearTimeout(thT);thT=setTimeout(thumbs,60)}).observe(document.body,{childList:true,subtree:true});
const recLocal=()=>[...S.q,...(S.g||[])].reduce((n,o)=>n+(o.md||[]).filter(m=>!m.did).length,0);
// The diary: finished tasks and goals, the ones with something written or a photo first
let diaK='q';
const rec1=o=>+(o.type?recsOf(o).length>0:hasRec(o));
function diaView(){const l=(diaK=='g'?(S.g||[]).filter(g=>g.done||g.dy||recsOf(g).length):S.q.filter(o=>o.dy||hasRec(o)));
 l.sort((a,b)=>(rec1(b)-rec1(a))||(recDay(a)<recDay(b)?1:-1));const loc=recLocal();
 return`<div class="ftb qvs" role="tablist">${[['q',_t('Tasks')],['g',_t('Goals')]].map(([k,n])=>`<button type="button" role="tab" data-a="diak" data-v="${k}" aria-selected="${diaK==k}">${n}</button>`).join('')}</div>
 ${loc&&!Media.on()?`<div class="dwarn">⚠️ ${_t('Photos or videos only on this phone:')} ${loc}. ${_t('If you clear the browser’s data they will be lost.')} <button type="button" class="alt" data-a="drvon">${_t('Save in Google Drive')}</button></div>`:''}
 ${l.length?l.map(o=>recCard(o,diaK)+(diaK=='g'?steps(o).filter(hasRec).map(q=>`<div class="dyst">${recCard(q,'q')}</div>`).join(''):'')).join('')
 :emp('📖🌙',_t('Your diary is empty'),_t('When you finish a task, tick «Keep in the diary» or add a photo.'))}`}
// Settings: where your photos are
const photoBox=()=>{const on=Media.on(),loc=recLocal(),n=[...S.q,...(S.g||[])].reduce((a,o)=>a+(o.md||[]).length,0);
 return`<h3>${_t('Photos and videos')}</h3><div class="ntc"><div class="cd"><b class="t"><i>${svI(LIC[on?'folder':'phone'])}</i>${on?_t('In your Google Drive'):_t('Only on this phone')}</b><p class="muted">${on?_t('«Questby» folder. They use your Google space, not Questby’s.'):_t('They will be lost if you clear the browser’s data, uninstall the app or change phone.')}</p></div></div>
 <div class="stt"><div><b>${n}</b>${_t('photos and videos')}</div><div><b>${loc}</b>${_t('only on this phone')}</div></div>
 <div class="row">${on?`<button class="alt" data-a="drvfold">${_t('Open the folder in Drive')}</button>${loc?`<button class="alt" data-a="drvup">${_t('Upload now')}</button>`:''}<button class="alt" data-a="drvoff">${_t('Disconnect Drive')}</button>`:`<button class="go" data-a="drvon">${_t('Save in Google Drive')}</button>`}<button class="alt" data-a="recexp">⬇️ ${_t('Export memories')}</button></div>
 <p class="fine">${on?_t('If you disconnect Drive, what is already there stays in your Drive and new things are saved only on this phone.'):_t('You can connect Drive even if you signed in with email. Questby only sees the files it saves itself.')}</p>`};
Object.assign(A,{
 ptab(v){pTab=v=='m'||v=='n'?v:'p';draw();setTimeout(thumbs,50)},
 diak(v){diaK=v=='g'?'g':'q';draw();setTimeout(thumbs,50)},
 recedit(v){const[k,...r]=v.split(':');recAsk(k,r.join(':'));setTimeout(()=>{recM=[...(recObj(k,r.join(':'))?.md||[])];$('rcm').innerHTML=recM.map(m=>mThumb(m)).join('');thumbs()},30)},
 async recok(){if(recBusy)return toast(_t('Wait a moment, still saving…'));const o=recObj(recT.k,recT.id);if(!o)return;const t=$('rtx').value.trim(),dy=$('rdy').checked;
  act(()=>{o.note=t;o.nd=t||recM.length?(o.nd||plus(0)):'';o.md=recM.length?recM:undefined;if(!o.md)delete o.md;o.dy=dy||undefined;if(!dy)delete o.dy},dy?_t('Saved in your diary'):_t('Saved'));$('xd').close();upAll()},
 async recview(v){const all=[...S.q,...(S.g||[])].flatMap(o=>(o.md||[]).map(m=>({m,o}))),x=all.find(e=>e.m.id==v)||{m:recM.find(m=>m.id==v),o:null};if(!x.m)return;
  const u=await Media.url(x.m);if(!u)return toast(_t('This photo is no longer here.'));
  xOpen(`${x.m.v?`<video class="rbig" src="${u}" controls playsinline autoplay></video>`:`<img class="rbig" src="${u}" alt="">`}${x.o?`<h2 class="mkh">${esc(x.o.t)}</h2><p class="muted mkp">${toD(x.o.done||plus(0)).toLocaleDateString(LOC,{day:'numeric',month:'long',year:'numeric'})}${x.o.note?'<br>'+esc(x.o.note):''}</p>`:''}<div class="xb"><button type="button" class="alt" data-a="xclose">${_t('Close')}</button></div>`)},
 async drvon(){try{await Media.connect();setL(DRK,'yes');toast(_t('Google Drive connected.'));draw();upAll()}catch(e){toast(_t('Drive was not connected. You can try again in Settings.'))}},
 drvoff(){ask(_t('Disconnect Drive?'),()=>{Media.disconnect();setL(DRK,'no');draw()},_t('What is already there stays in your Drive. New photos are saved only on this phone.'))},
 drvfold(){const u=Media.folderUrl();if(u)window.open(u,'_blank','noopener')},
 async drvup(){await Media.token(true).catch(()=>null);await upAll();draw()}});
setTimeout(()=>{if(Media.on())Media.token(false).then(t=>t&&upAll())},3000);
// The profile shows only the last 30 tasks and goals finished (no notes or photos; private ones never)
const doneLast=()=>[...S.q.filter(q=>q.done&&!q.pv&&q.k!='daily').map(q=>({t:q.t,d:q.done,k:'q'})),...(S.g||[]).filter(g=>g.done&&!g.pv).map(g=>({t:g.t,d:g.done,k:'g'}))].sort((a,b)=>a.d<b.d?1:-1).slice(0,30).map(x=>({...x,t:String(x.t).slice(0,80)}));
// Export memories: one .zip with every photo and video, and diary.html to open them with their notes
A.recexp=async()=>{const l=[...S.q,...(S.g||[])].filter(o=>o.done&&(hasRec(o)||o.dy)).sort((a,b)=>a.done<b.done?1:-1);if(!l.length)return toast(_t('There are no memories to export yet.'));
 toast(_t('Preparing the file…'));const files=[],safe=t=>String(t).replace(/[^\p{L}\p{N} _-]/gu,'').trim().slice(0,40)||'memory';let html='';
 for(const o of l){let imgs='';for(const[i,m]of (o.md||[]).entries()){const x=await Media.get(m.id).catch(()=>null)||(await Media.url(m)&&await Media.get(m.id));if(!x)continue;
   const ext=(x.t||'').includes('video')?(x.t.includes('webm')?'webm':x.t.includes('quicktime')?'mov':'mp4'):'jpg',f=`media/${o.done.slice(0,10)} ${safe(o.t)} ${i+1}.${ext}`;files.push([f,x.b]);
   imgs+=ext=='jpg'?`<img src="${esc(f)}" alt="">`:`<video src="${esc(f)}" controls></video>`}
  html+=`<article><small>${esc(o.done.slice(0,10))}${whoOf(o)?' · '+esc(whoOf(o).n):''}</small><h2>${esc(o.t)}</h2>${o.note?`<p>${esc(o.note)}</p>`:''}<div>${imgs}</div></article>`}
 const page=`<!DOCTYPE html><html lang="${I18n.lang}"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>${_t('My Questby diary')}</title><style>body{font-family:system-ui,sans-serif;max-width:760px;margin:auto;padding:20px;background:#1b1830;color:#eee}article{background:#2a2545;border-radius:14px;padding:14px;margin:14px 0}small{color:#b9b3d9}h2{margin:4px 0}p{white-space:pre-wrap}div{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:8px}img,video{width:100%;border-radius:10px}</style><h1>📖 ${_t('My Questby diary')}</h1>${html}</html>`;
 files.unshift(['diary.html',new Blob([page],{type:'text/html'})]);
 const z=await Media.zip(files),a=document.createElement('a');a.href=URL.createObjectURL(z);a.download=`questby-memories-${plus(0)}.zip`;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60e3);toast(_t('Memories exported'))};
// Empty screens: the town resting at night, a short line and one button
const emp=(e,t,d,a,b,c)=>`<div class="emp"><div class="embg">${e}</div><h3>${t}</h3><p class="muted">${d}</p>${a?`<button type="button" class="${c||'alt'}" data-a="${a}">${b}</button>`:''}</div>`;
// Your town in the cloud, and a phone on each side that opens it
const CLART='<svg class="cla" viewBox="0 0 240 128" aria-hidden="true"><path d="M42 92q6-34 40-40M198 92q-6-34-40-40" fill="none" stroke="var(--side)" stroke-width="3.500" stroke-dasharray="2 9" stroke-linecap="round"/><path class="c" d="M78 74a21 21 0 0 1 3-41 31 31 0 0 1 58-9 25 25 0 0 1 22 50z"/><path d="M104 62V44l17-13 17 13v18z" fill="#fff3df"/><path d="M99 46l22-18 22 18-4 4-18-14-18 14z" fill="#d8452b"/><path d="M117 62V50h8v12z" fill="#d8452b"/><path d="M108 48h6v6h-6zM128 48h6v6h-6z" fill="#ffd34d"/><g><rect class="p" x="22" y="76" width="30" height="50" rx="7"/><rect x="26" y="81" width="22" height="36" rx="3" fill="#8ed08b"/><path d="M31 107V98l6-5 6 5v9z" fill="#d8452b"/></g><g><rect class="p" x="188" y="76" width="30" height="50" rx="7"/><rect x="192" y="81" width="22" height="36" rx="3" fill="#8ed08b"/><path d="M197 107V98l6-5 6 5v9z" fill="#d8452b"/></g></svg>';
// A photo as the icon of a learned skill (kept like any memory: on the phone and in Drive)
const skIc=o=>o?.ic?`<i class="md mdp" data-mid="${o.ic.id}" data-did="${o.ic.did||''}"></i>`:'';
document.addEventListener('change',async e=>{const v=e.target.dataset?.skic;if(!v||!e.target.files[0])return;const{g,q}=memOf(v),o=g||q;if(!o)return;
 try{const m=await Media.add(e.target.files[0]);if(m.v)return;act(()=>{o.ic=m},_t('Icon changed'));memOpen(v);if(Media.on())Media.upload(m.id,'icon '+o.t.slice(0,40)+'.jpg').then(d=>{if(d){o.ic.did=d;save()}}).catch(()=>{})}catch{toast(_t('That file could not be read.'))}});
A.skicoff=v=>{const{g,q}=memOf(v),o=g||q;if(!o)return;act(()=>{delete o.ic},_t('Icon removed'));memOpen(v)};
A.xok=()=>xSave();
// Lists: a task with things to tick off, a name, an icon and a building (q.shop marks them). The first ones were only for the supermarket
const LSIC=['📋','🛒','🧳','🎁','💊','🎒','🧹','📚','🍝','🎬','🔧','🎉'];
const lists=b=>S.q.filter(q=>q.shop&&!isDone(q)&&(!b||q.p==b)),lsOf=id=>S.q.find(q=>q.id==id&&q.shop),lsI=q=>q.li||'🛒',lsN=n=>n+' '+(n==1?_t('list|one'):_t('lists|many')),lsC=n=>n+' '+(n==1?_t('thing|one'):_t('things|many'));
const lsRow=(q,w)=>{const n=q.items.length,d=q.items.filter(i=>i.d).length;return`<button type="button" class="lsr" data-a="listo" data-v="${q.id}"><i>${lsI(q)}</i><span><b>${esc(q.t)}</b><small>${n?`${d} ${_t('of')} ${n}`:_t('Empty')}${w?' · '+esc(P[q.p].n):''}</small>${n?`<u><s style="width:${d/n*100}%"></s></u>`:''}</span>${q.hoy||q.fav||jtOf(q)?`<span class="qmk">${q.hoy?'☀️':''}${q.fav?'⭐':''}${jtOf(q)?jtFs(jtOf(q),2):''}</span>`:''}${I('next')}</button>`};
let shB=null;
// What you often write is remembered apart for each kind of list
const lsFr=q=>{if(S.shf){(S.lf??={})['🛒']={...S.lf['🛒'],...S.shf};delete S.shf}return(S.lf??={})[lsI(q)]??={}};
const lsUl=q=>{const jl=jtOf(q),it=[...q.items.map((x,j)=>({...x,j}))].sort((a,b)=>a.d-b.d);return it.length?it.map(x=>`<li class="${x.d?'on':''}"><label><input type="checkbox" data-shj="${x.j}" ${x.d?'checked':''}><span>${esc(x.t)}</span></label>${x.d&&x.by&&jl?`<span class="jtb" title="${esc(jtN(x.by,jl))}">${jtF(x.by,jl)}</span>`:''}<button type="button" class="ib" data-a="shdel" data-v="${x.j}" aria-label="${_t('Remove')}">${I('x')}</button></li>`).join(''):`<li class="muted">${_t('The list is empty.')}</li>`};
// Once it is completed it says so and can go back to pending: with the button, or as soon as you untick something on it
function listaOpen(id){const q=lsOf(id);if(!q)return;shB=id;const dn=isDone(q);
 const fr=dn?[]:Object.entries(lsFr(q)).filter(([t])=>!q.items.some(i=>i.t.toLowerCase()==t)).sort((a,b)=>b[1]-a[1]).slice(0,10);
 xOpen(`<div class="lsh"><h2 class="mkh">${lsI(q)} ${esc(q.t)}</h2><span class="tsi">${dn?'':`<button type="button" class="ib hyb" data-a="hoy" data-v="q:${id}" aria-pressed="${!!q.hoy}" aria-label="${_t('Mark for today')}" title="${_t('TODAY|tag')}">☀️</button><button type="button" class="ib" data-a="lsfav" data-v="${id}" aria-pressed="${!!q.fav}" aria-label="${q.fav?_t('Remove from favourites'):_t('Add to favourites')}">${I('star')}</button>`}<button type="button" class="ib" data-a="lsedit" data-v="${id}" aria-label="${_t('Edit list')}" title="${_t('Edit list')}">${I('pen')}</button></span></div><p class="muted" style="margin:0 0 10px">${esc(P[q.p].n)}</p>${dn?`<p class="lsd">${I('ok')}<span><b>${_t('List completed')}</b><small>${esc([dayName(q.done),q.sby&&jtOf(q)?_t('Done by')+' '+jtN(q.sby,jtOf(q)):''].filter(Boolean).join(' · '))}</small></span></p>`:''}${jtChip('l',q)}${dn?'':`<form class="shf" id="shf"><input id="shi" maxlength="200" autocomplete="off" placeholder="${_t('Several, with commas')}" aria-label="${_t('Add to the list')}"><button class="go">${_t('Add')}</button></form>`}
 ${fr.length?`<p class="muted shm">${_t('You often write')}</p><div class="shc">${fr.map(([t])=>`<button type="button" class="alt sm" data-a="shadd" data-v="${esc(t)}">+ ${esc(t)}</button>`).join('')}</div>`:''}
 <ul class="shl">${lsUl(q)}</ul>
 <div class="xb">${dn?`<button type="button" class="go" data-a="lsre">↩️ ${_t('Back to pending')}</button>`:q.items.length?`<button type="button" class="go" data-a="shdone">✅ ${_t('List done')}</button>${q.items.every(i=>i.d)?`<button type="button" class="alt" data-a="lsoff">${_t('Untick everything')}</button>`:''}<button type="button" class="alt" data-a="lsempty">${_t('Empty it')}</button>`:''}<button type="button" class="alt" data-a="shclose">${_t('Close')}</button></div>`);
 if(!dn)$('shf').onsubmit=e=>{e.preventDefault();const v=$('shi').value.trim();if(v){shAdd(v);$('shi')?.focus()}};
 $('xd').querySelector('.shl').onchange=e=>{const j=e.target.dataset.shj;if(j==null)return;const q=lsOf(shB),i=q.items[j],on=e.target.checked;if(!on&&isDone(q))A.done(q.id);i.d=on;delete i.by;save();listaOpen(shB)};$('xd').dataset.v='l:'+id;
 if(kbOk())setTimeout(()=>$('shi')?.focus(),50)}
function shAdd(v){const q=lsOf(shB),F=lsFr(q);if(isDone(q))A.done(q.id);v.split(/,\s+|,(?!\d)/).map(x=>x.trim()).filter(Boolean).forEach(x=>{if(!q.items.some(i=>i.t.toLowerCase()==x.toLowerCase()&&!i.d))q.items.push({t:x.slice(0,60),d:false});const k=x.toLowerCase().slice(0,40);F[k]=(F[k]||0)+1});
 const e=Object.entries(F);if(e.length>80)S.lf[lsI(q)]=Object.fromEntries(e.sort((a,b)=>b[1]-a[1]).slice(0,60));save();listaOpen(shB)}
// Create or edit a list. It starts in the building you are in
function lsForm(id,b){JT.nx=0;const q=id&&lsOf(id),p=q?q.p:P[b]?b:unval(hereV()).p||S.at,mk=P[p].m=='market';let ic=q?lsI(q):mk?'🛒':'📋';
 xOpen(`<h2 class="mkh">${q?_t('Edit list'):_t('New list')}</h2>${q&&jtOf(q)?`<p class="jtno">${jtNote(q)}</p>`:''}<form id="lsf"><label>${_t('Name')}<input id="lsn" required maxlength="60" autocomplete="off" value="${esc(q?q.t:mk?_t('Shopping list'):'')}" placeholder="${_t('For example: Christmas suitcase')}"></label><fieldset class="pl0"><legend>${_t('Icon')}</legend><div class="lsi">${LSIC.map(e=>`<button type="button" data-e="${e}" aria-pressed="${e==ic}">${e}</button>`).join('')}</div></fieldset><label>${_t('Building')}<select id="lsp">${ids.map(i=>`<option value="${i}" ${i==p?'selected':''}>${esc(P[i].n)}</option>`).join('')}</select></label><fieldset class="pl0"><legend>${_t('Tags')}</legend><div id="lstg"></div></fieldset>
 <div class="xb"><button class="go">${q?_t('Save'):_t('Create list')}</button>${q?`<button type="button" class="alt red" data-a="lsdel" data-v="${id}">${_t('Delete list')}</button>`:''}<button type="button" class="alt" data-a="${q?'listo':'xclose'}" data-v="${id||''}">${_t('Cancel')}</button></div></form>`);
 if(q)$('xd').dataset.v='f:'+id;const lt=tagSt(q);tagRow($('lstg'),lt);
 $('lsf').onclick=e=>{const b=e.target.closest('[data-e]');if(!b)return;ic=b.dataset.e;$('lsf').querySelectorAll('[data-e]').forEach(x=>x.setAttribute('aria-pressed',String(x==b)))};
 $('lsf').onsubmit=e=>{e.preventDefault();const t=$('lsn').value.trim(),p=$('lsp').value;if(!t)return;let n=id;if(q)Object.assign(q,{t,p,li:ic,...lt});else{n=uid();S.q.push({id:n,t,p,li:ic,...lt,k:'side',items:[],done:'',shop:1,day:'',time:''})}save();draw();listaOpen(n);if(!q)jtAfter('l',n)}}
Object.assign(A,{newlist(v){$('menu').hidden=true;lsForm('',v)},listo(v){listaOpen(v)},lsedit(v){lsForm(v)},
 lsdel(v){$('xd').close();const m=jtBye(lsOf(v),_t('List deleted'));act(()=>S.q=S.q.filter(q=>q.id!=v),m)},
 lsempty(){const id=shB;$('xd').close();act(()=>lsOf(id).items=[],_t('List emptied'))},
 shadd(v){shAdd(v)},shdel(j){lsOf(shB).items.splice(+j,1);save();listaOpen(shB)},
 shclose(){$('xd').close();draw()},
 shdone(){const q=lsOf(shB);if(!q)return;$('xd').close();if(!isDone(q))A.done(q.id)},
 lsre(){const q=lsOf(shB);if(!q)return;if(isDone(q))A.done(q.id);listaOpen(q.id)},
 lsoff(){const id=shB;act(()=>lsOf(id).items.forEach(i=>{i.d=false;delete i.by}),_t('Everything unticked'));listaOpen(id)},
 mvset(v){S.mv=v=='tp'?'tp':'walk';save();draw()}});
$('xd').addEventListener('close',()=>{tsk=null;if(shB){shB=null;draw()}});
Object.assign(A,{lsfav(v){A.fav('q:'+v);listaOpen(v)},tgop(v){grpO.has(v)?grpO.delete(v):grpO.add(v);grpS();draw()},tgnew(v){$('menu').hidden=true;tagForm('',null,P[v]?v:tab=='map'?S.at:'')},tgedit(v){tagForm(v)},tgadd(v){A.addm();NT=v},
 tsk:tskOpen,tskf(v){A.fav('q:'+v);tskOpen(v)},tske(v){$('xd').close();A.edit(v)},tskd(v){$('xd').close();A.done(v)},tskm(v){$('xd').close();A.tmrw(v)},tsko(v){$('xd').close();A.oday(v)},
 hoy(v){const[k,id]=v.split(':'),o=(k=='g'?S.g:S.q).find(x=>x.id==id);if(!o)return;const ls=shB==id;act(()=>o.hoy=o.hoy?0:1,o.hoy?_t('Taken off today'):_t('It is in TODAY'));if(ls)listaOpen(id)},
 qsh(){qSrch=!(qSrch||FQ.s||fOn());if(!qSrch)FQ={s:'',w:'',p:'',a:'',k:'',x:'',g:''};draw();if(qSrch)$('qs')?.focus()},
 xgo(v){const i=v.indexOf(':');$('xd').close();A[v.slice(0,i)](v.slice(i+1))},
 bmenu(p){xOpen(`<h2 class="mkh">${esc(P[p].n)}</h2>${mrow('editb:'+p,'✏️',_t('Edit building'))}${mrow('bmove:'+p,'📍',_t('Move'))}${mrow('newp:'+p,'🙂',_t('Add person'))}${mrow('pstb:b:'+p,'🗒️',_t('Notes|post'))}${p=='house'?'':mrow('bdemo:'+p,'🧨',_t('Demolish'))}${way(p)}<div class="xb"><button class="alt" data-a="xclose">${_t('Close')}</button></div>`)},
 hmenu(){xOpen(`<h2 class="mkh">${_t('Menu')}</h2>${mrow('news:','✉️',_t('News'),nwOn()?unread().length:0)}${inSea()?mrow('season:','🎄',SEA.n,$('seab')?.querySelector('i')?.textContent):''}${mrow('hdeco:','🖌️',_t('Decorate'))}<div class="xb"><button class="alt" data-a="xclose">${_t('Close')}</button></div>`)},
 hdeco(){if(!deco)A.deco()}});
{const nb=A.newb;A.newb=v=>{newM=MOD[v]?v:'';if(tab!='map')A.tab('map');nb()}}
{const ed=A.edit;A.edit=v=>lsOf(v)?listaOpen(v):ed(v)}
// A new goal starts as a random creature dressed like the building it belongs to (the words of the goal win if they say more)
const MTH={house:'home',cabin:'home',apartments:'home',castle:'home',logcabin:'home',icecastle:'home',bank:'money',school:'study',library:'study',observatory:'study',magetower:'study',office:'work',tower:'work',shop:'shop',stand:'shop',market:'shop',post:'paper',clinic:'health',square:'sport',park:'garden',coop:'garden',garden:'garden',greenhouse:'garden',barn:'pet',windmill:'garden',bakery:'cook',lighthouse:'travel'};
const boB=()=>D?.pl?unval(D.pl).p:S.at,
 boTh=t=>{const w=Bosses.theme(t||'');if(w!='std')return w;const b=P[boB()];if(!b)return'std';const n=Bosses.theme(b.n);return n!='std'?n:MTH[b.m]||'std'},
 boRnd=()=>Bosses.SHAPES[Math.random()*Bosses.SHAPES.length|0];
Object.assign(A,{bornd(){if(!D?.bo)return;const o=D.bo.s;do D.bo.s=boRnd();while(D.bo.s==o&&Bosses.SHAPES.length>1);D.bo.c=Math.random()<.5?'':Bosses.PALETTE[Math.random()*Bosses.PALETTE.length|0];boDraw()},
 boedit(){const g=$('gbo'),c=g.classList.toggle('cl');$('gbe').setAttribute('aria-expanded',String(!c))}});
// «Remind me» only makes sense with a date: the day of an appointment or a deadline
const remVis=()=>{$('frm').hidden=kind()=='side';$('grm').hidden=!$('gdl').value};
['fd','fdl','gdl'].forEach(i=>$(i).addEventListener('input',remVis));['fd','fdl','gdl'].forEach(i=>$(i).addEventListener('change',remVis));
new MutationObserver(remVis).observe($('gd')||document.body,{attributes:true,attributeFilter:['open'],subtree:!$('gd')});
// On phones, opening a form does not pop the keyboard up by itself
const kbOk=()=>!matchMedia('(pointer:coarse)').matches&&!/Android|iPhone|iPad/i.test(navigator.userAgent);
{let H=innerHeight,W0=innerWidth;const vv=window.visualViewport,f=()=>{if(innerWidth!=W0){W0=innerWidth;H=0}H=Math.max(H,innerHeight);const z=(vv?.scale||1)>1.05,k=vv&&!z?Math.max(0,Math.round(innerHeight-vv.height-vv.offsetTop)):0;document.documentElement.style.setProperty('--kb',(k>120?k:0)+'px');document.body.classList.toggle('kb',!z&&(k>120||H-innerHeight>120)&&!!document.activeElement?.matches?.('input,textarea'))};addEventListener('resize',f);vv?.addEventListener('resize',f);vv?.addEventListener('scroll',f)}
// Back button: close what is open; on the main screen, ask before leaving the app
(()=>{const arm=()=>history.pushState({qb:1},'');arm();let bye=false;
 addEventListener('popstate',()=>{if(bye)return;const d=[...document.querySelectorAll('dialog[open]')].pop(),m=$('menu');
  if(d){if(d.id=='ward')wBack();else d.close();arm();return}if(m&&!m.hidden){m.hidden=true;arm();return}
  arm();
  if(S.g.some(g=>g.id==openG))return A.back();
  if(placing!=null||moving)return A.nomove();
  if(deco)return A.ddone();
  if(tab=='hero'&&hset)return A.setb();
  if(tab!='map')return A.tab('map');
  if(shown||openP)return A.hide();
  if(visit)return visitEnd();
  xOpen(`<h2>${_t('Leave Questby?')}</h2><p class="muted">${_t('Your game is saved.')}</p><div class="xb"><button class="go" data-a="xclose">${_t('Stay')}</button><button class="alt" data-a="byebye">${_t('Leave')}</button></div>`)});
 A.byebye=()=>{bye=true;$('xd').close();history.go(-2);setTimeout(()=>{try{window.close()}catch{}},300)}})();
// Difficulty: Easy, Normal, Hard by default; «+» opens Epic, the exact XP and (in challenges) step by step
document.querySelectorAll('.dif').forEach(d=>{const b=document.createElement('button');b.type='button';b.className='difp';b.dataset.a='difmore';b.textContent='+';b.setAttribute('aria-label',_t('More options'));b.setAttribute('aria-expanded','false');d.querySelector('.xpi')?.before(b)});
const difSync=()=>document.querySelectorAll('.dif').forEach(d=>{const i=d.querySelector('input'),v=+i?.value,o=d.classList.contains('op');d.classList.toggle('op',o);{const p=d.querySelector('.difp');if(p){p.setAttribute('aria-expanded',String(o));p.textContent=o?'−':'+'}}if(d.querySelector('[data-a=gall]'))$('gxl').closest('fieldset').hidden=!o});
A.difmore=()=>{const d=event?.target?.closest('.dif');if(!d)return;d.classList.toggle('op');difSync()};
new MutationObserver(()=>{document.querySelectorAll('.dif').forEach(d=>{if(!d.closest('dialog[open]'))d.classList.remove('op')});difSync()}).observe(document.body,{attributes:true,attributeFilter:['open'],subtree:true});
difSync();
// Ideas live in the Create menu; the challenge form stays clean
A.ideasm=()=>{$('menu').hidden=true;A.newgoal();setTimeout(ideasOpen,60)};
// On phones no dialog pops up the keyboard when it opens: only a tap on a text box does
if(!kbOk()){const so=HTMLDialogElement.prototype.showModal;HTMLDialogElement.prototype.showModal=function(){const h=this.querySelector('h1,h2');if(h){h.tabIndex=-1;h.setAttribute('autofocus','')}so.call(this);const a=document.activeElement;if(a&&a.matches('input:not([type=checkbox]):not([type=radio]),textarea'))a.blur()}}
// The chosen difficulty stays pressed
const difMark=()=>document.querySelectorAll('.dif').forEach(d=>{const v=d.querySelector('input')?.value;d.querySelectorAll('button[data-v]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.v==v)))});
['fx','ga'].forEach(i=>$(i)?.addEventListener('input',difMark));
new MutationObserver(()=>setTimeout(difMark,30)).observe(document.body,{attributes:true,attributeFilter:['open'],subtree:true});
// Goals: «When» with No date / With date, like tasks. Remind me shows with a date
(()=>{const two=$('gdl').closest('.two');const f=document.createElement('fieldset');f.className='seg';f.id='gwh';
 f.innerHTML=`<legend>${_t('When')}</legend><label><input type="radio" name="gk" id="gk0" value="0">${_t('No date')}</label><label><input type="radio" name="gk" id="gk1" value="1">${_t('With date')}</label>`;two.before(f);
 const lb=$('gdl').closest('label');lb.firstChild.textContent=_t('Day');
 const sync=()=>{const on=$('gk1').checked;two.hidden=!on;if(!on){$('gdl').value='';$('gdlt').value=''}remVis()};
 f.addEventListener('change',sync);
 new MutationObserver(()=>{if($('gd').open){$(($('gdl').value?'gk1':'gk0')).checked=true;two.hidden=!$('gdl').value;remVis()}}).observe($('gd'),{attributes:true,attributeFilter:['open']})})();
// While typing a name: your templates, past tasks and goals, and ready-made ideas with that name. Tap one to load it
const sgN=t=>norm(t||'').trim();
function sgBox(inp,list){let b=inp.parentNode.querySelector('.sgb');if(!b){b=document.createElement('div');b.className='sgb';inp.after(b)}
 b.innerHTML=list.length?list.map((x,i)=>`<button type="button" class="alt sm" data-a="sgo" data-v="${i}">${x.i} ${esc(x.t)}</button>`).join(''):'';b.hidden=!list.length;SG=list}
let SG=[];
function sgFind(goal){const v=sgN(goal?$('gn').value:$('ft').value);if(v.length<2)return[];const m=t=>sgN(t).includes(v),out=[],seen=new Set(),add=(t,i,go)=>{const k=sgN(t);if(seen.has(k)||!m(t))return;seen.add(k);out.push({t,i,go})};
 if(goal){TPL.forEach((o,i)=>add(o.t,'💡',()=>idea(i)));S.g.forEach(g=>add(g.t,'🏆',()=>{let pv=null;put2({t:g.t,w:g.w||'',s:steps(g).map(q=>{const id=uid(),o={id,t:q.t,how:q.how,p:q.p,who:q.who,x:xpOf(q),day:'',time:'',after:pv?[pv]:[],ok:false};pv=id;return o})},_t('Steps loaded from')+' «'+g.t+'»')}))}
 else{(S.tp||[]).forEach(o=>add(o.t,'📋',()=>A.tpu(o.id)));S.q.filter(q=>!q.g&&!q.shop).slice().reverse().forEach(q=>add(q.t,'✔️',()=>{const o={items:(q.items||[]).map(i=>i.t)};for(const k of TPF)if(q[k]!=null)o[k]=q[k];o.x=xpOf(q);A.tpu(null,o)}))}
 return out.slice(0,6)}
const sgRun=goal=>{if(goal?D?.id:edit)return sgBox(goal?$('gn'):$('ft'),[]);sgBox(goal?$('gn'):$('ft'),sgFind(goal))};
$('ft').addEventListener('input',()=>sgRun(false));$('gn').addEventListener('input',()=>sgRun(true));
A.sgo=v=>{const x=SG[+v];document.querySelectorAll('.sgb').forEach(b=>{b.hidden=true;b.innerHTML=''});x?.go()};
new MutationObserver(()=>document.querySelectorAll('.sgb').forEach(b=>{b.hidden=true;b.innerHTML=''})).observe(document.body,{attributes:true,attributeFilter:['open'],subtree:true});
// While decorating, arrows move around the map, so you do not place things by mistake while dragging
(()=>{const a=document.createElement('div');a.className='darr';a.hidden=true;a.setAttribute('role','group');a.setAttribute('aria-label',_t('Move around the map'));
 a.innerHTML=[['u','↑',0,-1,'Up'],['l','←',-1,0,'Left'],['r','→',1,0,'Right'],['d','↓',0,1,'Down']].map(([c,t,x,y,n])=>`<button type="button" class="${c}" data-x="${x}" data-y="${y}" aria-label="${_t(n)}">${t}</button>`).join('');document.body.append(a);
 let iv=null;const stop=()=>{clearInterval(iv);iv=null},step=b=>$('map').scrollBy({left:+b.dataset.x*90,top:+b.dataset.y*90,behavior:'smooth'});
 a.addEventListener('pointerdown',e=>{const b=e.target.closest('button');if(!b)return;e.preventDefault();step(b);stop();iv=setInterval(()=>step(b),220)});['pointerup','pointerleave','pointercancel'].forEach(t=>a.addEventListener(t,stop));
 a.addEventListener('click',e=>{if(e.detail===0){const b=e.target.closest('button');if(b)step(b)}});
 const pos=()=>{if(a.hidden)return;const p=$('pal'),t=p&&!p.hidden?p.getBoundingClientRect().top:innerHeight-90;a.style.bottom=(innerHeight-t+10)+'px'};setInterval(pos,400);
 new MutationObserver(()=>{a.hidden=$('dbar').hidden;pos()}).observe($('dbar'),{attributes:true,attributeFilter:['hidden']})})();
Object.assign(A,{ideasopen:ideasOpen,idc(v){idQ.c=v;idDraw()},ideax(v){$('xd').close();idea(+v)},palmin(){palMin=!palMin;palDraw()}});
Object.assign(A,{
 gperm(){lgVals();gperm()},gpok(v){setL(DRK,v);$('xd').close();A.lgoogle()},soon,xclose(){$('xd').close()},mem:memOpen,addmem(v){$('xd').close();A.recedit(v)},
note(v){tstE.hidden=true;noteOpen(v)},
nsave(v){const t=$('ntx').value.trim(),[k,...r]=v.split(':'),id=r.join(':');if(k=='q'){const q=S.q.find(x=>x.id==id);act(()=>{q.note=t;q.nd=t?plus(0):''},t?_t('Note saved'):_t('Note deleted'));$('xd').close()}
 else{const{g,q}=memOf(id),o=g||q;if(t)act(()=>{o.di=[...(o.di||[]),{d:plus(0),t}]},_t('Written in the diary'));memOpen(id)}},xgoal(v){$('xd').close();A.goal(v)},
 lgoogle:async()=>{if(!Cloud.ready)return soon('login');try{if(await Cloud.google())await lgDone()}catch(x){const m=authErr(x);if(m)lgDraw(m)}},
 lmode(){lgVals();lg.m=lg.m=='up'?'in':'up';lgDraw()},
 async lforgot(){const[em]=lgVals();if(!em)return lgDraw(_t('Write your email first and tap here again.'));try{await Cloud.reset(em);lgDraw(_t('We sent you an email to choose a new password.'),true)}catch(x){lgDraw(authErr(x))}},
 lguest(){if($('lem'))lgVals();lg.m='guest';lgDraw()},lback(){lg.m=lg.free?'in':'hello';lgDraw();$('ld').scrollTop=0},lmail(){lg.m=getL(IK)?'in':'up';lgDraw();$('ld').scrollTop=0},
 linfo(){if($('lem'))lgVals();lg.m='info';lgDraw();$('ld').scrollTop=0},lintro(){lg.m=lg.free?'in':'hello';lgDraw();$('ld').scrollTop=0},
 lguestok(){setL(AK,'guest');$('ld').close();start2()},lclose(){$('ld').close()},login(){lgOpen(true)},
 kcloud(){bkAdd(JSON.stringify(S),'sw');leftG(S);apply(cloudD)},async klocal(){const d=cloudD;cloudD=null;$('ad').close();bkAdd(d.save,'sw');S.rst=Date.now();keep();agreed(d.t,d.save);setL(DK,'1');toast(await push()?_t('Saved in your account'):_t('No connection. It will be saved in your account later.'))},acx(){if(!cloudD)$('ad').close()},
 lout(){acDraw(`<h2>${_t('Log out?')}</h2><p>${_t('Your game stays safe in your account. This device will forget it until you sign in again.')}</p><div class="row askb"><button type="button" class="alt" data-a="acx">${_t('Cancel')}</button><button type="button" class="go" data-a="loutok">${_t('Log out')}</button></div>`)},
 async loutok(v,b){if(v!='now'&&getL(DK)){if(b)b.disabled=true;if(!await Promise.race([push(),new Promise(r=>setTimeout(r,9e3))]))return acDraw(`<h2>${_t('Your last changes are not in your account yet')}</h2><p>${_t('There is no connection, or something went wrong. If you log out now, they stay in a copy on this device: you will find it in Settings, in Backups, when you sign in again.')}</p><div class="row askb"><button type="button" class="alt" data-a="loutok" data-v="now">${_t('Log out anyway')}</button><button type="button" class="go" data-a="acx">${_t('Stay')}</button></div>`)}
  if(getL(DK))bkAdd(getL(KEY),'sw');const t=getL(PK);try{if(t)await Cloud.untoken(t);await Cloud.out()}catch{}wipe()},
 ldel(){const g=me1()?.google;acDraw(`<h2>${_t('Delete your account?')}</h2><p class="warn">${_t('Your Questby game is deleted: tasks, goals, town, characters and achievements.')} <b>${_t('This cannot be undone.')}</b></p><ul class="chk">${drv()?chk('y','folder','<b>'+_t('Your photos and videos are not deleted.')+'</b> '+_t('They stay in your Google Drive, in the «Questby» folder. If you want to remove them, delete them from Drive.'))+chk('','phone',_t('The copies on this phone are deleted.')):chk('','phone',_t('Your photos and videos on this phone are deleted too.'))}</ul>${g?`<p class="muted">${_t('Google will ask you to confirm it’s you.')}</p>`:`<label>${_t('Write your password to confirm')}<input id="dpw" type="password" autocomplete="current-password"></label>`}<p id="derr" class="err" role="alert" hidden></p>
  <div class="row"><button type="button" class="alt" data-a="acx">${_t('Cancel')}</button><button type="button" class="go danger" data-a="ldelok">${_t('Delete for ever')}</button></div>`)},
 async ldelok(){const p=$('dpw')?.value,e=$('derr');try{await Cloud.remove(p,frWipe);wipe(1)}catch(x){const m=authErr(x);if(m){e.textContent=m;e.hidden=false}}}});
// --- Reminders: worked out from the dates, shown while the app is open and sent by push when it is closed ---
const dur=m=>({10:'10 min',30:'30 min',60:_t('1 hour'),1440:_t('1 day'),2880:_t('2 days'),10080:_t('1 week')})[m];
// Every reminder that falls between two moments: quests (their day and deadline), repeating quests and bosses
function alarms(a,b){const out=[],far=b+7*864e5;
 const add=(id,t,when,dl,rem)=>{for(const m of rem||[]){const at=when-m*6e4;if(at>a&&at<=b){const d=new Date(when),hm=d.toTimeString().slice(0,5);
  out.push({k:`${id}-${when}-${m}`,at,t,b:(dl?_t('Deadline')+(m?' '+_t('in')+' '+dur(m):' '+_t('now')):m?_t('In')+' '+dur(m):_t('Now'))+' · '+dayName(iso(d)).toLowerCase()+' '+hm})}}};
 const days=(from,to)=>{const l=[];for(let d=toD(iso(new Date(from)));+d<=to;d.setDate(d.getDate()+1))l.push(iso(d));return l};
 for(const q of S.q){if(!q.rem?.length)continue;
  if(q.k=='daily'){const ok=d=>!q.done||d>q.done;
   if(wkly(q))days(a-864e5,far).filter(d=>q.wd.includes(toD(d).getDay())&&ok(d)).forEach(d=>add(q.id,q.t,atT(d,q.time),false,q.rem));
   else{let d=isDone(q)?plus(q.n||1,toD(q.done)):plus(0);for(let i=0;i<60&&atT(d,q.time)<=far;i++,d=plus(q.n||1,toD(d)))add(q.id,q.t,atT(d,q.time),false,q.rem)}continue}
  if(isDone(q))continue;if(q.k=='main'&&q.day)add(q.id,q.t,atT(q.day,q.time),false,q.rem);if(q.dl)add(q.id+'d',q.t,atT(q.dl,q.dlt),true,q.rem)}
 for(const g of S.g)if(!g.done&&g.dl)add(g.id,g.t,atT(g.dl,g.dlt),true,g.rem);
 // birthdays: at 9 in the morning of the day
 {const B=bdays();for(const k of days(a-864e5,b)){const d=toD(k),at=atT(k,'09:00');if(at<=a||at>b)continue;for(const x of bdOn(B,d.getFullYear(),d.getMonth()+1,d.getDate()))out.push({k:'bd-'+(x.me?'me':x.n)+'-'+k,at,t:'🎂 '+bdTxt(x,d.getFullYear()),b:x.me?_t('Happy birthday!'):_t('Today is their birthday')})}}
 // morning summary: what the day holds, at the hour chosen in Settings
 {const m=morn();if(m.on)for(const k of days(a-864e5,b)){const at=atT(k,m.h);if(at>a&&at<=b)out.push({k:'mo-'+k,at,t:'☀️ '+_t('Good morning!'),b:mornTxt(k)})}}
 return out.sort((x,y)=>x.at-y.at)}
// Notifications need the browser's permission. Asked for the first time a reminder is chosen
const NK='questby-alarm',PK='questby-push',canN=()=>'Notification' in window&&'serviceWorker' in navigator;
let swReg=null;if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').then(r=>swReg=r).catch(()=>{});
let mszV;function reSize(v){S.ms=v;save();location.reload()}
async function askNotify(open){localStorage.removeItem('questby-noff');if(!canN())return open&&toast(_t('This browser cannot show notifications.'));
 if(Notification.permission=='default')await Notification.requestPermission();
 if(Notification.permission=='granted'){await pushSetup();if(open)toast(_t('Reminders are on'))}else if(open)toast(_t('Notifications are blocked. Allow them in the browser settings.'));if(open)draw()}
async function pushSetup(){if(getL('questby-noff')||!linked()||!window.FIREBASE_VAPID||!canN()||Notification.permission!='granted')return;
 try{const t=await Cloud.token(await navigator.serviceWorker.ready,window.FIREBASE_VAPID);if(t){setL(PK,t);setL(DK,'1');push()}}catch{}}
// While the app is open: show what is due now; when it opens, say what was missed
function ring(){const now=Date.now(),last=+getL(NK)||now;setL(NK,now);if(now-last>14*864e5)return;const l=alarms(last,now);if(!l.length)return;
 const fresh=l.filter(x=>now-x.at<5*6e4),old=l.length-fresh.length;
 if(fresh.length&&!getL(PK)&&canN()&&Notification.permission=='granted'&&swReg)fresh.forEach(x=>swReg.showNotification(x.t,{body:x.b,tag:x.k}));
 else if(fresh.length)toast(fresh[0].t+' · '+fresh[0].b);
 if(old)setTimeout(()=>toast(old==1?_t('You missed a reminder:')+' '+l[0].t:`${_t('You missed')} ${old} ${_t('reminders')}`),fresh.length?4500:0)}
setInterval(ring,30000);
const ntfBox=()=>{const p=canN()?Notification.permission:'no';return`<h3>${_t('Reminders')}</h3><p class="muted">${p=='granted'?(getL(PK)?_t('Reminders arrive even with the app closed.'):_t('Reminders show while the app is open. With an account they will also arrive with the app closed.')):p=='denied'?_t('Notifications are blocked. Allow them in the browser settings.'):p=='no'?_t('This browser cannot show notifications.'):_t('Choose “Remind me” in a task or goal, and turn on notifications here.')}</p>${p=='default'||p=='granted'&&!getL(PK)&&linked()?`<div class="row"><button class="alt" data-a="ntf">${_t('Turn on notifications')}</button></div>`:p=='granted'&&getL(PK)?`<div class="row"><button class="alt" data-a="ntfoff">${_t('Turn off notifications on this phone')}</button></div>`:''}`};
// --- Shop: coins buy skins, pets, styles, clothes and decorations. The season's things never mix with the rest ---
// Pages slide sideways (scroll snap); each page only scrolls down when it is long
const RAR={br:_t('Bronze'),sl:_t('Silver'),go:_t('Gold'),di:_t('Diamond'),my:_t('Mythic')},RO=['my','di','go','sl','br'];
// Price by rarity: [things, pets and skins]
const PRI={br:[60,200,300],sl:[120,350,600],go:[250,600,900],di:[500,1000,1500],my:[1500,1500,3000]};
const PTR={br:'dog cat bunny hamster duck frog turtle hedgehog',sl:'fox raccoon redpanda capybara penguin owl parrot axolotl otter moose',go:'unicorn ghost golem raven starcat',di:'dragon kitsune wisp whale',my:'phoenix'};
const petT=k=>Object.keys(PTR).find(t=>PTR[t].split(' ').includes(k))||'br';
// Drawing styles for a pet: plain comes with it, the rest are bought for each pet
const STT={ink:'br',sticker:'sl',clay:'go',hand:'di'};
const SEA={n:_t('Winter season'),from:'2026-12-01',to:'2027-01-31'},inSea=()=>plus(0)>=SEA.from&&plus(0)<=SEA.to;
// Things that are only earned: how to get them. A surprise shows as a black shape until you have it
const EARN={'sk:rudolf:2':_t('Step 10 of the snow path'),'sk:snowman:1':_t('Step 5 of the snow path'),'sk:elf:2':_t('At the end of the snow path…'),'sk:gnome:2':_t('Do something on 30 days'),'sk:santa:2':_t('Complete every season challenge'),'sk:tio:0':_t('Something happens on 24 December…'),'pa:icecrown':_t('Step 16 of the snow path'),'c:aurora':_t('Step 17 of the snow path'),'b:icecastle':_t('Step 18 of the snow path')};
const SURP=new Set(['sk:elf:2','sk:tio:0']);
const ITEMS=[
 ...['elf','snowman','gnome','santa','rudolf'].flatMap(k=>[0,1,2].map(v=>({id:`sk:${k}:${v}`,k:'skin',sk:k,v,t:Skins.SK[k].t,s:1}))),
 {id:'sk:tio:0',k:'skin',sk:'tio',v:0,t:'my',s:1},
 {id:'w:jumper',k:'wear',w:'jumper',t:'go',s:1},{id:'h:santa',k:'hat',h:'santa',t:'go',s:1},{id:'h:elf',k:'hat',h:'elf',t:'go',s:1},{id:'h:wizard',k:'hat',h:'wizard',t:'go'},{id:'h:crown',k:'hat',h:'crown',t:'di'},
 {id:'pa:santa',k:'pa',pa:'santa',t:'sl',s:1},{id:'pa:antlers',k:'pa',pa:'antlers',t:'sl',s:1},{id:'pa:scarf',k:'pa',pa:'scarf',t:'sl',s:1},{id:'pa:crown',k:'pa',pa:'crown',t:'go'},{id:'pa:bow',k:'pa',pa:'bow',t:'br'},{id:'pa:bandana',k:'pa',pa:'bandana',t:'br'},
 {id:'d:X',k:'deco',d:'X',t:'go',s:1},{id:'d:Y',k:'deco',d:'Y',t:'sl',s:1},{id:'d:Z',k:'deco',d:'Z',t:'sl',s:1},{id:'d:J',k:'deco',d:'J',t:'br',s:1},{id:'d:K',k:'deco',d:'K',t:'go'},{id:'d:W',k:'deco',d:'W',t:'sl'},{id:'d:I',k:'deco',d:'I',t:'sl'},
 ...[['beanie','br'],['cap','br'],['bucket','br'],['headband','br'],['scarf','br'],['shades','br'],['straw','sl']].map(([h,t])=>({id:'h:'+h,k:'hat',h,t})),
 {id:'c:aurora',k:'cape',c:'aurora',t:'my',s:1},
 ...[['steps','br'],['dust','br'],['grass','br'],['cloud','br'],['ladybugs','br'],['leaves','sl'],['bubbles','sl'],['notes','sl'],['hearts','sl'],['flowers','go'],['snow','go'],['gold','di'],['stars','my']].map(([f,t])=>({id:'f:'+f,k:'fx',f,t})),
 ...[['bell','br'],['bowtie','br'],['party','br'],['round','br'],['flower','sl'],['cape','sl'],['stars','di']].map(([pa,t])=>({id:'pa:'+pa,k:'pa',pa,t})),{id:'pa:icecrown',k:'pa',pa:'icecrown',t:'my',s:1},
 ...[['B','br'],['M','br'],['p','br'],['F','br'],['H','br'],['L','br'],['A','br'],['S','br'],['C','sl'],['O','sl'],['V','go'],['N','go'],['U','di']].map(([d,t])=>({id:'d:'+d,k:'deco',d,t})),
 ...[['logcabin','br'],['coop','br'],['garden','br'],['stand','br'],['barn','br'],['windmill','sl'],['greenhouse','sl'],['bakery','sl'],['observatory','go'],['magetower','di'],['lighthouse','di']].map(([b,t])=>({id:'b:'+b,k:'bld',b,t})),{id:'b:icecastle',k:'bld',b:'icecastle',t:'my',s:1},
 ...Object.keys(Pets.PETS).map(k=>({id:'p:'+k,k:'pet',pet:k,t:petT(k)}))];
const FXN={steps:_t('Little footprints'),dust:_t('Road dust'),grass:_t('Growing grass'),cloud:_t('Little cloud'),ladybugs:_t('Ladybirds'),leaves:_t('Falling leaves'),bubbles:_t('Bubbles'),notes:_t('Music notes'),hearts:_t('Hearts'),flowers:_t('Flower steps'),snow:_t('Snowflakes that follow you'),gold:_t('Gold sparks'),stars:_t('Star trail')};
const IT=Object.fromEntries(ITEMS.map(x=>[x.id,x]));
// Shop decorations are locked in the palette until bought
const DECO_SHOP=new Set(ITEMS.filter(x=>x.k=='deco').map(x=>x.d));
// The pet you already had counts as yours, with its style
const own=()=>S.own??={i:{},p:S.pet?.k?{[S.pet.k]:[...new Set(['flat',S.pet.f||'flat'])]}:{}};
const has=id=>{const x=IT[id];if(!x)return true;return x.k=='pet'?!!own().p[x.pet]:!!own().i[id]};
const hasSt=(pet,f)=>f=='flat'||!!own().p[pet]?.includes(f);
const firstPet=()=>!Object.keys(own().p).some(k=>!own().g?.[k]);
const fullP=x=>PRI[x.t][x.k=='bld'?2:['skin','pet'].includes(x.k)?1:0],price=x=>x.k=='pet'&&x.t=='br'&&firstPet()?0:fullP(x);
const nameOf=x=>x.k=='skin'?Skins.SK[x.sk].M[x.v]:x.k=='pet'?Pets.PETS[x.pet].n:x.k=='hat'?People.HT[x.h]:x.k=='wear'?People.WE[x.w][0]:x.k=='pa'?Pets.ACC[x.pa]:x.k=='cape'?_t('Aurora cape'):x.k=='fx'?FXN[x.f]:x.k=='bld'?Buildings.MOD[x.b]:Worlds.PC.find(p=>p[0]==x.d)?.[1]||'';
const meL=()=>S.self||People.PRE[0].o;
function artOf(x){const R=(l,f='flat')=>People.svg(People.ready(l,f),'fit');
 return x.k=='skin'?R({sk:x.sk,v:x.v}):x.k=='pet'?R({pet:x.pet}):x.k=='hat'?wHead({...meL(),t:x.h}):x.k=='wear'?R({...meL(),w:x.w,c:0}):x.k=='pa'?R({pet:S.pet?.k||'dog',pa:x.pa}):x.k=='cape'?R({...meL(),cp:x.c}):x.k=='fx'?fxArt(x.f):x.k=='bld'?Buildings.svg({m:x.b}):Worlds.icon(S.ui,x.d,1).replace('<svg ',`<svg style="${Worlds.vars(wxLook(),isDark())}" `)}
// A trail or an aura, around your character
function fxArt(f){const o=People.ready(meL(),'flat'),t=People.tall(o),F=Extras.fx(f,f,t,true);return`<svg viewBox="-62 ${-t-30} 124 ${t+38}" aria-hidden="true">${F.b}${People.g(o)}${F.f}</svg>`}
const fxK=f=>Extras.FX[f]?.k;
// A number from a text, to pick the day's things the same way all day
const hsh=s=>[...s].reduce((a,c)=>(a*31+c.charCodeAt(0))>>>0,7);
const pickN=(l,n,seed)=>{const a=[...l],o=[];let h=hsh(seed);while(a.length&&o.length<n){h=(h*1103515245+12345)>>>0;o.push(a.splice(h%a.length,1)[0])}return o};
const buyable=x=>!EARN[x.id],onSale=x=>!x.s||inSea();
function tile(x,o={}){const sp=SURP.has(x.id)&&!has(x.id),hv=has(x.id),e=EARN[x.id],p=price(x);
 return`<button type="button" class="tl ${sp?'se sil':rC(x.t)}${o.big?' big':''}" data-a="buy" data-v="${x.id}">${o.tag?`<span class="tag">${o.tag}</span>`:''}<span class="rk">${RAR[x.t]}</span>${hv?'<span class="ok">✓</span>':''}${sp?'<span class="q">?</span>':''}${artOf(x)}<span class="nm">${sp?'???':esc(nameOf(x))}<i>${hv?_t('Yours'):e?(sp?_t('Surprise'):'🔒 '+_t('Earned only')):p?'🪙 '+p:_t('Free')}</i></span></button>`}
const cnt=l=>{const n=l.filter(x=>has(x.id)).length;return`<span class="cnt">${n} ${_t('of')} ${l.length}</span>`};
const sec=(t,l,o={})=>l.length?`<div class="sh"><b>${t}</b>${o.r||cnt(l)}</div><div class="${o.two?'g2':'g3'}">${byP(l).map(x=>tile(x,o)).join('')}</div>`:'';
// Outside featured, cheapest first
const byP=l=>[...l].sort((a,b)=>price(a)-price(b)||RO.indexOf(b.t)-RO.indexOf(a.t));
const byR=l=>[...RO].reverse().map(t=>sec(RAR[t],l.filter(x=>x.t==t))).join('');
function bundle(ids,off,name,bg){const l=ids.map(i=>IT[i]),left=l.filter(x=>!has(x.id));if(!left.length)return'';const full=left.reduce((a,x)=>a+price(x),0),p=Math.round(full*(1-off));
 return`<div class="bun"${bg?` style="background:${bg}"`:''}><span class="off">-${Math.round(off*100)}%</span><b>${name}</b><small>${l.map(x=>esc(nameOf(x))).join(' + ')}</small><div class="brow">${l.map(artOf).join('')}</div><button type="button" class="btn" data-a="bun" data-v="${ids.join(',')}|${off}"><s>${full}</s>🪙 ${p}</button></div>`}
const left=d=>{const n=Math.ceil((toD(d)-toD(plus(0)))/864e5)+1;return n>1?`${n} ${_t('days')}`:_t('today')};
function shopPages(){const t=plus(0),wk=Math.floor((toD(t)-toD('2026-01-05'))/(7*864e5));
 const sea=ITEMS.filter(x=>x.s),all=ITEMS.filter(x=>!x.s),P=[];
 if(inSea()){const sb=sea.filter(buyable);
  P.push(['sea','🎄 '+_t('Christmas'),`<div class="season"><div class="sh"><b>${_t('Featured')}</b><span class="tm">⏱ ${_t('until')} ${toD(SEA.to).toLocaleDateString(LOC,{day:'numeric',month:'short'})}</span></div><div class="g2">${['sk:santa:0','sk:rudolf:0'].map(i=>tile(IT[i],{big:1,tag:_t('NEW')})).join('')}</div>
   ${bundle(['sk:gnome:0','sk:rudolf:1','d:X'],.3,_t('Christmas bundle'),'linear-gradient(120deg,#123a5c,#2a6f8f)')}
   ${sec(_t('Skins'),sea.filter(x=>x.k=='skin'))}${sec(_t('Clothes'),sea.filter(x=>x.k=='wear'||x.k=='hat'))}${sec(_t('Town'),sea.filter(x=>x.k=='deco'))}${sec(_t('Event mythics'),sea.filter(x=>x.t=='my'))}</div>`])}
 const ab=all.filter(x=>!has(x.id)),f3=Math.floor((toD(t)-toD('2026-01-01'))/(3*864e5));
 const feat=pickN(ab.filter(x=>['di','go'].includes(x.t)),2,'f'+f3),bl=pickN(all.filter(x=>x.k!='pet'),3,'b'+wk).map(x=>x.id);
 P.push(['all','⭐ '+_t('Offers'),`<div class="sh"><b>${_t('Featured')}</b><span class="tm">⏱ ${_t('changes every 3 days')}</span></div><div class="g2">${feat.map(x=>tile(x,{big:1})).join('')}</div>
  ${bundle(bl,.25,_t('Bundle of the week'),'linear-gradient(120deg,#3a2f8a,#7a3fb0)')}`]);
 P.push(['ch','🧰 '+_t('Chests'),chestSec?chestSec():'']);
 P.push(['char','🧑 '+_t('Character'),`<p class="muted">${_t('Hairstyles, faces, colours and drawing styles are free in Character. Here: hats and clothes.')}</p>${byR(all.filter(x=>x.k=='hat'||x.k=='wear'))}<h3 class="shs">${_t('Trails and auras')}</h3><p class="muted">${_t('Trails show while you walk on the map; auras are always with you.')}</p>${byR(all.filter(x=>x.k=='fx'))}`]);
 P.push(['pet','<i class="paw">🐾</i> '+_t('Pets'),`<p class="muted">${firstPet()?_t('Your first bronze pet is free.'):_t('Each pet comes with a drawing style of your choice.')}</p>${byR(all.filter(x=>x.k=='pet'))}${sec(_t('For your pet'),ITEMS.filter(x=>x.k=='pa'&&onSale(x)))}`]);
 P.push(['town','🏠 '+_t('Town'),byR(all.filter(x=>x.k=='deco'))+`<h3 class="shs">${_t('Buildings')}</h3><p class="muted">${_t('Choose them when you create or edit a building, in Model.')}</p>`+byR(all.filter(x=>x.k=='bld'))]);
 return P}
let shopPg=0;
function shopDraw(keep){const P=shopPages(),d=$('shp'),sc=d.querySelector('.pgs')?.scrollLeft||0,tops=[...d.querySelectorAll('.pg')].map(p=>p.scrollTop);shopPg=Math.min(shopPg,P.length-1);
 d.firstElementChild.innerHTML=`<div class="shd"><b>${_t('Shop')}</b><span class="coh">${coB()}</span><button type="button" class="ib" data-a="shopx" aria-label="${_t('Close')}">${I('x')}</button></div>
 <div class="stb" role="tablist">${P.map(([k,n],i)=>`<button type="button" role="tab" data-a="shopg" data-v="${i}" aria-selected="${i==shopPg}">${n}</button>`).join('')}</div>
 <div class="pgs">${P.map(([k,n,h])=>`<section class="pg" aria-label="${n.replace(/<[^>]*>/g,'')}">${h}</section>`).join('')}</div>`;
 const pg=d.querySelector('.pgs');if(keep){pg.scrollLeft=sc;d.querySelectorAll('.pg').forEach((p,i)=>p.scrollTop=tops[i]||0)}else requestAnimationFrame(()=>{pg.scrollLeft=shopPg*pg.clientWidth;const t=d.querySelector('.stb [aria-selected=true]'),b=t?.parentNode;if(t)b.scrollLeft=t.offsetLeft-(b.clientWidth-t.offsetWidth)/2});
 pg.onscroll=()=>{const i=Math.round(pg.scrollLeft/pg.clientWidth);if(i!=shopPg){shopPg=i;d.querySelectorAll('.stb button').forEach((b,j)=>{b.setAttribute('aria-selected',j==i);if(j==i)b.scrollIntoView({block:'nearest',inline:'center'})})}}}
let shopOpen=pg=>{if(pg!=null)shopPg=pg;S.seen??={};S.seen.shop=plus(0);save();shopDraw();if(!$('shp').open){$('shp').tabIndex=-1;$('shp').showModal();$('shp').focus({preventScroll:true})}};
// The buy window: the thing in big, its rarity and price. A pet asks for its drawing style
function buyOpen(id,st){const x=IT[id];if(!x)return;const sp=SURP.has(id)&&!has(id),hv=has(id),e=EARN[id];
 if(x.k=='pet'&&hv&&st==null)st=Object.keys(STT).find(f=>!hasSt(x.pet,f));
 const sty=x.k=='pet'?(st||'flat'):null,stP=x.k=='pet'&&hv&&sty!='flat'?PRI[STT[sty]][0]:null,p=stP??price(x),can=(S.co||0)>=p;
 const art=x.k=='pet'?People.svg(People.ready({pet:x.pet},sty),'fit'):artOf(x);
 const styRow=x.k=='pet'?`<h3>${hv?_t('Buy another style'):_t('Comes with this style')}</h3><div class="row sty">${['flat',...Object.keys(STT)].map(f=>`<button type="button" class="alt xh" data-a="buy" data-v="${id}|${f}" aria-pressed="${f==sty}"${hasSt(x.pet,f)&&hv?' disabled':''}>${People.FI[f][0]}${hv&&f!='flat'&&!hasSt(x.pet,f)?` · 🪙 ${PRI[STT[f]][0]}`:hasSt(x.pet,f)&&hv?' ✓':''}</button>`).join('')}</div>`:'';
 const done=hv&&(x.k!='pet'||!st||hasSt(x.pet,sty));
 xOpen(`<div class="buy ${sp?'se sil':rC(x.t)}"><span class="rk">${RAR[x.t]}</span>${sp?'<span class="q">?</span>':''}${art}</div><h2 class="mkh">${sp?'???':esc(nameOf(x))}</h2>
  <p class="muted" style="text-align:center">${x.s?'❄ '+SEA.n+' · ':''}${x.k=='skin'?(Skins.SK[x.sk].k=='pet'?_t('Pet skin'):_t('Character skin'))+'. '+_t('A closed skin: it takes no clothes, only the drawing style.'):x.k=='pa'?_t('For any of your pets.'):x.k=='deco'?_t('Buy it once and place as many as you like.'):''}</p>${styRow}
  ${e?`<p class="earn">🔒 ${_t('Not for sale.')} ${esc(e)}</p>`:done?`<p class="earn">✓ ${_t('It is yours.')} ${x.k=='deco'?_t('You will find it in Decorate.'):x.k=='bld'?_t('Choose it when you create or edit a building, in Model.'):_t('Put it on in your wardrobe, in Character.')}</p>${WTOWN.includes(wCat(x))||$('ward').open?'':`<div class="row"><button class="go" data-a="wgo" data-v="${id}">${I('hang')} ${_t('Open the wardrobe')}</button></div>`}`
  :!onSale(x)?`<p class="earn">❄ ${_t('Only on sale during the winter season.')}</p>`
  :`<div class="row"><button class="go" data-a="buyok" data-v="${id}|${sty||''}"${can?'':' disabled'}>${p?_t('Buy')+' · 🪙 '+p:_t('Take it, it is free')}</button></div>${can?'':`<p class="muted" style="text-align:center">${_t('You need')} ${p-(S.co||0)} ${_t('more coins. Complete tasks and the daily challenges.')}</p>`}`}
  <div class="row"><button class="alt" data-a="xclose">${_t('Close')}</button></div>`)}
function buyOk(v){const[id,sty]=v.split('|'),x=IT[id];if(!x||EARN[id]||!onSale(x))return;const hv=has(id),p=x.k=='pet'&&hv?PRI[STT[sty]]?.[0]:price(x);if(p==null||(S.co||0)<p)return;
 act(()=>{S.co-=p;if(x.k=='pet'){const l=own().p[x.pet]??=['flat'];if(sty&&!l.includes(sty))l.push(sty);S.pet={...(S.pet?.k==x.pet?S.pet:{}),k:x.pet,f:sty||'flat'};delete S.pet.sk}else{own().i[id]=plus(0);if($('ward').open&&!WTOWN.includes(wCat(x))){wPop=1;wWear(wCat(x),x)}}},
  x.k=='pet'?(hv?_t('New style for your pet'):_t('New pet!')+' '+nameOf(x)):_t('Bought:')+' '+nameOf(x));$('xd').close();if($('shp').open)shopDraw(true);if($('bd').open)zDraw()}
function bunOk(v){const[ids,off]=v.split('|'),l=ids.split(',').map(i=>IT[i]).filter(x=>x&&!has(x.id)),p=Math.round(l.reduce((a,x)=>a+price(x),0)*(1-off));if(!l.length||(S.co||0)<p)return toast(_t('You need')+' '+(p-(S.co||0))+' '+_t('more coins'));
 act(()=>{S.co-=p;l.forEach(x=>{if(x.k=='pet')own().p[x.pet]=['flat'];else own().i[x.id]=plus(0)})},_t('Bundle bought'));shopDraw(true)}
let chestSec=null;
Object.assign(A,{shop(){shopOpen()},shopx(){$('shp').close();draw()},shopg(v){shopPg=+v;const pg=$('shp').querySelector('.pgs');pg.scrollTo({left:shopPg*pg.clientWidth,behavior:'smooth'})},
 qv(v){qView=['app','dia'].includes(v)?v:'mine';tab='list';draw();$('panel').scrollTop=0},
 buy(v){const[id,f]=v.split('|');buyOpen(id,f)},buyok(v){buyOk(v)},bun(v){if(confirm(_t('Buy the whole bundle?')))bunOk(v)}});
// --- Wardrobe: a locker with one slot for each thing you and your pet wear. A slot opens only what fits in it: yours first, then what
// is missing with its price or how to get it (no trying on what you don't have). The rarity shows by colour and by name everywhere ---
const TIOC=['#ffc629','#d8343a','#1765c4','#23744a','#ffffff','#211c44','#f39b1d','#e2476f'];
// The free clothes: always yours, and not in the shop
const CLO=Object.keys(People.WE).filter(w=>!IT['w:'+w]).map(w=>({id:'w:'+w,k:'wear',w}));
// Slot: [icon, name of the slot, title of its sheet, what fits, name of the empty tile]
const WCAT={hat:['hat',_t('Hat'),_t('Hats'),x=>x.k=='hat',_t('No hat')],wear:['shirt',_t('Clothes'),_t('Clothes'),x=>x.k=='wear'||x.k=='cape'],
 skin:['mask',_t('Skin|slot'),_t('Skins'),x=>x.k=='skin'&&Skins.SK[x.sk].k=='char',_t('No skin')],
 tr:['foot',_t('Trail'),_t('Trails'),x=>x.k=='fx'&&fxK(x.f)=='tr',_t('No trail')],au:['aura',_t('Aura'),_t('Auras'),x=>x.k=='fx'&&fxK(x.f)=='au',_t('No aura')],
 pet:['paw',_t('Animal|pet'),_t('Pets'),x=>x.k=='pet',_t('No pet')],pa:['bow',_t('Accessory|pet'),_t('Accessories|pet'),x=>x.k=='pa',_t('Nothing|pet accessory')],
 sty:['brush',_t('Style'),_t('Style of your pet'),()=>false],psk:['mask',_t('Skin|slot'),_t('Pet skins'),x=>x.k=='skin'&&Skins.SK[x.sk].k=='pet',_t('No skin')],
 deco:['tree',_t('Decorations'),_t('Decorations'),x=>x.k=='deco'],bld:['house',_t('Buildings'),_t('Buildings'),x=>x.k=='bld']};
const WYOU=['hat','wear','skin','tr','au'],WPET=['pet','pa','sty','psk'],WTOWN=['deco','bld'];
const wItems=c=>[...ITEMS.filter(WCAT[c][3]),...(c=='wear'?CLO:[])],wCat=x=>Object.keys(WCAT).find(c=>WCAT[c][3](x));
const wCnt=(...cs)=>{const l=cs.flatMap(wItems);return[l.filter(x=>has(x.id)).length,l.length]};
const isOn=x=>x.k=='skin'?(S.ws?.sk==x.sk&&(S.ws.v|0)==x.v)||(S.pet?.sk==x.sk&&(S.pet.v|0)==x.v):x.k=='hat'?meL().t==x.h:x.k=='wear'?meL().w==x.w:x.k=='cape'?meL().cp==x.c:x.k=='pa'?S.pet?.pa==x.pa:x.k=='pet'?S.pet?.k==x.pet:x.k=='fx'?S.fx?.[fxK(x.f)]==x.f:false;
// Under a skin, hats and clothes (or the animal and its accessory) do not show: they are kept for later but do not count as worn
const wUnder=c=>['hat','wear'].includes(c)?!!S.ws?.sk:['pet','pa'].includes(c)?!!S.pet?.sk:false;
const wOn=x=>isOn(x)&&!wUnder(wCat(x)||'wear');
// A gem in the colour of the rarity, to tell it apart at a glance
const rC=t=>'r-'+(t||'fr'),gemI=t=>`<svg class="gmi ${rC(t)}" viewBox="0 0 20 18" aria-hidden="true"><path d="M5 1h10l4 6-9 10L1 7z" fill="var(--t)"/><path d="M5 1L1 7h5.500L10 1zM15 1l4 6h-5.500z" fill="#fff" fill-opacity=".45"/><path d="M6.500 7L10 17l3.500-10z" fill="#000" fill-opacity=".14"/></svg>`;
// What each thing looks like in a tile: hats on your head, clothes on a hanger, trails and accessories on their own
function wHead(l){const o=People.ready(l,'flat'),h=People.head(o),r=h.r,d=l.t=='scarf'?r*.55:0;const b=h.y+r*1.15+d,H=Math.max(r*3.5,['wizard','elf'].includes(l.t)?b+People.tall(o):0);return`<svg viewBox="${-H*.4857} ${b-H} ${H*.9714} ${H}" aria-hidden="true">${People.g(o)}</svg>`}
// An aura: from the shoulders up, where it can be seen
function wAura(f){const o=People.ready({...meL(),t:'none',cp:''},'flat'),t=People.tall(o),F=Extras.fx('',f,t);return`<svg class="wau" viewBox="-44 ${-t-20} 88 72" aria-hidden="true">${F.b}${People.g(o)}${F.f}</svg>`}
const wArt=x=>x.k=='hat'?wHead({...meL(),t:x.h}):x.k=='wear'?Extras.gar(x.w,People.CC[meL().c]||People.CC[0]):x.k=='cape'?Extras.capeA(x.c):x.k=='pa'?Pets.one(x.pa):x.k=='fx'&&fxK(x.f)=='tr'?Extras.trail(x.f):x.k=='fx'?wAura(x.f):artOf(x);
// What a slot holds now: {x, t: rarity, n: name, a: drawing}. Null when it is empty
function wWorn(c){const s=meL(),p=S.pet,of=id=>{const x=IT[id];return x?{x,t:x.t,n:nameOf(x),a:wArt(x)}:null};
 if(c=='hat')return of('h:'+s.t);if(c=='skin')return S.ws?.sk?of(`sk:${S.ws.sk}:${S.ws.v|0}`):null;if(c=='tr'||c=='au')return of('f:'+S.fx?.[c]);
 if(c=='wear'){const x=IT['w:'+s.w]||CLO.find(y=>y.w==s.w)||CLO[0],cp=IT['c:'+s.cp];return{x:cp||x,t:cp?cp.t:x.t||'',n:nameOf(x)+(cp?' + '+nameOf(cp):''),a:(cp?wArt(cp):'')+wArt(x),two:!!cp}}
 if(c=='pet')return p?.k?{...of('p:'+p.k),a:People.svg(People.ready({pet:p.k},p.f),'fit')}:null;if(c=='pa')return p?.k?of('pa:'+p.pa):null;
 if(c=='sty')return p?.k?{t:STT[p.f]||'',n:People.FI[p.f][0],a:I('brush')}:null;
 if(c=='psk')return p?.sk?{...of(`sk:${p.sk}:${p.v|0}`),a:People.svg(petO(),'fit')}:null;return null}
const wRar=t=>t?RAR[t]:_t('Basic|clothes'),wBest=l=>[...RO].find(t=>l.includes(t))||'';
let wC='',wB='',wPop=0; // the open slot ('all': the count of everything), where back returns to, and whether you just changed something
function wSlot(c){const w=wWorn(c),u=w&&wUnder(c);
 return`<button type="button" class="wsl ${w?rC(w.t):'e'}${u?' un':''}" data-a="wcat" data-v="${c}" aria-expanded="${wC==c}" aria-label="${WCAT[c][1]}: ${w?esc(w.n)+(c=='sty'&&!w.t?'':', '+wRar(w.t)):_t('empty')}"><i class="${w?.two?'dbl':''}">${w?w.a:I(wC?WCAT[c][0]:'plus')}${w&&(w.t||c=='wear')?`<b>${wRar(w.t)}</b>`:''}</i><span>${WCAT[c][1]}</span></button>`}
// You, with your trail and your aura. The box leaves room for tall hats
function wMe(x){const o=selfO(1,x),t=People.tall(o),F=Extras.fx(S.fx?.tr,S.fx?.au,t,true);return`<svg class="wme${wPop?' pop':''}" viewBox="-62 ${-t-34} 124 ${t+44}" style="--h:${t+44}" aria-hidden="true">${F.b}${People.g(o)}${F.f}</svg>`}
const wPet=()=>{if(!S.pet)return'';const b=Pets.FB[S.pet.sk||Pets.ok(S.pet.k)];return`<svg class="wpe${wPop?' pop':''}" viewBox="${b?Math.round((b[0]+b[2]/2)*1.25)-60:-58} -112 120 121" aria-hidden="true">${People.g(petO())}</svg>`};
const wHead2=t=>`<div class="whd"><button type="button" class="wbk" data-a="wback" aria-label="${_t('Back|return')}">${I('prev')}</button><h2 id="wdt" tabindex="-1">${t}</h2><span class="coh">${coB()}</span></div>`;
// Three colours: you, your pet and your town
const wBar=()=>{const N=wCnt(...WYOU,...WPET,...WTOWN)[1];return`<span class="wbr" aria-hidden="true">${[WYOU,WPET,WTOWN].map((l,i)=>`<i class="k${i}" style="width:${wCnt(...l)[0]/N*100}%"></i>`).join('')}</span>`};
const wHave=(n,m)=>`${_t('You have')} ${n} ${_t('of')} ${m}`;
// --- Outfits: everything you and your pet wear, saved together (not your body, face or hair) ---
const FITS=20;
const fitNow=()=>{const s=meL(),p=S.pet;return{t:s.t||'none',w:s.w,c:s.c|0,cp:s.cp||'',ws:S.ws?.sk?{sk:S.ws.sk,v:S.ws.v|0}:null,tr:S.fx?.tr||'',au:S.fx?.au||'',p:p?{k:p.k||'',f:p.f,pa:p.pa&&p.pa!='none'?p.pa:'',sk:p.sk||'',v:p.v|0,so:p.sk=='tio'?{...p.so}:{}}:null}};
const fitK=({id,...f})=>JSON.stringify(f);
const fitR=f=>wBest([f.ws?IT[`sk:${f.ws.sk}:${f.ws.v}`]?.t:'',...(f.ws?[]:[IT['h:'+f.t]?.t,IT['w:'+f.w]?.t,f.cp?IT['c:'+f.cp]?.t:'']),IT['f:'+f.tr]?.t,IT['f:'+f.au]?.t,...(f.p?f.p.sk?[IT[`sk:${f.p.sk}:${f.p.v}`]?.t]:[petT(f.p.k),IT['pa:'+f.p.pa]?.t]:[])]);
function fitSvg(f){const o=People.ready(f.ws||{...meL(),t:f.t,w:f.w,c:f.c,cp:f.cp},fin()),t=People.tall(o),q=f.p,F=Extras.fx('',f.au,t),p=q?People.ready(q.sk?{sk:q.sk,v:q.v,so:q.so}:{pet:q.k,pa:q.pa},q.f):null;
 return`<svg viewBox="${p?-62:-58} ${-t-20} 116 ${t+26}" aria-hidden="true">${p?`<g transform="translate(-34 0)scale(.62)">${People.g(p)}</g>`:''}<g transform="translate(${p?12:0} 0)">${F.b}${People.g(o)}${F.f}</g></svg>`}
function fitUse(f){const ok=(id,v,d)=>v&&has(id)?v:d,p=f.p;S.self={...meL(),t:ok('h:'+f.t,f.t,'none'),w:ok('w:'+f.w,f.w,'tshirt'),c:f.c,cp:ok('c:'+f.cp,f.cp,'')};S.ws=f.ws&&has(`sk:${f.ws.sk}:${f.ws.v}`)?{...f.ws}:null;S.fx={tr:ok('f:'+f.tr,f.tr,''),au:ok('f:'+f.au,f.au,'')};
 const k=p&&p.k&&has('p:'+p.k)?p.k:'',sk=p?.sk&&has(`sk:${p.sk}:${p.v}`)?p.sk:'';S.pet=k||sk?{k,f:!k||hasSt(k,p.f)?p.f:'flat',pa:ok('pa:'+p.pa,p.pa,''),...(sk?{sk,v:p.v,so:{...p.so}}:{})}:null}
// --- The locker: you in the middle, your slots on the left and your pet's on the right; your outfits and the count below ---
function wMain(){const l=S.fit||[],k=fitK(fitNow()),[n,m]=wCnt(...WYOU,...WPET,...WTOWN),best=fitR(fitNow());
 return`<div class="wst">${wHead2(_t('Wardrobe'))}<i class="wgr"></i>${best?`<i class="wgl ${rC(best)}"></i>`:''}${wMe({m:'happy'})}${wPet()}
  <div class="wco"><div class="wcl"><em>${_t('You')}</em>${WYOU.map(wSlot).join('')}</div><div class="wcl"><em>${_t('Pet|slot')}</em>${WPET.map(wSlot).join('')}</div></div></div>
 <div class="wlo"><div class="wh"><b>${_t('My outfits')}</b><small>${_t('Save up to {n}').replace('{n}',FITS)}</small></div>
  <div class="wfs">${l.map((f,i)=>{const on=fitK(f)==k;return`<div class="wfw"><button type="button" class="wft ${rC(fitR(f))}${on?' on':''}" data-a="wfu" data-v="${f.id}" aria-pressed="${on}" aria-label="${_t('Outfit')} ${i+1}">${fitSvg(f)}</button>${on?`<button type="button" class="wfx" data-a="wfd" data-v="${f.id}" aria-label="${_t('Delete this outfit')}">${I('x')}</button>`:''}</div>`}).join('')}<button type="button" class="wft wfn" data-a="wfsv">${I('plus')}<span>${_t('Save')}</span></button></div>
  <button type="button" class="wto" data-a="wcat" data-v="all"><span>${wHave(n,m)}</span>${wBar()}${I('next')}</button></div>`}
// --- A slot open: you (or your pet) above, wearing it, and only what fits in it below ---
const wNone=c=>`<button type="button" class="wti nn${(c=='pet'?!S.pet:!wWorn(c))&&!wUnder(c)?' on':''}" data-a="wput" data-v="${c}|" aria-pressed="${(c=='pet'?!S.pet:!wWorn(c))&&!wUnder(c)}"><span class="wa">${I('no')}</span><b>${WCAT[c][4]}</b></button>`;
function wTile(c,x){const hv=has(x.id),town=WTOWN.includes(c),sp=SURP.has(x.id)&&!hv,on=hv&&!town&&wOn(x),e=EARN[x.id],p=hv?0:price(x);
 return`<button type="button" class="wti ${rC(x.t)}${sp?' wsi':''}${hv?'':' no'}${on?' on':''}" data-a="${!hv?'buy':town?'wtown':'wput'}" data-v="${hv&&!town?c+'|':''}${x.id}"${hv&&!town?` aria-pressed="${on}"`:''}>${on?'<i class="v">✓</i>':''}<span class="wa">${wArt(x)}${sp?'<u>?</u>':''}</span><b>${sp?'???':esc(nameOf(x))}</b>${hv?town?`<small>${c=='deco'?_t('Place it'):_t('Build it')}</small>`:'':`<small>${e?'🔒 '+(sp?_t('Surprise'):_t('Earned only')):!onSale(x)?'❄ '+_t('Winter'):p?'🪙 '+p:_t('Free')}</small>`}<em>${wRar(x.t)}</em></button>`}
// Your pet in each drawing style: plain comes with it and the rest are bought for each pet
function wStyles(){const p=S.pet;if(!p?.k)return`<p class="muted">${_t('Choose an animal first.')}</p><div class="row"><button type="button" class="alt" data-a="wcat" data-v="pet">${_t('Choose a pet')}</button></div>`;
 const l=['flat',...Object.keys(STT)],n=l.filter(f=>hasSt(p.k,f)).length,o=f=>People.svg(People.ready({pet:p.k,pa:p.pa},f)),t=f=>{const hv=hasSt(p.k,f),on=p.f==f,r=STT[f];
  return`<button type="button" class="wti wsy ${rC(r)}${hv?'':' no'}${on?' on':''}" data-a="${hv?'wsty':'buy'}" data-v="${hv?f:`p:${p.k}|${f}`}"${hv?` aria-pressed="${on}"`:''}>${on?'<i class="v">✓</i>':''}<span class="wa">${o(f)}</span><b>${People.FI[f][0]}</b>${hv?'':`<small>🪙 ${PRI[r][0]}</small>`}<em>${r?RAR[r]:_t('Basic|style')}</em></button>`};
 const mine=l.filter(f=>hasSt(p.k,f)),miss=l.filter(f=>!hasSt(p.k,f));
 return`<p class="wn">${wHave(n,l.length)}</p><div class="wgd">${mine.map(t).join('')}</div>${miss.length?`<h4>${wMiss(miss.length)}</h4><div class="wgd">${miss.map(t).join('')}</div>`:''}<p class="muted">${_t('Each style is bought for one pet.')}</p>`}
const wMiss=n=>n==1?_t('1 to get'):_t('{n} to get').replace('{n}',n);
// The Tió's blanket: its pattern and its two colours
function wBlanket(){const t=S.pet.so||{};return`<h4>${_t('Your Tió’s blanket')}</h4><div class="row" style="margin:0 0 8px">${Object.entries(Skins.SK.tio.PAT).map(([k,n])=>`<button type="button" class="alt xh" data-a="wbl" data-v="p:${k}" aria-pressed="${(t.p||'stripes')==k}">${n}</button>`).join('')}</div>${['a','b'].map((c,i)=>`<div class="xc">${TIOC.map(col=>`<button type="button" data-a="wbl" data-v="${c}:${col}" aria-label="${i?_t('Second colour'):_t('First colour')}" aria-pressed="${(t[c]||['#ffc629','#d8343a'][i])==col}"><i style="background:${col}"></i></button>`).join('')}</div>`).join('')}`}
function wSheet(c){const l=wItems(c),mine=l.filter(x=>has(x.id)).sort((a,b)=>(RO.indexOf(a.t)+9)%9-(RO.indexOf(b.t)+9)%9),miss=byP(l.filter(x=>!has(x.id))),town=WTOWN.includes(c);
 const note=wUnder(c)?(WYOU.includes(c)?_t('You are wearing a skin. If you choose something here, it comes off.'):_t('Your pet is wearing a skin. If you choose something here, it comes off.')):c=='tr'?_t('It shows on the map while you walk.'):c=='wear'&&has('c:aurora')?_t('The cape goes over your clothes.'):c=='deco'?_t('Tap one to put it in your town.'):c=='bld'?_t('Tap one to build it.'):'';
 if(c=='pa'&&!S.pet?.k)return`<p class="muted">${_t('Choose an animal first.')}</p><div class="row"><button type="button" class="alt" data-a="wcat" data-v="pet">${_t('Choose a pet')}</button></div>`;
 return`<p class="wn">${wHave(mine.length,l.length)}</p>${note?`<p class="wnt">${note}</p>`:''}<div class="wgd">${WCAT[c][4]?wNone(c):''}${mine.map(x=>wTile(c,x)).join('')}</div>
  ${c=='wear'?`<h4>${_t('Clothes colour')}</h4><div class="xc">${People.CC.map((k,i)=>`<button type="button" data-a="wcol" data-v="${i}" aria-label="${_t('Clothes colour')} ${i+1}" aria-pressed="${(meL().c|0)==i}"><i style="background:${k}"></i></button>`).join('')}</div>`:''}${c=='psk'&&S.pet?.sk=='tio'?wBlanket():''}
  ${miss.length?`<h4>${wMiss(miss.length)}</h4><div class="wgd">${miss.map(x=>wTile(c,x)).join('')}</div>`:`<p class="wall">${_t('You have them all!')}</p>`}`}
function wOpen(){const c=wC,w=wWorn(c),pet=WPET.includes(c),you=WYOU.includes(c),cap=w?`<span class="wcp ${rC(w.t)}">${w.t?gemI(w.t):''}<b>${esc(w.n)}</b>${w.t?`<em>${RAR[w.t]}</em>`:''}</span>`:'';
 return`<div class="wst cut${pet?' wpt':''}">${wHead2(_t('Wardrobe'))}<i class="wgr"></i>${w?.t&&!wUnder(c)?`<i class="wgl ${rC(w.t)}"></i>`:''}${pet?wPet():wMe({p:'wave',m:'happy'})}
  ${you||pet?`<div class="wco">${pet?'<div></div>':''}<div class="wcl">${(pet?WPET:WYOU).map(wSlot).join('')}</div></div>`:''}${wUnder(c)?'':cap}</div>
 <section class="wsh" aria-labelledby="wsht"><button type="button" class="whn" data-a="wback" aria-label="${_t('Close')}"></button><h3 id="wsht" tabindex="-1">${WCAT[c][2]}</h3><div class="wsc" id="wsc">${c=='sty'?wStyles():wSheet(c)}</div></section>`}
// --- Everything you have: the count, by rarity and by kind. A row takes you to its slot ---
function wAll(){const[n,m]=wCnt(...WYOU,...WPET,...WTOWN),g=(t,l,i)=>{const[a,b]=wCnt(...l);return`<h4>${t}<small>${a} ${_t('of')} ${b}</small></h4><div class="wrs">${l.filter(c=>c!='sty').map(c=>{const[a,b]=wCnt(c);return`<button type="button" class="wrw k${i}" data-a="wcat" data-v="${c}">${I(WCAT[c][0])}<span>${c=='psk'?_t('Skins'):WCAT[c][2]}</span><span class="wbr"><i style="width:${a/b*100}%"></i></span><small>${a} ${_t('of')} ${b}</small>${I('next')}</button>`}).join('')}</div>`};
 return`<div class="wst cut wsm">${wHead2(_t('Wardrobe'))}<i class="wgr"></i>${wMe({m:'happy'})}${wPet()}</div>
 <section class="wsh" aria-labelledby="wsht"><button type="button" class="whn" data-a="wback" aria-label="${_t('Close')}"></button><h3 id="wsht" tabindex="-1">${_t('Everything you have')}</h3><div class="wsc" id="wsc"><div class="wbig"><b>${n}</b> ${_t('of')} ${m}</div>${wBar()}
  <div class="wrr">${[...RO].reverse().map(t=>{const l=ITEMS.filter(x=>x.t==t);return`<div class="${rC(t)}">${gemI(t)}<b>${l.filter(x=>has(x.id)).length}<small>/${l.length}</small></b><em>${RAR[t]}</em></div>`}).join('')}</div>
  ${g(_t('You'),WYOU,0)}${g(_t('Pet|slot'),WPET,1)}${g(_t('Town'),WTOWN,2)}</div></section>`}
// Draws again in place: the scroll and the focus stay where they were. go: you have just moved to another part
function wDraw(go){const b=$('wbd'),a=document.activeElement,f=b.contains(a)&&a.dataset.a?`[data-a="${a.dataset.a}"][data-v="${a.dataset.v||''}"]`:'',top=$('wsc')?.scrollTop||0,left=b.querySelector('.wfs')?.scrollLeft||0;
 const was=b.dataset.c||'';b.innerHTML=wC=='all'?wAll():wC?wOpen():wMain();b.dataset.c=wC;b.className=go&&wC&&!was?'in':'';wPop=0;const s=$('wsc'),r=b.querySelector('.wfs');
 if(!go){if(s)s.scrollTop=top;if(r)r.scrollLeft=left;if(f)b.querySelector(f)?.focus({preventScroll:true})}}
const wardOpen=c=>{wC=c||'';wB='';wDraw(1);if(!$('ward').open){$('ward').tabIndex=-1;$('ward').showModal()}(wC?$('wsht')||$('ward'):$('ward')).focus({preventScroll:true})};
function wBack(){if(!wC)return $('ward').close();const c=wC;wC=wB;wB='';wDraw(1);$('wbd').querySelector(`[data-a="wcat"][data-v="${c}"]`)?.focus({preventScroll:true})}
// Puts a thing on, or takes it off if you were wearing it. x: null empties the slot
function wWear(c,x){if(S.fs&&x)S.fs.w=1;const off=!x||wOn(x),me=o=>S.self={...meL(),...o},pt=S.pet||{k:'',f:fin()};
 if(c=='hat'){me({t:off?'none':x.h});S.ws=null}
 else if(c=='wear'){if(x?.k=='cape')me({cp:off?'':x.c});else if(x)me({w:x.w});S.ws=null}
 else if(c=='skin')S.ws=off?null:{sk:x.sk,v:x.v};
 else if(c=='tr'||c=='au')S.fx={...S.fx,[c]:off?'':x.f};
 else if(c=='pet'){if(!x)S.pet=null;else{const k=x.pet;S.pet={k,f:pt.k==k&&hasSt(k,pt.f)?pt.f:own().p[k]?.at(-1)||'flat',pa:pt.pa||''}}}
 else if(c=='pa'){if(!pt.k)return;S.pet={...pt,pa:off?'':x.pa};delete S.pet.sk}
 else if(c=='psk'){S.pet={...pt};if(off)delete S.pet.sk;else Object.assign(S.pet,{sk:x.sk,v:x.v,so:S.pet.so||S.so||{}});if(!S.pet.k&&!S.pet.sk)S.pet=null}}
// Changing clothes shows at once, so it needs no notice
const wAct=f=>{wPop=1;tstE.hidden=true;act(f)};
Object.assign(A,{collo(){wardOpen()},wback(){wBack()},wcat(v){if(wC==v)return wBack();wB=wC=='all'?'all':'';wC=v;wDraw(1);$('wsht')?.focus({preventScroll:true})},
 wput(v){const[c,id]=v.split('|'),x=id?wItems(c).find(y=>y.id==id):null;if(id&&(!x||!has(id)))return;wAct(()=>wWear(c,x))},
 wsty(f){const p=S.pet;if(p?.k&&hasSt(p.k,f))wAct(()=>{S.pet={...p,f}})},wcol(v){wAct(()=>{S.self={...meL(),c:+v};S.ws=null})},
 wbl(v){const[k,c]=v.split(/:(.*)/);wAct(()=>{S.so=S.pet.so={...(S.pet.so||{}),[k]:c}})},
 wfsv(){const f=fitNow(),l=S.fit||[];if(l.some(x=>fitK(x)==fitK(f)))return toast(_t('You already have this outfit saved'));if(l.length>=FITS)return toast(_t('You can save up to 20 outfits'));act(()=>{S.fit=[...l,{id:uid(),...f}]},_t('Outfit saved'));const r=$('wbd').querySelector('.wfs');if(r)r.scrollLeft=r.scrollWidth},
 wfu(id){const f=(S.fit||[]).find(x=>x.id==id);if(f)wAct(()=>fitUse(f))},wfd(id){act(()=>{S.fit=(S.fit||[]).filter(x=>x.id!=id)},_t('Outfit deleted'))},
 // Town things: a decoration goes to the brush of Decorate, and a building to a free plot
 wtown(id){const x=IT[id];if(!x||!has(id))return;$('ward').close();if(x.k=='bld')return A.newb(x.b);if(!deco)A.deco();if(!deco)return;pg=Worlds.PC.find(p=>p[0]==x.d)?.[2]||pg;brush=x.d;palDraw()},
 // From the shop: straight to the slot of what you have just bought
 wgo(id){for(const d of['xd','shp'])if($(d).open)$(d).close();A.collo();const x=IT[id];if(x)A.wcat(wCat(x))}});
$('ward').addEventListener('close',()=>{if($('ward').open)return;wC=wB='';delete $('wbd').dataset.c;$('wbd').innerHTML=''});
$('ward').addEventListener('cancel',e=>{if(wC){e.preventDefault();wBack()}});
$('ward').addEventListener('click',e=>{if(wC&&e.target.closest('.wst')&&!e.target.closest('button'))wBack()});
$('xd').addEventListener('close',()=>{$('xd').classList.remove('coll','full')});
var dmReady=false,flQ=[],flE=null,flT=0,flOn=0;
// --- Daily missions: 5 small app tasks a day, chosen the same way all day. They are ticked by themselves (no notes), pay 5 coins each
// outside the daily cap, and doing all five pays 15 more and, in the season, a star ---
const DM={q1:_t('Complete a task'),q3:_t('Complete 3 tasks'),visit:_t('Visit any building on the map'),pet:_t('Pet your pet in Character'),animal:_t('Find the animal hiding in your town'),
 gift:_t('Open the gift of the day'),shop:_t('Have a look at the shop'),newq:_t('Create a new task'),deco:_t('Decorate your town'),coll:_t('Open your wardrobe')};
const DMC={each:5,all:15};
function dmDay(){const t=plus(0);if(S.dm?.d!=t){const l=Object.keys(DM).filter(k=>k!='pet'||S.pet);S.dm={d:t,ids:pickN(l,5,'dm'+t),done:{}}}return S.dm}
// Short notices at the top, one after another so none is missed. With go, a tap takes you to what it is about
// nt: how many notices it stands for. When several are waiting, they become one
function flash(t,go,nt){if(flQ.some(x=>x.t==t))return;flQ.push({t,go,nt});const w=flQ.filter((x,i)=>x.nt&&(i||!flOn));if(w.length>2){flQ=flQ.filter(x=>!w.includes(x));const n=w.reduce((a,x)=>a+x.nt,0);flQ.push({t:'🔔 '+_t('You have {n} new notices').replace('{n}',n),go:goNt,nt:n})}if(!flOn)flNext()}
function flNext(){clearTimeout(flT);const x=flQ[0];if(!x){flOn=0;return}flOn=1;if($('spl')||['td','lvu','dia1','win','ld','foc'].some(i=>$(i)?.open)||document.hidden){flT=setTimeout(flNext,500);return}
 if(!flE){flE=document.createElement('div');flE.id='dmf';flE.className='dmf';flE.setAttribute('role','status')}noteBox().append(flE);
 flE.innerHTML=x.go?`<button type="button" data-a="flgo">${esc(x.t)} ›</button>`:esc(x.t);void flE.offsetWidth;flE.classList.add('on');flT=setTimeout(flOff,x.go?5000:flQ.length>1?1900:2800)}
function flOff(){clearTimeout(flT);flE.classList.remove('on');flQ.shift();flT=setTimeout(flNext,260)}
A.flgo=()=>{const g=flQ[0]?.go;flOff();g?.()};
// Done challenges wait to be collected with a tap (a number on Tasks says how many)
const claimN=()=>{const m=dmReady?dmDay():{};return Object.keys(m.pend||{}).length+(inSea()?Object.keys(S.smU||{}).length:0)};
function dmHit(id){if(visit)return;const m=dmDay();if(!m.ids.includes(id)||m.done[id]||m.pend?.[id])return;(m.pend??={})[id]=1;save();flash('☀️ '+DM[id]+' · '+_t('Collect it in Tasks'));setTimeout(()=>draw())}
function dmClaim(id,q){const m=dmDay();if(!m.pend?.[id])return 0;noUndo();delete m.pend[id];m.done[id]=1;mcUp('rc');let n=coin(DMC.each),t='☀️ '+DM[id]+' · +'+DMC.each+' 🪙';
 if(m.ids.every(i=>m.done[i])){n+=coin(DMC.all);(S.dmA??=[]).push(m.d);if(inSea())S.ss=(S.ss||0)+1;t='☀️ '+_t('All daily challenges done!')+' +'+DMC.all+' 🪙'+(inSea()?' · +1 ⭐':'')}
 save();if(q)return n;flash(t);setTimeout(()=>{sync();draw()});return n}
// Everything that waits to be collected, with one tap and one notice
A.clall=()=>{const s0=S.ss||0,m=dmDay();let n=0;for(const k of Object.keys(m.pend||{}))n+=dmClaim(k,1);if(inSea())for(const k of Object.keys(S.smU||{}))smClaim(k,1);const st=(S.ss||0)-s0;flash('🎁 '+[n?`+${n} 🪙`:'',st?`+${st} ⭐`:''].filter(Boolean).join(' · '));seaCheck();sync();draw()};
function dmCount(){const n=(S.dh?.[plus(0)]||[]).length;if(n>=1)dmHit('q1');if(n>=3)dmHit('q3')}
// Where the hidden animal is today: next to one of your buildings, a different pet each day
function hidAt(){const m=dmDay();if(!m.ids.includes('animal')||m.done.animal||m.pend?.animal||!ids.length)return null;const h=hsh('h'+m.d),b=ids[h%ids.length],pk=Object.keys(Pets.PETS);return{b,k:pk[(h>>>4)%pk.length]}}
function dmCard(){const m=dmDay(),n=m.ids.filter(i=>m.done[i]).length,all=n==m.ids.length,go={pet:['tab','hero'],shop:['shop',''],coll:['collo',''],deco:['deco','']};
 return`<div class="dmc"><div class="dmh"><b>☀️ ${_t('Daily challenges')}</b><span>${n}/${m.ids.length}</span></div><div class="bar"><i style="width:${n/m.ids.length*100}%"></i></div>
 <ul>${m.ids.map(i=>`<li class="${m.done[i]?'ok':''}"><i>${m.done[i]?'✓':''}</i><span>${DM[i]}</span>${m.pend?.[i]?`<button class="go clm" data-a="dmclaim" data-v="${i}">${_t('Collect')} +${DMC.each} 🪙</button>`:m.done[i]?`<small>+${DMC.each} 🪙</small>`:i=='gift'?`<button class="go" data-a="gift">🎁 ${_t('Open')}</button>`:go[i]?`<button class="alt" data-a="${go[i][0]}" data-v="${go[i][1]}">${_t('Go')}</button>`:`<small>+${DMC.each} 🪙</small>`}</li>`).join('')}</ul>
 <p class="muted">${all?_t('All done! Come back tomorrow for new ones.'):`${_t('All five:')} +${DMC.all} 🪙${inSea()?' · +1 ⭐':''}`}</p></div>`}
Object.assign(A,{gift(){const m=dmDay();if(m.done.gift)return;noUndo();const g=3+hsh('g'+m.d)%8;coin(g);save();flash('🎁 +'+g+' 🪙');setTimeout(()=>dmHit('gift'),900)},
 pat(){flash('❤️ '+_t('Your pet is happy'));dmHit('pet')},hid(){const h=hidAt();if(!h)return;dmHit('animal');sync();draw();toast(_t('You found it!')+' '+Pets.PETS[h.k].n)}});
{const pk=A.pick;A.pick=v=>{pk(v);dmHit('visit')};const so=shopOpen;shopOpen=p=>{so(p);dmHit('shop')};const co=A.collo;A.collo=()=>{co();dmHit('coll')};const dd=A.ddone;A.ddone=()=>{const u=undo.length;dd();if(u)dmHit('deco')}}
// --- Chests: the same chest grows and gets finer (wood, silver, gold, mythic). Odds are shown, coins are less than the price, and a thing you have
// becomes half its price in coins) and after 15 gold or diamond chests without a diamond, the next one brings one. Mythic things never come
// from chests: only from events and from what you do in the app ---
const CH={w:{n:_t('Wooden chest'),p:80,c:'br',o:[['coins',55],['br',35],['sl',9],['go',1]]},s:{n:_t('Silver chest'),p:250,c:'sl',o:[['coins',30],['br',30],['sl',30],['go',9],['di',1]]},g:{n:_t('Gold chest'),p:600,c:'go',o:[['sl',50],['go',40],['di',10]]},d:{n:_t('Diamond chest'),p:1000,c:'di',o:[['go',62],['di',38]]}},CHS=['w','s','g','d'],PITY=15;

const chs=()=>{const c=S.ch??={w:0,s:0,g:0,d:0};if(c.m){c.d=(c.d||0)+c.m;delete c.m}return c};
const oddsTxt=t=>CH[t].o.map(([k,p])=>`<span class="od ${k=='coins'?'':k}">${k=='coins'?'🪙 '+_t('Coins'):RAR[k]} <b>${p}%</b></span>`).join('');
function roll(t){const T=CH[t];let r=Math.random()*100,k=T.o.at(-1)[0];for(const[x,p]of T.o){if(r<p){k=x;break}r-=p}
 if(t=='g'||t=='d'){S.pity=(S.pity||0)+1;if(S.pity>=PITY)k='di';if(k=='di')S.pity=0}
 // Coins are always less than the chest costs (a quarter to a half), so buying chests never pays for itself
 if(k=='coins'){const n=Math.round(T.p*(.25+Math.random()*.25));return{n:coin(n)}}
 const pool=k=>ITEMS.filter(x=>(!x.s||inSea())&&buyable(x)&&x.t==k&&x.k!='bld');let tier=k,l=pool(k),bonus=0;
 if(!l.length)return{n:coin(Math.round(PRI[tier][0]/2)),tier,dup:1};
 const x=l[Math.floor(Math.random()*l.length)];
 // Something you already have: half of what it costs
 if(has(x.id)){const h=Math.round(price(x)/2)||Math.round(PRI[x.t][0]/2);return{x,tier:x.t,dup:1,n:coin(h+bonus)}}
 if(x.k=='pet')own().p[x.pet]=['flat'];else own().i[x.id]=plus(0);if(bonus)coin(bonus);return{x,tier:k,bonus}}
function chestOpen(t){const n=chs()[t]||0,can=(S.co||0)>=CH[t].p;
 xOpen(`<div class="chv ${rC(CH[t].c)}">${chestSvg(t)}</div><h2 class="mkh">${CH[t].n}</h2><p class="muted" style="text-align:center">${_t('If you already have what comes out, you get half its price in coins.')}</p><div class="odds">${oddsTxt(t)}</div>
  ${t=='g'||t=='d'?`<p class="muted" style="text-align:center">${_t('Diamond guaranteed in')} ${PITY-Math.min(PITY-1,S.pity||0)} ${_t('gold or diamond chests')}</p>`:''}
  <div class="row">${n?`<button class="go" data-a="chop" data-v="${t}">${_t('Open')} · ${_t('you have')} ${n}</button>`:''}<button class="${n?'alt':'go'}" data-a="chbuy" data-v="${t}"${can?'':' disabled'}>${_t('Buy and open')} · 🪙 ${CH[t].p}</button></div>
  <div class="row"><button class="alt" data-a="xclose">${_t('Close')}</button></div>`)}
function chestSvg(t,f={}){const P=(d,c,x='')=>`<path d="${d}" fill="${c}" ${x}/>`,C=(x,y,r,c,e='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" ${e}/>`,K='stroke="#2a1a22" stroke-width="3" stroke-linejoin="round"';
 const o={w:{z:.82,band:'#6b7690',bd:'#3d4256',lock:'#9aa3b8'},s:{z:.92,b:'#b9c3d4',d:'#8590a6',band:'#eef2f8',bd:'#6b7690',lock:'#eef2f8',corner:1,gem:[[0,-36,'#4da3f0',6]]},g:{z:1.02,b:'#f2b92c',d:'#c68a12',band:'#ffe9a0',bd:'#a8680a',lock:'#fff3c4',corner:1,crown:1,glow:1,gem:[[0,-36,'#e2476f',7],[-30,-2,'#62d8c8',4],[30,-2,'#62d8c8',4]]},d:{z:1.1,b:'#8fd8f0',d:'#4a9cc0',band:'#e6fbff',bd:'#2f6f92',lock:'#e6fbff',corner:1,crown:1,glow:1,gem:[[0,-36,'#3fd0ff',8],[-30,-2,'#ffffff',5],[30,-2,'#ffffff',5]]}}[t],b=o.b||'#a7683d',d=o.d||'#7a4524',gem=([x,y,c,r])=>P(`M${x} ${y-r}L${x+r} ${y}L${x} ${y+r}L${x-r} ${y}z`,c,'stroke="#2a1a22" stroke-width="2"');
 const rays=(c,op)=>`<g opacity="${op}">${[...Array(12)].map((_,i)=>{const a=i*30,r=x=>x*Math.PI/180;return`<path d="M0-14L${(Math.cos(r(a))*120).toFixed(0)} ${(Math.sin(r(a))*120-14).toFixed(0)}L${(Math.cos(r(a+13))*120).toFixed(0)} ${(Math.sin(r(a+13))*120-14).toFixed(0)}z" fill="${c}"/>`}).join('')}</g>`;
 let s=f.ray?rays(f.ray,.55):o.glow?rays(t=='d'?'#d6f6ff':'#fff6c8',.5):'';s+=`<g transform="scale(${o.z})"><ellipse cy="26" rx="50" ry="8" fill="#0005"/>`;
 // body
 s+=P('M-44-14H44V20Q44 26 38 26H-38Q-44 26-44 20z',b,K)+P('M-44-3H44M-44 9H44','none',`stroke="${d}" stroke-width="2.5"`)+P('M-46-14H46V-8H-46z',o.band,K);
 for(const x of[-30,30]){s+=P(`M${x-6}-14V26H${x+6}V-14z`,o.band,K);for(const y of[2,16])s+=C(x,y,2,o.bd)}
 if(o.corner)for(const sx of[-1,1])s+=P(`M${sx*44} 14V26H${sx*30}Q${sx*42} 24 ${sx*44} 14z`,o.band,K);
 s+=P('M-10-20H10V2Q10 8 0 10Q-10 8-10 2z',o.lock,K)+C(0,-10,4,'#2a1a22')+P('M-1.5-10h3v8h-3z','#2a1a22');(o.gem||[]).filter(g=>g[1]>-20).forEach(g=>s+=gem(g));
 if(f.glow&&!f.open)s+=P('M-46-16H46V-12H-46z',f.glow,'opacity=".95"');
 // lid
 let l=P('M-46-14Q-46-50 0-50Q46-50 46-14z',b,K)+P('M-44-26H44M-40-38H40','none',`stroke="${d}" stroke-width="2.5"`);
 for(const x of[-30,30]){l+=P(`M${x-6}-49V-14H${x+6}V-49z`,o.band,K);for(const y of[-34,-20])l+=C(x,y,2,o.bd)}
 (o.gem||[]).filter(g=>g[1]<=-20).forEach(g=>l+=gem(g));if(o.crown)l+=`<g transform="translate(0 -52)">${P('M-16 0L-18-18-8-8 0-22 8-8 18-18 16 0z','#ffd34d',K)}${C(0,-22,2.5,'#e2476f')}</g>`;
 s+=f.open?`<ellipse cy="-16" rx="40" ry="7" fill="${f.glow||'#fff6c8'}"/><g transform="translate(0 -30) rotate(-8 0 -14) translate(0 -14) scale(1 .7) translate(0 14)">${l}</g>`:l;
 return`<svg viewBox="-80 -100 160 135" aria-hidden="true">${s}</g></svg>`}
// Opening: the glow climbs the rarities (bronze, silver, gold…) and stops on the one that came out, then the lid pops
const RCOL={br:'#d39462',sl:'#e6ecf6',go:'#ffd34d',di:'#8af0ff',my:'#ff7a7a'};
function chestGo(t,buy){if(buy){if((S.co||0)<CH[t].p)return;S.co-=CH[t].p}else{if(!(chs()[t]>0))return;S.ch[t]--}
 const c0=S.co||0,r=roll(t);coHold=(S.co||0)-c0;S.chO=(S.chO||0)+1;noUndo();save();draw();if($('shp').open)shopDraw(1);const x=r.x,fin=x?x.t:r.tier||'br',L=['br','sl','go','di','my'].slice(0,['br','sl','go','di','my'].indexOf(fin)+1);
 const show=()=>{coHold=0;coDraw();xOpen(`<div class="buy ${rC(fin)} pop"><span class="rk">${x?RAR[x.t]+(r.dup?' · '+_t('Repeated'):''):_t('Coins')}</span>${x?artOf(x):chestSvg(t,{open:1,glow:RCOL[fin]})}</div>
  <h2 class="mkh">${x?esc(nameOf(x)):'+'+r.n+' 🪙'}</h2>${r.dup&&x?`<p class="muted" style="text-align:center">${_t('You already had it: you get half its price.')} +${r.n} 🪙</p>`:''}<p class="muted" style="text-align:center">${x&&!r.dup?(x.k=='deco'?_t('You will find it in Decorate.'):_t('Put it on in your wardrobe, in Character.'))+(r.bonus?` +${r.bonus} 🪙`:''):!x&&r.dup?_t('You had everything of this rarity, so you get half its price.'):''}</p>
  <div class="row">${chs()[t]>0?`<button class="go" data-a="chop" data-v="${t}">${_t('Open another')}</button>`:''}<button class="alt" data-a="xclose">${_t('Close')}</button></div>`);seaCheck();draw();if($('shp').open)shopDraw(1)};
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return show();
 xOpen(`<div class="chv cha"><div id="chst"></div><p class="chl" id="chl"></p></div><h2 class="mkh">${_t('Opening…')}</h2>`);
 const st=(k,last)=>{const e=$('chst');if(!e)return;e.parentNode.className=`chv cha ${rC(k)}${last?' fin':''}`;e.innerHTML=chestSvg(t,{ray:RCOL[k],glow:RCOL[k]});$('chl').textContent=RAR[k]+(last?'!':'…')};
 L.forEach((k,i)=>setTimeout(()=>st(k,i==L.length-1),i*480));
 const end=L.length*480+420;setTimeout(()=>{const e=$('chst');if(e){e.parentNode.classList.add('op');$('chl').textContent=RAR[fin]}if(e)e.innerHTML=chestSvg(t,{open:1,ray:RCOL[fin],glow:RCOL[fin]})+(x?`<div class="chi">${artOf(x)}</div>`:'<div class="chi c">🪙</div>')},end);
 setTimeout(show,end+900)}
// The chests in the shop: each with what can come out of it, how many you have, and buy (asks first) or open
chestSec=()=>`<p class="muted">${_t('If you already have what comes out, you get half its price in coins.')}</p><div class="schl">${CHS.map(t=>{const n=chs()[t]||0,can=(S.co||0)>=CH[t].p;return`<div class="schc" data-t="${CH[t].c}"><div class="schi">${chestSvg(t)}${n?`<i class="schn" aria-label="${_t('You have')} ${n}">${n}</i>`:''}</div>
 <div class="scht"><b>${CH[t].n}</b><div class="odds">${oddsTxt(t)}</div>${t=='g'||t=='d'?`<small>${_t('Diamond guaranteed in')} ${PITY-Math.min(PITY-1,S.pity||0)} ${_t('gold or diamond chests')}</small>`:''}
 <div class="row">${n?`<button class="go" data-a="chop" data-v="${t}">${_t('Open')}</button>`:''}<button class="${n?'alt':'go'}" data-a="chask" data-v="${t}"${can?'':' disabled'}>${_t('Buy')} · 🪙 ${CH[t].p}</button></div></div></div>`}).join('')}</div>`;
A.chask=t=>{if(!CH[t])return;ask(_t('Buy {n}?').replace('{n}',CH[t].n),()=>chestGo(t,1),`<div class="chv ${rC(CH[t].c)}">${chestSvg(t)}</div><p style="text-align:center">${_t('It costs')} <b>🪙 ${CH[t].p}</b>. ${_t('It opens straight away.')}</p>`,1)};

// --- Winter season, until 31 January: season missions give stars, stars climb the snow path (18 steps, 3 stars each).
// Some skins are only earned here; the Tió comes on the night of 24 December ---
const since=d=>d>=SEA.from;
const SM=[['q10',_t('Complete 10 tasks'),3,()=>Object.entries(S.dh||{}).filter(([d])=>since(d)).reduce((a,[,l])=>a+l.length,0),10],
 ['q30',_t('Complete 30 tasks'),5,()=>Object.entries(S.dh||{}).filter(([d])=>since(d)).reduce((a,[,l])=>a+l.length,0),30],
 ['boss',_t('Reach a goal'),3,()=>S.g.filter(g=>g.done&&since(g.done)).length,1],
 ['dm5',_t('Do all the daily challenges on 5 days'),3,()=>(S.dmA||[]).filter(since).length,5],
 ['str7',_t('Do something on 7 days'),3,()=>nDays(SEA.from),7],
 ['lvl',_t('Go up a level'),3,()=>level(S.xp)-(S.sl||level(S.xp)),1],
 ['chest',_t('Open a chest'),2,()=>S.chO||0,1],
 ['buy',_t('Buy something Christmassy'),2,()=>ITEMS.filter(x=>x.s&&own().i[x.id]).length,1],
 ['wear',_t('Wear something Christmassy'),2,()=>+!!(S.ws?.sk&&IT[`sk:${S.ws.sk}:${S.ws.v|0}`]?.s||S.pet?.sk||['santa','elf'].includes(S.self?.t)||S.self?.w=='jumper'),1],
 ['tree',_t('Put something Christmassy in your town'),2,()=>+/[XYJZ]/.test(S.map||''),1]];
const STEP=3,TRACK=[['c',20],['ch','w'],['c',30],['i','pa:scarf'],['i','sk:snowman:1'],['c',50],['ch','s'],['i','d:Y'],['c',60],['i','sk:rudolf:2'],['ch','w'],['i','h:elf'],['ch','s'],['c',100],['i','sk:elf:2','g'],['i','pa:icecrown'],['i','c:aurora'],['i','b:icecastle']];
const seaN=()=>(S.sc||[]).length,stars=()=>S.ss||0,seaCan=()=>stars()>=(seaN()+1)*STEP&&seaN()<TRACK.length;
function grant(id){const x=IT[id];if(!x)return'';if(has(id)){coin(price(x));return`+${price(x)} 🪙`}if(x.k=='pet')own().p[x.pet]=['flat'];else own().i[id]=plus(0);return nameOf(x)}
function seaCheck(){if(!inSea())return;let msg=[];S.sl??=level(S.xp);S.sm??={};if(tioStar())msg.push(`🪵 ${_t('The Tió')} · +${TIOS} ⭐`);
 S.smU??={};for(const[k,n,st,f,goal]of SM)if(!S.sm[k]&&!S.smU[k]&&f()>=goal){S.smU[k]=1;msg.push(`❄️ ${n} · ${_t('Collect it in Tasks')}`)}
 if(SM.every(m=>S.sm[m[0]])&&!has('sk:santa:2')){grant('sk:santa:2');msg.push('🎁 '+_t('Mother Christmas is yours!'))}
 if(nDays()>=30&&!has('sk:gnome:2')){grant('sk:gnome:2');msg.push('🎁 '+_t('Nordic gnome is yours!'))}
 {const n=nDays();if(n&&n%7==0&&(S.chN||0)<n&&S.log.includes(plus(0))){S.chN=n;chs().w++;msg.push('🧰 '+_t('A wooden chest: 7 more days with something done'))}}
 if(msg.length){save();flash(msg.at(-1))}}
function stepGo(i){const[k,v,ex]=TRACK[i];let t='';if(k=='c')t=`+${coin(v)} 🪙`;else if(k=='ch'){chs()[v]++;t=CH[v].n}else t=grant(v);if(ex)chs()[ex]++;return t}
const rw=([k,v,ex])=>k=='c'?`<b class="rc">🪙<br>${v}</b>`:k=='ch'?chestSvg(v):SURP.has(v)&&!has(v)?`<span class="sil">${artOf(IT[v])}</span>`:artOf(IT[v]);
// The snow path: every step from the bottom to the ice castle at the top, with you beside the one that comes next
const SNX=[86,214,300,206,86,158,286,196],SNH=112,snP=i=>[SNX[i%8],150+(TRACK.length-1-i)*SNH+170];
const snName=([k,v])=>k=='c'?v+' 🪙':k=='ch'?CH[v].n:SURP.has(v)&&!has(v)?_t('Surprise'):nameOf(IT[v]);
function snowPath(s,got,nx){const N=TRACK.length,H=snP(0)[1]+130,L=TRACK.map((_,i)=>snP(i)),pc=([x,y])=>`left:${(x/3.75).toFixed(2)}%;top:${(y/H*100).toFixed(2)}%`;
 let d=`M${L[0]}`;for(let i=1;i<N;i++){const[a,b]=L[i-1],[x,y]=L[i],m=(b+y)/2;d+=`C${a} ${m} ${x} ${m} ${x} ${y}`}
 const pine=(x,y,k)=>`<g transform="translate(${x} ${y})scale(${k})"><ellipse cx="6" cy="9" rx="20" ry="5" fill="#0b1636" opacity=".22"/><rect x="-4" y="0" width="8" height="10" fill="#6b4a36"/><path d="M0-34L20 2H-20z" fill="#2f7a63"/><path d="M0-52L15-18H-15z" fill="#3a9176"/><path d="M0-52L7-36Q0-32-7-36z" fill="#fff"/><path d="M-13-12Q-6-7 0-12T13-12L9-20H-9z" fill="#fff" opacity=".85"/></g>`,
  hill=(y,o,f)=>`<path d="M0 ${y+30}Q${f?90:250} ${y-36} ${f?210:150} ${y+14}T375 ${y-8}V${H}H0z" fill="#fff" opacity="${o}"/>`,
  trees=L.map(([x,y],i)=>i%2?pine(x>187?34+i*7%30:330-i*5%26,y+(i*13%30)-8,.72+(i%3)*.16):pine(x>187?70:308,y-46,.6+(i%4)*.12)).join(''),
  flakes=[...Array(46)].map((_,i)=>`<circle cx="${(i*83+17)%375}" cy="${(i*197+40)%(H-60)}" r="${1.4+i%3*.7}" fill="#fff" opacity="${.35+i%4*.12}"/>`).join('');
 const hills=[...Array(Math.ceil(H/330))].map((_,i)=>hill(300+i*330,.05+.04*i,i%2)).join(''),me=nx<N?L[nx]:[L[N-1][0],L[N-1][1]],side=me[0]>187?-1:1;
 return`<div class="snw" style="aspect-ratio:375/${H}"><svg class="bg" viewBox="0 0 375 ${H}" aria-hidden="true"><defs><linearGradient id="snA" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#62e6b0" stop-opacity="0"/><stop offset=".5" stop-color="#62e6b0" stop-opacity=".5"/><stop offset="1" stop-color="#9b7bff" stop-opacity="0"/></linearGradient></defs>${flakes}<path d="M-10 70Q90 10 190 66T390 40V120Q290 150 190 116T-10 150z" fill="url(#snA)"/><path d="M-10 130Q110 90 210 130T390 110V160Q270 190 190 166T-10 196z" fill="url(#snA)" opacity=".6"/>${hills}<path d="${d}" fill="none" stroke="#0b1636" stroke-width="38" stroke-linecap="round" opacity=".13" transform="translate(0 6)"/><path d="${d}" fill="none" stroke="#fff" stroke-width="32" stroke-linecap="round" opacity=".6"/><path d="${d}" fill="none" stroke="#7f9fd4" stroke-width="4" stroke-dasharray="1 14" stroke-linecap="round"/>${trees}</svg>
 ${[['Y',12,1.5],['X',88,4.4],['P',90,8.5],['J',10,6.4],['Y',88,12.4],['X',9,10.5],['P',12,14.5]].map(([k,x,i])=>`<i class="sci" style="left:${x}%;top:${((snP(0)[1]-i*SNH)/H*100).toFixed(2)}%">${Worlds.icon(S.ui,k).replace(/<rect[^>]*rx="12"[^>]*\/>/,'').replace('<svg ',`<svg style="${Worlds.vars(wxLook(),true)}" `)}</i>`).join('')}
 ${TRACK.map((r,i)=>{const need=(i+1)*STEP,ok=got.includes(i),can=!ok&&s>=need&&i==nx;return`<button type="button" class="snn${ok?' ok':can?' can':i==nx?' now':''}${i==N-1?' end':''}" style="${pc(L[i])}" data-a="snst" data-v="${i}" aria-label="${i+1}: ${esc(snName(r))}, ${ok?_t('collected'):need+' ⭐'}"><span class="rw">${rw(r)}</span><small>${ok?i+1:can?_t('Collect!'):'⭐ '+need}</small></button>`}).join('')}
 <div class="snm" style="${pc([me[0]+side*78,me[1]+6])}">${People.svg(selfO(1,{p:'wave',m:'happy'}))}</div></div>`}
// How to get to the end of the path: the stars you have, and where the rest come from
function seaHow(s){const N=TRACK.length*STEP,m=dmDay(),n=m.ids.filter(i=>m.done[i]).length,L=SM.filter(x=>!S.sm?.[x[0]]),g=S.tc?.g,row=(ok,i,t,d,b,go)=>`<li class="${ok?'ok':''}"><i>${ok?'✓':i}</i><span>${go?`<button type="button" data-a="${go}">${t} ›</button>`:t}<small>${d}</small></span><b>${b}</b></li>`;
 return`<div class="dmc seaw"><div class="dmh"><b>⭐ ${Math.min(s,N)} ${_t('of')} ${N}</b><span>${s<N?_t('{n} ⭐ to go').replace('{n}',N-s):_t('You have them all!')}</span></div><div class="bar"><i style="width:${Math.min(100,s/N*100)}%"></i></div>
  <ul class="sml">${row(n==m.ids.length,'☀️',_t('The five challenges of the day'),n==m.ids.length?_t('Done today. Tomorrow, five more'):_t('Today: {n} of {m}').replace('{n}',n).replace('{m}',m.ids.length),`+1 ⭐ ${_t('a day')}`,'dmgo')}${g||plus(0)<='2026-12-25'?row(g,'🪵',_t('The Tió'),g?_t('It has left you its presents'):_t('Hit it on 24 or 25 December'),`+${TIOS} ⭐`,tioOn()?'tio':''):''}${row(!L.length,'❄️',_t('Season challenges'),`${SM.length-L.length} ${_t('of')} ${SM.length}`,L.length?`+${L.reduce((a,x)=>a+x[2],0)} ⭐`:'')}</ul></div>`}
// The season, full screen, in two tabs: its missions and the snow path
function seaOpen(keep){const top=$('xd').scrollTop;seaCheck();const s=stars(),got=S.sc||[],nx=got.length,left=Math.max(0,Math.ceil((toD(SEA.to)-toD(plus(0)))/864e5)+1),t=S.seaT=='p'?'p':'m';
 xOpen(`<div class="stk"><div class="seah"><b>❄️ ${SEA.n}</b><span>${left} ${_t('days left')}${t=='p'?` · ⭐ ${s} ${_t('of')} ${TRACK.length*STEP}`:''}</span><button type="button" class="shut" data-a="xclose" aria-label="${_t('Close')}">${I('x')}</button></div>
  <div class="seg2 ftb" role="tablist">${[['m',_t('Challenges|season')],['p',_t('Snow path')]].map(([k,n])=>`<button type="button" role="tab" data-a="seat" data-v="${k}" aria-selected="${t==k}">${n}</button>`).join('')}</div></div>
  ${t=='p'?snowPath(s,got,nx)
  :`${seaHow(s)}<div class="sh"><b>${_t('Season challenges')}</b><span class="cnt">${SM.filter(m=>S.sm?.[m[0]]).length} ${_t('of')} ${SM.length}</span></div>
  ${smList()}
  <p class="muted">${_t('Complete all of them and Mother Christmas is yours.')}</p>`}
  ${t=='p'?'':`<div class="row"><button class="alt" data-a="shop" data-v="0">${_t('Christmas shop')}</button></div>`}`);
 $('xd').classList.add('coll','full');$('xd').classList.toggle('snow',t=='p');if(t=='p'){if(keep)$('xd').scrollTop=top;else($('xd').querySelector('.snn.can,.snn.now')||$('xd').querySelector('.snn.end'))?.scrollIntoView({block:'center'})}}
A.seat=v=>{S.seaT=v;save();seaOpen()};
// The big tree of the town takes you to the snow path
A.snowgo=()=>{S.seaT='p';A.season()};A.dmgo=()=>{$('xd').close();A.qv('app')};
A.snst=v=>{const i=+v,n=seaN(),r=TRACK[i],need=(i+1)*STEP;if(i==n&&stars()>=need)return A.step(v);toast((S.sc||[]).includes(i)?`✓ ${snName(r)}`:`${snName(r)} · ${stars()>=need?_t('first collect the one before'):_t('{n} ⭐ to go').replace('{n}',need-stars())}`)};
function smList(){return`<ul class="sml">${SM.map(([k,n,st,f,g])=>{const v=Math.min(f(),g),d=S.sm?.[k];return`<li class="${d?'ok':''}"><i>${d?'✓':''}</i><span>${n}${g>1?` <small>${v}/${g}</small>`:''}</span>${S.smU?.[k]?`<button class="go clm" data-a="smclaim" data-v="${k}">${_t('Collect')} +${st} ⭐</button>`:`<b>+${st} ⭐</b>`}</li>`}).join('')}</ul>`}
function smBox(){seaCheck();return`<div class="dmc smb"><div class="dmh"><b>❄️ ${_t('Season challenges')}</b><span>${SM.filter(m=>S.sm?.[m[0]]).length}/${SM.length}</span></div>${smList()}<p class="muted">${_t('Each one gives ⭐ stars to climb the snow path.')}</p><div class="row"><button class="go" data-a="season">${_t('Go to the season')}</button></div></div>`}
// The season is over: what you had earned and not collected comes to you by itself, once
let seaT=0;function seaEnd(){clearTimeout(seaT);if(S.seE==SEA.to||visit||!S.tu||plus(0)<=SEA.to)return;if($('spl')||document.hidden||document.querySelector('dialog[open]')){seaT=setTimeout(seaEnd,900);return}
 const L=[];for(const m of SM)if(S.smU?.[m[0]]){delete S.smU[m[0]];(S.sm??={})[m[0]]=1;S.ss=(S.ss||0)+m[2]}
 if(SM.every(m=>S.sm?.[m[0]])&&!has('sk:santa:2')){L.push([artOf(IT['sk:santa:2']),grant('sk:santa:2')])}
 for(let i=seaN();i<TRACK.length&&stars()>=(i+1)*STEP;i++){const r=TRACK[i],a=r[0]=='c'?'<i>🪙</i>':r[0]=='ch'?chestSvg(r[1]):artOf(IT[r[1]]);L.push([a,stepGo(i)]);(S.sc??=[]).push(i)}
 S.seE=SEA.to;save();if(!L.length)return;draw();
 xOpen(`<h2 class="mkh">❄️ ${_t('The winter season is over')}</h2><p class="muted">${_t('You had earned this and had not collected it yet. It is yours:')}</p><div class="sed">${L.map(([a,n])=>`<div>${a}<b>${n}</b></div>`).join('')}</div><div class="xb"><button class="go" data-a="xclose">${_t('Great!')}</button></div>`)}
// Round season button on the map, with a ring that fills as you climb the path
function seaBtn(){let b=$('seab');if(!inSea()){b?.remove();seaEnd();return}seaCheck();if(!b){b=document.createElement('button');b.id='seab';b.className='seab';b.dataset.a='season';($('bel')||$('coh')).before(b)}
 const p=seaN()/TRACK.length*100,can=seaCan();b.setAttribute('aria-label',SEA.n+', '+seaN()+' '+_t('of')+' '+TRACK.length);
 b.style.setProperty('--p',p+'%');b.innerHTML=`<span>🎄</span>${can?'<i>!</i>':''}`}
// The Tió: only on 24 December. Tap it with the stick until it leaves you presents
// The Tió lives by your home from 22 to 25 December. On 22 and 23 you look after it (4 things a day, 2 hearts each, so one day
// is enough to fill the 8); on 24 and 25 you hit it 5 times and it leaves presents, better ones the more hearts it has. S.tc: d day, c cares of that day, h hearts, k hits, g presents given
const tioOn=()=>{const d=plus(0);return !visit&&d>='2026-12-22'&&d<='2026-12-25'&&!S.tc?.g},tioHit=()=>plus(0)>='2026-12-24',tioDay=()=>S.tc?.d==plus(0)?S.tc.c:[],tioH=()=>S.tc?.h||0;
// Ten stars for the snow path, once (S.tc.s). Whoever hit it with an older version gets them on opening the app
const TIOS=10,tioStar=()=>{const t=S.tc;if(!t?.g||t.s||!inSea())return 0;t.s=TIOS;S.ss=(S.ss||0)+TIOS;return TIOS};
const TIOC4=[['or','🍊',_t('Tangerine'),_t('Yum, a tangerine!')],['co','🍪',_t('Biscuits'),_t('Crunchy biscuits!')],['mi','🥛',_t('Milk'),_t('Warm milk, delicious!')],['bl','🧣',_t('Cover it'),_t('So warm! Thank you.')]];
const tioSvg=()=>`<svg viewBox="-40 -46 80 52">${Skins.draw('tio',0,{nb:!tioHit()&&!tioDay().includes('bl')})}</svg>`;
const tioSay=()=>tioHit()?'🎁 '+_t('Today is the day!'):tioDay().length==4?'💤 '+_t('How cosy!'):tioDay().length==3&&!tioDay().includes('bl')?'🥶 '+_t('I am cold'):'🍪 '+_t('I am hungry');
const TIOG=[[0,50,''],[3,50,'w'],[6,100,'s'],[8,0,'g']],tioHp=()=>`<div class="thp" role="img" aria-label="${tioH()} ${_t('of')} 8">${[...Array(8)].map((_,i)=>`<span class="${i<tioH()?'':'n'}">❤️</span>`).join('')}</div>`;
const tioSc=(say,fx='')=>`<div class="tsc">${[[12,14],[80,10],[66,30],[24,38],[90,42],[45,8]].map(([x,y])=>`<em style="left:${x}%;top:${y}%">✦</em>`).join('')}<b>${say}</b><button type="button" class="tbg" data-a="${tioHit()?'tioh':'tiop'}" aria-label="${_t('The Tió de Nadal')}">${tioSvg()}</button>${fx}</div>`;
const STICK='<svg class="tstick" viewBox="0 0 70 70" aria-hidden="true"><path d="M8 62L58 10" stroke="#7a4a2a" stroke-width="9" stroke-linecap="round"/><path d="M10 60L56 12" stroke="#b07a48" stroke-width="3" stroke-linecap="round"/></svg>';
const tioRow=([n,c,b],on)=>`<div class="tgf ${on?'on':''}"><span>${n?n+' ❤️ '+_t('or more|hearts'):_t('Always')}</span><b>${n?'':'🪵 '+_t('Tió skin')+' '}${c?`+${c}\u00a0🪙`:''}${n||!inSea()?'':` +${TIOS}\u00a0⭐`}${b?(c?' + ':'')+CH[b].n:''}</b></div>`;
function tioOpen(say,fx){const c=tioDay(),k=S.tc?.k||0;
 xOpen(`<h2 class="mkh">🪵 ${tioHit()?_t('Today is the day!'):_t('The Tió de Nadal')}</h2>${tioSc(say||tioSay(),fx||(tioHit()?STICK:''))}${tioHp()}`+(tioHit()?`<div class="dmc"><div class="bar"><i style="width:${k*20}%"></i></div></div><p class="muted" style="text-align:center">${_t('Hit {n} of 5').replace('{n}',k)}</p><div class="xb"><button class="go" data-a="tioh">${_t('Hit it!')}</button><button class="alt" data-a="xclose">${_t('Close')}</button></div>`
 :`<div class="tfd">${TIOC4.map(([i,e,n])=>`<button type="button" data-a="tioc" data-v="${i}" ${c.includes(i)?'disabled':''}><i>${e}</i>${c.includes(i)?'✓ '+_t('Today'):n}</button>`).join('')}</div><p class="muted" style="text-align:center">${c.length==4?(plus(0)<'2026-12-23'?_t('Come back tomorrow to look after it again.')+' ':'')+_t('From the 24th you can hit it.'):_t('Each thing gives 2 hearts. The more hearts, the better the presents on the 24th.')}</p><h3>🎁 ${_t('Presents')}</h3>${TIOG.map(g=>tioRow(g,tioH()>=g[0])).join('')}<div class="xb"><button class="alt" data-a="xclose">${_t('Close')}</button></div>`))}

Object.assign(A,{week(){weekOpen()},wkget(){if(!wkDue())return;S.wk=wkLast();const c=coin(WKC);save();$('xd').close();draw();if(c)flash(`+${c} 🪙 · ${_t('Have a good week!')}`)},
 foc(v){const i=v.lastIndexOf(':'),id=v.slice(0,i),m=+v.slice(i+1),go=()=>{foc={id,m,end:Date.now()+m*6e4};focSave();$('xd').close();focOpen()},o=focQ();if(o&&o.id!=id&&!isDone(o)&&!foc.f)ask(_t('Change the timer?'),go,`<p class="muted">${_t('It is running with «{t}».').replace('{t}',esc(o.t))}</p>`,1);else go()},
 focgo(){if($('xd').open)$('xd').close();focOpen()},focx(){$('foc').close()},focp(){if(!foc||foc.f)return;if(foc.end){foc.left=focLeft();foc.end=0;focWake(0)}else{foc.end=Date.now()+foc.left;foc.left=0}focSave();focOpen()},
 foce(){if(!foc)return;foc.left=focLeft();foc.end=0;foc.f=2;focSave();focWake(0);focOpen()},focm(){foc={id:foc.id,m:15,end:Date.now()+15*6e4};focSave();focOpen()},focn(){focEnd()},focd(){const q=focQ();focEnd();if(q&&!isDone(q))A.done(q.id)},
 season(){inSea()?seaOpen():toast(_t('The winter season is over'))},step(v){const i=+v;if(i!=seaN()||stars()<(i+1)*STEP)return;const t=stepGo(i);(S.sc??=[]).push(i);save();flash('❄️ '+_t('Step')+' '+(i+1)+': '+t);seaOpen(1);draw()},
 chest(v){chestOpen(v)},chop(v){chestGo(v)},chbuy(v){chestGo(v,1)},
 tio(){if(tioOn())tioOpen()},tiop(){tioOpen('❤️','<i class="tfx">❤️</i>')},
 tioc(v){if(!tioOn()||tioHit())return;const t=S.tc??={d:'',c:[],h:0},x=TIOC4.find(x=>x[0]==v);if(t.d!=plus(0)){t.d=plus(0);t.c=[]}if(!x||t.c.includes(v))return;t.c.push(v);t.h=Math.min(8,t.h+2);save();sync();draw();tioOpen(x[3],`<i class="tfx">${x[1]}</i>`)},
 tioh(){if(!tioOn()||!tioHit())return;const t=S.tc??={d:'',c:[],h:0};t.k=(t.k||0)+1;if(t.k<5){save();tioOpen(['Caga, tió!','Pam!','Pam, pam!','Una més!'][t.k-1],STICK.replace('tstick','tstick go'));$('xd').querySelector('.tsc').classList.add('hit');return}
  noUndo();t.g=1;tioStar();grant('sk:tio:0');const got=TIOG.filter(g=>t.h>=g[0]);got.forEach(([,c,b])=>{if(c)coin(c);if(b)chs()[b]++});save();sync();draw();
  xOpen(`<h2 class="mkh">🎁 ${_t('The Tió left you presents!')}</h2>${tioSc('🎁','<i class="tfx">🎁</i>')}${tioHp()}${got.map(g=>tioRow(g,1)).join('')}${got.length>1?`<p class="muted">${_t('Your chests are waiting in the shop.')}</p>`:''}<div class="xb">${got.length>1?`<button class="go" data-a="chest" data-v="${got.at(-1)[2]}">${_t('Open a chest')}</button>`:''}<button class="${got.length>1?'alt':'go'}" data-a="xclose">${_t('Great!')}</button></div>`)}});
// --- News: a bell in the header with the number of unread news. Tapping one opens it or takes you there.
// The number and the notice on opening the app can be turned off in Settings ---
const NEWS=[{id:'tree1',d:'2026-12-23',i:'🎄',t:_t('The Tió and its big tree'),s:_t('They have a corner of their own near your home, and there is more room at the door. The tree opens the snow path, and hitting the Tió gives 10 ⭐. Also, completed lists can go back to pending.'),hot:1,go:()=>{A.tab('map');const c=crn();if(c!=null)look(...SL[c])}},
 {id:'art1',d:'2026-12-23',i:'🎨',t:_t('Pets and skins, better than ever'),s:_t('All redrawn: your hats show your hair, and you and your pet breathe, blink and waddle as you walk. And there is no limit any more on the coins you can keep.'),hot:1,go:()=>A.collo()},
 {id:'safe1',d:'2026-12-23',i:'🛟',t:_t('Your town, safer'),s:_t('Signing in on another device could leave you with a new town at level 1. It is fixed. If it happened to you, open Questby on the device where you had your town and it comes back.'),hot:1},
 {id:'v110',d:'2026-12-23',i:'🎁',t:_t('Version 1.1: better with friends'),s:_t('Share tasks, lists and goals, open your presents, stick notes and watch your town grow. Tap to see it all.'),hot:1,pg:()=>v11Open()},
 {id:'v105',d:'2026-12-22',i:'🪵',t:_t('Version 1.0.5: the Tió is here!'),s:_t('Look after it by your home and hit it on the 24th. Also: the new Wardrobe in Character, with everything you and your pet wear, how rare it is and outfits you can save. Tags to keep each building tidy, things marked as TODAY, your favourites in Tasks, lists in every building and comments in tasks. News, season and decorating are now in the ☰ button at the top.'),hot:1,go:()=>A.tio()},
 {id:'v104',d:'2026-12-19',i:'✨',t:_t('What is new in version 1.0.4'),s:_t('Create no longer opens the keyboard by itself, the back button asks before leaving, the create button works in every tab and the challenge form is tidier.'),hot:1},
 {id:'v11',d:'2026-12-18',i:'🛒',t:_t('Big update'),s:_t('Shopping list at the supermarket, 16 ready-made characters, photos and a diary, walk straight or teleport, and goals that look like their building.'),hot:1},
 {id:'xmas',d:'2026-12-17',i:'🎄',t:_t('Christmas is here!'),s:_t('Winter season, 16 skins, the Tió, chests and daily challenges. Tap to see it all.'),hot:1},
 {id:'shop',d:'2026-12-17',i:'🛍️',t:_t('The shop opens'),s:_t('Earn coins by playing and spend them on skins, pets and decorations.'),hot:1,go:()=>shopOpen()},
 {id:'wx',d:'2026-12-12',i:'🌦️',t:_t('Real weather'),s:_t('Write your city in Settings and the town rains or snows as it does outside.'),go:()=>A.wxset()},
 {id:'cal',d:'2026-12-12',i:'📅',t:_t('Calendar'),s:_t('In Character: the days you did something and birthdays.'),go:()=>{hT='h';A.tab('hero')}},
 {id:'pets',d:'2026-12-10',i:'🐾',t:_t('26 pets'),s:_t('Choose a companion in Character.'),go:()=>A.tab('hero')}];
const nwOn=()=>S.nw?.off!==1,unread=()=>NEWS.filter(n=>!S.nw?.r?.[n.id]),dmo=d=>{const[,m,dd]=d.split('-');return+dd+' '+_t(['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][m-1])};
function bell(){let b=$('bel');if(!b){b=document.createElement('button');b.id='bel';b.className='bel';b.dataset.a='news';$('coh').before(b)}const n=nwOn()?unread().length:0;
 b.setAttribute('aria-label',_t('News')+(n?', '+n+' '+_t('unread'):''));b.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="5" width="20" height="14" rx="3" fill="#fff6e0"/><path d="M3 6.6l9 6.6 9-6.6" fill="none" stroke="#e2476f" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/></svg>${n?`<i>${n}</i>`:''}`}
function newsOpen(){const u=unread().length;xOpen(`<div class="nwh"><b>✉️ ${_t('News')}</b>${u?`<span>${u} ${_t('unread')}</span>`:''}</div>
 <ul class="nwl">${NEWS.map(n=>`<li><button type="button" class="${S.nw?.r?.[n.id]?'':'new'}" data-a="nw" data-v="${n.id}"><i>${n.i}</i><span><b>${n.t}</b><small>${n.s}</small><em>${dmo(n.d)}</em></span></button></li>`).join('')}</ul>
 <div class="row">${u?`<button class="alt" data-a="nwall">${I('ok')}${_t('Mark all as read')}</button>`:''}<button class="alt" data-a="xclose">${_t('Close')}</button></div>`)}
// Version 1.1 on one page: your own house with everything it can have, and what is new. Only to read, like the Christmas one
function v11Open(){const box=(i,t,b)=>`<section class="nws"><h3>${i} ${t}</h3>${b}</section>`,p=t=>`<p>${t}</p>`;
 xOpen(`<div class="nwx n11"><div><small>${_t('VERSION')} 1.1</small><b>${_t('Better with friends')}</b><span>${dmo('2026-12-23')}</span></div><div class="hr">${gwPic('house',5)}</div></div>
 ${box('🤝',_t('Share with your friends'),p(_t('A task, a list or a goal, from its own page: as a team, or each their own and you see how the others are doing.')))}
 ${box('🔔',_t('Presents and notices'),`<div class="nwi">${giftSvg('v110')}${p(_t('What your friends do waits in Friends, under Notices. You open the presents there and, if you already had one, you get its coins.'))}</div>`)}
 ${box('🗒️',_t('Notes|post'),`<div class="nwi">${PSART}${p(_t('Stick them on people and buildings: their size, what they like, the door code. Only you see them.'))}</div>`)}
 ${box('🌷',_t('A town that grows'),`<div class="nwg">${[0,2,4].map(n=>gwPic('house',n)).join('')}</div>${p(_t('Every 5 tasks in a building bring something new: flowers, a letterbox, a garden, lights and a fountain. At night its windows light up.'))}`)}
 ${box('🎨',_t('Pets and skins, better than ever'),`<div class="nwg">${[{k:'pet',pet:'redpanda'},{k:'skin',sk:'santa',v:0},{k:'pet',pet:'dragon'}].map(artOf).join('')}</div>${p(_t('All redrawn: your hats show your hair, and you and your pet breathe, blink and waddle as you walk. And there is no limit any more on the coins you can keep.'))}`)}
 ${box('⚡',_t('Quicker'),p(_t('Write a task in one line, focus with a timer and see how your week went every Monday.')))}
 ${box('🧥',_t('Everything in its place'),p(_t('Character has tabs, Settings fit on one screen, the snow path is in sight from start to end and the shop shows better how rare each thing is.')))}
 ${box('💾',_t('Nothing gets lost'),p(_t('Play on several devices at once and your games join. Before every big change, a copy stays in Settings, under Backups.')))}
 <div class="row"><button class="go" data-a="xgo" data-v="tab:fr">${_t('Go to Friends')}</button><button class="alt" data-a="xclose">${_t('Close')}</button></div>`);$('xd').classList.add('coll')}
A.nwall=()=>{S.nw??={};S.nw.r??={};for(const n of NEWS)S.nw.r[n.id]=1;save();bell();newsOpen()};
// In the news everything is only to look at: the tiles there cannot be tapped
const still=h=>h.replace(/<button type="button"/g,'<div').replace(/<\/button>/g,'</div>').replace(/ data-[av]="[^"]*"/g,'');
function xmasOpen(){const sk=ITEMS.filter(x=>x.k=='skin'&&x.s),bs=sk.filter(x=>!EARN[x.id]),ern=ITEMS.filter(x=>EARN[x.id]),hero=['sk:elf:0','sk:santa:0','sk:snowman:1'].map(i=>artOf(IT[i])).join(''),dec=ITEMS.filter(x=>x.k=='deco'&&x.s);
 const box=(i,t,b)=>`<section class="nws"><h3>${i} ${t}</h3>${b}</section>`;
 xOpen(still(`<div class="nwx"><div><small>${SEA.n.toUpperCase()}</small><b>${_t('Christmas is here!')}</b><span>${_t('Until 31 January')}</span></div><div class="hr">${hero}</div></div>
 ${box('❄️',SEA.n,`<p>${_t('Do season and daily challenges to earn ⭐ stars. With them you climb the snow path: 18 steps with coins, decorations, chests and skins that cannot be bought.')}</p>
  <div class="nwd"><span><b>${dmo('2026-12-17')}</b>${_t('starts')}</span><span><b>${dmo('2026-12-24')}</b>${_t('Tió night')}</span><span><b>${dmo('2027-01-31')}</b>${_t('ends')}</span></div>
  <div class="sh"><b>${_t('Snow path')}</b><span class="cnt">${seaN()} ${_t('of')} ${TRACK.length}</span></div><div class="dmc"><div class="bar"><i style="width:${seaN()/TRACK.length*100}%"></i></div></div>`)}
 ${box('🎁',_t('Christmas skins')+' · '+sk.length+' '+_t('new'),`<p>${_t('Elf, snowman, gnome, Father Christmas and Rudolph, in 3 models each.')} ${bs.length} ${_t('in the shop')}, ${ern.length-SURP.size} ${_t('earned and')} ${SURP.size} ${_t('surprises')}.</p>
  <div class="g3">${['sk:elf:0','sk:snowman:0','sk:gnome:0'].map(i=>tile(IT[i])).join('')}</div><div class="sh"><b>${_t('You have')}</b>${cnt(sk)}</div>`)}
 ${box('🎁',_t('Event rewards'),`<div class="g3">${ern.map(x=>tile(x)).join('')}</div>`)}
 ${box('🪵',_t('The Tió · 22 to 25 December'),`<p>${_t('It waits by the big tree, near your home. On the 22nd and 23rd feed it and cover it with its blanket; on the 24th and 25th hit it with the stick: it gives 10 ⭐ for the snow path and, the more you look after it, the better the presents.')}</p>`)}
 ${box('☀️',_t('Daily challenges'),`<p>${_t('Every day 5 new ones: find the hidden animal, visit any building, pet your pet, open the gift of the day… +5 🪙 each, +15 and 1 ⭐ if you do all five.')}</p>`)}
 ${box('🧰',_t('Chests'),`<p>${_t('Earned every 7 days you do something and on the path, or bought. If something you have comes out, you get half its price.')}</p>${chestSec().replace(/^<div class="sh">.*?<\/div>/,'')}<p>${_t('After 15 gold or diamond chests without a diamond, the next one brings one for sure. Mythic things never come from chests: only from events and from what you do.')}</p>`)}
 ${box('🎄',_t('For your town'),`<p>${_t('A Christmas tree (if you place it, it opens the season), a snowman, presents and lights that shine at night.')}</p><div class="g3">${dec.map(x=>tile(x)).join('')}</div>`)}`)+
 `<div class="row"><button class="go" data-a="season">${_t('Go to the season')}</button><button class="alt" data-a="shop" data-v="0">${_t('Go to the shop')}</button><button class="alt" data-a="xclose">${_t('Close')}</button></div>`);$('xd').classList.add('coll')}
Object.assign(A,{news(){newsOpen()},nw(v){const n=NEWS.find(x=>x.id==v);if(!n)return;(S.nw??={}).r={...S.nw.r,[v]:1};save();bell();if(v=='xmas')return xmasOpen();if(n.pg)return n.pg();$('xd').close();n.go?.()}});
addEventListener('change',e=>{const t=e.target;if(t.id=='moon'||t.id=='moh'){S.mo={...morn(),[t.id=='moon'?'on':'h']:t.id=='moon'?(t.checked?1:0):t.value||'08:00'};save();if(typeof push=='function')push();draw();return}if(e.target.id!='nwon')return;S.nw={...S.nw,off:e.target.checked?0:1};save();bell()});
setTimeout(()=>{bell();const u=unread();if(nwOn()&&u.length&&S.tu)flash(u[0].t+(u.length>1?` ${_t('and {n} more').replace('{n}',u.length-1)}`:''))},1500);
// --- Dictation: a microphone in the quest title. What you say is written in the field, and the field already
// understands dates, times, places and lists. The browser does the listening (Chrome sends the sound to Google to do it) ---
{const SR=window.SpeechRecognition||window.webkitSpeechRecognition,ft=$('ft');
 if(SR&&ft){const b=document.createElement('button');b.type='button';b.className='mic';b.setAttribute('aria-label',_t('Say it'));b.innerHTML='🎤';ft.after(b);ft.parentNode.classList.add('hasmic');let rec=null;
  b.onclick=()=>{if(rec){rec.stop();return}rec=new SR();rec.lang=I18n.lang=='es'?'es-ES':'en-GB';rec.interimResults=true;rec.maxAlternatives=1;const was=ft.value;
   b.classList.add('on');if(!getL('sq-mic')){setL('sq-mic','1');toast(_t('Your browser listens and writes it. In Chrome the sound goes to Google to do it.'))}
   rec.onresult=e=>{const t=[...e.results].map(r=>r[0].transcript).join('');ft.value=(was?was+' ':'')+t;ft.dispatchEvent(new Event('input',{bubbles:true}))};
   rec.onerror=e=>{off();if(e.error=='not-allowed'||e.error=='service-not-allowed')toast(_t('The microphone is blocked. Allow it in the browser settings.'));else if(e.error!='aborted'&&e.error!='no-speech')toast(_t('Could not listen. Try again.'))};
   const off=()=>{clearTimeout(wd);try{rec?.abort()}catch{}rec=null;b.classList.remove('on')};rec.onstart=()=>clearTimeout(wd);const wd=setTimeout(off,6000);
   rec.onend=off;try{rec.start()}catch{off()}};
  navigator.permissions?.query({name:'microphone'}).then(p=>{const f=()=>{if(p.state=='denied'&&rec){rec.onend=null;try{rec.abort()}catch{}rec=null;b.classList.remove('on')}};p.onchange=f}).catch(()=>{})}}
// --- Morning summary: a reminder at the hour you choose with what you have that day ---
const morn=()=>({on:1,h:'08:00',...S.mo});
function dayPlan(d){const dw=toD(d).getDay(),q=S.q.filter(q=>{if(q.k=='daily')return wkly(q)?q.wd.includes(dw):!(d==plus(0)&&isDone(q));return!isDone(q)&&(q.k=='main'&&q.day==d||q.dl==d)}),g=S.g.filter(g=>!g.done&&g.dl==d);return{q,g}}
function mornTxt(d){const{q,g}=dayPlan(d),n=q.length,names=q.slice(0,3).map(x=>x.t).join(', ')+(n>3?'…':'');
 return n||g.length?[n?`${n} ${n==1?_t('task'):_t('tasks')}: ${names}`:'',...g.map(x=>`👾 ${x.t} · ${_t('deadline today')}`)].filter(Boolean).join(' · '):_t('A free day. Your five daily challenges are waiting.')}
// --- Friends: a code or an invite link to add each other, a summary you choose to share, cheers without free chat,
// gifts, visiting their town, and tasks and goals done together. Everything goes through Firestore and its
// rules (firestore.rules): your game stays private, friends only read what you share ---
const FR={f:[],pub:{},rin:[],lin:[],grp:[],gin:[],gf:[],ids:new Set(),busy:0,err:'',at:0,gnames:{}},frS=()=>S.fr??={vis:{lvl:1,att:1,med:1,lrn:1,str:1,bos:1,town:1,ph:0},mode:'none',allow:[],nick:{},out:[],ev:[],paid:{},seen:{},notif:1,tab:'nt',nt:[],ntAt:Date.now()};
const wkKey=()=>{const d=toD(plus(0));return plus(-((d.getDay()+6)%7))},COOP={x:1500,c:200,tick:3,tx:120,tc:40};
// Questby itself can send coins with a note. QB is not a user ID, so the rules let nobody else send a present in its name
const QB='questby',coOf=i=>+/^co:([1-9]\d{0,5})$/.exec(i)?.[1]||0;
const nick=u=>u==QB?'Questby':frS().nick[u]||FR.f.find(f=>f.u==u)?.n||FR.gnames[u]||'?';
const rnd=(n,a='ABCDEFGHJKLMNPQRSTUVWXYZ23456789')=>[...crypto.getRandomValues(new Uint32Array(n))].map(x=>a[x%a.length]).join('');
const myUid=()=>Cloud.user?.uid;
// Everything that comes from other players is cleaned before it is drawn: no characters that could break out of the
// HTML or the drawings, sizes kept small, and only known kinds of things together. The rules check it too
const clean=(v,d=0)=>d>8?null:typeof v=='string'?v.replace(/[<>"'`\\&]/g,'').slice(0,300):typeof v=='number'?(Number.isFinite(v)?v:0):typeof v=='boolean'?v
 :Array.isArray(v)?v.slice(0,3000).map(x=>clean(x,d+1)):v&&typeof v=='object'?Object.fromEntries(Object.entries(v).slice(0,3000).map(([k,x])=>[clean(k),clean(x,d+1)])):null;
const nm=(v,a,b,z)=>{v=Math.round(+v);return Number.isFinite(v)?Math.max(a,Math.min(b,v)):z};
const cleanG=g=>{g=clean(g);if(!GK[g.kind])return null;g.mem=(g.mem||[]).filter(u=>typeof u=='string');g.inv=(g.inv||[]).filter(u=>typeof u=='string');g.x=[20,40,80].includes(g.x)?g.x:40;
 if(g.kind=='wk')g.n=nm(g.n,1,14,3);if(g.kind.includes('boss')){g.max=nm(g.max,2,60,10);g.hp=nm(g.hp,0,g.max,g.max)}if(g.kind=='str')g.days=nm(g.days,3,60,7);return g};
// Rewards from things done together: their own weekly cap, apart from playing alone
function coopGive(x,c){const w=wkKey();if(S.cw?.w!=w)S.cw={w,x:0,c:0};x=Math.max(0,Math.min(x,COOP.x-S.cw.x));c=Math.max(0,Math.min(c,COOP.c-S.cw.c));S.cw.x+=x;S.xp+=x;c=coin(c);S.cw.c+=c;return{x,c}}
// What friends may see. Private quests and bosses never go in
function pubOf(){const s=frS(),v=s.vis;v.don??=1;const o={mode:s.mode,allow:s.mode=='some'?s.allow:[],at:Date.now()};
 if(v.lvl){o.lvl=level(S.xp);o.xp=S.xp;o.att=S.bars.map(b=>({n:barN(b),c:b.c||'',v:S.st[b.id]||0}))}
 if(v.med)o.med=S.ach.slice(-30);if(v.lrn)o.lrn=learned().filter(l=>!(l.g||l.q).pv).slice(0,20).map(l=>({t:l.t,d:l.d}));
 if(v.don)o.don=doneLast();
 if(v.bos)o.bos=S.g.filter(g=>g.type=='boss'&&!g.pv).slice(-12).map(g=>({t:g.t,d:g.done||'',o:bossO(g)}));
 if(v.town)o.town={b:Object.fromEntries(Object.entries(S.b).map(([i,{nt,...b}])=>[i,{...b,gw:gwOf(i)}])),map:S.map,be:S.be||null,brg:S.brg||null,pp:S.pp.map(p=>({id:p.id,n:p.n,o:p.o,b:p.b}))};
 if(JT.ok&&(v.has??=1))o.has=ITEMS.filter(x=>has(x.id)).map(x=>x.id).slice(0,400);
 if(S.wt)o.wt=Object.fromEntries(Object.entries(S.wt).filter(([u])=>FR.f.some(f=>f.u==u)).slice(0,200));
 o.ev=(s.ev||[]).filter(e=>e.k=='with'||v[{boss:'bos',lvl:'lvl',med:'med',str:'str'}[e.k]]).slice(-20);return JSON.parse(JSON.stringify(o))}
const myLook=()=>JSON.parse(JSON.stringify(S.ws||S.self||People.PRE[0].o));
async function frPub(){const{F,db,uid}=await Cloud.fs(),s=frS();
 if(!s.code){for(let i=0;i<5&&!s.code;i++){const c=`QB-${rnd(4)}-${rnd(2)}`;try{await F.setDoc(F.doc(db,'codes',c),{u:uid});s.code=c;save()}catch{}}}
 await F.setDoc(F.doc(db,'card',uid),{n:selfN().slice(0,40),look:myLook(),...(bdOk(S.bd)?{bd:{d:+S.bd.d,m:+S.bd.m}}:{})});await F.setDoc(F.doc(db,'pub',uid),pubOf())}
let frT=0;const frPubSoon=()=>{if(!linked()||visit)return;clearTimeout(frT);frT=setTimeout(()=>frPub().catch(()=>{}),3000)};
// Everything about friends, read again when the tab opens, when the app comes back and when something arrives (frLive)
let pubAt=0;const goNt=()=>{for(const d of document.querySelectorAll('dialog[open]'))d.close();frS().tab='nt';A.tab('fr')};
async function frLoad(quiet){if(!linked())return;if(FR.busy||visit){FR.again=1;return}FR.busy=1;FR.err='';if(!quiet)draw();const N=[];
 try{const{F,db,uid}=await Cloud.fs(),col=(...p)=>F.collection(db,...p),get=q=>F.getDocs(q).then(r=>r.docs),gq=k=>get(F.query(col('groups'),F.where(k,'array-contains',uid)));
  if(Date.now()-pubAt>6e4){await frPub();pubAt=Date.now()}
  const[fl,rin,lin,lok,gm,gi,gf,ch]=await Promise.all([get(col('friends',uid,'list')),get(col('req',uid,'in')),get(col('links',uid,'in')),get(col('links',uid,'ok')),gq('mem'),gq('inv'),get(col('gifts',uid,'in')),get(col('cheers',uid,'in'))]),ids=fl.map(d=>d.id);
  const[cards,pubs]=await Promise.all([Promise.all(ids.map(async u=>{try{return{...clean((await F.getDoc(F.doc(db,'card',u))).data()||{}),u}}catch{return{u,n:'?'}}})),Promise.all(ids.map(async u=>{try{const p=await F.getDoc(F.doc(db,'pub',u));return p.exists()?clean(p.data()):null}catch{return null}}))]);
  // While you visit a town nothing of yours can be saved: it is read again when you come back
  if(visit){FR.again=1;return}
  const s=frS(),now=Date.now(),when=t=>Math.min(now,+t||now),data=d=>({...clean(d.data()),id:d.id});FR.f=cards;ids.forEach((u,i)=>FR.pub[u]=pubs[i]);FR.ids=new Set([...rin,...lin,...gf,...ch].map(d=>d.id));
  FR.rin=rin.map(d=>({...clean(d.data()),u:d.id}));
  // Linked characters: requests to you, and friends who said yes to yours. A linked person wears your friend's look
  FR.lin=lin.map(d=>({...clean(d.data()),u:d.id})).filter(l=>ids.includes(l.u));
  {const ok=lok.map(d=>d.id);for(const p of S.pp){if(!p.lk)continue;
   if(ok.includes(p.lk)&&ids.includes(p.lk)){if(p.lks!='ok'){ntAdd({k:'lk',u:p.lk,n:nick(p.lk),t:p.n});N.push('🤝 '+nick(p.lk)+' '+_t('is now in your town'))}p.lks='ok';const f=FR.f.find(f=>f.u==p.lk);if(f?.look)p.lo=f.look}
   else if(p.lks=='ok'||!ids.includes(p.lk)){delete p.lk;delete p.lks;delete p.lo}}}
  // New: someone wants to be your friend, or someone became your friend (accepted your request or opened your link)
  for(const r of FR.rin)if(!(s.rseen||[]).includes(r.u))N.push('👋 '+(r.n||'?')+' '+_t('wants to be your friend'));
  for(const u of s.known?ids.filter(u=>!s.known.includes(u)):[]){ntAdd({k:'f',u,n:nick(u)});N.push('👋 '+nick(u)+' '+_t('is now one of your friends'))}s.rseen=FR.rin.map(r=>r.u);s.known=ids;
  s.out=(s.out||[]).filter(o=>!ids.includes(o.u)&&now-o.at<30*864e5);
  const gl=l=>l.map(d=>{const g=cleanG(d.data());return g&&{...g,id:d.id}}).filter(Boolean);FR.grp=gl(gm);FR.gin=gl(gi);
  FR.gnames=Object.assign({},...FR.grp.map(g=>g.names||{}),...FR.gin.map(g=>g.names||{}));
  for(const g of FR.gin)if(!(s.iseen||[]).includes(g.id))N.push('🤝 '+(g.names?.[g.owner]||nick(g.owner))+' '+_t('invites you:')+' '+g.t);s.iseen=FR.gin.map(g=>g.id);
  // Presents wait in Firestore until you open them. The ones already opened (no internet to delete them then) go now
  const old=gf.filter(d=>(s.gok||[]).includes(d.id));FR.gf=gf.filter(d=>!old.includes(d)).map(data).filter(g=>typeof g.item=='string'&&(g.from==QB||!coOf(g.item))).map(g=>({...g,at0:g.at,at:when(g.at)})).sort((a,b)=>b.at-a.at);
  const nG=FR.gf.filter(g=>!(s.gseen||[]).includes(g.id));s.gseen=FR.gf.map(g=>g.id);if(nG.length)N.unshift(nG.length>1?'🎁 '+_t('You have {n} presents to open').replace('{n}',nG.length):'🎁 '+nick(nG[0].from)+' '+_t('has sent you a present'));
  // Cheers are kept as notices. One with the time of a present of yours means they have opened it
  const nC=ch.filter(d=>CHE[d.data().k]&&!(s.cok||[]).includes(d.id)),C=[];for(const d of nC){const c=data(d),e=+(c.id.split('_e')[1]||0),g=e&&(s.sg||[]).find(g=>g.u==c.from&&g.at==e);
   if(g){g.ok=1;ntAdd({k:'go',u:c.from,n:c.n,item:g.item,at:when(c.at)});N.push('🎁 '+nick(c.from)+' '+_t('has opened your present'))}else{ntAdd({k:'c',u:c.from,n:c.n,c:c.k,at:when(c.at)});C.push(c)}}
  if(C.length)N.push(CHE[C[0].k][0]+' '+nick(C[0].from)+' '+CHE[C[0].k][1]+(C.length>1?' (+'+(C.length-1)+')':''));s.cok=[...nC.map(d=>d.id),...(s.cok||[])].slice(0,80);
  for(const f of FR.f){const ev=FR.pub[f.u]?.ev||[],nw=ev.filter(e=>e.at>(s.seen[f.u]||0));if(nw.length&&s.seen[f.u])N.push('👥 '+nick(f.u)+' '+evTxt(nw.at(-1)));s.seen[f.u]=Math.max(s.seen[f.u]||1,...ev.map(e=>e.at))}
  for(const g of FR.grp)grpCheck(g);FR.at=now;save();
  if(s.notif&&!ntSeen()){N.forEach(t=>flash(t,goNt,1))}
  for(const d of[...old,...ch])F.deleteDoc(d.ref).catch(()=>{})}
 catch(e){FR.err=e.code=='out'?'':_t('Could not reach your friends. Check your connection.')}
 finally{FR.busy=0;frDraw();if(FR.again&&!visit){FR.again=0;setTimeout(()=>frLoad(1),400)}}}
// Draws what has arrived without touching a form you are filling in
// The page with the notices is already in front of you
const ntSeen=()=>tab=='fr'&&fTab()=='nt'&&!document.querySelector('dialog[open]');
const flNt=()=>{flQ=flQ.filter((x,i)=>!i||x.go!=goNt);if(flQ[0]?.go==goNt){if(flE?.classList.contains('on'))flOff();else flQ.shift()}};
const frDraw=()=>{const a=document.activeElement,t=!!a&&$('panel').contains(a)&&(a.tagName=='TEXTAREA'||a.tagName=='SELECT'||a.tagName=='INPUT'&&!/checkbox|radio/.test(a.type));if(t)navDraw();else draw()};
// While the app is open, it hears at once about presents, cheers, requests and changes in what you do together
let liveU='',liveOff=[],liveT=0;
async function frLive(){jtLive();const me=myUid();if(!linked()||liveU==me)return;liveOff.forEach(f=>f());liveOff=[];liveU=me;
 try{const{F,db,uid}=await Cloud.fs(),c=(...p)=>F.collection(db,...p),g=k=>F.query(c('groups'),F.where(k,'array-contains',uid)),bell=()=>{clearTimeout(liveT);liveT=setTimeout(()=>frLoad(1),600)};
  const on=(q,all)=>{let first=1;liveOff.push(F.onSnapshot(q,r=>{if(all?!first&&r.docChanges().length:r.docs.some(d=>!FR.ids.has(d.id)))bell();first=0},()=>{liveU=''}))};
  for(const k of['gifts','cheers','req','links'])on(c(k,uid,'in'));on(c('friends',uid,'list'),1);on(g('mem'),1);on(g('inv'),1)}catch{liveU=''}}
// --- Notices: presents to open, what is waiting for your answer and what your friends have done, with the newest first ---
const ntAdd=o=>{const s=frS();s.nt=[{at:Date.now(),...o},...(s.nt||[])].sort((a,b)=>b.at-a.at).slice(0,60)};
// The number on Friends: only what is for you (what your friends do on their own does not count)
const ntAsk=()=>FR.gf.length+FR.rin.length+FR.lin.length+FR.gin.length+jtAsks().length,ntN=()=>S.fr&&linked()?ntAsk()+(S.fr.nt||[]).filter(x=>x.k!='gi'&&x.at>(S.fr.ntAt||0)).length:0;
const ago=t=>{const m=Math.round((Date.now()-t)/6e4),r=new Intl.RelativeTimeFormat(I18n.lang,{numeric:'auto',style:'short'});return m<1?_t('just now'):m<60?r.format(-m,'minute'):iso(new Date(t))==plus(0)?r.format(-Math.round(m/60),'hour'):new Date(t).toLocaleTimeString(LOC,{hour:'2-digit',minute:'2-digit'})};
// A wrapped present. Its paper depends on who sends it, so the rarity stays a surprise until it opens
const GPAP=[['#e2476f','#b52c52','#ffd34d'],['#2f8f9d','#1f6a75','#ffe9c7'],['#6b5bd2','#4b3da6','#ffd34d'],['#d8463a','#a62c22','#fff3e6'],['#1f8a5c','#146342','#ffd34d'],['#e58a1f','#b3650c','#fff3e6']];
function giftSvg(u,f={}){const[c,d,r]=GPAP[hsh('g'+u)%GPAP.length],K='stroke="#2a1a22" stroke-width="3" stroke-linejoin="round"',P=(p,l,x='')=>`<path d="${p}" fill="${l}" ${x}/>`;
 const rays=f.ray?`<g opacity=".55">${[...Array(12)].map((_,i)=>{const p=a=>`${(Math.cos(a*Math.PI/180)*120).toFixed(0)} ${(Math.sin(a*Math.PI/180)*120-14).toFixed(0)}`;return P(`M0-14L${p(i*30)}L${p(i*30+13)}z`,f.ray)}).join('')}</g>`:'';
 const box=P('M-37-14H37V22Q37 27 32 27H-32Q-37 27-37 22z',c,K)+P('M-37-14H37V-5H-37z',d)+[[-24,4],[-22,18],[24,6],[22,19]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2.6" fill="#fff" fill-opacity=".45"/>`).join('')+P('M-8-14H8V27H-8z',r,K);
 const lid=P('M-43-32Q-43-35-40-35H40Q43-35 43-32V-14H-43z',c,K)+P('M-43-20H43V-14H-43z',d)+P('M-8-35H8V-14H-8z',r,K)+P('M0-36Q-9-62-27-57-37-49-22-40-12-35 0-36z',r,K)+P('M0-36Q9-62 27-57 37-49 22-40 12-35 0-36z',r,K)+P('M-22-50Q-15-50-8-41M22-50Q15-50 8-41','none','stroke="#2a1a22" stroke-width="2" stroke-linecap="round" opacity=".5"')+`<rect x="-8" y="-44" width="16" height="13" rx="5" fill="${r}" ${K}/>`;
 return`<svg viewBox="-80 -100 160 135" aria-hidden="true">${rays}<ellipse cy="27" rx="46" ry="7" fill="#0005"/>${box}${f.open?`<ellipse cy="-14" rx="35" ry="6" fill="${f.glow||'#fff6c8'}"/><g transform="translate(30 -34)rotate(28 0 -14)">${lid}</g>${f.co?'<g stroke="#2a1a22" stroke-width="2.4">'+[[-13,-37],[11,-35],[-25,-23],[25,-22],[0,-24],[-13,-15],[13,-15]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="12" fill="#ffc629"/><circle cx="${x}" cy="${y}" r="7" fill="#ffe07a" stroke="#d99a12" stroke-width="2"/>`).join('')+'</g>'+P('M-37-14H37V-5H-37z',c,K)+P('M-8-14H8V-5H-8z',r,K):''}`:(f.glow?P('M-40-17H40V-12H-40z',f.glow):'')+lid}</svg>`}
// Who it is about: their face with a small sign of what happened
const ntFace=(u,e,n)=>{const f=FR.f.find(f=>f.u==u);return`<span class="ntf">${f?faceS(f?.look,f?.u):u==QB?'<img class="fpc" src="icons/icon.svg" alt="">':`<span class="fpc nof">${esc((n||'?')[0])}</span>`}${e?`<em>${e}</em>`:''}</span>`};
const gfCard=g=>`<div class="ntg"><i class="bob">${giftSvg(g.from)}</i><div><b>${esc(nick(g.from)=='?'?g.n||'?':nick(g.from))} ${_t('has sent you a present')}</b><small>${ago(g.at)}</small>${g.m?`<q>${esc(g.m)}</q>`:''}<button type="button" class="go" data-a="gfopen" data-v="${g.id}">${_t('Open')}</button></div></div>`;
const askRow=(face,t,sub,b)=>`<div class="ntq"><div>${face}<p>${t}${sub?`<small>${sub}</small>`:''}</p></div><div class="row">${b}</div></div>`;
const itI=id=>{const x=IT[id];return x?`<i class="nth ${rC(x.t)}">${wArt(x)}</i>`:coOf(id)?'<i class="nth r-go"><span>🪙</span></i>':''},itN=id=>IT[id]?esc(nameOf(IT[id])):coOf(id)?coF(coOf(id))+' 🪙':'';
const EVI={boss:'🏆',lvl:'⬆️',med:'🏅',str:'🔥',with:'🤝'};
function ntRow(x){const w=x.n&&nick(x.u)=='?'?x.n:nick(x.u),b=`<b>${esc(w)}</b> `,R={
  c:()=>[CHE[x.c]?.[0]||'👋',b+(CHE[x.c]?.[1]||''),''],f:()=>['👋',b+_t('is now one of your friends'),`<button type="button" class="alt sm" data-a="fopen" data-v="${x.u}">${_t('See|profile')}</button>`],lk:()=>['🏘️',b+_t('is now in your town as')+` «${esc(x.t||'')}»`,''],
  go:()=>['🎁',b+_t('has opened your present:')+' '+itN(x.item),itI(x.item)],gi:()=>['🎁',b+_t('gave you:')+' '+itN(x.item)+(x.m?` <q>${esc(x.m)}</q>`:''),itI(x.item)],
  gs:()=>['🎁',_t('You sent {i} to {n}').replace('{i}',`<b>${itN(x.item)}</b>`).replace('{n}',`<b>${esc(w)}</b>`),`<span class="ntw">${_t('Not opened yet')}</span>`],
  tw:()=>['🎉',`<b>${esc(x.t)}</b>: ${_t('done together!')} +${x.x} XP · +${x.c} 🪙`,''],
  ...Object.fromEntries(Object.entries(JV).map(([k,[i,v]])=>[k,()=>[i,b+v+` «${esc(x.t)}»`+(k=='se'?'. '+_t('Your copy stays with you.'):''),S.jt?.[x.j]&&k!='sl'?`<button type="button" class="alt sm" data-a="jtsee" data-v="${esc(x.j)}">${_t('See|profile')}</button>`:'']])),
  ev:()=>[EVI[x.e.k]||'👥',b+esc(evTxt(x.e)),cheerOf(x.u).e.includes(x.e.at)?'<span class="cdone">✓</span>':`<button type="button" class="mini" data-a="cheer" data-v="${x.u}:clap:${+x.e.at||0}" aria-label="${_t('Clap')}">👏</button>`]}[x.k]?.();
 return R?`<li class="nti${x.at>FR.ntOld&&x.k!='gs'&&x.k!='gi'?' new':''}">${x.k=='tw'?`<span class="ntf"><span class="fpc nof">🤝</span></span>`:ntFace(x.u,R[0],w)}<p>${R[1]}<small>${ago(x.at)}</small></p>${R[2]}</li>`:''}
function ntView(){const s=frS();if(!FR.ntV){FR.ntV=1;FR.ntOld=s.ntAt||0}if((s.nt||[]).some(x=>x.at>(s.ntAt||0))){clearTimeout(FR.ntT);FR.ntT=setTimeout(save,600)}s.ntAt=Date.now();
 const yn=(y,n,v,t=_t('Accept'))=>`<button class="go" data-a="${y}" data-v="${v}">${t}</button><button class="alt" data-a="${n}" data-v="${v}">${_t('No')}</button>`;
 const Q=[...jtAsks().map(R=>jtAsk(R,yn)),...FR.rin.map(r=>askRow(`<span class="ntf">${faceS(r.look,r.u)}<em>👋</em></span>`,`<b>${esc(r.n)}</b> ${_t('wants to be your friend')}`,'',yn('facc','fno',r.u)+`<button class="alt" data-a="fblk" data-v="${r.u}">${_t('Block|friend')}</button>`)),
  ...FR.lin.map(l=>askRow(ntFace(l.u,'🏘️',l.n),`<b>${esc(nick(l.u))}</b> ${_t('wants you in their town')}`,`${_t('as')} «${esc(l.pn)}»`,yn('lkyes','lkno',l.u))),
  ...FR.gin.map(g=>askRow(ntFace(g.owner,GK[g.kind][0],g.names?.[g.owner]),`<b>${esc(g.names?.[g.owner]||nick(g.owner))}</b> ${_t('invites you:')} <b>${esc(g.t)}</b>`,GK[g.kind][1],yn('gjoin','gno',g.id,_t('Join'))))];
 const L=[...(s.nt||[]),...(s.sg||[]).filter(g=>!g.ok).map(g=>({k:'gs',u:g.u,n:g.n,item:g.item,at:g.at})),...FR.f.flatMap(f=>(FR.pub[f.u]?.ev||[]).filter(e=>EVI[e.k]).map(e=>({k:'ev',u:f.u,at:Math.min(Date.now(),+e.at||0),e})))].sort((a,b)=>b.at-a.at).slice(0,50),t0=plus(0),wk=plus(-6);
 let day='',h='';for(const x of L){const d=iso(new Date(x.at)),g=d>=t0?_t('Today'):d==plus(-1)?_t('Yesterday'):d>=wk?_t('This week'):_t('Earlier'),r=ntRow(x);if(!r)continue;if(g!=day){h+=(day?'</ul>':'')+`<h3 class="ntd">${g}</h3><ul class="ntl">`;day=g}h+=r}
 return FR.gf.map(gfCard).join('')+(Q.length?`<h3 class="ntd">${_t('Waiting for your answer')}</h3>${Q.join('')}`:'')+(h?h+'</ul>':'')||(FR.at?emp('📬🌙',_t('No notices yet'),_t('Presents, cheers and invitations from your friends arrive here.'),FR.f.length?'':'faddw',_t('Add a friend')):'')}
// Opening a present: it is yours at once (even if the app closes), and only then the wrapping comes off. If you already had it, you get all it costs
function giftGo(id){const s=frS(),g=FR.gf.find(x=>x.id==id),x=g&&IT[g.item],co=g?coOf(g.item):0;if(!g||visit)return;if(!x&&!co)return toast(_t('Update Questby to open this present.'));
 const dup=!co&&has(x.id),p=co||(dup?fullP(x):0),T=co?'go':x.t;if(p){S.co=(S.co||0)+p;coHold=p}else if(x.k=='pet'){own().p[x.pet]=['flat'];(own().g??={})[x.pet]=1}else own().i[x.id]=plus(0);
 s.gok=[id,...(s.gok||[])].slice(0,200);ntAdd({k:'gi',u:g.from,n:g.n,item:g.item,...(g.m?{m:g.m}:{})});FR.gf=FR.gf.filter(y=>y!=g);noUndo();save();
 // The game goes to the cloud first; then the present is taken away and its sender knows it is open
 push().then(ok=>ok?Cloud.fs():Promise.reject()).then(async({F,db,uid})=>{await F.deleteDoc(F.doc(db,'gifts',uid,'in',id));if(g.from!=QB)await F.setDoc(F.doc(db,'cheers',g.from,'in',uid+'_e'+(+g.at0||0)),{from:uid,n:selfN().slice(0,40),k:'clap',at:Date.now()})}).catch(()=>{});
 const from=esc(nick(g.from)=='?'?g.n||'?':nick(g.from)),L=['br','sl','go','di','my'].slice(0,['br','sl','go','di','my'].indexOf(T)+1),town=!co&&WTOWN.includes(wCat(x)),more=FR.gf[0];
 const show=()=>{coHold=0;coDraw();draw();xOpen(`<div class="buy ${rC(T)} pop"><span class="rk">${co?_t('Coins'):RAR[T]+(dup?' · '+_t('Repeated'):'')}</span>${co?giftSvg(g.from,{open:1,co:1,glow:'#fff6c8'}):artOf(x)}</div><h2 class="mkh">${co?`+${coF(co)} 🪙`:esc(nameOf(x))}</h2>
  <div class="gfm">${ntFace(g.from,'🎁',g.n)}<p>${g.m?`<b>${from}</b><q>${esc(g.m)}</q>`:`<b>${from}</b> ${_t('gave it to you')}`}</p></div>
  ${dup?`<p class="muted" style="text-align:center">${_t('You already had it, so you get all it costs:')} <b>+${p} 🪙</b></p>`:''}<div class="xb">${co?`<button type="button" class="go" data-a="xclose">${_t('Great!')}</button>`:dup?'':`<button type="button" class="go" data-a="${town?'gfput':'gfuse'}" data-v="${x.id}">${x.k=='bld'?_t('Build it'):town?_t('Place it'):_t('Put it on')}</button>${town?'':`<button type="button" class="alt" data-a="wgo" data-v="${x.id}">${_t('See it in the wardrobe')}</button>`}`}
  ${more?`<button type="button" class="${dup?'go':'alt'}" data-a="gfopen" data-v="${more.id}">${_t('Open the next one')}</button>`:''}${co?'':`<button type="button" class="alt" data-a="xclose">${_t('Close')}</button>`}</div>`)};
 if(calm())return show();
 xOpen(`<div class="chv cha"><div id="chst"></div><p class="chl" id="chl"></p></div><h2 class="mkh">${_t('A present from')} ${from}</h2>${g.m?`<p class="muted mkp">«${esc(g.m)}»</p>`:''}`);
 const st=(k,last)=>{const e=$('chst');if(!e)return;e.parentNode.className=`chv cha ${rC(k)}${last?' fin':''}`;e.innerHTML=giftSvg(g.from,k?{ray:RCOL[k],glow:RCOL[k]}:{});$('chl').textContent=k?RAR[k]+(last?'!':'…'):''};
 st('');L.forEach((k,i)=>setTimeout(()=>st(k,i==L.length-1),700+i*420));const end=700+L.length*420+380;
 setTimeout(()=>{const e=$('chst');if(!e)return;e.parentNode.classList.add('op');$('chl').textContent=co?_t('Coins'):RAR[T];e.innerHTML=giftSvg(g.from,{open:1,co,ray:RCOL[T],glow:RCOL[T]})+(co?'':`<div class="chi">${artOf(x)}</div>`)},end);setTimeout(show,end+850)}
const CHE={five:['🙌',_t('gave you a high five')],clap:['👏',_t('is clapping for you')],go:['💪',_t('says: come on!')],well:['🎉',_t('says: well done!')],can:['⭐',_t('says: you can do it!')],beast:['🔥',_t('says: what a machine!')]};
const evTxt=e=>e.k=='boss'?_t('reached their goal')+' «'+e.t+'»':e.k=='lvl'?_t('reached level')+' '+e.t:e.k=='med'?_t('earned the medal')+' «'+e.t+'»':e.k=='str'?_t('has a streak of')+' '+e.t+' '+_t('days'):e.k=='with'?_t('did something with you:')+' «'+e.t+'»':'';
// My news for friends, noticed after every action
const frSnap=()=>({l:level(S.xp),a:S.ach.length,b:S.g.filter(g=>g.done).map(g=>g.id),q:S.q.filter(q=>q.who&&isDone(q)).map(q=>q.id),s:0});
function frAfter(o){if(!S.fr||visit)return;const s=frS(),now=Date.now(),n0=(s.ev||[]).length,add=(k,t,u)=>{s.ev=[...(s.ev||[]),{k,t:String(t).slice(0,80),at:now,...(u?{u}:{})}].slice(-20)};
 const l=level(S.xp);if(l>o.l)add('lvl',l);S.ach.slice(o.a).forEach(n=>add('med',n));S.g.filter(g=>g.done&&!o.b.includes(g.id)&&g.type=='boss'&&!g.pv).forEach(g=>add('boss',g.t));
 S.q.filter(q=>q.who&&isDone(q)&&!o.q.includes(q.id)&&!q.pv).forEach(q=>{const p=S.pp.find(p=>p.id==q.who);if(p?.fr)add('with',q.t,p.fr)});
 if(s.ev.length!=n0||s.ev.at(-1)?.at==now)frPubSoon()}
// --- Together: a weekly task (gym 3 times a week), a shared goal and the weekly group goal ---
const GK={wk:['🏋️',_t('Weekly task together')],boss:['👾',_t('Shared goal')],wboss:['📅',_t('Weekly group goal')]};
function grpState(g){const w=wkKey(),mem=g.mem||[];
 if(g.kind=='wk'){const c=g.wk?.[w]||{};return{w,c,all:mem.every(u=>(c[u]||0)>=g.n),p:mem.reduce((a,u)=>a+Math.min(c[u]||0,g.n),0)/(mem.length*g.n||1)}}
 if(g.kind=='boss'||g.kind=='wboss'){const hp=g.kind=='wboss'&&g.wk0!=w?g.max:g.hp;return{w,hp,all:hp<=0,p:1-hp/g.max}}
 if(g.kind=='str'){const t=plus(0),ds=[];for(let d=g.start;d<t&&ds.length<g.days;d=plus(1,toD(d)))ds.push(d);const miss=ds.filter(d=>mem.some(u=>!g.dd?.[d]?.[u])).length,h=Math.max(0,3-miss);
  return{h,lost:h<=0,all:h>0&&ds.length>=g.days,p:ds.length/g.days}}return{p:0}}
function grpCheck(g){const st=grpState(g),key=g.id+':'+(g.kind=='wk'||g.kind=='wboss'?st.w:'end'),s=frS();
 if(st.all&&(g.mem||[]).length>1&&!s.paid[key]){s.paid[key]=1;const r=coopGive(COOP.tx,COOP.tc);if(g.kind!='wk')s.tw=(s.tw||0)+1;ntAdd({k:'tw',t:g.t,x:r.x,c:r.c});flash('🎉 '+g.t+': '+_t('done together!')+` +${r.x} XP · +${r.c} 🪙`);save()}}
async function grpTick(id){const{F,db,uid}=await Cloud.fs(),ref=F.doc(db,'groups',id);let msg='';
 await F.runTransaction(db,async tr=>{const g=(await tr.get(ref)).data(),w=wkKey(),t=plus(0);if(!g)return;
  if(g.kind=='wk'){const c=g.wk?.[w]?.[uid]||0;if(c>=g.n){msg=_t('You already did your part this week');return}tr.update(ref,{[`wk.${w}.${uid}`]:c+1})}
  else if(g.kind=='boss'||g.kind=='wboss'){const nw=g.kind=='wboss'&&g.wk0!=w;let hp=nw?g.max:g.hp;if(hp<=0){msg=_t('This goal is already reached');return}
   const mine=(nw?[]:g.hits||[]).filter(h=>h.u==uid).length;if(g.mode=='split'&&mine>=Math.ceil(g.max/((g.mem||[]).length+(g.inv||[]).length||1))){msg=_t('You did your share. Now it is the others’ turn');return}
   hp--;tr.update(ref,{hp,wk0:w,hits:[...(nw?[]:g.hits||[]),{u:uid,at:t,w}].slice(-200),done:hp<=0?t:''})}
  else if(g.kind=='str'){if(g.dd?.[t]?.[uid]){msg=_t('You already did it today');return}tr.update(ref,{[`dd.${t}.${uid}`]:1})}});
 if(msg)return toast(msg);const g=FR.grp.find(x=>x.id==id),r=coopGive(g?.x||40,COOP.tick);if(!S.log.includes(plus(0)))S.log.push(plus(0));save();toast(`${GK[g?.kind]?.[0]||''} +${r.x} XP · +${r.c} 🪙`);frLoad(1)}
// --- Screens ---
const fTab=()=>({req:'nt',sum:'nt'})[frS().tab]||frS().tab||'nt',// A friend's face, cropped to head and shoulders, on a colour of their own
 sv=s=>`<span class="fpc">${s}</span>`,FCOL=['#ffd76a','#8fd3c4','#b9a7f5','#f7a8b4','#9cc7f5','#f5bd8a'],faceS=(l,u)=>{const o=People.ready(l||People.PRE[0].o,'flat'),h=People.head(o),r=h.r*1.42;return`<span class="fpc" style="background:${FCOL[hsh('c'+(u||''))%FCOL.length]}"><svg viewBox="${(h.x||0)-r} ${h.y-r*1.02} ${r*2} ${r*2}" aria-hidden="true">${People.g(o)}</svg></span>`};
const nun=n=>n?`<i class="nun">${n>99?'99+':n}</i>`:'';
function frHead(){const t=fTab();if(t=='priv')return`<div class="frh"><button type="button" class="ib" data-a="ftab" data-v="f" aria-label="${_t('Back|return')}">${I('prev')}</button><h2>${_t('Privacy')}</h2></div>`;
 return`<div class="frh"><h2>${_t('Friends')}</h2><button type="button" class="ib" data-a="faddw" aria-label="${_t('Add a friend')}">${I('padd')}</button><button type="button" class="ib" data-a="ftab" data-v="priv" aria-label="${_t('Privacy')}">${I('sets')}</button></div>
 <div class="ftb qvs" role="tablist">${[['nt',_t('Notices'),ntN()],['f',_t('Friends'),0],['tog',_t('Together'),0]].map(([k,n,c])=>`<button type="button" role="tab" aria-selected="${t==k}" data-a="ftab" data-v="${k}">${n}${nun(c)}</button>`).join('')}</div>`}
function grpCard(g,full){const st=grpState(g),k=GK[g.kind],mem=g.mem||[],me=myUid();
 const who=mem.map(u=>{const f=u==me?{look:myLook(),u:me}:FR.f.find(f=>f.u==u)||{u};const c=g.kind=='wk'?` ${Math.min(st.c[u]||0,g.n)}/${g.n}`:g.kind=='str'?(g.dd?.[plus(0)]?.[u]?' ✓':' ·'):'';return`<span>${faceS(f?.look,f?.u)}${u==me?_t('You'):esc(nick(u))}${c}</span>`}).join('');
 const bar=g.kind=='str'?`<div class="bar"><i style="width:${st.p*100}%"></i></div><small><span class="hrt">${'❤'.repeat(st.h)}${'♡'.repeat(3-st.h)}</span> · ${_t('day')} ${Math.min(g.days,Math.round(st.p*g.days)+1)} ${_t('of')} ${g.days}${st.lost?' · '+_t('No hearts left'):''}</small>`
  :g.kind=='wk'?`<div class="bar"><i style="width:${st.p*100}%"></i></div><small>${st.all?_t('Everyone did it this week!'):_t('If you all make it:')+` +${COOP.tx} XP · +${COOP.tc} 🪙 ${_t('each')}`}</small>`
  :`<div class="bar hp"><i style="width:${(1-st.p)*100}%"></i></div><small>${st.hp>0?`${_t('Life')} ${st.hp}/${g.max} · ${g.mode=='split'?_t('Split'):_t('Co-op')}`:_t('Defeated together!')}</small>`;
 const can=g.kind=='str'?!g.dd?.[plus(0)]?.[me]&&!st.lost&&!st.all:g.kind=='wk'?(st.c[me]||0)<g.n:!st.all;
 return`<div class="gcard ${g.kind}">${g.kind.includes('boss')?`<i class="gb">${Bosses.svg({...(g.o||{}),fit:1})}</i>`:''}<h3>${k[0]} ${esc(g.t)}</h3><small>${k[1]}</small><div class="ppl">${who}</div>${bar}
  ${full?`<div class="row">${can?`<button class="go" data-a="gtick" data-v="${g.id}">${g.kind=='str'?_t('Done today'):g.kind=='wk'?_t('I did it'):_t('Hit it')}</button>`:''}<button class="alt" data-a="gmore" data-v="${g.id}" aria-label="${_t('More')}">⋯</button></div>`:''}</div>`}
const cheerOf=u=>{const m=frS().chs??={};return m[u]??={d:'',e:[]}},cheerDone=()=>`<small class="cdone">✓ ${_t('Cheered today')}</small>`,
 cheerBtns=(u,l)=>cheerOf(u).d==plus(0)?cheerDone():l.map(([k,c])=>`<button type="button" data-a="cheer" data-v="${u}:${k}" aria-label="${c[1]}">${c[0]}</button>`).join('');
const fCard=f=>{const p=FR.pub[f.u],n=FR.grp.filter(g=>g.mem.includes(f.u)).length;return`<div class="frc"><button type="button" class="fcard" data-a="fopen" data-v="${f.u}">${faceS(f?.look,f?.u)}<span><b>${esc(nick(f.u))}</b><small>${[p?.lvl?_t('Level')+' '+p.lvl:'',n?n+' '+_t('together'):''].filter(Boolean).join(' · ')||_t('Profile hidden')}</small></span>${I('next')}</button>
 <div class="fra"><span class="che">${cheerBtns(f.u,Object.entries(CHE).slice(0,3))}</span><button type="button" class="alt" data-a="fgift" data-v="${f.u}">🎁 ${_t('Give')}</button>${p?.town?`<button type="button" class="alt" data-a="fvisit" data-v="${f.u}">🏘️ ${_t('Visit')}</button>`:''}</div></div>`};
V.fr=()=>{const s=frS(),t=fTab();if(!Cloud.ready)return`<h2>${_t('Friends')}</h2><p class="muted">${_t('Friends need accounts, and accounts are not on yet in this copy of Questby.')}</p>`;
 if(!linked())return`<h2>${_t('Friends')}</h2><div class="fintro"><div class="frs" aria-hidden="true"><i></i>${[[4,'wave'],[-1,'cheer'],[10,'wave']].map(([k,p])=>`<span${k<0?' class="m"':''}>${People.svg(k<0?selfO(1,{p,m:'happy'}):People.ready({...People.PRE[k].o,p,m:'happy'},fin()))}</span>`).join('')}<b>🎁</b><b>💬</b><b>❤️</b></div><p>${_t('Add friends with a code or a link, cheer each other on and do tasks and goals together, like going to the gym 3 times a week.')}</p><p class="muted">${_t('You need an account. Your game stays private: friends only see what you choose in Privacy.')}</p><div class="row"><button class="go" data-a="login">${_t('Sign in or create an account')}</button></div></div>`;
 if(!FR.at&&!FR.busy&&!FR.err)setTimeout(()=>frLoad());if(t!='nt')FR.ntV=0;
 let h=frHead()+(FR.err?`<p class="warn">${FR.err} <button type="button" class="alt sm" data-a="frtry">${_t('Try again')}</button></p>`:'')+(FR.busy&&!FR.at?`<p class="muted">${_t('Loading…')}</p>`:'');
 if(t=='nt'){h+=ntView();setTimeout(()=>{if(ntSeen())flNt()})}
 if(t=='f')h+=(FR.f.length?`<div class="fl">${FR.f.map(fCard).join('')}</div>`:FR.at?emp('👋🌙',_t('No friends yet'),_t('Add someone with their code or send them your link.'),'faddw',_t('Add a friend')):'')+(FR.f.length&&s.mode=='none'?`<p class="tip">${_t('Your profile is hidden: friends only see your name and look.')} <button type="button" class="lnk" data-a="ftab" data-v="priv">${_t('Change it')}</button></p>`:'');
 if(t=='tog'){const live=FR.grp.filter(g=>!grpState(g).lost&&!(g.kind=='boss'&&g.hp<=0)),old=FR.grp.filter(g=>!live.includes(g));
  const sh=jtTog();h+=(FR.f.length?`<button type="button" class="go wide" data-a="gnew">${I('plus')} ${JT.off?_t('Start something together'):_t('Share something')}</button>`:'')+sh+(live.length?(sh?`<h3 class="ntd">${_t('Every week')}</h3>`:'')+live.map(g=>grpCard(g,1)).join(''):sh?'':emp('🤝🌙',_t('Nothing together yet'),FR.f.length?_t('The shopping list, moving house, the gym 3 times a week… Each one does their part and you all win.'):_t('Add a friend first'),FR.f.length?'':'faddw',_t('Add a friend')))
  +(old.length?`<h3 class="ntd">${_t('Finished')}</h3>${old.map(g=>grpCard(g,1)).join('')}`:'')
  +(FR.grp.length?`<p class="muted cwk">${_t('This week together:')} ${S.cw?.w==wkKey()?S.cw.x:0}/${COOP.x} XP · ${S.cw?.w==wkKey()?S.cw.c:0}/${COOP.c} 🪙</p>`:'')}
 if(t=='priv'){const v=s.vis;v.don??=1;v.has??=1;const TG=[['lvl',_t('Level and attributes')],['don',_t('The last 30 things I finished')],['med',_t('Medals')],['lrn',_t('What I have learned')],['bos',_t('Goals')],['town',_t('My town (they can visit it)')],['has',_t('What I have in my wardrobe, so they do not give me the same')]];
  h+=`<p class="muted">${_t('Your game is always private. Here you choose the small summary your friends can see. Private tasks and goals never show.')} ${_t('What you share is only seen by the people you choose.')}</p>
  <div class="fsh"><b>${_t('Who sees my profile')}</b></div><div class="seg3">${[['none',_t('No one')],['all',_t('All my friends')],['some',_t('Only the ones I choose')]].map(([k,n])=>`<button type="button" aria-pressed="${s.mode==k}" data-a="fmode" data-v="${k}">${n}</button>`).join('')}</div>
  ${s.mode=='some'?`<div class="fsel2">${FR.f.map(f=>`<label class="lrc"><input type="checkbox" data-fal="${f.u}" ${s.allow.includes(f.u)?'checked':''}><span><b>${esc(nick(f.u))}</b></span></label>`).join('')||`<p class="muted">${_t('No friends yet.')}</p>`}</div>`:''}
  <div class="fsh"><b>${_t('What they see')}</b></div>${TG.map(([k,n])=>`<label class="lrc"><input type="checkbox" data-fvis="${k}" ${v[k]?'checked':''} ${s.mode=='none'?'disabled':''}><span><b>${n}</b></span></label>`).join('')}
  <p class="muted">${_t('Photos never leave your phone or your Drive.')}</p>
  <label class="lrc"><input type="checkbox" id="fntf" ${s.notif?'checked':''}><span><b>${_t('Notices from friends')}</b><small>${_t('“Ana reached her goal”, cheers and gifts, when the app opens.')}</small></span></label>
  <div class="row"><button class="alt" data-a="fme">${_t('See my profile as a friend sees it')}</button></div>
  <p class="muted">${_t('There is no free chat: only cheers and ready-made phrases. You can remove or block anyone from their profile.')}</p>`}
 return h};
// A friend's profile (or yours, as they see it)
function profOpen(u,p,c){const me=!u;p=p||{};const n=me?selfN():nick(u),lk=me?{look:myLook()}:c||{},sec=(t,b)=>b?`<div class="fsh"><b>${t}</b></div>${b}`:'';
 xOpen(`<div class="prof">${faceS(lk.look,u||myUid())}<div><h2>${esc(n)}</h2>${!me&&frS().nick[u]?`<small class="muted">${esc(c?.n||'')}</small>`:''}${p.lvl?`<p>${_t('Level')} ${p.lvl}</p>`:''}</div></div>
  ${!me?lkBox(u,p):''}${!me&&!FR.pub[u]?`<p class="muted">${_t('They keep their profile hidden.')}</p>`:''}${me?`<div class="fsh"><b>🎂 ${_t('Your birthday')}</b></div>${bdIn('s',S.bd)}<p class="fine">${_t('Your friends will see the day and month, never the year.')}</p>`:''}${me&&frS().mode=='none'?`<p class="warn">${_t('Your profile is hidden: friends only see your name and look.')}</p>`:''}
  ${sec(_t('Attributes'),(p.att||[]).map(a=>`<div class="pat"><span>${esc(a.n)}</span><div class="bar"><i style="width:${Math.min(100,a.v/10)}%;background:${esc(a.c||'#62d8c8')}"></i></div><b>${+a.v||0}</b></div>`).join(''))}
  ${sec(_t('Goals'),(p.bos||[]).length?`<div class="pbos">${p.bos.map(b=>`<span class="${b.d?'ok':''}"><i>${Bosses.svg({...(b.o||{}),fit:1})}</i>${esc(b.t)}${b.d?' ✓':''}</span>`).join('')}</div>`:'')}
  ${sec(_t('Medals'),(p.med||[]).length?`<p>${p.med.map(m=>'🏅 '+esc(m)).join(' · ')}</p>`:'')}
  ${sec(_t('Recently finished'),(p.don||[]).length?`<ul class="pdon">${p.don.map(x=>`<li><i>${x.k=='g'?'🏆':'✓'}</i>${esc(x.t)}<small>${toD(x.d).toLocaleDateString(LOC,{day:'numeric',month:'short'})}</small></li>`).join('')}</ul>`:'')}
  ${sec(_t('What they have learned'),(p.lrn||[]).length?`<ul class="chl2">${p.lrn.map(l=>`<li>${esc(l.t)}</li>`).join('')}</ul>`:'')}
  ${!me?`<div class="fsh"><b>${_t('Cheer')}</b></div><div class="che big">${cheerBtns(u,Object.entries(CHE))}</div>
  <div class="row">${p.town?`<button class="alt" data-a="fvisit" data-v="${u}">🏘️ ${_t('Visit their town')}</button>`:''}<button class="alt" data-a="fgift" data-v="${u}">🎁 ${_t('Give a present')}</button>${JT.off?'':`<button class="alt" data-a="jtnew" data-v="${u}">👥 ${_t('Share something')}</button>`}<button class="alt" data-a="fnick" data-v="${u}">✏️ ${_t('Nickname')}</button></div>
  <div class="row"><button class="alt" data-a="frm" data-v="${u}">${_t('Remove friend')}</button><button class="alt danger" data-a="fblk" data-v="${u}">${_t('Block|friend')}</button></div>`:''}
  <div class="row"><button class="alt" data-a="xclose">${_t('Close')}</button></div>`)}
// Suggestions, with or without an account: they go to Firestore, where only the person who makes Questby can read them (in the console),
// and a notice arrives on their phone (tools/send-reminders.mjs, with the QB_ADMIN_UID secret)
const SGK=[['idea',_t('Idea')],['bug',_t('Something does not work')],['other',_t('Other|suggestion')]];
// Maker's tools: only for the account in QB_MAKER, and only on its own game
const maker=()=>!!window.QB_MAKER&&Cloud.user?.uid==window.QB_MAKER;
function suggBox(){const h=`<h3>${_t('Suggestions')}</h3>`;if(!Cloud.ready)return h+`<p class="muted">${_t('Suggestions need accounts, and accounts are not on yet in this copy of Questby.')}</p>`;
 return h+`<form id="sgf" class="sgf"><label>${_t('About')}<select id="sgk">${SGK.map(([k,n])=>`<option value="${k}">${n}</option>`).join('')}</select></label>
  <label>${_t('Your suggestion')}<textarea id="sgt" rows="4" maxlength="1000" required placeholder="${_t('What would you improve or add?')}"></textarea></label>
  <p class="muted">${_t('It is sent with your character’s name. Only the person who makes Questby reads it.')}</p>
  <div class="row"><button class="go">${_t('Send suggestion')}</button>${linked()?`<button type="button" class="alt" data-a="myid">${_t('Copy my ID')}</button>`:''}</div></form>`}
addEventListener('submit',async e=>{if(e.target.id!='sgf')return;e.preventDefault();const t=$('sgt').value.trim().slice(0,1000),k=$('sgk').value;if(!t)return;
 if(Date.now()-(S.sgAt||0)<6e4)return toast(_t('Wait a minute before sending another one'));
 try{await Cloud.sugg({n:selfN().slice(0,40),k,t,at:Date.now(),lang:I18n.lang.slice(0,5),pushed:false})}catch{return toast(_t('Could not send it. Check your connection.'))}
 S.sgAt=Date.now();save();$('sgt').value='';toast(_t('Thank you! Suggestion sent'))});
A.myid=()=>{const u=myUid();if(u)navigator.clipboard?.writeText(u).then(()=>toast(_t('ID copied')),()=>{})};
// Visiting a friend's town: their buildings and decorations on your map; nothing can be changed or saved, and you come back as you were
var visit=null;
function visitGo(u){const t=FR.pub[u]?.town;if(!t?.b)return;$('xd').close();visit={S:JSON.stringify(S),n:nick(u)};const k=Object.keys(t.b);S={...S,b:t.b,map:t.map,be:t.be||S.be,brg:t.brg||S.brg,pp:t.pp||[],q:[],g:[],at:k.includes('house')?'house':k[0]};
 document.body.classList.add('visit');let b=$('vbar');if(!b){b=document.createElement('div');b.id='vbar';b.className='vbar';document.body.append(b)}b.innerHTML=`<span>🏘️ ${_t('Town of')} ${esc(visit.n)}</span><button class="go" data-a="vback">${_t('Go back home')}</button>`;b.hidden=false;sel=null;A.tab('map');sync();draw();look(P[S.at].x,P[S.at].y)}
function visitEnd(){if(!visit)return;S=JSON.parse(visit.S);visit=null;catchUp();document.body.classList.remove('visit');$('vbar').hidden=true;sel=null;sync();draw();look(P[S.at].x,P[S.at].y);A.tab('fr');if(FR.again){FR.again=0;frLoad(1)}if(JT.wait)jtSoon(300)}
// Start something together: what, with whom, and how hard
function gnewOpen(K='wk'){if(!FR.f.length)return toast(_t('Add a friend first'));
 xOpen(`<h2 class="mkh">${_t('Start something together')}</h2><div class="seg3 wrap">${Object.entries(GK).filter(([k])=>JT.off||k!='boss').map(([k,v])=>`<button type="button" aria-pressed="${k==K}" data-a="gkind" data-v="${k}">${v[0]} ${v[1]}</button>`).join('')}</div>
  <form id="gform" class="gform"><label>${_t('What')}<input id="gt2" required maxlength="80" autocomplete="off" placeholder="${K=='wk'?_t('Go to the gym'):K=='str'?_t('Exercise every day'):_t('Move house')}"></label>
  ${K=='wk'?`<label>${_t('Times a week, each of you')}<input id="gn2" type="number" min="1" max="14" value="3" inputmode="numeric"></label>`:''}
  ${K.includes('boss')?`<label>${_t('Life (steps to defeat it)')}<input id="gn2" type="number" min="2" max="60" value="${K=='wboss'?6:10}" inputmode="numeric"></label><div class="seg3"><button type="button" aria-pressed="true" data-a="gmode" data-v="coop">${_t('Co-op: everyone hits it')}</button><button type="button" aria-pressed="false" data-a="gmode" data-v="split">${_t('Split: each does a share')}</button></div>${K=='wboss'?`<p class="muted">${_t('Every Monday it comes back with full life, for a new week.')}</p>`:''}`:''}
  ${K=='str'?`<label>${_t('Days')}<input id="gn2" type="number" min="3" max="60" value="7" inputmode="numeric"></label><p class="muted">${_t('Every day each of you marks it. If someone misses a day, the group loses a heart, not everything. Three hearts.')}</p>`:''}
  <fieldset class="pl0"><legend>${_t('How hard is it?')}</legend><div class="dif3">${[[20,_t('Easy')],[40,_t('Normal')],[80,_t('Hard')]].map(([x,n])=>`<button type="button" aria-pressed="${x==40}" data-a="gdif" data-v="${x}">${n}</button>`).join('')}</div></fieldset>
  <fieldset class="pl0"><legend>${_t('With')}</legend>${FR.f.map(f=>`<label class="lrc"><input type="checkbox" data-gw="${f.u}" ${JT.pre.includes(f.u)?'checked':''}><span>${faceS(f?.look,f?.u)}<b>${esc(nick(f.u))}</b></span></label>`).join('')}</fieldset>
  <p class="muted">${_t('Each part you do gives its XP and')} ${COOP.tick} 🪙; ${_t('doing it all together gives')} +${COOP.tx} XP ${_t('and')} +${COOP.tc} 🪙 ${_t('each. Up to')} ${COOP.x} XP ${_t('and')} ${COOP.c} 🪙 ${_t('a week from things together.')}</p>
  <div class="row"><button type="button" class="alt" data-a="xclose">${_t('Cancel')}</button><button class="go">${_t('Invite')}</button></div></form>`);const d=$('xd').dataset;$('xd').classList.add('coll');d.gk=K;d.gx=40;d.gm='coop'}
async function gnewSave(){const d=$('xd').dataset,K=d.gk,t=$('gt2').value.trim(),n=+($('gn2')?.value||0),w=[...document.querySelectorAll('[data-gw]:checked')].map(i=>i.dataset.gw);
 if(!t)return;if(!w.length)return toast(_t('Choose at least one friend'));const{F,db,uid}=await Cloud.fs(),cl=(v,a,b)=>Math.max(a,Math.min(b,v||a));
 const g={t,kind:K,owner:uid,mem:[uid],inv:w,names:{[uid]:selfN().slice(0,40)},x:+d.gx||40,at:Date.now(),start:plus(0),done:''};
 if(K=='wk')Object.assign(g,{n:cl(n,1,14),wk:{}});
 if(K.includes('boss')){const m=cl(n,2,60);Object.assign(g,{max:m,hp:m,mode:d.gm||'coop',hits:[],wk0:wkKey(),o:{s:Bosses.SHAPES[Math.random()*Bosses.SHAPES.length|0],th:Bosses.theme(t),c:Bosses.oldColour(t),f:fin(),tier:Bosses.tierOf(m)}})}
 if(K=='str')Object.assign(g,{days:cl(n,3,60),dd:{}});
 try{await F.addDoc(F.collection(db,'groups'),JSON.parse(JSON.stringify(g)));$('xd').close();frS().tab='tog';toast(_t('Invitation sent'));frLoad()}catch{toast(_t('Could not save it. Try again.'))}}
// Deleting the account: every trace of the player in friends goes first. Each part is tried on its own
async function frWipe({F,db,uid}){const s=S.fr||{},del=r=>F.deleteDoc(r).catch(()=>{}),all=async c=>(await F.getDocs(c).catch(()=>({docs:[]}))).docs;
 if(s.code)await del(F.doc(db,'codes',s.code));for(const i of s.inv||[])await del(F.doc(db,'invites',i.t));
 for(const d of await all(F.collection(db,'friends',uid,'list'))){await del(F.doc(db,'friends',d.id,'list',uid));await del(d.ref)}
 for(const o of s.out||[])await del(F.doc(db,'req',o.u,'in',uid));
 for(const c of['req','cheers','gifts'])for(const d of await all(F.collection(db,c,uid,'in')))await del(d.ref);
 for(const d of await all(F.collection(db,'blocks',uid,'list')))await del(d.ref);
 for(const k of['mem','inv'])for(const d of await all(F.query(F.collection(db,'groups'),F.where(k,'array-contains',uid)))){const g=d.data();
  if(g.owner==uid)await del(d.ref);else await F.updateDoc(d.ref,k=='mem'?{mem:F.arrayRemove(uid)}:{inv:F.arrayRemove(uid)}).catch(()=>{})}
 // What is shared: yours ends for everyone, and in the rest your name and your marks go with you. The others keep their copies
 for(const k of['mem','inv'])for(const d of await all(F.query(F.collection(db,'shared'),F.where(k,'array-contains',uid)))){const g=d.data();
  if(g.owner==uid)await del(d.ref);else await F.updateDoc(d.ref,k=='mem'?{mem:F.arrayRemove(uid),up:Date.now(),['names.'+uid]:F.deleteField(),['dn.'+uid]:F.deleteField()}:{inv:F.arrayRemove(uid),up:Date.now()}).catch(()=>{})}
 await del(F.doc(db,'pub',uid));await del(F.doc(db,'card',uid))}
const fq=async f=>{try{return await f(await Cloud.fs())}catch(e){toast(_t('Could not reach your friends. Check your connection.'));throw e}};
const ask=(t,go,body='',safe)=>xOpen(`<h2 class="mkh">${t}</h2>${body}<div class="row askb"><button class="alt" data-a="xclose">${_t('Cancel')}</button><button class="go${safe?'':' danger'}" data-a="fok">${_t('Yes')}</button></div>`,okFn=go);let okFn=null,gfK='';
Object.assign(A,{fok(){$('xd').close();okFn?.();okFn=null},ftab(v){frS().tab=v;save();draw();$('panel').scrollTop=0},
 fcopy(){navigator.clipboard?.writeText(frS().code).then(()=>toast(_t('Code copied')),()=>{})},
 async fnewc(){const s=frS(),old=s.code;await fq(async({F,db})=>{s.code='';await frPub();if(old)await F.deleteDoc(F.doc(db,'codes',old)).catch(()=>{})});save();toast(_t('New code. The old one no longer works.'));draw();if($('fcode'))A.faddw()},
 async finv(){const tok=rnd(20,'abcdefghijkmnpqrstuvwxyz23456789');await fq(({F,db,uid})=>F.setDoc(F.doc(db,'invites',tok),{u:uid,n:selfN().slice(0,40),exp:F.Timestamp.fromMillis(Date.now()+864e5)}));const s=frS();s.inv=[...(s.inv||[]).filter(i=>i.at>Date.now()-864e5),{t:tok,at:Date.now()}];save();
  const url=location.origin+location.pathname+'?inv='+tok;xOpen(`<h2 class="mkh">${_t('Invite link')}</h2><p class="muted" style="text-align:center">${_t('Whoever opens it becomes your friend. It works for 24 hours.')}</p><div class="qr" id="qr"></div><input class="lnk" readonly value="${esc(url)}" aria-label="${_t('Invite link')}"><div class="row"><button class="go" data-a="fshare" data-v="${esc(url)}">${_t('Share')}</button><button class="alt" data-a="xclose">${_t('Close')}</button></div>`);qrDraw(url)},
 fshare(v){if(navigator.share)navigator.share({title:'Questby',text:_t('Be my friend in Questby'),url:v}).catch(()=>{});else navigator.clipboard?.writeText(v).then(()=>toast(_t('Link copied')),()=>{})},
 async facc(u){const s=frS();s.known=[...new Set([...(s.known||[]),u])];await fq(async({F,db,uid})=>{const b=F.writeBatch(db);b.set(F.doc(db,'friends',uid,'list',u),{at:Date.now()});b.set(F.doc(db,'friends',u,'list',uid),{at:Date.now()});await b.commit();await F.deleteDoc(F.doc(db,'req',uid,'in',u))});toast(_t('You are now friends'));frLoad()},
 async fno(u){await fq(({F,db,uid})=>F.deleteDoc(F.doc(db,'req',uid,'in',u)));frLoad()},
 fblk(u){ask(_t('Block them? They will not be able to send you requests, and they stop being your friend.'),()=>fq(async({F,db,uid})=>{await F.setDoc(F.doc(db,'blocks',uid,'list',u),{at:Date.now()});for(const r of[F.doc(db,'req',uid,'in',u),F.doc(db,'friends',uid,'list',u),F.doc(db,'friends',u,'list',uid)])await F.deleteDoc(r).catch(()=>{});jtOut(u,1);frLoad()}))},
 frm(u){ask(_t('Remove this friend?'),()=>fq(async({F,db,uid})=>{for(const r of[F.doc(db,'friends',uid,'list',u),F.doc(db,'friends',u,'list',uid)])await F.deleteDoc(r).catch(()=>{});jtOut(u);frLoad()}))},
 // A friend can be cheered once a day, and once more for each new thing they do (a boss, a medal…)
 async cheer(v){const[u,k,e]=v.split(':'),at=+e||0,c=cheerOf(u);if(!CHE[k]||(at?c.e.includes(at):c.d==plus(0)))return;
  await fq(({F,db,uid})=>F.setDoc(F.doc(db,'cheers',u,'in',uid+'_'+(at?'e'+at:'d'+plus(0))),{from:uid,n:selfN().slice(0,40),k,at:Date.now()}));
  if(at)c.e=[at,...c.e].slice(0,30);else c.d=plus(0);save();
  document.querySelectorAll(at?`[data-a=cheer][data-v="${v}"]`:'.che').forEach(b=>{if(at)b.outerHTML='<span class="cdone">✓</span>';else if(b.querySelector(`[data-v^="${u}:"]`))b.innerHTML=cheerDone()});
  toast(CHE[k][0]+' '+_t('Sent to')+' '+nick(u))},
 fopen(u){profOpen(u,FR.pub[u],FR.f.find(f=>f.u==u))},fme(){profOpen('',pubOf())},
 fnick(u){xOpen(`<h2 class="mkh">✏️ ${_t('Nickname for')} ${esc(FR.f.find(f=>f.u==u)?.n||'')}</h2><p class="muted" style="text-align:center">${_t('Only you see it.')}</p><form id="nkf" data-u="${u}"><input id="nk" maxlength="30" autocomplete="off" value="${esc(frS().nick[u]||'')}"><div class="row"><button type="button" class="alt" data-a="fopen" data-v="${u}">${_t('Cancel')}</button><button class="go">${_t('Save')}</button></div></form>`);$('nk').focus()},
 fvisit(u){visitGo(u)},vback(){visitEnd()},
 fgift(v){const[u,k]=v.split('|');if(k!=null)gfK=k;const all=ITEMS.filter(x=>buyable(x)&&(!x.s||inSea())),K=[['',_t('All')],['skin',_t('Skins')],['pet',_t('Pets')],['wear',_t('Clothes')],['pa',_t('For pets')],['fx',_t('Trails')],['deco',_t('Decorations')],['bld',_t('Buildings')]],kd=x=>({hat:'wear',cape:'wear'})[x.k]||x.k,l=[...all].filter(x=>!gfK||kd(x)==gfK).sort((a,b)=>fullP(a)-fullP(b)),top=$('xd').querySelector('.gfl')?.scrollLeft||0,th=FR.pub[u]?.has||[];l.sort((a,b)=>th.includes(a.id)-th.includes(b.id));
  xOpen(`<h2 class="mkh">🎁 ${_t('A present for')} ${esc(nick(u))}</h2><p class="mkp muted">${_t('You have')} <b>🪙 ${coF(S.co||0)}</b></p><div class="ftb gfl">${K.map(([k,n])=>`<button type="button" aria-selected="${k==gfK}" data-a="fgift" data-v="${u}|${k}">${n}</button>`).join('')}</div>
  <div class="g3">${l.map(x=>`<button type="button" class="tl ${rC(x.t)}${(S.co||0)<fullP(x)?' far':''}${th.includes(x.id)?' jth':''}" data-a="fgift2" data-v="${u}|${x.id}"><span class="rk">${th.includes(x.id)?_t('They have it'):RAR[x.t]}</span>${artOf(x)}<span class="nm">${esc(nameOf(x))}<i>🪙 ${fullP(x)}</i></span></button>`).join('')}</div><div class="row"><button class="alt" data-a="xclose">${_t('Close')}</button></div>`);$('xd').classList.add('coll');$('xd').querySelector('.gfl').scrollLeft=top},
 fgift2(v){const[u,id]=v.split('|'),x=IT[id];if(!x)return;const p=fullP(x),no=p-(S.co||0);xOpen(`<div class="buy ${rC(x.t)}"><span class="rk">${RAR[x.t]}</span>${artOf(x)}</div><h2 class="mkh">${esc(nameOf(x))}</h2>
  ${no>0?`<p class="muted mkp">${_t('It costs')} 🪙 ${p}. ${_t('You need')} ${no} ${_t('more coins')}.</p>`:`<label>${_t('Message (optional)')}<textarea id="gm" rows="2" maxlength="140" placeholder="${_t('Write something to')} ${esc(nick(u))}"></textarea></label><p class="fine">${_t('It arrives wrapped. If they already have it, they get its coins.')}</p>`}
  <div class="row"><button class="alt" data-a="fgift" data-v="${u}">${_t('Back|return')}</button>${no>0?'':`<button class="go" data-a="fgift3" data-v="${v}">${_t('Send')} · 🪙 ${p}</button>`}</div>`)},
 async fgift3(v){const[u,id]=v.split('|'),x=IT[id];if(!x||FR.snd)return;const p=fullP(x),m=($('gm')?.value||'').trim().slice(0,140),at=Date.now(),s=frS();if((S.co||0)<p)return toast(_t('Not enough coins'));
  FR.snd=1;S.co-=p;s.gp={p,at};noUndo();save();$('xd').close();toast(_t('Wrapping it…'));
  try{const{F,db,uid}=await Cloud.fs();await Promise.race([F.addDoc(F.collection(db,'gifts',u,'in'),{from:uid,n:selfN().slice(0,40),item:id,at,...(m?{m}:{})}),new Promise((_,no)=>setTimeout(()=>no(new Error('slow')),12000))]);
   const s=frS();delete s.gp;s.sg=[{u,n:nick(u),item:id,at},...(s.sg||[])].slice(0,40);save();toast('🎁 '+_t('Sent to')+' '+nick(u)+'. '+_t('You will see here when they open it'))}
  catch{const s=frS();delete s.gp;S.co+=p;save();toast(_t('It could not be sent. Your coins are back.'))}finally{FR.snd=0;draw()}},
 gfopen(id){giftGo(id)},gfuse(id){const x=IT[id];$('xd').close();if(x&&has(id))act(()=>{if(!isOn(x))wWear(wCat(x),x)},_t('You are wearing it:')+' '+nameOf(x))},gfput(id){$('xd').close();A.wtown(id)},frtry(){FR.err='';frLoad()},
 fmode(v){frS().mode=v;save();frPubSoon();draw()},
 gnew(){JT.off?gnewOpen():A.jtnew()},gkind(v){gnewOpen(v)},gdif(v){$('xd').dataset.gx=v;document.querySelectorAll('[data-a=gdif]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v==v))},gmode(v){$('xd').dataset.gm=v;document.querySelectorAll('[data-a=gmode]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v==v))},
 async gtick(id){await fq(()=>grpTick(id))},
 async gjoin(id){await fq(({F,db,uid})=>F.updateDoc(F.doc(db,'groups',id),{mem:F.arrayUnion(uid),inv:F.arrayRemove(uid),['names.'+uid]:selfN().slice(0,40)}));toast(_t('You joined'));frS().tab='tog';frLoad()},
 async gno(id){await fq(({F,db,uid})=>F.updateDoc(F.doc(db,'groups',id),{inv:F.arrayRemove(uid)}));frLoad()},
 gmore(id){const g=FR.grp.find(x=>x.id==id),me=myUid();if(!g)return;const hist=(g.hits||[]).slice(-8).reverse();
  xOpen(`${grpCard(g,0)}${hist.length?`<div class="fsh"><b>${_t('Last hits')}</b></div><ul class="chl2">${hist.map(h=>`<li>${h.u==me?_t('You'):esc(nick(h.u))} · ${esc(h.at)}</li>`).join('')}</ul>`:''}
   <div class="row">${g.owner==me?`<button class="alt danger" data-a="gdel" data-v="${id}">${_t('Delete for everyone')}</button>`:`<button class="alt" data-a="gleave" data-v="${id}">${_t('Leave')}</button>`}<button class="alt" data-a="xclose">${_t('Close')}</button></div>`)},
 gleave(id){ask(_t('Leave it?'),()=>fq(async({F,db,uid})=>{await F.updateDoc(F.doc(db,'groups',id),{mem:F.arrayRemove(uid)});frLoad()}))},
 gdel(id){ask(_t('Delete it for everyone?'),()=>fq(async({F,db})=>{await F.deleteDoc(F.doc(db,'groups',id));frLoad()}))}});
// Sending a request with a code, saving a nickname, starting something together
addEventListener('submit',async e=>{const id=e.target.id;if(!['fadd','gform','nkf'].includes(id))return;e.preventDefault();
 if(id=='nkf'){const u=e.target.dataset.u,n=$('nk').value.trim();if(n)frS().nick[u]=n.slice(0,30);else delete frS().nick[u];save();A.fopen(u);draw();return}
 if(id=='gform')return gnewSave();
 const c=$('fcode').value.trim().toUpperCase().replace(/\s/g,'');if(!/^QB-[A-Z0-9]{4}-[A-Z0-9]{2}$/.test(c))return toast(_t('That code does not look right. It is like QB-7K4P-2M.'));
 await fq(async({F,db,uid})=>{const d=await F.getDoc(F.doc(db,'codes',c));const u=d.exists()&&d.data().u;if(!u)return toast(_t('No one has that code'));if(u==uid)return toast(_t('That is your own code'));
  await F.setDoc(F.doc(db,'req',u,'in',uid),{n:selfN().slice(0,40),look:myLook(),at:Date.now()}).then(()=>{const s=frS();s.out=[...s.out.filter(o=>o.u!=u),{u,c,at:Date.now()}];save();toast(_t('Request sent'));draw()},()=>toast(_t('Could not send it. Maybe you are already friends.')))})});
addEventListener('change',e=>{const t=e.target,s=S.fr;if(!s)return;if(t.dataset.fvis){s.vis[t.dataset.fvis]=t.checked?1:0;save();frPubSoon()}else if(t.dataset.fal){s.allow=t.checked?[...new Set([...s.allow,t.dataset.fal])]:s.allow.filter(u=>u!=t.dataset.fal);save();frPubSoon()}else if(t.id=='fntf'){s.notif=t.checked?1:0;save()}});
// A QR for the invite link, drawn by a small library (MIT) that is only downloaded when needed, checked against its hash
function qrDraw(url){const go=()=>{try{const q=qrcode(0,'M');q.addData(url);q.make();$('qr').innerHTML=q.createSvgTag({cellSize:5,margin:2,scalable:true})}catch{}};
 if(window.qrcode)return go();const s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/qrcode-generator@1.4.4/qrcode.js';s.integrity='sha384-8FWZA6BGMXhsfO+BLtrJK0We6gg5o1JyO8xQm6peWDEUs17ACA5ziE/NIAkl9z2k';s.crossOrigin='anonymous';s.onload=go;document.head.append(s)}
// Opening an invite link: become friends with whoever made it
async function invCheck(){const tok=new URLSearchParams(location.search).get('inv');if(!tok||!/^[a-z0-9]{20}$/.test(tok))return;if(!linked()){sessionStorage.setItem('qb-inv',tok);return}history.replaceState(null,'',location.pathname);
 await fq(async({F,db,uid})=>{const d=await F.getDoc(F.doc(db,'invites',tok)).catch(()=>null);const i=d?.exists()&&clean(d.data());if(!i)return toast(_t('This invite link has expired'));if(i.u==uid)return toast(_t('That is your own link'));
  ask(_t('Become friends with')+' '+esc(i.n)+'?',()=>fq(async({F,db,uid})=>{const s=frS();s.known=[...new Set([...(s.known||[]),i.u])];const b=F.writeBatch(db);b.set(F.doc(db,'friends',uid,'list',i.u),{at:Date.now(),inv:tok});b.set(F.doc(db,'friends',i.u,'list',uid),{at:Date.now(),inv:tok});await b.commit();frS().tab='f';toast(_t('You are now friends with')+' '+i.n);A.tab('fr');frLoad()}))})}
function frStart(){if(new URLSearchParams(location.search).get('go')=='nt'){history.replaceState(null,'',location.pathname);frS().tab='nt';A.tab('fr')}const p=sessionStorage.getItem('qb-inv');if(p&&linked()){history.replaceState(null,'','?inv='+p);sessionStorage.removeItem('qb-inv')}invCheck().catch(()=>{});if(!linked())return;
 // A present that was being sent when the app closed: the coins come back
 const g=S.fr?.gp;if(g){delete S.fr.gp;S.co=(S.co||0)+(+g.p||0);save()}frLoad(1);frLive()}
navigator.serviceWorker?.addEventListener('message',e=>{if(e.data=='go:nt'&&linked()&&!visit)goNt()});
addEventListener('visibilitychange',()=>{if(!document.hidden&&linked()&&Date.now()-FR.at>6e4){frLoad(1);frLive()}});addEventListener('online',()=>{if(linked()){frLoad(1);frLive()}});
// --- Shared with friends: one task, list or goal that several people keep at the same time. Its document (shared/{id}) has the name,
// the day, the comment, the steps and who has done what, and share.js joins it with your copy, which is still a normal one. The place,
// the tags, the attributes, the person, the reminders, the notes and the photos never leave your game.
// S.jt: {document: {id, k, m, l: your copy, own, mem, inv, names, b: the last version both sides knew}}. S.jtx: the ones being left ---
const JT={doc:{},inv:[],pend:{},fly:{},bad:{},un:[],u:'',ok:0,off:0,t:0,open:'',nx:0,pre:[]};
const JK={t:['📝',_t('Task')],l:['📋',_t('List')],g:['🏆',_t('Goal|add')]},JM={one:['🤝',_t('As a team')],all:['👯',_t('Each their own')]},
 JD={tone:_t('It is enough for one of you to do it. The XP goes to whoever does it.'),tall:_t('Each of you does your own and sees how the others are doing. If you all do it: +20 XP and +5 🪙.'),
  gone:_t('You share out the steps, and the final prize is for everyone.'),gall:_t('Each of you does all the steps and sees how the others are doing. If you all finish: +120 XP and +40 🪙.')};
const jtAt=(k,id)=>(k=='g'?S.g:S.q).find(o=>o.id==id),jtObj=l=>jtAt(l.k,l.l),jtId=q=>q.si||q.id,jtOth=l=>l.mem.filter(u=>u!=myUid());
function jtOf(o){if(!o||!S.jt)return;const g=o.g||o.id;for(const l of Object.values(S.jt))if(l.l==g)return l}
const jtN=(u,l)=>u==myUid()?_t('You'):nick(u)!='?'?nick(u):l?.names?.[u]||'?';
const jtF=(u,l)=>{const f=u==myUid()?{look:myLook()}:FR.f.find(f=>f.u==u);return f?faceS(f.look,u):`<span class="fpc nof">${esc([...jtN(u,l)][0]||'?')}</span>`};
function jtWith(l){const n=[...jtOth(l),...l.inv].map(u=>jtN(u,l));return _t('With')+' '+(n.length<2?n[0]||'…':n.length==2?`${n[0]} ${_t('and')} ${n[1]}`:`${n[0]} ${_t('and {n} more').replace('{n}',n.length-1)}`)}
// The faces of the others, one over the other. Whoever has not answered yet looks faded
function jtFs(l,n=3){const o=[...jtOth(l),...l.inv];return o.length?`<span class="jtf" role="img" aria-label="${esc(jtWith(l))}">${o.slice(0,n).map(u=>l.inv.includes(u)?`<i>${jtF(u,l)}</i>`:jtF(u,l)).join('')}${o.length>n?`<b>+${o.length-n}</b>`:''}</span>`:''}
// The button on a task, a list or a goal: to share it, or who has it
function jtChip(k,o){const l=jtOf(o);if(l)return`<button type="button" class="jtc on" data-a="jtw" data-v="${k}:${o.id}">${jtFs(l)}<span><b>${esc(jtWith(l))}</b><small>${l.inv.length&&!jtOth(l).length?_t('Waiting for an answer'):JM[l.m][1]}</small></span>${I('next')}</button>`;
 return Cloud.ready&&!JT.off&&!visit&&!isDone(o)?`<button type="button" class="jtc" data-a="jtw" data-v="${k}:${o.id}">${I('padd')}<span>${_t('Share with a friend')}</span></button>`:''}
const jtNote=o=>{const l=jtOf(o);return l?`👥 ${esc(jtWith(l))}: ${_t('what you change here changes for everyone.')}`:''};
const jtBye=(o,m)=>{const l=jtOf(o);return l&&!o.g&&jtOth(l).length?_t('Deleted only from your town: the others keep it.'):m};
// How each one is doing. Yours comes from your game, which is always up to date
function jtPg(l,u,o){const me=u==myUid(),d=l.b.dn[u]||{},T=Object.keys(l.b.it),L=l.k=='g'?steps(o):o.items,of=me?L.length:T.length,by=x=>l.k=='g'?isDone(x)&&!x.sby:x.d&&!x.by,
  n=me?L.filter(by).length:T.filter(i=>d[i]).length,w=me?(o.sby?'':o.done):d._,f=!!w&&(l.k=='g'||isDone({...o,done:w}));return{n,of,f,p:f?1:of?n/of:0,t:f?'✓ '+dayName(w):l.m=='one'?(n?_t('Has done {n}').replace('{n}',n):''):of?`${n} ${_t('of')} ${of}`:_t('Pending')}}
const jtList=(l,o,own)=>`<ul class="jtl">${l.mem.map(u=>{const p=jtPg(l,u,o);return`<li>${jtF(u,l)}<span><b>${esc(jtN(u,l))}</b>${p.t?`<small${p.f?' class="ok"':''}>${esc(p.t)}</small>`:''}${l.m=='all'&&p.of?`<span class="bar"><i style="width:${p.p*100}%"></i></span>`:''}</span>${own&&u!=myUid()?`<button type="button" class="ib" data-a="jtk" data-v="${u}" aria-label="${_t('Take out')}: ${esc(jtN(u,l))}">${I('x')}</button>`:''}</li>`}).join('')}${l.inv.map(u=>`<li class="w">${jtF(u,l)}<span><b>${esc(jtN(u,l))}</b><small>${_t('Has not answered yet')}</small></span>${own?`<button type="button" class="ib" data-a="jtk" data-v="${u}" aria-label="${_t('Take out')}: ${esc(jtN(u,l))}">${I('x')}</button>`:''}</li>`).join('')}</ul>`;
// The window: with whom and how, or how it is going once it is shared
let JW=null;
function jtWin(k,id){if(!jtAt(k,id))return;JW={k,id,to:new Set(JT.pre),m:'one'};JT.pre=[];jtWd()}
function jtWd(){const{k,id,to,m}=JW,o=jtAt(k,id),X=$('xd');if(!o)return X.close();const l=jtOf(o),me=myUid(),own=l?.own==me,y=X.open&&X.dataset.v=='w'?X.scrollTop:0,h2=`<h2 class="mkh">${esc(o.t)}</h2>`,
  bk=k=='g'?`<button type="button" class="alt" data-a="xclose">${_t('Close')}</button>`:`<button type="button" class="alt" data-a="jtback">${_t('Back|return')}</button>`,
  pick=L=>`<div class="jtg">${L.map(f=>`<button type="button" data-a="jtu" data-v="${f.u}" aria-pressed="${to.has(f.u)}">${faceS(f.look,f.u)}<b>${esc(nick(f.u))}</b></button>`).join('')}</div>`;let h;
 if(!linked())h=emp('👥',_t('Share with friends'),_t('You need an account so that your friends can see it. Your game stays private.'),'login',_t('Sign in or create an account'))+`<div class="xb">${bk}</div>`;
 else if(!l&&!FR.f.length&&!FR.at){h=`<p class="jtt">${_t('Share')}</p>${h2}<p class="muted mkp">${FR.err||_t('Loading…')}</p><div class="xb">${bk}</div>`;if(!FR.busy&&!FR.err)frLoad();if(!FR.err)setTimeout(()=>{if(X.open&&X.dataset.v=='w'&&JW?.id==id)jtWd()},700)}
 else if(!l&&!FR.f.length)h=emp('👋',_t('Add a friend first'),_t('Then you can share tasks, lists and goals with them.'),'jtadd',_t('Add a friend'))+`<div class="xb">${bk}</div>`;
 else if(!l)h=`<p class="jtt">${_t('Share')}</p>${h2}<h3>${_t('With whom?')}</h3>${pick(FR.f)}${k=='l'?`<div class="jtm jt1"><div><i>🤝</i><span><b>${JM.one[1]}</b><small>${_t('You all add things and tick them off on the same list.')}</small></span></div></div>`:`<h3>${_t('How?')}</h3><div class="jtm">${Object.entries(JM).map(([v,[i,n]])=>`<button type="button" data-a="jtmd" data-v="${v}" aria-pressed="${m==v}"><i>${i}</i><span><b>${n}</b><small>${JD[k+v]}</small></span></button>`).join('')}</div>`}
  <p class="fine jti">🔒 ${k=='l'?_t('They see the name and what is on the list. Your tags and the building stay with you.'):_t('They see the name, the day, the comment and the steps. Your notes, photos, tags and attributes stay with you.')}</p><div class="xb"><button type="button" class="go" data-a="jtok">${_t('Share')}</button>${bk}</div>`;
 else{const F=own?FR.f.filter(f=>!l.mem.includes(f.u)&&!l.inv.includes(f.u)):[];h=`<p class="jtt">${JM[l.m].join(' ')}</p>${h2}${own||!l.mem.includes(l.own)?'':`<p class="muted mkp">${_t('Shared by')} ${esc(jtN(l.own,l))}</p>`}${jtList(l,o,own)}
  ${F.length&&l.mem.length+l.inv.length<7?`<h3>${_t('Add someone else')}</h3>${pick(F)}${to.size?`<div class="xb"><button type="button" class="go" data-a="jtok">${_t('Invite')}</button></div>`:''}`:''}<div class="xb"><button type="button" class="alt red" data-a="jtx">${own?_t('Stop sharing'):_t('Leave it')}</button>${bk}</div>`}
 xOpen(h);X.dataset.v='w';X.scrollTop=y}
// Your copy, in the shape of the document
function jtRaw(l,o){const B=l.b.dn,me=myUid(),at=o.k=='side'&&o.dl;
 if(l.k=='g'){const s=Share.order(steps(o),'so'),b=boOf(o);return{f:{t:o.t,w:o.w,x:o.x??200,bo:{s:b.s,th:b.th,c:b.c||Bosses.COL[b.th]},learn:o.learn,day:o.dl,time:o.dlt},
  it:s.map(q=>[jtId(q),{t:q.t,o:q.so,how:q.how,x:xpOf(q),kd:q.k,day:q.day,time:q.time,a:(q.after||[]).map(i=>{const a=s.find(x=>x.id==i);return a&&jtId(a)}).filter(Boolean)},isDone(q)?q.done:'',q.sby||'']),done:o.done||'',by:o.sby||''}}
 for(const i of o.items)i.id??=uid();Share.order(o.items,'o');
 return{f:{t:o.t,how:o.how,x:xpOf(o),li:o.shop?lsI(o):'',kd:at?'main':o.k,day:at?o.dl:o.day,time:at?o.dlt:o.time,n:o.n,rp:o.rp,wd:o.wd},it:o.items.map(i=>[i.id,{t:i.t,o:i.o},i.d?B[i.by||me]?.[i.id]||plus(0):'',i.by||'']),done:o.done||'',by:o.sby||'',rep:o.k=='daily'}}
// Something done by someone else gives you nothing by itself, and taking it back does not take anything from you
function jtDone(o,a,b,N,t){if(b.d>a.d){o.won=0;o.wa=null;o.co=0;if(b.by)N?.push({k:'sd',u:b.by,t})}else if(!b.d&&o.won&&!a.by){S.xp=Math.max(0,S.xp-o.won);give(o.wa,-1);uncoin(o.co,a.d);o.won=0;o.wa=null;o.co=0}
 o.done=b.d;if(b.by)o.sby=b.by;else delete o.sby}
// Two people can say at the same time «this step goes after that one» and the opposite. The step that is first in the list wins
function jtLoop(s){const at=new Map(s.map((q,i)=>[q.id,i])),K=new Map(s.map(q=>[q.id,[]])),far=(a,b,seen=new Set())=>a==b||!seen.has(a)&&!!seen.add(a)&&K.get(a).some(x=>far(x,b,seen));
 for(const back of[1,0])for(const q of s)for(const i of q.after||[])if(at.has(i)&&(at.get(i)<at.get(q.id))==!!back&&!far(i,q.id))K.get(q.id).push(i);
 for(const q of s)if(q.after?.length!=K.get(q.id).length)q.after=K.get(q.id)}
// Puts in your copy (L) what has changed (n). N gathers the news; without it, it is a new copy and gives nothing
function jtApply(l,o,L,n,N,p){const me=myUid(),F=n.f,df=k=>!Share.eq(L.f[k],F[k]),mine=(D,i,r)=>Share.mine(l,me,D,i,r),gone=i=>L.it[i]&&!n.it[i],dif=(a,b)=>a.d!=b.d||a.by!=b.by;
 if(df('t'))o.t=F.t;
 if(l.k!='g'){if(df('how'))o.how=F.how||'';if(df('x')&&F.x)o.x=F.x;if(df('li')&&LSIC.includes(F.li))o.li=F.li;
  if(['kd','day','time','n','rp','wd'].some(df))Object.assign(o,{k:F.kd||'side',day:F.day||'',time:F.time||'',n:F.n||1,rp:F.rp||'n',wd:F.wd||[],dl:'',dlt:''});
  const it=o.items.filter(i=>!gone(i.id));for(const[id,x]of Object.entries(n.it)){let i=it.find(y=>y.id==id);if(!i)it.push(i={id,t:x.t,o:x.o,d:false});else if(!Share.eq(L.it[id],x)){i.t=x.t;i.o=x.o}
   const a=mine(L.dn,id),b=mine(n.dn,id);if(dif(a,b)||!L.it[id]){i.d=!!b.d;if(b.by)i.by=b.by;else delete i.by}}
  o.items=it.sort((a,b)=>(a.o||0)-(b.o||0)||(a.id<b.id?-1:1));const r=o.k=='daily',a=mine(L.dn,'_',r),b=mine(n.dn,'_',r);if(dif(a,b))jtDone(o,a,b,N,o.t);return}
 if(df('w'))o.w=F.w||'';if(df('x')&&F.x)o.x=F.x;if(df('learn'))o.learn=F.learn?1:0;if(df('day')||df('time')){o.dl=F.day||'';o.dlt=F.time||''}
 if(df('bo')&&F.bo&&Bosses.SHAPES.includes(F.bo.s)&&Bosses.THEMES.includes(F.bo.th))o.bo={...F.bo,f:o.bo?.f||fin()};
 let s=steps(o);p??=s[0]?.p||'house';s=s.filter(q=>!gone(jtId(q)));const nw=[];
 for(const[id,x]of Object.entries(n.it)){let q=s.find(q=>jtId(q)==id),is=!!q;if(!q){const free=![...S.q,...S.g].some(y=>y.id==id);q={...Q(x.t,p,'side'),g:o.id,how:'',who:'',after:[],...(free?{id}:{si:id})};s.push(q)}
  if(!is||!Share.eq(L.it[id],x)){Object.assign(q,{t:x.t,so:x.o,how:x.how||'',x:x.x,k:x.kd||'side',day:x.day||'',time:x.time||'',...(x.kd=='daily'?{n:x.n||1,rp:x.rp||'n',wd:x.wd||[]}:{})});nw.push([q,x])}}
 for(const[q,x]of nw)q.after=(x.a||[]).map(i=>s.find(y=>jtId(y)==i)?.id).filter(Boolean);
 for(const q of s){const i=jtId(q);if(!n.it[i])continue;const a=mine(L.dn,i),b=mine(n.dn,i);if(dif(a,b))jtDone(q,a,b,N,q.t+' · '+o.t)}
 s.sort((a,b)=>(a.so||0)-(b.so||0)||(a.id<b.id?-1:1));s.forEach((q,i)=>q.fin=i==s.length-1);jtLoop(s);S.q=S.q.filter(q=>q.g!=o.id).concat(s);
 // The goal: when someone else finishes it, or you both finish the last steps apart, everyone wins it
 const a=mine(L.dn,'_'),b=mine(n.dn,'_'),win=(d,by)=>{o.done=d;if(by)o.sby=by;else delete o.sby;const r=N&&(by||l.m=='one')?coopGive(o.x??200,COOP.tc):{x:0,c:0};o.won=r.x;o.wa=share(r.x,atsOf(o),o.sp);give(o.wa);o.co=r.c;if(r.x||r.c)N.push({k:'tw',t:o.t,x:r.x,c:r.c})};
 if(b.d&&!o.done)win(b.d,b.by);else if(!b.d&&o.done&&a.d){if(o.sby)uncoin(o.co,'');reopen(o);o.co=0}else if(dif(a,b)){o.done=b.d;if(b.by)o.sby=b.by;else delete o.sby}
 if(l.m=='one'&&!o.done&&s.length&&s.every(isDone)&&N)win(plus(0),'')}
// When each one has done their own, there is a bit more for everyone, once (or once each time, if it repeats)
function jtAll(l,R,o,N){if(l.m!='all'||R.mem.length<2)return;const rep=l.k!='g'&&o.k=='daily',ok=d=>!!d&&(!rep||isDone({...o,done:d}));if(ok(l.pd)||!R.mem.every(u=>ok(R.dn[u]?._)))return;
 l.pd=plus(0);const r=l.k=='g'?coopGive(COOP.tx,COOP.tc):coopGive(20,5);N.push({k:'tw',t:o.t,x:r.x,c:r.c})}
// A week after finishing it, it stops being shared and stays as one of your own things
function jtOld(l,R,o){if(l.k!='g'&&o.k=='daily'||!o.done)return false;if(l.m=='one')return o.done<=plus(-7);const d=R.mem.map(u=>R.dn[u]?._||'');return o.done<=plus(-30)||d.every(Boolean)&&d.every(x=>x<=plus(-7))}
// While you have its form open, what others change waits, so that saving the form does not take it back
const jtBusy=(l,o)=>$('dlg').open&&edit&&(edit.id==o.id||edit.g==o.id)||$('gd').open&&D?.id==o.id||$('xd').open&&$('xd').dataset.v=='f:'+o.id;
const jtSoon=(t=1200)=>{if(!S.jt&&!S.jtx&&!JT.ok)return;clearTimeout(JT.t);JT.t=setTimeout(jtSync,t)};
function jtSync(){clearTimeout(JT.t);if(!JT.ok||!linked())return;if(visit){JT.wait=1;return}const me=myUid(),T=S.jt??={},t0=JSON.stringify([T,S.jtx]),l0=level(S.xp),N=[];let ch=0,late=0;JT.wait=0;
 for(const id of Object.keys(S.jtx||{}))if(!JT.fly['x'+id]){if(JT.doc[id])jtGo2(id,S.jtx[id]);else delete S.jtx[id]}
 for(const[id,R]of Object.entries(JT.doc))if(!T[id]&&!S.jtx?.[id]&&R.mem.includes(me)){jtTake(id,R);ch=1}
 for(const[id,l]of Object.entries(T)){const R=JT.doc[id],o=jtObj(l),nw=k=>N.push({...k,t:o?.t||'?',l});
  if(!R&&(JT.pend[id]||l.nw&&Date.now()-l.nw<6e4))continue;
  if(!R||!R.mem.includes(me)){if(!l.nw&&o&&!o.done&&l.own!=me&&l.mem.includes(me))nw({k:'se',u:l.own});delete T[id];ch=1;continue}
  delete l.nw;
  // Your copy is gone: when it can no longer be undone, you leave
  if(!o){l.gone??=Date.now();if(Date.now()-l.gone>9e3)jtLeave(id);else late=1;continue}
  delete l.gone;if(jtBusy(l,o)){JT.wait=1;continue}
  const L=Share.local(l,me,jtRaw(l,o)),{n,up}=Share.merge(l.b,L,R),M=[];if(!Share.same(n,L)){jtApply(l,o,L,n,M);ch=1}
  if(!o.done||o.k=='daily'){for(const u of R.mem)if(u!=me&&!l.mem.includes(u))nw({k:'sj',u});for(const u of l.mem)if(u!=me&&!R.mem.includes(u))nw({k:'sl',u})}
  if(l.mem.length!=R.mem.length||l.inv.length!=R.inv.length)ch=1;
  Object.assign(l,{mem:R.mem,inv:R.inv,names:{...l.names,...R.names},b:{f:R.f,it:R.it,dn:R.dn}});jtAll(l,R,o,M);N.push(...M.map(x=>({...x,l})));
  if(jtOld(l,R,o)||R.mem.length<2&&!R.inv.length)jtLeave(id);else if(Object.keys(up).length)jtSend(id,up)}
 if(late)JT.t=setTimeout(jtSync,3e3);
 if(ch||N.length)noUndo();jtNews(N);if(ch||JSON.stringify([T,S.jtx])!=t0)save();
 if(ch||N.length){if(level(S.xp)>l0)flash(`⬆️ ${_t('You have reached level')} ${level(S.xp)}`,()=>A.tab('hero'));jtRe()}
 if(JT.open&&T[JT.open]){const l=T[JT.open];JT.open='';jtSee(l)}}
// The news: one notice for each thing (the last one), and a short message while the app is open
function jtNews(N){const s=frS(),F=[];for(const{k,u,t,x,c,l}of N){const n=u?jtN(u,l):'';if(u||k=='tw'){s.nt=(s.nt||[]).filter(y=>!(y.j==l.id&&y.k==k&&y.u==u));ntAdd({k,j:l.id,t:String(t).slice(0,160),...(u?{u,n}:{x,c})})}
  if(k=='tw'||!ntSeen())F.push([k=='tw'?`🎉 ${t}: ${_t('done together!')} +${x} XP · +${c} 🪙`:JV[k][0]+` ${n} ${JV[k][1]} «${t}»`,l,k])}
 if(!s.notif)return;F.forEach(([t,l,k])=>flash(t,()=>jtSee(l),k=='tw'?0:1))}
const JV={sd:['✅',_t('has done')],sj:['🤝',_t('has joined')],sl:['👋',_t('has left')],se:['🔓',_t('has stopped sharing')]};
// Draws what has arrived: the page, and the sheet you have open, without taking away what you are writing
function jtRe(){sync();frDraw();const X=$('xd'),[k,id]=(X.open&&X.dataset.v||'').split(':');if(!k)return;const y=X.scrollTop;
 if(k=='l'&&lsOf(id)){if(!isDone(lsOf(id))&&$('shi')&&document.activeElement==$('shi')){X.querySelector('.shl').innerHTML=lsUl(lsOf(id));return}listaOpen(id)}else if(k=='t'&&S.q.some(q=>q.id==id&&!isDone(q)))tskOpen(id);else if(k=='w')jtWd();else if(k=='n')return;else if(k!='f')X.close();X.scrollTop=y}
const jtSee=l=>{const o=jtObj(l);if(!o||visit)return;for(const d of document.querySelectorAll('dialog[open]'))d.close();if(l.k=='g'){A.tab('list');A.goal(o.id)}else{if(tab=='fr'||tab=='shop')A.tab('list');isDone(o)?A.edit(o.id):l.k=='l'?listaOpen(o.id):tskOpen(o.id)}};
// Something that has been shared with you, or an older copy of your game that did not know it was shared
function jtTake(id,R){const me=myUid(),l={id,k:R.k,m:R.m,own:R.owner,mem:R.mem,inv:R.inv,names:R.names,l:'',b:{f:{},it:{},dn:{}}},p=ids.find(i=>P[i].m==R.b)||guess(R.f.t).p||'house';
 let o=(R.k=='g'?S.g:S.q).find(o=>o.jd==id)||R.owner==me&&jtAt(R.k,R.lid);if(!o||jtOf(o)||R.k!='g'&&(R.k=='l')!=!!o.shop||o.g){o=R.k=='g'?{id:uid(),type:'boss',t:R.f.t,ats:[],sp:'eq',learn:0,w:'',x:200,done:'',won:0,c:plus(0)}:{...Q(R.f.t,p,'side'),how:'',...(R.k=='l'?{shop:1,li:LSIC[0]}:{ats:[],sp:'eq',x:R.f.x})};(R.k=='g'?S.g:S.q).push(o)}
 l.l=o.id;o.jd=id;S.jt[id]=l;const L=Share.local(l,me,jtRaw(l,o)),t=new Set(Object.values(R.it).map(i=>i.t)),n={f:R.f,it:{...R.it},dn:{...R.dn,[me]:{...R.dn[me]}}};
 for(const[i,x]of Object.entries(L.it))if(!n.it[i]&&!t.has(x.t))n.it[i]=x;for(const[i,d]of Object.entries(L.dn[me]||{}))if(i=='_'||n.it[i])n.dn[me][i]??=d;
 jtApply(l,o,L,n,null,p);l.b={f:R.f,it:R.it,dn:R.dn}}
// What the server refuses is not sent again for a minute, so that a mistake cannot go round in circles
const jtNo=(k,j)=>JT.bad[k]?.j==j&&Date.now()-JT.bad[k].t<6e4;
async function jtSend(id,up){const j=JSON.stringify(up);if(JT.fly[id]==j||jtNo(id,j))return;JT.fly[id]=j;
 try{const{F,db}=await Cloud.fs(),a=['up',Date.now()];for(const[p,v]of Object.entries(up))a.push(new F.FieldPath(...p.split('.')),v===Share.DEL?F.deleteField():v);await F.updateDoc(F.doc(db,'shared',id),...a)}catch{JT.bad[id]={j,t:Date.now()}}finally{if(JT.fly[id]==j)delete JT.fly[id]}}
// Leaving (1) or, for whoever shared it, ending it for everyone (2). Your copy stays with you, and theirs with them
function jtLeave(id,end){const l=S.jt?.[id];if(!l)return;const o=jtObj(l);if(o)delete o.jd;delete S.jt[id];(S.jtx??={})[id]=end||l.mem.length<2?2:1;jtGo2(id,S.jtx[id])}
async function jtGo2(id,w){const k='x'+id;if(JT.fly[k]||jtNo(k,w))return;JT.fly[k]=1;try{const{F,db,uid}=await Cloud.fs(),r=F.doc(db,'shared',id);if(w==2)await F.deleteDoc(r);else await F.updateDoc(r,{mem:F.arrayRemove(uid),up:Date.now()});if(S.jtx?.[id]){delete S.jtx[id];save()}}catch{JT.bad[k]={j:w,t:Date.now()}}finally{delete JT.fly[k]}}
async function jtMake(k,id,m,to){const o=jtAt(k,id),me=myUid();if(!o||jtOf(o))return;if(!navigator.onLine)return toast(_t('You need a connection to share.'));
 const no=()=>toast(_t('It could not be shared. Check your connection.')),c=await Cloud.fs().catch(()=>{});if(!c)return no();const{F,db}=c,r=F.doc(F.collection(db,'shared')),now=Date.now(),names={[me]:selfN().slice(0,40)},l={id:r.id,k,m:k=='l'?'one':m,l:id,own:me,mem:[me],inv:to,names,nw:now,b:{f:{},it:{},dn:{}}},L=Share.local(l,me,jtRaw(l,o));
 (S.jt??={})[r.id]=l;o.jd=r.id;noUndo();save();
 try{await Promise.race([F.setDoc(r,{k,m:l.m,owner:me,mem:[me],inv:to,names,lid:id,b:String(P[k=='g'?steps(o)[0]?.p:o.p]?.m||'').slice(0,40),at:now,up:now,...L}),new Promise((_,no)=>setTimeout(()=>no(new Error('slow')),12000))]);return 1}
 catch{delete S.jt[r.id];(S.jtx??={})[r.id]=2;delete o.jd;save();no()}}
// While the app is open, it hears at once what the others change. Without the new rules in Firestore, sharing stays off and hidden
async function jtLive(){const me=myUid();if(!linked()||JT.u==me)return;JT.un.forEach(f=>f());Object.assign(JT,{un:[],u:me,ok:0,doc:{},inv:[],pend:{}});
 try{const{F,db,uid}=await Cloud.fs(),q=k=>F.query(F.collection(db,'shared'),F.where(k,'array-contains',uid)),bad=e=>{JT.u='';JT.ok=0;if(e?.code=='permission-denied'&&!JT.off){JT.off=1;draw()}};
  JT.un.push(F.onSnapshot(q('mem'),{includeMetadataChanges:true},r=>{if(r.metadata.fromCache)return;const D={};JT.pend={};
   for(const d of r.docs){if(!Share.id(d.id))continue;if(d.metadata.hasPendingWrites){JT.pend[d.id]=1;if(JT.doc[d.id])D[d.id]=JT.doc[d.id];continue}const R=Share.read(d.data());if(R)D[d.id]=R}JT.doc=D;JT.ok=1;JT.off=0;jtSync()},bad),
  F.onSnapshot(q('inv'),r=>{if(r.metadata.fromCache)return;const s=frS();JT.inv=r.docs.map(d=>{const R=Share.id(d.id)&&Share.read(d.data());return R&&{...R,id:d.id}}).filter(R=>R&&!R.mem.includes(uid)).sort((a,b)=>b.at-a.at).slice(0,20);
   const nw=JT.inv.filter(R=>!(s.jseen||[]).includes(R.id));s.jseen=JT.inv.map(R=>R.id);if(nw.length){save();if(s.notif&&!ntSeen())flash('🤝 '+(nw.length>1?_t('You have {n} new invitations').replace('{n}',nw.length):jtN(nw[0].owner,nw[0])+' '+_t('wants to share with you:')+' '+nw[0].f.t),goNt)}frDraw()},bad))}catch{JT.u=''}}
const jtAsks=()=>JT.inv.filter(R=>!FR.at||FR.f.some(f=>f.u==R.owner));
const jtAsk=(R,yn)=>{const n=Object.keys(R.it).length;return askRow(ntFace(R.owner,JK[R.k][0],jtN(R.owner,R)),`<b>${esc(jtN(R.owner,R))}</b> ${_t('wants to share with you:')} <b>${esc(R.f.t)}</b>`,[JK[R.k][1],n?R.k=='g'?`${n} ${n==1?_t('step'):_t('steps')}`:`${n} ${n==1?_t('thing'):_t('things')}`:'',R.k=='l'?'':JM[R.m][1]].filter(Boolean).join(' · '),yn('jty','jtn',R.id))};
// What you share, in Together
function jtTog(){const l=Object.values(S.jt||{}).map(l=>[l,jtObj(l)]).filter(([,o])=>o),on=l.filter(([,o])=>!o.done||o.k=='daily');return on.length?`<h3 class="ntd">${_t('Shared')}</h3><div class="jts">${on.map(([,o])=>anyRow(o,1)).join('')}</div>`:''}
const jtMn=(a,v,i,n,s)=>`<button type="button" class="jtr" data-a="${a}" data-v="${v}"><i>${i}</i><span><b>${n}</b><small>${s}</small></span>${I('next')}</button>`;
function jtNew(){xOpen(`<h2 class="mkh">${_t('What do you want to share?')}</h2>${jtMn('jtp','t','📝',_t('A task'),_t('Taking out the rubbish, buying the tickets…'))}${jtMn('jtp','l','📋',_t('A list'),_t('Shopping, a suitcase, presents…'))}${jtMn('jtp','g','🏆',_t('A goal'),_t('Moving house, a trip, a race…'))}${jtMn('gkind','wk',...GK.wk,_t('For example, the gym 3 times a week'))}${jtMn('gkind','wboss',...GK.wboss,_t('Something you do between all of you, every week'))}<div class="xb"><button type="button" class="alt" data-a="xclose">${_t('Close')}</button></div>`)}
function jtPick(k){const l=(k=='g'?S.g.filter(g=>!g.done):S.q.filter(q=>!q.g&&!isDone(q)&&!!q.shop==(k=='l')).sort(ord)).filter(o=>!jtOf(o)).slice(0,40);
 xOpen(`<h2 class="mkh">${k=='t'?_t('Which task?'):k=='l'?_t('Which list?'):_t('Which goal?')}</h2><div class="xb"><button type="button" class="go" data-a="jtnw" data-v="${k}">${I('plus')} ${_t('Create a new one')}</button></div>${l.length?`<h3>${_t('One you already have')}</h3>${l.map(o=>jtMn('jtw',k+':'+o.id,k=='l'?lsI(o):JK[k][0],esc(o.t),k=='g'?`${steps(o).length} ${_t('steps')}`:esc([P[o.p]?.n,o.day?dayName(o.day):''].filter(Boolean).join(' · ')))).join('')}`:''}<div class="xb"><button type="button" class="alt" data-a="jtnew">${_t('Back|return')}</button></div>`)}
// An answer that could not be sent: the question is there again
const jtBk=R=>{if(!JT.inv.some(x=>x.id==R.id))JT.inv.unshift(R);draw()};
// Creating something to share: when it is saved, the window to choose with whom opens
const jtAfter=(k,id)=>{if(!JT.nx)return;JT.nx=0;setTimeout(()=>jtWin(k,id),350)};
// Someone who stops being your friend leaves what you share, and you leave what they share (or, if you block them, everything with them)
const jtOut=(u,all)=>{for(const l of Object.values(S.jt||{})){if(l.own==myUid()&&[...l.mem,...l.inv].includes(u))Cloud.fs().then(({F,db})=>F.updateDoc(F.doc(db,'shared',l.id),{mem:F.arrayRemove(u),inv:F.arrayRemove(u),up:Date.now()})).catch(()=>{});else if(l.own==u||all&&l.mem.includes(u))jtLeave(l.id)}save()};
Object.assign(A,{jtw(v){const i=v.indexOf(':');jtWin(v.slice(0,i),v.slice(i+1))},jtu(u){JW.to.has(u)?JW.to.delete(u):JW.to.add(u);jtWd()},jtmd(m){JW.m=m;jtWd()},jtback(){JW.k=='l'?listaOpen(JW.id):tskOpen(JW.id)},jtadd(){$('xd').close();A.faddw()},
 async jtok(){const{k,id,to,m}=JW,o=jtAt(k,id),l=jtOf(o),T=[...to].slice(0,6);if(!T.length)return toast(_t('Choose at least one friend'));if(JT.bz)return;JT.bz=1;
  try{if(l){const inv=[...new Set([...l.inv.filter(u=>FR.f.some(f=>f.u==u)),...T])].slice(0,6);await fq(({F,db})=>F.updateDoc(F.doc(db,'shared',l.id),{inv,up:Date.now()})).then(()=>{l.inv=inv;save()})}else if(!await jtMake(k,id,m,T))return;JW.to.clear();toast(_t('Invitation sent'));draw();if($('xd').open&&$('xd').dataset.v=='w')jtWd()}catch{}finally{JT.bz=0}},
 jtk(u){const l=jtOf(jtAt(JW.k,JW.id));if(l)ask(_t('Take {n} out?').replace('{n}',esc(jtN(u,l))),()=>fq(({F,db})=>F.updateDoc(F.doc(db,'shared',l.id),{mem:F.arrayRemove(u),inv:F.arrayRemove(u),up:Date.now()})).catch(()=>{}),`<p class="muted mkp">${_t('They keep their copy, but it no longer changes with yours.')}</p>`)},
 jtx(){const l=jtOf(jtAt(JW.k,JW.id));if(!l)return;const own=l.own==myUid();ask(own?_t('Stop sharing it?'):_t('Leave it?'),()=>{noUndo();jtLeave(l.id,own);save();draw();toast(own?_t('No longer shared. Everyone keeps their copy.'):_t('You have left it. Your copy stays with you.'))},`<p class="muted mkp">${own?_t('Everyone keeps their own copy, and from now on each one goes its own way.'):_t('Your copy stays with you, but it no longer changes with the others.')}</p>`)},
 async jty(id){const R=JT.inv.find(x=>x.id==id);if(!R)return;JT.inv=JT.inv.filter(x=>x!=R);draw();try{await fq(({F,db,uid})=>F.updateDoc(F.doc(db,'shared',id),{mem:F.arrayUnion(uid),inv:F.arrayRemove(uid),['names.'+uid]:selfN().slice(0,40),up:Date.now()}))}catch{return jtBk(R)}JT.open=id;toast(_t('You now share it'));jtSoon(50)},
 async jtn(id){const R=JT.inv.find(x=>x.id==id);if(!R)return;JT.inv=JT.inv.filter(x=>x!=R);draw();try{await fq(({F,db,uid})=>F.updateDoc(F.doc(db,'shared',id),{inv:F.arrayRemove(uid),up:Date.now()}))}catch{jtBk(R)}},
 jtsee(id){const l=S.jt?.[id];if(l)jtSee(l)},jtnew(u){if(!FR.f.length)return toast(_t('Add a friend first'));JT.pre=u?[u]:[];jtNew()},jtp(k){jtPick(k)},jtq(){JT.nx=JT.nx?0:1;qkDraw()},
 jtnw(k){$('xd').close();const p=JT.pre;k=='t'?openQ():k=='g'?openGoal():lsForm('');JT.nx=1;JT.pre=p;if(k=='t')qkDraw()}});
document.addEventListener('close',()=>{if(JT.wait)jtSoon(300)},true);
// --- Notes: post-its on people and on buildings. They are only yours: they are never part of what friends can see (pubOf leaves
// them out). x.nt: [{id, t: text, c: colour, at: when, p: pinned}] on a person or a building; its place is 'p:id' or 'b:id' ---
const PSN=[_t('Yellow'),_t('Pink'),_t('Blue'),_t('Green'),_t('Lilac')],PSMAX=600;let PE=null,psc=0;
const pstO=v=>v[0]=='p'?S.pp.find(x=>x.id==v.slice(2)):S.b[v.slice(2)],pstW=v=>pstO(v)?.n||'',pstL=v=>visit?[]:[...(pstO(v)?.nt||[])].sort((a,b)=>(b.p||0)-(a.p||0)||b.at-a.at);
const pstC=(n,v)=>`<button type="button" class="pst c${n.c||0}${n.p?' pn':''}" data-a="pste" data-v="${v}|${n.id}"><span>${esc(n.t)}</span></button>`,
 pstA=(v,t)=>`<button type="button" class="pst pse" data-a="pstn" data-v="${v}" aria-label="${_t('New note')}">${I('plus')}${t?`<b>${t}</b>`:''}</button>`,
 pstM=v=>{const n=pstL(v)[0];return n?`<i class="psm c${n.c||0}"></i>`:''},
 pstF=()=>`<p class="fine psf">🔒 ${_t('Notes are only yours: nobody else sees them.')}</p>`;
// Three post-its, for when there are none yet
const PSART='<svg class="psa" viewBox="0 0 168 104" aria-hidden="true"><g transform="rotate(-10 40 58)"><path class="c1" d="M12 28h56v43L56 83H12z"/><path class="k" d="M68 71H56v12z"/><path d="M40 66c-9-6-13-10-13-15.500 0-7 9-9 13-2.500 4-6.500 13-4.500 13 2.500 0 5.500-4 9.500-13 15.500z" fill="#e2476f"/></g><g transform="rotate(9 128 58)"><path class="c2" d="M100 28h56v43l-12 12h-44z"/><path class="k" d="M156 71h-12v12z"/><path d="M112 52h32v18h-32zM109 45h38v8h-38z" fill="#1765c4"/><path d="M125 45h6v25h-6z" fill="#fff"/><path d="M128 45c-3-8-13-8-11-2 1 3 7 3 11 2zM128 45c3-8 13-8 11-2-1 3-7 3-11 2z" fill="none" stroke="#fff" stroke-width="2.600"/></g><g transform="rotate(-2 84 46)"><path class="c0" d="M54 12h60v48l-13 13H54z"/><path class="k" d="M114 60h-13v13z"/><path d="M64 28h40M64 39h40M64 50h24" stroke="#2b2450" stroke-width="4" stroke-linecap="round" opacity=".55"/><circle cx="84" cy="14" r="6" fill="#e2403a"/><circle cx="82" cy="12" r="2" fill="#fff" opacity=".7"/></g></svg>';
function pstBoard(v){const l=pstL(v);return(l.length?`<div class="psb">${pstA(v,_t('New note'))}${l.map(n=>pstC(n,v)).join('')}</div>`:emp(PSART,_t('No notes yet'),v[0]=='p'?_t('Their size, what they like, ideas for a present… whatever you want to remember.'):_t('The alarm code, the Wi-Fi, opening hours… whatever you want to have at hand.'),'pstn',_t('Write a note')).replace('data-a="pstn"',`data-a="pstn" data-v="${v}"`))+pstF()}
// In a building, its notes are in sight, in a row
const pstRow=p=>{const v='b:'+p,l=pstL(v);return l.length?`<div class="psr" role="group" aria-label="${_t('Notes|post')}">${l.slice(0,10).map(n=>pstC(n,v)).join('')}${l.length>10?`<button type="button" class="pst pse" data-a="pstb" data-v="${v}"><b>+${l.length-10}</b></button>`:pstA(v)}</div>`:''};
// Links in a note can be opened
const pstU=t=>[...new Set(t.match(/https?:\/\/[^\s<>"']+/g)||[])].slice(0,4).map(u=>{let h='';try{h=new URL(u).hostname.replace(/^www\./,'')}catch{return''}return`<a class="psl" target="_blank" rel="noopener noreferrer" href="${esc(u)}">🔗 ${esc(h)}</a>`}).join('');
function pstEd(v,id,back){if(visit)return;const n=id&&pstL(v).find(n=>n.id==id);if(id&&!n)return;PE={v,w:v,id:n?.id||'',t:n?.t||'',c:n?.c??psc,p:n?.p?1:0,back};PE.k0=pstK();
 xOpen(`<div class="top psh"><h2>${n?_t('Note'):_t('New note')}</h2><button type="button" class="ib psp" data-a="pstp" aria-pressed="${!!PE.p}" aria-label="${_t('Pin it')}" title="${_t('Pin it')}">📌</button></div><form id="psf"><div class="pst big c${PE.c}" id="psx"><textarea id="pst" maxlength="${PSMAX}" rows="6" aria-label="${_t('Note')}" placeholder="${v[0]=='p'?_t('Size M, loves peonies, does not like coriander…'):_t('Wi-Fi: QuestbyHome, bins on Tuesday…')}">${esc(PE.t)}</textarea></div>
  <div class="psc" role="group" aria-label="${_t('Colour')}">${PSN.map((n,i)=>`<button type="button" class="c${i}" data-a="pstc" data-v="${i}" aria-pressed="${PE.c==i}" aria-label="${n}"></button>`).join('')}</div><div class="psu" id="psu">${pstU(PE.t)}</div>
  <label class="psw">${_t('Stuck on')}<select id="psw">${opts(v)}</select></label><div class="xb"><button class="go">${_t('Save')}</button>${n?`<button type="button" class="alt" data-a="pstx">${_t('Delete')}</button>`:''}</div></form>${pstF()}`);
 $('xd').dataset.v='n:'+v;const T=$('pst');T.oninput=()=>{PE.t=T.value;$('psu').innerHTML=pstU(T.value)};$('psw').onchange=e=>PE.w=e.target.value;$('psf').onsubmit=e=>{e.preventDefault();if(!PE.t.trim()&&!PE.id)return toast(_t('Write something first'));$('xd').close()};if(!n&&kbOk())T.focus()}
const pstK=()=>JSON.stringify([PE.t.trim(),PE.c,PE.p,PE.w]);
// Writes it in the game. Moving it to another place takes it from the first one
function pstPut(e){const t=e.t.trim().slice(0,PSMAX);if(e.id)for(const v of[e.v,e.w]){const o=pstO(v);if(o?.nt){o.nt=o.nt.filter(n=>n.id!=e.id);if(!o.nt.length)delete o.nt}}if(!t||e.del)return;const o=pstO(e.w);if(!o)return;e.id||=uid();(o.nt??=[]).push({id:e.id,t,c:e.c,at:Date.now(),...(e.p?{p:1}:{})});e.v=e.w;psc=e.c}
// Closing it in any way keeps what you wrote; an empty note goes away, and both can be undone
function pstEnd(){const e=PE;if(!e)return;const ch=pstK()!=e.k0,was=e.id,no=!e.t.trim()||e.del;PE=null;if(no?was:ch)act(()=>pstPut(e),no?_t('Note deleted'):was?_t('Note saved'):_t('Note stuck on {n}').replace('{n}',pstW(e.w)));if(e.back)setTimeout(()=>A.pstb(e.back))}
document.addEventListener('close',e=>{if(e.target.id=='xd')pstEnd()},true);
// If the phone closes the app while you write, it is already kept
addEventListener('visibilitychange',()=>{if(document.hidden&&PE&&PE.t.trim()&&pstK()!=PE.k0){pstPut(PE);PE.k0=pstK();save()}});
Object.assign(A,{pstn(v){$('menu').hidden=true;const b=$('xd').open&&$('xd').dataset.v=='n:'+v?v:'';pstEd(v||hereV(),'',b)},pste(x){const[v,id]=x.split('|');pstEd(v,id,$('xd').open?v:'')},
 pstb(v){if(!pstL(v).length)return pstEd(v,'');xOpen(`<h2 class="mkh">${_t('Notes|post')} · ${esc(pstW(v))}</h2>${pstBoard(v)}<div class="xb"><button type="button" class="alt" data-a="xclose">${_t('Close')}</button></div>`);$('xd').dataset.v='n:'+v},
 pstc(i){PE.c=+i;$('psx').className='pst big c'+i;document.querySelectorAll('.psc button').forEach((b,j)=>b.setAttribute('aria-pressed',j==i))},pstp(){PE.p=PE.p?0:1;document.querySelector('.psp').setAttribute('aria-pressed',!!PE.p);$('psx').classList.toggle('pn',!!PE.p)},pstx(){PE.del=1;$('xd').close()}});
// Tapping Friends with something new goes straight to Notices
{const tb=A.tab;A.tab=v=>{if(v=='fr'){FR.ntV=0;if(linked()&&ntN())frS().tab='nt'}tb(v)}}

dmReady=true;sync();draw();look(P[S.at].x,P[S.at].y);start();
const repaint=()=>{sync();draw()};setInterval(sync,300000);dark.addEventListener('change',repaint);new MutationObserver(repaint).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
}
