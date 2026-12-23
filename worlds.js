// Questby worlds. The town is a grid of tiles: 36, 48 or 60 building plots of 2×2 tiles with one-tile streets between them.
// The user paints the rest (water, trees, animals...). A look is {f world, e season, l light}: it only changes how tiles are drawn.
window.Worlds=(()=>{
// --- Grid ---
// The player picks how many rows of plots the town has (a smaller map is lighter on slow phones). It is read from the saved game before anything is drawn
const SZ=[6,8,10],SR=(()=>{try{const m=JSON.parse(localStorage.getItem('questby'))?.ms;if(SZ.includes(m))return m}catch{}return 10})();
const T=70,C=6,CN=3*C+1,RN=3*SR+1,W=CN*T,H=RN*T,N=CN*RN;
const cxy=t=>[(t%CN)*T+T/2,(t/CN|0)*T+T/2],tile=(c,r)=>c<0||r<0||c>=CN||r>=RN?-1:r*CN+c;
const cor=t=>t%CN%3==0||(t/CN|0)%3==0;
// Plot s: tiles (3i+1..3i+2, 3j+1..3j+2). SL is the point a building stands on; its door is the street tile below it
const SL=[];for(let j=0;j<SR;j++)for(let i=0;i<C;i++)SL.push([(3*i+2)*T,(3*j+2)*T+30]);
// The door is the street tile below the plot, or another one round it when that one is water
let LM='';const door=(s,M=LM)=>{const i=3*(s%C),j=3*(s/C|0),l=[tile(i+2,j+3),tile(i+1,j+3),tile(i+2,j),tile(i+1,j),tile(i,j+2),tile(i+3,j+2)].filter(t=>t>=0);return l.find(t=>!isW(M[t]||'.'))??l[0]},siteT=s=>{const c=3*(s%C)+1,r=3*(s/C|0)+1;return[tile(c,r),tile(c+1,r),tile(c,r+1),tile(c+1,r+1)]};
const siteOf=t=>cor(t)?-1:((t/CN|0)/3|0)*C+((t%CN)/3|0);
const nbs=t=>{const c=t%CN,r=t/CN|0;return[tile(c+1,r),tile(c-1,r),tile(c,r+1),tile(c,r-1)].filter(x=>x>=0)};
// Old saves had 20 plots in 4 columns: they keep their place in the middle of the new grid
const old2new=s=>(2+(s/4|0))*C+1+s%4;

// --- Pieces the user can paint. Ground ones join with their neighbours ---
// Ground pieces shape the land and the streets; the rest are decorations that never move a street
const PC=[['w',_t('Water'),'ground'],['s',_t('Sand'),'ground'],['n',_t('Snow'),'ground'],['r',_t('Path'),'ground'],['m',_t('Mountain'),'ground'],['T',_t('Forest'),'ground'],
 ['t',_t('Tree'),'nature'],['f',_t('Flowers'),'nature'],['g',_t('Vegetable patch'),'nature'],
 ['h',_t('Little house'),'town'],['q',_t('Park'),'town'],['v',_t('Fence'),'town'],['l',_t('Street lamp'),'town'],['b',_t('Bench'),'town'],
 ['P',_t('Penguin'),'animals'],['Q',_t('Emperor penguin'),'animals'],['R',_t('Baby penguin'),'animals'],['d',_t('Duck'),'animals'],['u',_t('Bunny'),'animals'],['o',_t('Fox'),'animals'],
 ['K',_t('Statue'),'town'],['W',_t('Well'),'town'],['I',_t('Ice-cream cart'),'town'],
 ['B',_t('Wooden bench'),'town'],['M',_t('Letterbox'),'town'],['p',_t('Flower pot'),'nature'],['F',_t('Picket fence'),'town'],['H',_t('Bonfire'),'town'],['L',_t('Log pile'),'nature'],['A',_t('Birdhouse'),'nature'],['S',_t('Giant mushroom'),'nature'],['C',_t('Swing'),'town'],['O',_t('Duck pond'),'nature'],['U',_t('Crystal fountain'),'town'],['V',_t('Tree of life'),'nature'],['N',_t('Aurora street lamp'),'town'],
 ['X',_t('Christmas tree'),'xmas'],['Y',_t('Snowman'),'xmas'],['J',_t('Presents'),'xmas'],['Z',_t('Fairy lights'),'xmas']];
const GR={ground:_t('Terrain'),bridges:_t('Bridges'),nature:_t('Nature'),town:_t('Town'),animals:_t('Animals'),xmas:_t('Christmas')};
const isW=k=>k=='w'||k=='d',isS=k=>k=='s',isN=k=>k=='n',SOFT='.tTfg';
const buildable=(M,s)=>siteT(s).every(t=>SOFT.includes(M[t]));
// Buildings sit on bare ground: soft things under them go away
const clear=(M,sites)=>{const a=[...M];for(const s of sites)for(const t of siteT(s))if(SOFT.includes(a[t]))a[t]='.';return a.join('')};
const put=(M,t,k)=>M.slice(0,t)+k+M.slice(t+1);

// A new town: a river, woods and mountains round the edges, a lake with a duck and penguins in the snow
function fresh(){const a=Array(N).fill('.'),set=(c,r,k)=>{const t=tile(c,r);if(t>=0)a[t]=k},site=(i,j,l)=>l.forEach((k,n)=>set(3*i+1+n%2,3*j+1+(n>>1),k));
 for(let c=0;c<CN;c++)set(c,12,'w');set(5,12,'w');
 site(0,0,['m','m','T','m']);site(1,0,['T','t','.','T']);site(4,0,['t','f','.','t']);site(5,0,['n','P','R','n']);
 site(0,1,['T','T','t','f']);site(5,1,['m','T','T','t']);site(0,6,['f','t','T','T']);site(5,7,['T','t','f','T']);
 site(0,8,['T','T','u','t']);site(2,8,['w','w','w','d']);site(4,8,['t','o','f','.']);site(1,9,['T','m','T','T']);site(5,9,['m','m','T','m']);site(3,9,['t','T','f','t']);
 set(0,0,'T');set(CN-1,0,'T');set(0,RN-1,'T');set(CN-1,RN-1,'T');return a.join('')}
// A town painted on a map of another size: rows are cut at the bottom, or added from a new town
const fit=M=>M.length>N?M.slice(0,N):M+fresh().slice(M.length);

// --- Streets: painted paths, plus the cheapest way to join every building's door to the rest ---
// Ground pieces (water, sand, snow, path, mountain, forest) change where streets go.
// Decorations cost the same as the grass under them, so painting one never moves a street
const COST={r:1,'.':3,s:3,n:5,w:40,d:40,h:3,q:3,v:3,l:3,b:3,t:3,f:3,g:3,u:3,o:3,P:5,Q:5,R:5};
// Ties go to the lower tile number, so painting one tile doesn't reshuffle streets far away
const lt=(a,b)=>a[0]<b[0]||a[0]==b[0]&&a[1]<b[1];
const hp=(h,x)=>{h.push(x);let i=h.length-1;while(i){const p=(i-1)>>1;if(!lt(h[i],h[p]))break;[h[p],h[i]]=[h[i],h[p]];i=p}},
 hpop=h=>{const t=h[0],l=h.pop();if(h.length){h[0]=l;let i=0;for(;;){const a=2*i+1,b=a+1;let m=i;if(a<h.length&&lt(h[a],h[m]))m=a;if(b<h.length&&lt(h[b],h[m]))m=b;if(m==i)break;[h[m],h[i]]=[h[i],h[m]];i=m}}return t};
function roads(M,occ,root){LM=M;const R=new Set;for(let t=0;t<N;t++)if(M[t]=='r')R.add(t);if(!occ.length)return R;
 const tree=new Set([door(occ.includes(root)?root:occ[0])]),ok=t=>cor(t)||M[t]=='r';let left=[...new Set(occ.map(s=>door(s)))].filter(d=>!tree.has(d));
 while(left.length){const dist=new Map,prev=new Map,h=[],want=new Set(left);for(const t of tree){dist.set(t,0);hp(h,[0,t])}let hit=null;
  while(h.length){const[d,t]=hpop(h);if(d>dist.get(t))continue;if(want.has(t)){hit=t;break}
   for(const n of nbs(t))if(ok(n)){const nd=d+(COST[M[n]]??60);if(nd<(dist.get(n)??1e9)){dist.set(n,nd);prev.set(n,t);hp(h,[nd,n])}}}
  if(hit==null)break;for(let t=hit;!tree.has(t);t=prev.get(t))tree.add(t);left=left.filter(d=>!tree.has(d))}
 for(const t of tree)R.add(t);return R}
// The way between two buildings along the streets: an SVG path and the plots whose door it passes
const sm=P=>{let d=`M${P[0][0]} ${P[0][1]}`;for(let i=1;i<P.length-1;i++){const[a,b]=P[i],[p,q]=P[i-1],[u,w]=P[i+1];d+=`L${(p+a)/2} ${(q+b)/2}Q${a} ${b} ${(u+a)/2} ${(w+b)/2}`}const z=P.at(-1);return d+`L${z[0]} ${z[1]}`};
function way(R,a,b){if(a==b)return{d:'',pass:[]};const s=door(a),e=door(b),p=new Map([[s,-1]]),q=[s];
 while(q.length){const t=q.shift();if(t==e)break;for(const n of nbs(t))if(R.has(n)&&!p.has(n)){p.set(n,t);q.push(n)}}
 const l=[];if(p.has(e))for(let t=e;t!=-1;t=p.get(t))l.unshift(t);const ds=new Map(SL.map((_,i)=>[door(i),i]));
 return{d:sm([SL[a],...l.map(cxy),SL[b]]),pass:l.slice(1,-1).map(t=>ds.get(t)).filter(x=>x!=null&&x!=a&&x!=b)}}
const at=(x,y)=>tile(Math.floor(x/T),Math.floor(y/T));

// --- Drawing pieces ---
const D=(d,f,x='')=>`<path d="${d}" fill="${f}" ${x}/>`,R=(x,y,w,h,f,r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}"/>`,O=(x,y,a,f,b=a,x2='')=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${x2}/>`,G=(x,y,s,c)=>`<g transform="translate(${x} ${y})scale(${s})">${c}</g>`;
const ln=(d,c,w,x='')=>D(d,'none',`stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}`),v=n=>`var(--${n})`;
const hx=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)),mx=(a,b,t)=>{const x=hx(a),y=hx(b);return'#'+x.map((n,i)=>Math.round(n+(y[i]-n)*t).toString(16).padStart(2,'0')).join('')};
const lf=i=>i%3==1?'b':'';
const tree=(x,y,s,i)=>G(x,y,s,O(9,3,24,v('shadow'),7)+R(-4,-18,8,20,v('trunk'))+O(0,-34,22,v('leaf2'+lf(i)))+O(-5,-39,16,v('leaf'+lf(i)))+D('M-19-44Q-14-58 0-57T19-44Q10-50 4-44T-8-45-19-44z',v('cap')));
// Isometric cube: base centred on (0,y), half width a, height h
const cub=(y,a,h,t,l,r)=>{const b=a*.58;return D(`M${-a} ${y-b}L0 ${y}V${y-h}L${-a} ${y-b-h}z`,l)+D(`M${a} ${y-b}L0 ${y}V${y-h}L${a} ${y-b-h}z`,r)+D(`M0 ${y-h}L${-a} ${y-b-h}L0 ${y-2*b-h}L${a} ${y-b-h}z`,t)};
const cube=(x,y,s,i)=>{const t=lf(i);return G(x,y,s,D('M0 6L-20-5 14-24 46-5 24 8z',v('shadow'))+cub(2,5,16,v('trunk'),v('trunk'),v('trunk'))+cub(-8,21,26,v('top'+t),v('leaf'+t),v('leaf2'+t))+cub(-38,14,17,v('top'+t),v('leaf'+t),v('leaf2'+t)))};
const palm=(x,y,s)=>G(x,y,s,O(10,2,18,v('shadow'),5)+ln('M-2 1Q4-24-1-46',v('trunk'),7)+D('M-1-46Q-30-64-38-36Q-20-50-1-44Q-20-44-24-22Q-9-38-1-44Q13-38 21-20Q22-42-1-45Q20-52 37-34Q30-65-1-46z',v('leaf'))+D('M-1-47Q-22-60-34-46Q-18-52-1-44Q16-54 33-46Q22-60-1-47z',v('cap')));
const flow=(a,b,n,s=1)=>G(a,b,s,[[0,0],[17,7],[-13,9]].map(([x,y],i)=>O(x-4,y,3.4,v('fl'+(n+i)%2))+O(x+4,y,3.4,v('fl'+(n+i)%2))+O(x,y-4,3.4,v('fl'+(n+i)%2))+O(x,y+4,3.4,v('fl'+(n+i)%2))+O(x,y,2.6,v('flc'))).join(''));
const INKQ=`stroke="${v('ink')}" stroke-width="3.500" stroke-linejoin="round" stroke-linecap="round"`;
const pine=(x,y,s,i)=>G(x,y,s,D('M0 0V-9M-15-9L0-46 15-9z',v('leaf'+lf(i)),INKQ)+D('M-6-30L0-46 6-30 2-34-1-29z',v('cap')));
const mount=(x,y,s)=>G(x,y,s,O(0,10,58,v('shadow'),16)+D('M-54 8L-4-74 0 22z',v('stone2'))+D('M0 22L-4-74 54 8z',v('stone3'))+D('M-26-30L-4-74 0-30-12-36z',v('snow'))+D('M0-30L-4-74 22-34 10-38z',v('ice')));
const inkMount=(x,y,s)=>G(x,y,s,D('M-44 0L-8-60 8-46 18-56 50 0z',v('sand'),INKQ)+D('M-8-60L4-26M18-56l6 24M10-34l8 22','none',INKQ)+D('M-19-42L-8-60 0-52-5-40-11-46z',v('cap')));
const bob=c=>`<g class="bob">${c}</g>`;
// Cute animals, about 40 units tall, standing on (0,0)
const ANI={
 P:()=>O(0,2,15,'#0003',4)+O(0,-18,15,'#1f2340',19)+O(0,-14,10,'#fff',14)+O(-5,-27,2.6,'#1f2340')+O(5,-27,2.6,'#1f2340')+O(-4.4,-27.8,.9,'#fff')+O(5.6,-27.8,.9,'#fff')+D('M-4-23L0-19 4-23z','#f59a23')+O(-6,1,5,'#f59a23',2.4)+O(6,1,5,'#f59a23',2.4)+O(-8,-20,2.6,'#ff9fb2',1.6)+O(8,-20,2.6,'#ff9fb2',1.6),
 Q:()=>O(0,2,17,'#0003',4)+O(0,-21,16,'#33405c',23)+O(0,-16,10.5,'#fff',16)+O(-9,-33,4.5,'#ffc629',5.5)+O(9,-33,4.5,'#ffc629',5.5)+O(0,-36,10,'#22283f',9)+O(-4,-36,2.4,'#fff')+O(4,-36,2.4,'#fff')+O(-4,-36,1.3,'#22283f')+O(4,-36,1.3,'#22283f')+D('M-3-31L0-25 3-31z','#f28c3a')+O(-6,1,5,'#3a3a46',2.4)+O(6,1,5,'#3a3a46',2.4),
 R:()=>O(0,2,12,'#0003',3)+O(0,-13,13,'#b8bfcb',14)+O(0,-19,9,'#fff',7)+O(-3.5,-20,2.2,'#2b2f3c')+O(3.5,-20,2.2,'#2b2f3c')+O(-3,-20.8,.8,'#fff')+O(4,-20.8,.8,'#fff')+D('M-2.5-16.5L0-13.5 2.5-16.5z','#2b2f3c')+D('M-6-26Q0-34 6-26Q0-29-6-26z','#2b2f3c')+O(-4,1,4,'#2b2f3c',2),
 d:()=>ln('M-16 2q8 5 16 0t16 0',v('water2'),3)+O(0,-6,13,'#fff7d6',8)+O(7,-16,7,'#fff7d6')+D('M13-17l7 2-7 3z','#f59a23')+O(9,-18,1.6,'#2b2f3c')+D('M-12-8q-6-6-2-10q3 5 6 6z','#f3e6b8'),
 u:()=>O(0,2,13,'#0003',3)+O(0,-10,12,'#fff',11)+O(-5,-34,3.6,'#fff',11)+O(5,-34,3.6,'#fff',11)+O(-5,-34,1.8,'#ffb3c4',7.5)+O(5,-34,1.8,'#ffb3c4',7.5)+O(0,-21,9.5,'#fff',8.5)+O(-3.5,-22,1.7,'#2b2f3c')+O(3.5,-22,1.7,'#2b2f3c')+O(0,-19,1.4,'#ff8fa8')+O(11,-6,4,'#fff')+O(-6.5,-18.5,2,'#ffc4d1',1.3)+O(6.5,-18.5,2,'#ffc4d1',1.3),
 o:()=>O(0,2,16,'#0003',3.5)+D('M8-8q16-6 18-20q-10 2-14 10z','#f07a2a')+D('M22-24q4-2 4 2q-4 2-6 0z','#fff')+O(0,-10,11,'#f07a2a',10)+O(0,-8,6,'#fff',6)+D('M-11-24L-8-38-2-28zM11-24L8-38 2-28z','#f07a2a')+D('M-8-27L-7.5-34-4-29zM8-27L7.5-34 4-29z','#3a2620')+O(0,-22,10.5,'#f07a2a',8.5)+D('M-10-21q10 12 20 0q-2 6-10 7q-8-1-10-7z','#fff')+O(-4,-23,1.7,'#2b2f3c')+O(4,-23,1.7,'#2b2f3c')+O(0,-17.5,1.8,'#2b2f3c')};
// One object on a tile, standing on the point (x,y) at the tile's lower middle
function thing(k,x,y,i,f,M,t,night,be){const tr=(a,b,s)=>f=='islands'?palm(a,b,s*.8):f=='treasure'?pine(a,b,s,i):f=='valley'?tree(a,b,s*.8,i):cube(a,b,s*.75,i),y0=y+22;
 switch(k){case't':return tr(x,y0-4,1);case'T':return tr(x-16,y0-12,.85)+tr(x+16,y0-16,.9)+tr(x,y0,.95);
 case'm':return f=='treasure'?inkMount(x,y0,.75):mount(x,y0-2,.62);case'f':return flow(x-2,y+6,i,.9);
 case'g':return G(x,y+6,1,R(-28,-18,56,36,v('soil'),6)+[-10,4].map(b=>R(-24,b-3,48,6,v('soil2'),3)+[-17,-4,9,22].map(a=>O(a,b-5,5,v('leaf'),4)+O(a-2,b-7,2.5,v('top'))).join('')).join(''));
 case'h':{const m=['house','cabin','house','apartments'][i%4],c=['#d8452b','#6b5bd2','#2f8f9d','#e8a33c','#3f9a5a'][i%5];return`<g transform="translate(${x} ${y0-4})scale(.36)">${Buildings.draw({m,e:be||'iso',c,w:0,x:'none'},night)}</g>`}
 case'q':return G(x,y+4,1,O(0,4,30,v('shadow'),12)+O(0,0,28,v('leaf2'),13)+O(0,-2,27,v('leaf'),12)+O(-18,-6,7,v('leaf2'),6)+O(18,-6,7,v('leaf2'),6)+O(0,0,15,v('stone2'),7)+O(0,-2,13,v('water'),5.5)+R(-2.5,-16,5,14,v('stone'),2)+O(0,-17,5,v('water2'),3));
 case'v':{const c=t%CN,r=t/CN|0,a=M[tile(c+1,r)]=='v',l=M[tile(c-1,r)]=='v',dn=M[tile(c,r+1)]=='v',up=M[tile(c,r-1)]=='v',pt=(a1,b1)=>R(a1-3,b1-20,6,22,v('wood2'),2),rl=(x1,y1,x2,y2)=>ln(`M${x1} ${y1-14}L${x2} ${y2-14}M${x1} ${y1-6}L${x2} ${y2-6}`,v('wood'),4);
  return G(x,y+12,1,(l?rl(-35,0,0,0):'')+(a?rl(0,0,35,0):'')+(up?rl(0,-35,0,0):'')+(dn?rl(0,0,0,35):'')+(!l&&!a&&!up&&!dn?rl(-22,0,22,0)+pt(-22,0)+pt(22,0):'')+pt(0,0))}
 case'l':return G(x,y+16,1,O(0,2,9,v('shadow'),3)+R(-2.5,-50,5,52,'#3d4256',2)+R(-8,-58,16,10,'#3d4256',3)+R(-5,-55,10,6,night?'#ffe07a':'#fff4c4',2)+(night?O(0,-52,22,'#ffe07a',22,'opacity=".25"'):''));
 case'b':return G(x,y+12,1,O(0,2,20,v('shadow'),4)+R(-18,-14,36,6,v('wood'),2)+R(-18,-24,36,6,v('wood'),2)+R(-15,-9,4,10,v('wood2'))+R(11,-9,4,10,v('wood2')));
 // From the shop. Christmas: tree, snowman, presents and fairy lights (they glow at night). Town: statue, well, ice-cream cart
 case'X':{const b=['#ffd34d','#e2476f','#7db8ff','#fff'],gl=night?' opacity=".95"':'';return G(x,y+14,1,O(0,2,22,v('shadow'),5)+R(-4,-10,8,12,'#7a4a2c',2)+D('M-24-8L0-30L24-8z','#2f8a4a')+D('M-20-24L0-46L20-24z','#37a05a')+D('M-15-40L0-60L15-40z','#45b56a')+D('M0-60L15-40H6z','#2f8a4a')
  +[[-12,-12],[8,-14],[-6,-28],[9,-30],[-3,-44],[15,-12]].map(([a,b2],j)=>O(a,b2,2.4,b[j%4],2.4,gl)+(night?O(a,b2,5,b[j%4],5,'opacity=".25"'):'')).join('')+D('M0-69l2.4 5 5.4.6-4 3.6 1.1 5.3L0-57.4l-4.9 2.9 1.1-5.3-4-3.6 5.4-.6z','#ffd34d'))}
 case'Y':return G(x,y+14,1,O(0,2,16,v('shadow'),4)+O(0,-10,15,'#f4f7ff',12)+O(0,-30,11,'#fff',10)+O(-4,-33,1.6,'#2a2140')+O(4,-33,1.6,'#2a2140')+D('M0-29l9 2-9 2z','#ff8a3d')+R(-11,-22,22,5,'#d8343a',2.5)+R(4,-20,5,10,'#d8343a',2)+R(-8,-44,16,5,'#2a2140',1)+R(-5,-55,10,12,'#2a2140',2)+[-12,-6].map(b2=>O(0,b2,1.7,'#2a2140')).join('')+ln('M-12-14l-12-9M12-14l12-9','#7a4a2c',2.4))
 case'J':return G(x,y+14,1,O(0,2,22,v('shadow'),5)+[[-11,-14,16,14,'#d8343a','#ffd34d'],[6,-20,14,20,'#2f8a4a','#fff'],[-3,-28,12,11,'#7db8ff','#e2476f']].map(([a,b2,w,h,c,r])=>R(a-w/2,b2,w,h,c,2)+R(a-1.5,b2,3,h,r)+R(a-w/2,b2+h/2-1.5,w,3,r)+D(`M${a} ${b2}q-6-6-6 0zM${a} ${b2}q6-6 6 0z`,r)).join(''))
 case'Z':{const c=['#ffd34d','#e2476f','#7db8ff','#5bd17a','#ff8a3d'];return G(x,y+14,1,O(-24,2,5,v('shadow'),2)+O(24,2,5,v('shadow'),2)+R(-26,-40,4,42,'#5a4a6e',2)+R(22,-40,4,42,'#5a4a6e',2)+ln('M-24-37Q0-22 24-37','#3a3050',1.6)
  +[...Array(7)].map((_,j)=>{const t=(j+1)/8,a=-24+48*t,b2=-37+30*t*(1-t)*2;return O(a,b2+3,2.6,c[j%5],3.2)+(night?O(a,b2+3,6,c[j%5],6,'opacity=".3"'):'')}).join(''))}
 case'K':return G(x,y+14,1,O(0,2,20,v('shadow'),5)+R(-15,-14,30,14,'#b9b4cc',2)+R(-17,-18,34,5,'#d6d2e4',2)+O(0,-42,8,'#e0b52f',8)+D('M-9-19q0-16 9-16t9 16z','#e0b52f')+D('M8-30l9-12','none','stroke="#e0b52f" stroke-width="4.5" stroke-linecap="round"')+D('M17-42l2-6 2 6 6 0-5 3 2 6-5-4-5 4 2-6-5-3z','#ffd34d')+O(-3,-45,2.4,'#fff3c4',2.4,'opacity=".7"'))
 case'W':return G(x,y+14,1,O(0,2,20,v('shadow'),5)+O(0,-8,17,'#8d86a6',7)+R(-17,-18,34,10,'#a7a0bf')+O(0,-18,17,'#c3bdd6',7)+O(0,-18,12,'#3a4a8a',4.5)+R(-16,-46,4,30,'#7a4a2c',1.5)+R(12,-46,4,30,'#7a4a2c',1.5)+D('M-21-44L0-58L21-44z','#d8452b')+R(-2,-44,4,14,'#c9c3d9')+R(-3,-32,6,6,'#7a4a2c',1))
 case'I':return G(x,y+14,1,O(0,2,24,v('shadow'),5)+O(-12,-2,6,'#3a3050',6)+O(12,-2,6,'#3a3050',6)+R(-20,-24,40,20,'#fff',4)+R(-20,-14,40,4,'#ff8dc1')+R(-2,-50,3,26,'#8d86a6')+D('M-20-50Q0-64 20-50z','#ff8dc1')+D('M-12-52Q-6-60 0-52M0-52Q6-60 12-52','none','stroke="#fff" stroke-width="2"')+O(-10,-28,4.5,'#ffd34d',4)+O(-4,-29,4.5,'#ff8dc1',4)+O(2,-28,4.5,'#9be0c0',4))
 default:{const X=window.Extras;if(X&&Object.values(X.DL).includes(k)){const d=Object.keys(X.DL).find(n=>X.DL[n]==k);return G(x,y+14,X.DS[d]||.8,X.deco(k,night))}return ANI[k]?G(x,y0-4,1,bob(ANI[k]())):''}}}

// A tile with its outer corners rounded: a corner is round when neither neighbour on that side is of the same kind
function tileP(t,same,q=24){const c=t%CN,r=t/CN|0,x=c*T,y=r*T,n=(a,b)=>{const u=tile(c+a,r+b);return u>=0&&same(u)},tl=!n(-1,0)&&!n(0,-1),tr=!n(1,0)&&!n(0,-1),br=!n(1,0)&&!n(0,1),bl=!n(-1,0)&&!n(0,1),k=s=>s?q:0;
 return`M${x+k(tl)} ${y}H${x+T-k(tr)}${tr?`Q${x+T} ${y} ${x+T} ${y+q}`:''}V${y+T-k(br)}${br?`Q${x+T} ${y+T} ${x+T-q} ${y+T}`:''}H${x+k(bl)}${bl?`Q${x} ${y+T} ${x} ${y+T-q}`:''}V${y+k(tl)}${tl?`Q${x} ${y} ${x+q} ${y}`:''}z`}
// Small things that grow by themselves on empty grass, always in the same place: tufts, daisies in spring, fallen leaves in autumn and little drifts in winter.
// One line and one shape for the whole town, so it costs nothing to draw
function life(M,Rd,f,e){let a='',b='';for(let t=0;t<N;t++){const h=(t*7919+(t>>3)*131)%23;if(M[t]!='.'||Rd.has(t)||h>9)continue;const[X,Y]=cxy(t),x=X+t*37%43-21,y=Y+t*53%39-19;
  if(f=='treasure'){if(h<5)a+=`M${x-6} ${y}l2-7M${x} ${y}v-9M${x+6} ${y}l-2-7`;continue}
  if(e=='winter'){if(h<6){b+=`M${x-13} ${y}q4-9 12-8q10 0 14 8z`;a+=`M${x-13} ${y+1}h26`}else a+=`M${x-3} ${y}l-3-8M${x} ${y}l1-10M${x+3} ${y}l5-7`;continue}
  if(e=='autumn'&&h<6){b+=`M${x-7} ${y}l5-5 6 3-5 5zM${x+7} ${y-7}l6-2 2 6-6 1z`;continue}
  a+=`M${x-3} ${y}q-1-6-5-8M${x} ${y}v-11M${x+3} ${y}q1-6 5-8`;if(e=='spring'&&h<4||e=='summer'&&h<2)b+=`M${x+12} ${y-5}a3 3 0 1 0 .1 0zM${x-13} ${y+3}a2.6 2.6 0 1 0 .1 0z`}
 return(a?ln(a,f=='treasure'?v('ink'):v('tf'),f=='treasure'?1.8:2.6,f=='treasure'?'opacity=".4"':''):'')+(b?D(b,v('tf2')):'')}
// Light on the ground around a building, at night and at sunset
const POOL='<stop offset="0" stop-color="#ffd27d" stop-opacity=".72"/><stop offset=".45" stop-color="#ffc064" stop-opacity=".34"/><stop offset="1" stop-color="#ffb04a" stop-opacity="0"/>',pool=(x,y,l,id)=>l=='day'?'':`<ellipse cx="${x}" cy="${y-8}" rx="118" ry="66" fill="url(#${id})" opacity="${l=='night'?.9:.5}"/>`;
const shape=(M,f)=>{let d='';for(let t=0;t<N;t++)if(f(M[t]))d+=tileP(t,u=>f(M[u]));return d};
let uid=0;
// --- The ground of a town: grass, sand, water, snow and streets ---
function draw(o,M,Rd,brg){const{f,e}=norm(o);M??=fresh();Rd??=new Set;const id='fq'+ ++uid;let g='';
 if(f=='treasure')g+=`<defs><radialGradient id="${id}" r=".78"><stop offset=".5" stop-color="${v('paper')}"/><stop offset="1" stop-color="${v('paper2')}"/></radialGradient></defs>`+R(0,0,W,H,`url(#${id})`)+[[200,330,90],[1010,420,110],[640,1010,120],[300,1530,80],[1090,1720,100],[500,2000,90]].map(([x,y,r])=>O(x,y,r,v('paper2'),r*.7,'opacity=".45"')).join('');
 else if(f=='miniature')g+=`<defs><pattern id="${id}" width="140" height="81" patternUnits="userSpaceOnUse">${D('M70 0L140 40.5 70 81 0 40.5z',v('grass2'))}</pattern></defs>`+R(0,0,W,H,v('grass'))+`<rect width="${W}" height="${H}" fill="url(#${id})" opacity=".42"/>`;
 else g+=R(0,0,W,H,v('grass'))+[[240,300],[930,330],[600,700],[250,1050],[960,1000],[600,1420],[250,1780],[980,1750],[620,2080]].map(([x,y],i)=>O(x,y,110+i%3*20,v('grass2'),60,'opacity=".6"')).join('');
 g+=life(M,Rd,f,e);
 const sa=shape(M,isS),wa=shape(M,isW),sn=shape(M,isN),ink=f=='treasure';
 if(sa)g+=D(sa,v('sand'),`stroke="${ink?v('ink'):v('sand2')}" stroke-width="${ink?3.5:6}" paint-order="stroke"`);
 if(wa)g+=(f=='islands'?D(wa,v('sand'),`stroke="${v('sand')}" stroke-width="22" stroke-linejoin="round"`):'')+D(wa,v('water'),`stroke="${ink?v('ink'):f=='islands'?v('sand2'):v('bank')}" stroke-width="${ink?3.5:f=='islands'?4:9}" paint-order="stroke"`)
  +[...M].map((k,t)=>isW(k)&&k!='d'&&t%3==0?(([x,y])=>ln(`M${x-14} ${y}q7-6 14 0t14 0`,v('water2'),3,'opacity=".8"'))(cxy(t)):'').join('')
  +(e=='winter'&&!ink?D([...M].map((k,t)=>isW(k)&&(t%12==4||t%12==11)?(([x,y])=>`M${x-15+t%7} ${y+6}l7-7 14-1 9 6-6 7-15 2z`)(cxy(t)):'').join(''),v('ice'),'opacity=".75"'):'');
 if(sn)g+=D(sn,v('snow'),`stroke="${ink?v('ink'):v('ice')}" stroke-width="${ink?3.5:6}" paint-order="stroke"`);
 // Streets: a line between each pair of neighbouring street tiles; bridges where they cross water
 let rd='';for(const t of Rd){const[x,y]=cxy(t),c=t%CN;let one=true;for(const u of[c<CN-1?t+1:-1,t+CN])if(u>=0&&u<N&&Rd.has(u)){const[a,b]=cxy(u);rd+=`M${x} ${y}L${a} ${b}`;one=false}if(one&&!Rd.has(t-1)&&!Rd.has(t-CN))rd+=`M${x} ${y}h.1`}
 if(rd)g+=f=='treasure'?ln(rd,v('road'),26):f=='valley'?ln(rd,v('edge'),36)+ln(rd,v('road'),28):`<g transform="translate(0 5)">${ln(rd,v('edge'),36)}</g>`+ln(rd,v('road'),32)+(f=='miniature'?ln(rd,v('edge'),3,'stroke-dasharray="10 14" opacity=".75"'):'');
 g+=bridges(M,Rd,brg);
 if(f=='treasure')g+=ln(`M24 28Q330 12 660 26T1306 22Q1320 700 1304 1400T1308 2146Q900 2160 600 2146T22 2150Q10 1500 24 900T24 28z`,v('ink'),4,'opacity=".5"');
 return g}
// Bridges: wherever a street crosses water. Each crossing (its water tiles in a row) has one kind, picked in Decorate; wood if none.
// Each water tile draws its piece; the pieces join, and the ends rest on the banks
const BRG={wood:_t('Wood'),stone:_t('Stone'),slabs:_t('Stone slabs'),lamps:_t('Stone with lamps')};
function span(M,Rd,t){if(!Rd.has(t)||!isW(M[t]))return[];const hz=Rd.has(t-1)||Rd.has(t+1),d=hz?1:CN,l=[t];for(const s of[-d,d])for(let u=t+s;Rd.has(u)&&isW(M[u]);u+=s)l.push(u);return l}
function piece(br,t,y,ea,eb){const y0=ea?-47:-36,y1=eb?47:36;let p='';
  if(br=='slabs'){for(let yy=y0+2,i=0;yy<y1-6;yy+=20,i++){const w=(t+i)%3,s1=16+w*3,s2=40-s1;p+=R(-21,yy+2,s1,17,v('stone3'),7)+R(-21,yy,s1,17,v('stone'),7)+R(-17,yy+2,s1-8,4,v('road'),2)+R(-19+s1,yy+2,s2,17,v('stone3'),7)+R(-19+s1,yy,s2,17,v('stone'),7)}
   p+=[[-29,-14],[28,10]].map(([u,w])=>O(u,w+(t%2)*8,5,v('stone2'),4)).join('')}
  else if(br=='wood'){for(let yy=y0;yy<y1-2;yy+=11)p+=R(-22,yy,44,9.5,Math.round((yy+y)/11)%2?v('wood'):v('wood3'),2);
   p+=R(-27,y0-4,6,y1-y0+8,v('wood2'),3)+R(21,y0-4,6,y1-y0+8,v('wood2'),3)+[ea?y0-5:null,eb?y1-5:null,-5].filter(u=>u!=null).map(u=>R(-29,u,10,10,v('trunk'),2)+R(19,u,10,10,v('trunk'),2)).join('')}
  else{p+=R(-23,y0,46,y1-y0,v('road'),ea&&eb?4:0);for(let yy=y0,i=0;yy<y1;yy+=12,i++)for(let xx=-23+((yy+y)/12&1?-8:0);xx<23;xx+=16){const l=Math.max(xx,-23),rr=Math.min(xx+16,23),h=Math.min(10,y1-yy-1);if(h>2)p+=R(l+1,yy+1,rr-l-2,h,(i+xx)%3?v('pave'):v('pave2'),2)}
   for(const u of[-31,23]){p+=R(u,y0-4,8,y1-y0+8,v('wall'),3);for(let yy=y0-4;yy<y1+2;yy+=13)p+=R(u+.5,yy+.5,7,Math.min(12,y1+4-yy-1),(yy/13|0)%2?v('wall2'):v('wall'),2)}
   if(br=='lamps')p+=[ea?y0-2:null,eb?y1+2:null].filter(u=>u!=null).flatMap(u=>[-27,27].map(xx=>O(xx,u,20,v('halo'),20)+O(xx,u,7,'#3b3550',7)+O(xx,u-2,4.5,v('glow'),4.5))).join('')}
  return p}
function bridges(M,Rd,brg={}){let g='';const done=new Set;for(const t of Rd){if(!isW(M[t])||done.has(t))continue;const l=span(M,Rd,t),br=ok(BRG,brg[l.find(u=>brg[u])],'wood');
  for(const u of l){done.add(u);const[x,y]=cxy(u),hz=Rd.has(u-1)||Rd.has(u+1),a=hz?u-1:u-CN,b=hz?u+1:u+CN;
   g+=G(x,y,1,`<g transform="rotate(${hz?90:0})">${piece(br,u,y,!isW(M[a]||'.'),!isW(M[b]||'.'))}</g>`)}}return g}
// A bridge on its own water tile, for the Decorate palette
const brIcon=br=>`<svg viewBox="-38 -50 76 76" aria-hidden="true"><rect x="-34" y="-30" width="68" height="52" rx="12" fill="var(--water)"/><g transform="translate(0 -4)scale(.62)">${piece(br,0,0,1,1)}</g></svg>`;
// The objects, each with the y it stands on, to be mixed and sorted with the buildings
// A decoration where a street passes steps aside: smaller, on the free edge of its tile
const ASIDE=new Set('hqvlbtfguoPQRKWIXYJZBMpFHLASCOUVN'),aside=(Rd,t)=>{const c=t%CN,h=c>0&&Rd.has(t-1)||c<CN-1&&Rd.has(t+1),v=Rd.has(t-CN)||Rd.has(t+CN);
 const sx=c<CN-1&&Rd.has(t+1)&&!(c>0&&Rd.has(t-1))?-1:1,sy=Rd.has(t-CN)&&!Rd.has(t+CN)?1:-1;return[h&&!v?0:26*sx,v&&!h?0:26*sy]};
function things(o,M,night,be,Rd){const{f}=norm(o);M??=fresh();const l=[];for(let t=0;t<N;t++){const k=M[t];if('.wsnr'.includes(k))continue;const[x,y]=cxy(t);
 if(Rd?.has(t)&&ASIDE.has(k)){const[dx,dy]=aside(Rd,t);l.push([y+20+dy,`<g transform="translate(${x+dx} ${y+dy})scale(.55)translate(${-x} ${-y})">${thing(k,x,y,t,f,M,t,night,be)}</g>`]);continue}
 l.push([y+20,thing(k,x,y,t,f,M,t,night,be)])}return l}
// What a building earns with the tasks done in it: 1 flowers, 2 letterbox and fence, 3 garden, 4 lights, 5 fountain. Gives [depth, drawing] pairs, around (x, y)
function grown(n,x,y,o,night,be,i=0){const{f}=norm(o),l=[],add=(z,s)=>l.push([y+z,s]),C4=['#ffd34d','#e2476f','#7db8ff','#5bd17a','#ff8a3d'];
 const tr=(a,b,s,j)=>f=='islands'?palm(x+a,y+b,s*.85):f=='treasure'?pine(x+a,y+b,s,j):f=='valley'?tree(x+a,y+b,s*.8,j):cube(x+a,y+b,s*.78,j);
 const bush=(a,b,s)=>G(x+a,y+b,s,O(0,2,16,v('shadow'),4)+O(-8,-5,9,v('leaf2'),8)+O(8,-5,9,v('leaf2'),8)+O(0,-9,11,v('leaf'),10));
 const fen=(a,b)=>ln(`M${x+a} ${y-49}H${x+b}M${x+a} ${y-41}H${x+b}`,v('wood'),3.6)+[a,(a+b)/2,b].map(c=>R(x+c-2.6,y-56,5.2,21,v('wood2'),2)).join('');
 const bulbs=(a,b)=>ln(`M${x+a} ${y-54}Q${x+(a+b)/2} ${y-42} ${x+b} ${y-54}`,'#3a3050',1.4)+[0,1,2,3,4].map(j=>{const t=(j+.5)/5,px=x+a+(b-a)*t,py=y-54+24*t*(1-t);return O(px,py+3,3,C4[(j+i)%5],3.6)+(night?O(px,py+3,8,C4[(j+i)%5],8,'opacity=".32"'):'')}).join('');
 if(n>2){add(-62,tr(-72,-60,.72,i)+tr(72,-62,.8,i+1));add(-58,bush(-48,-52,.95)+bush(50,-54,.85))}
 if(n>1){add(-44,fen(-80,-38)+fen(38,80));add(-9,G(x-70,y-10,.95,O(0,2,10,v('shadow'),3)+R(-2.5,-26,5,28,v('wood2'),1.5)+R(-10,-42,20,17,'#e2476f',7)+R(-10,-33,20,8,'#c43760',2)+R(9,-46,3,12,'#ffd34d',1)+O(-3,-34,1.7,'#fff')))}
 if(n>3){add(-43,bulbs(-80,-38)+bulbs(38,80));add(17,[-88,88].map(a=>G(x+a,y+16,.72,O(0,2,9,v('shadow'),3)+R(-2.5,-50,5,52,'#3d4256',2)+R(-8,-58,16,10,'#3d4256',3)+R(-5,-55,10,6,night?'#ffe07a':'#fff4c4',2)+(night?O(0,-52,26,'#ffe07a',26,'opacity=".28"'):''))).join(''))}
 if(n>4)add(-7,G(x+66,y-8,.86,O(0,3,27,v('shadow'),7)+O(0,-4,25,v('stone2'),9.5)+O(0,-7,21,v('water'),7)+R(-3,-27,6,20,v('stone'),2)+O(0,-26,12.5,v('stone2'),4.6)+O(0,-28,10,v('water2'),3.3)+ln('M-2-31q-10-9-13 6M2-31q10-9 13 6M0-31v-8',v('water2'),2.2)));
 if(n>0)add(19,flow(x-54,y+15,i,.95)+flow(x+53,y+17,i+1,.95)+flow(x-80,y+1,i+1,.75)+flow(x+82,y+3,i,.75));
 return l}
// The big tree of the season, as tall as a building: snow on its branches, a string of lights on each layer that glows from sunset, a star and presents at its foot.
// a: how far from the middle it stands, to leave room for the Tió beside it
function fir(l,a=0){const nt=l=='night',c=(h,k=.4)=>nt?mx(h,'#10205c',k):l=='dusk'?mx(h,'#ff8a5a',.12):h,g1=c('#43a963'),g2=c('#2f8a52'),g3=c('#226a45'),sn=c('#ffffff',.18),C5=['#ffd34d','#ff5d73','#7db8ff','#ffffff','#ff9a3d'];
 const lobe=(w,h,n)=>`q${-w/5} ${h} ${-w*.4} 0`.repeat(n),tier=([b,w,h],i)=>{const d=h*.17,top=b-h,A=w*.66,ya=b-h*.34,ym=b+h*.06;
  return D(`M0 ${top}Q${w*.3} ${b-h*.4} ${w} ${b}${lobe(w,d,5)}Q${-w*.3} ${b-h*.4} 0 ${top}z`,g1)+D(`M0 ${top}Q${w*.3} ${b-h*.4} ${w} ${b}${lobe(w,d,2)}Q${w*.12} ${b-h*.5} 0 ${top}z`,g2)
   +[0,1,2,3,4].map(j=>D(`M${w-j*w*.4} ${b}q${-w/5} ${d} ${-w*.4} 0q${w/5} ${d-9} ${w*.4} 0z`,sn)).join('')
   +ln(`M${-A} ${ya}Q0 ${ym} ${A} ${ya}`,c('#ffe9a8',.2),1.8)+[0,1,2,3,4].map(j=>{const t=.06+j*.22,X=-A+2*A*t,Y=ya+2*t*(1-t)*(ym-ya)+3,k=C5[(j+i*2)%5];return(l?O(X,Y,7.5,k,7.5,`opacity="${nt?.3:.18}"`):'')+O(X,Y,3.7,k,4.4)+(l?'':O(X-1.1,Y-1.4,1.1,'#fff',1.3,'opacity=".8"'))}).join('')};
 const T4=[[-16,60,66],[-53,49,58],[-87,38,50],[-117,27,42]],gift=(x,y,w,h,k,r)=>R(x-w/2,y-h,w,h,c(k,.3),2.5)+R(x,y-h,w/2,h,'#0001',2.5)+R(x-2,y-h,4,h,c(r,.2))+R(x-w/2,y-h*.62,w,3.6,c(r,.2))+D(`M${x} ${y-h}q-10-9-9 0zM${x} ${y-h}q10-9 9 0z`,c(r,.2));
 const pts=[...Array(10)].map((_,i)=>{const r=i%2?6.4:15,t=-Math.PI/2+i*Math.PI/5;return[(r*Math.cos(t)).toFixed(1),(-161+r*Math.sin(t)).toFixed(1)]}),st=pts.map((p,i)=>(i?'L':'M')+p.join(' ')).join('')+'z';
 return`<g transform="translate(${a} 0)">`+O(4,6,70,v('shadow'),14)+O(0,3,64,sn,11)+O(-8,1,46,c('#dfeaf6',.22),6)+R(-6,-22,12,18,c('#7a4a2c'),2)+D('M-20-15h40l-5 18q-15 5-30 0z',c('#c23b3f'))+D('M0-15h20l-5 18q-7 2.500-15 2.500z','#0002')+R(-23,-19,46,8,c('#e4565a'),4)
  +T4.map((t,i)=>(i?O(0,t[0]+5,t[1]*.86,g3,7):'')+tier(t,i)).join('')+(l?O(0,-161,44,'url(#lgp)',44,`opacity="${nt?1:.7}"`):'')+D(st,'#ffd34d','stroke="#ffd34d" stroke-width="3" stroke-linejoin="round"')+D(`M0-176L${pts[1]}L${pts[2]}L${pts[3]}L${pts[4]}L${pts[5]}z`,'#f2b01e')
  +gift(-47,8,24,20,'#e2476f','#ffd34d')+gift(-28,11,17,14,'#4c8fe0','#ffffff')+(a?'':gift(40,9,22,17,'#7a5bd6','#ffd34d'))+'</g>'}
// A piece by itself, for the palette
// How much room each thing takes (left, top, right, bottom), so that alone in the shop it fills its tile
const IB={X:[-24,-71,24,5],Y:[-24,-57,24,4],Z:[-29,-42,29,2],J:[-22,-33,22,5],K:[-20,-52,27,5],W:[-21,-60,21,5],I:[-24,-59,24,5],B:[-24,-32,24,2],M:[-11,-47,17,2],p:[-14,-44,14,2],F:[-32,-32,32,2],H:[-19,-37,19,2],L:[-24,-32,24,2],A:[-11,-62,12,2],S:[-22,-45,22,2],C:[-27,-52,27,2],O:[-30,-19,30,1],V:[-24,-57,23,2],N:[-13,-70,14,1],U:[-27,-58,27,2]};
// alone: just the thing, without the ground behind
function icon(o,k,alone){const{f}=norm(o),b=alone&&IB[k];if(b){const h=Math.max(b[3]-b[1],(b[2]-b[0])*.86,44)+7;return`<svg viewBox="${(b[0]+b[2]-h)/2} ${b[3]+3-h} ${h} ${h}" aria-hidden="true">${thing(k,0,-16,7,f,k,-1,false)}</svg>`}
 const gk=isW(k)?'water':isS(k)?'sand':isN(k)?'snow':k=='r'?'road':'grass';
 return`<svg viewBox="-42 -64 84 88" style="overflow:visible" aria-hidden="true"><rect x="-36" y="-30" width="72" height="52" rx="12" fill="${v(gk)}" stroke="${gk=='road'?v('edge'):'none'}" stroke-width="4"/>${'wsnr'.includes(k)?'':thing(k,0,-16,k=='h'?0:7,f,k,-1,false)}</svg>`}

// --- Colours: by day, per world and season. Light tints them afterwards ---
const LAND={
 spring:{tf:'#74b868',tf2:'#ffffff',grass:'#a3dc8c',grass2:'#88ca78',grassb:'#b3e49c',leaf:'#5fbb6b',leaf2:'#3f9650',leafb:'#f6b3c4',leaf2b:'#dd86a0',fl0:'#ffffff',fl1:'#f79ab2',flc:'#ffd24a'},
 summer:{tf:'#5fae66',tf2:'#fff3a8',grass:'#8ed08b',grass2:'#76bf78',grassb:'#9bd896',leaf:'#3f9a5a',leaf2:'#2f7f4b',leafb:'#52a862',leaf2b:'#378a4f',fl0:'#ffffff',fl1:'#ffe07a',flc:'#f0a52c'},
 autumn:{tf:'#b3863a',tf2:'#d9762c',grass:'#d8c582',grass2:'#c6ae67',grassb:'#e0d094',leaf:'#d98a35',leaf2:'#b3651f',leafb:'#b9502f',leaf2b:'#90381f',fl0:'#c9702f',fl1:'#e2ab45',flc:'#8f4a1f'},
 winter:{tf:'#b3cbdc',tf2:'#ffffff',grass:'#e6eff6',grass2:'#d0dfea',grassb:'#f3f8fb',leaf:'#4f9080',leaf2:'#38705f',leafb:'#5b9a8a',leaf2b:'#427b6b',fl0:'#ffffff',fl1:'#b9d0e0',flc:'#e3edf4',cap:'#ffffff',water:'#86c3e2',water2:'#d4edf8',edge:'#aab8c6',road:'#dfd9cd',sand:'#eef0ec',sand2:'#c3ccd0',shadow:'#a9c0cf',bank:'#a5bccb',snow:'#ffffff',ice:'#bcd3e2'}};
const BASE={road:'#fbf3dd',edge:'#d9c9a0',water:'#4bb4ea',water2:'#93d8f8',shadow:'#4f9c5e',trunk:'#8a5a3b',wood:'#b87a48',wood2:'#8a5730',stone:'#d9dbe2',stone2:'#b4b8c4',stone3:'#8f94a5',bank:'#b98f5e',sand:'#ffe3a1',sand2:'#d9a95f',route:'#c8432c',paper:'#f8ebca',paper2:'#e2c48d',ink:'#6b4a34',soil:'#b9704e',soil2:'#98533f',snow:'#f4f8fb',ice:'#c9e3f0',grass:'#8ed08b',cap:'',wood3:'#c0834f',pave:'#e2dccb',pave2:'#d3cbb5',wall:'#b8b3a5',wall2:'#c4bfb2',glow:'#fff4c4',halo:''};
const MOD={miniature:{road:'#f3efe4',edge:'#c5bda6'},valley:{road:'#f1dfb2',edge:'#d2b77e'},islands:{water:'#35bcd9',water2:'#8fe2ea',road:'#f6e6bd',edge:'#d9b977'},
 treasure:{water:'#a9cfc6',road:'#fdf6e0',sand:'#f3dfb4',grass:'#f3e4bd'}};
const INK={spring:{leaf:'#cbd7a2',leafb:'#ecc3bd'},summer:{leaf:'#b5c48a',leafb:'#c6cf9c'},autumn:{leaf:'#dfaa66',leafb:'#cc8253'},winter:{leaf:'#c3cfc4',leafb:'#d5dcd2',paper:'#f3efe2',paper2:'#cfcdbf',water:'#bcd6dc',sand:'#e8e2d0',road:'#fffdf6'}};
const MUN={miniature:[_t('Miniature'),_t('Diamond meadow, kerbed streets and block trees. Made for the Miniature buildings.')],valley:[_t('Valley'),_t('Gentle hills, round trees and dirt paths.')],islands:[_t('Islands'),_t('Turquoise sea, sandy shores and palm trees.')],treasure:[_t('Treasure map'),_t('Parchment and ink. Your way is marked in red.')]};
const EST={real:_t('By the real date'),spring:_t('Spring'),summer:_t('Summer'),autumn:_t('Autumn'),winter:_t('Winter')},LUZ={clock:_t('By the clock'),day:_t('Day'),dusk:_t('Sunset'),night:_t('Night')};
const ok=(t,k,d)=>Object.hasOwn(t,k)?k:d,norm=o=>({f:ok(MUN,o?.f,'miniature'),e:o?.e=='real'?window.Weather?.season(new Date(),59)||'winter':ok(EST,o?.e,'summer'),l:ok(LUZ,o?.l,'clock')});
// auto follows light or dark mode; clock checks the time
const light=(o,dark)=>{const l=norm(o).l;if(l!='clock')return l;const h=new Date().getHours();return h>=7&&h<18?'day':h>=18&&h<21?'dusk':'night'};
// Night and sunset are painted, not just darkened. Each part keeps its own weight, so the town still reads: snow caps and streets are the lightest,
// then the ground, and the water is the deepest. Every season has its own night ink, because one navy for all turned autumn grey
const NINK={winter:'#15308f',spring:'#0f3a6e',summer:'#0b345f',autumn:'#2f1c74'},
 NW={grass:.7,grass2:.76,grassb:.64,road:.38,edge:.76,water:.66,water2:.36,bank:.6,shadow:.74,leaf:.42,leaf2:.58,leafb:.4,leaf2b:.54,top:.3,topb:.28,cap:.16,snow:.22,ice:.46,fl0:.26,fl1:.24,flc:.3,trunk:.56,wood:.46,wood2:.56,wood3:.46,stone:.42,stone2:.54,stone3:.66,sand:.5,sand2:.66,soil:.5,soil2:.6,pave:.44,pave2:.52,wall:.5,wall2:.46,tf:.6,tf2:.34},
 // Snow at sunset: peach where the sun touches it, lilac in the shade
 DUSNOW={grass:['#ffb596',.24,'#e9a6ff',.05],grass2:['#c99be6',.34],grassb:['#ffc4a4',.3],road:['#ffdcae',.4],edge:['#a184cc',.5],shadow:['#7a62c8',.5],leaf:['#a2708f',.22],leaf2:['#6d5590',.3],water:['#8a7be0',.55,'#ff9a8a',.14],tf:['#a888d8',.5],tf2:['#ffe2cc',.6],ice:['#ffe0d0',.62]},
 DUSK={water:['#8f86e6',.5,'#ff9a8a',.2],water2:['#ffd7a6',.75],shadow:['#6a55b8',.42],grass2:['#c87a9a',.2,'#ff9a4a',.1],edge:['#a9709a',.32],bank:['#c87f9a',.4],snow:['#ffd9c4',.42],top:['#ffc79a',.36],topb:['#ffc79a',.36],cap:['#ffd3b0',.4]};
function vars(o,dark){const{f,e}=norm(o),l=light(o,dark),c={...BASE,...MOD[f],...LAND[e],...(f=='treasure'?INK[e]:{})};
 if(f=='treasure')c.grass=MOD.treasure.grass;if(f=='islands'&&e!='winter')c.shadow='#4f9c5e';if(f=='islands'&&e=='winter')c.water='#6db9d4';if(e=='autumn')c.shadow='#a88f4c';
 c.top=mx(c.leaf,'#ffffff',.22);c.topb=mx(c.leafb,'#ffffff',.22);if(e=='winter')c.top=c.topb='#ffffff';
 const t=k=>{if(k=='glow')return l=='night'?'#ffe07a':l=='dusk'?'#ffeaa6':'#fff4c4';if(k=='halo')return l=='night'?'#ffe07a40':l=='dusk'?'#ffe07a1c':'transparent';if(!c[k])return'transparent';let x=c[k];if(l=='dusk'){const d=e=='winter'&&f!='treasure'&&DUSNOW[k]||DUSK[k]||['#ff9a4a',.15,'#8a3f7a',.06];x=mx(x,d[0],d[1]);return d[2]?mx(x,d[2],d[3]):x}
  if(l=='night'){if(k=='route')return'#e0674f';if(k=='ink')return'#1a1530';if(f=='treasure'&&/paper|sand|grass|road/.test(k))return mx(x,k=='paper2'?'#2c1a3a':'#3d2218',k=='paper2'?.68:k=='road'?.3:.6);return mx(x,/water/.test(k)?'#08206e':k=='shadow'?'#070d38':NINK[e],e=='winter'&&/top|bank/.test(k)?.2:NW[k]??.6)}return x};
 return Object.keys(c).map(k=>`--${k}:${t(k)}`).join(';')}
const tint=l=>l=='dusk'?`<rect width="${W}" height="${H}" fill="#ff7a3c" opacity=".07" pointer-events="none"/>`:'';
// Thumbnail with buildings for the catalogue and the editor
const SHOW=[['library',13,'#2f8f9d'],['square',14,'#e8643c'],['house',20,'#d8452b'],['market',21,'#1765c4'],['park',22,'#d8452b']];
// A busy corner of a town, so each world shows its water, trees, snow and animals
const SAMPLE=(()=>{const a=[...fresh()],site=(s,l)=>{const c=3*(s%C)+1,r=3*(s/C|0)+1;l.forEach((k,n)=>a[(r+(n>>1))*CN+c+n%2]=k)};
 site(12,['T','t','f','T']);site(15,['n','P','Q','R']);site(19,['t','f','T','t']);site(25,['T','u','t','f']);site(26,['m','T','t','m']);site(27,['f','t','g','f']);site(28,['h','t','f','h']);return a.join('')})();
function svg(o,dark,box='260 450 800 533',extra=''){const l=light(o,dark),n=l=='day'?false:l,id='lg'+ ++uid,M=SAMPLE,occ=SHOW.map(s=>s[1]);
 const b=SHOW.map(([m,s,c])=>[SL[s][1],`<g transform="translate(${SL[s][0]} ${SL[s][1]-19})scale(.8)">${Buildings.draw({m,e:o.house||'iso',c,w:0,x:'none'},n)}</g>`]);
  const Rd=roads(M,occ,20);
 return`<svg viewBox="${box}" preserveAspectRatio="xMidYMid slice" style="${vars(o,dark)}" aria-hidden="true">${l=='day'?'':`<defs><radialGradient id="${id}">${POOL}</radialGradient></defs>`}${draw(o,clear(M,occ),Rd)}${SHOW.map(s=>pool(...SL[s[1]],l,id)).join('')}${[...things(o,clear(M,occ),n,o.house,Rd),...b].sort((a,c)=>a[0]-c[0]).map(x=>x[1]).join('')}${extra}${tint(l)}</svg>`}
return{fir,grown,POOL,pool,BRG,span,brIcon,T,C,SR,SZ,fit,CN,RN,W,H,N,SL,door,siteT,siteOf,cor,at,cxy,old2new,PC,GR,fresh,buildable,clear,put,roads,way,draw,things,icon,vars,light,tint,norm,svg,MUN,EST,LUZ}})();
