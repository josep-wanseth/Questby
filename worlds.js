// SideQuest worlds. A background is{f world, e season, l light}. Draws the map ground and gives its colours.
window.Worlds=(()=>{
// --- Town geometry: 20 plots joined by streets and a river ---
const W=1340,H=1560,C=4;
const SL=[[165,215],[495,190],[830,220],[1165,200],[150,490],[490,485],[840,505],[1180,485],[185,850],[520,860],[840,840],[1175,855],[160,1150],[500,1165],[845,1145],[1185,1160],[180,1450],[515,1460],[835,1445],[1170,1460]];
const CV={'0-1':[330,165],'1-2':[665,235],'4-5':[320,530],'5-6':[665,450],'8-9':[350,895],'9-10':[680,815],'0-4':[120,350],'1-5':[535,335],'2-6':[880,365],'4-8':[125,670],'5-9':[465,670],'6-10':[885,670]};
const E=[];SL.forEach((a,i)=>{for(const j of[i%C<C-1?i+1:-1,i+C])if(SL[j]){const b=SL[j],z=j==i+1,w=i%2?38:-38;E.push([i,j,...(CV[i+'-'+j]||[(a[0]+b[0])/2+(z?0:w),(a[1]+b[1])/2+(z?w:0)])])}});
const link=(a,b)=>E.find(e=>e[0]==a&&e[1]==b||e[0]==b&&e[1]==a),seg=(a,b)=>{const e=link(a,b);return`M${SL[a]}Q${e[2]} ${e[3]} ${SL[b]}`};
const roads=E.map(e=>seg(e[0],e[1])).join(''),river='M-40 650C140 600 260 720 480 665S800 620 1040 700 1250 740 1400 660';
const RB=[[[-40,650],[140,600],[260,720],[480,665]],[[480,665],[700,610],[800,620],[1040,700]],[[1040,700],[1280,780],[1250,740],[1400,660]]];
const BR=[[146,652],[481,663],[869,658],[1196,712]];
const TR=[[40,150],[255,330],[330,360],[425,390],[610,365],[700,345],[800,360],[715,120],[330,90],[55,390],[1000,130],[960,330],[1050,370],[1290,120],[1290,400],[300,600],[640,590],[1000,600],[1290,600],[60,770],[330,790],[390,800],[690,760],[620,745],[1010,790],[1290,800],[300,980],[370,1010],[660,1010],[980,1000],[1060,1020],[40,1000],[1290,1010],[330,1290],[40,1300],[640,1290],[720,1310],[1000,1300],[1290,1310],[340,1530],[680,1540],[1010,1535],[40,1540],[250,440,.8],[720,540,.8],[1030,440,.8],[400,1240,.8],[950,1250,.8]];
const FL=[[290,290],[370,430],[640,300],[760,440],[980,260],[1080,330],[290,760],[420,950],[700,960],[1020,960],[1100,760],[270,1080],[620,1240],[700,1060],[960,1060],[1080,1280],[330,1340],[420,1380],[660,1380],[1000,1380],[1280,960],[60,960],[60,320],[1280,300],[600,90],[960,70]];
// --- Pieces ---
const D=(d,f,x='')=>`<path d="${d}" fill="${f}" ${x}/>`,R=(x,y,w,h,f,r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}"/>`,O=(x,y,a,f,b=a,x2='')=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${x2}/>`,G=(x,y,s,c)=>`<g transform="translate(${x} ${y})scale(${s})">${c}</g>`;
const ln=(d,c,w,x='')=>D(d,'none',`stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}`),v=n=>`var(--${n})`;
const hx=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)),mx=(a,b,t)=>{const x=hx(a),y=hx(b);return'#'+x.map((n,i)=>Math.round(n+(y[i]-n)*t).toString(16).padStart(2,'0')).join('')};
const lf=i=>i%3==1?'b':'';
const tree=(x,y,s,i)=>G(x,y,s,O(9,3,24,v('shadow'),7)+R(-4,-18,8,20,v('trunk'))+O(0,-34,22,v('leaf2'+lf(i)))+O(-5,-39,16,v('leaf'+lf(i)))+D('M-19-44Q-14-58 0-57T19-44Q10-50 4-44T-8-45-19-44z',v('cap')));
// Isometric cube: base centred on (0,y), half width a, height h
const cub=(y,a,h,t,l,r)=>{const b=a*.58;return D(`M${-a} ${y-b}L0 ${y}V${y-h}L${-a} ${y-b-h}z`,l)+D(`M${a} ${y-b}L0 ${y}V${y-h}L${a} ${y-b-h}z`,r)+D(`M0 ${y-h}L${-a} ${y-b-h}L0 ${y-2*b-h}L${a} ${y-b-h}z`,t)};
const cap=t=>v('top'+t);
const cube=(x,y,s,i)=>{const t=lf(i);return G(x,y,s,D('M0 6L-20-5 14-24 46-5 24 8z',v('shadow'))+cub(2,5,16,v('trunk'),v('trunk'),v('trunk'))+cub(-8,21,26,cap(t),v('leaf'+t),v('leaf2'+t))+cub(-38,14,17,cap(t),v('leaf'+t),v('leaf2'+t)))};
const rock=(x,y,s)=>G(x,y,s,D('M-4 4L-18-5 8-16 30-4 14 6z',v('shadow'))+cub(2,16,12,v('stone'),v('stone2'),v('stone3'))+cub(4,8,7,v('stone'),v('stone2'),v('stone3')));
const flow=(a,b,n)=>G(a,b,1.15,[[0,0],[17,7],[-13,9]].map(([x,y],i)=>O(x-4,y,3.4,v('fl'+(n+i)%2))+O(x+4,y,3.4,v('fl'+(n+i)%2))+O(x,y-4,3.4,v('fl'+(n+i)%2))+O(x,y+4,3.4,v('fl'+(n+i)%2))+O(x,y,2.6,v('flc'))).join(''));
const flows=()=>FL.map(([x,y],i)=>flow(x,y,i)).join('');
const palm=(x,y,s)=>G(x,y,s,O(10,2,18,v('shadow'),5)+ln('M-2 1Q4-24-1-46',v('trunk'),7)+D('M-1-46Q-30-64-38-36Q-20-50-1-44Q-20-44-24-22Q-9-38-1-44Q13-38 21-20Q22-42-1-45Q20-52 37-34Q30-65-1-46z',v('leaf'))+D('M-1-47Q-22-60-34-46Q-18-52-1-44Q16-54 33-46Q22-60-1-47z',v('cap')));
const isl='M-128 4Q-134-58-62-74T78-66T128 4Q116 64 30 66T-128 4z';
const pts=()=>E.map(e=>{const a=SL[e[0]],b=SL[e[1]],o=[];for(let i=0;i<=40;i++){const t=i/40,u=1-t;o.push([u*u*a[0]+2*u*t*e[2]+t*t*b[0],u*u*a[1]+2*u*t*e[3]+t*t*b[1]])}return o});
let uid=0;
// --- The six worlds ---
const DR={
miniature(){const id='fq'+ ++uid;return`<defs><pattern id="${id}" width="134" height="78" patternUnits="userSpaceOnUse">${D('M67 0L134 39 67 78 0 39z',v('grass2'))}</pattern></defs>`+R(0,0,W,H,v('grass'))+`<rect width="${W}" height="${H}" fill="url(#${id})" opacity=".42"/>`
 +ln(river,v('bank'),96)+`<g transform="translate(0 9)">${ln(river,v('water'),76)}</g>`+ln('M60 640q60-8 110 14M300 688q70 18 130-4M590 652q80-18 150-14M960 702q70 24 130 22',v('water2'),6)
 +`<g transform="translate(0 9)">${ln(roads,v('edge'),38)}</g>`+ln(roads,v('road'),36)+ln(roads,v('edge'),3,'stroke-dasharray="12 18" opacity=".75"')
 +BR.map(([x,y])=>R(x-27,y-40,10,94,v('wood2'))+R(x-27,y-52,10,92,v('wood'))+R(x+17,y-40,10,94,v('wood2'))+R(x+17,y-52,10,92,v('wood'))).join('')
 +[[700,400],[280,1010],[1060,780],[380,620],[950,1330],[600,1010]].map(([x,y])=>rock(x,y,1.1)).join('')+flows()+TR.map(([x,y,s=1],i)=>cube(x,y,s*1.05,i)).join('')},
valley(){return R(0,0,W,H,v('grass'))+D(`M0 0H${W}V80Q1000 20 480 90T0 70zM240 300q90-60 190 0t-30 110-190-20zM610 320q100-70 190 10t-60 90-150-30zM930 300q110-60 180 10t-50 100-150-30zM250 950q110-50 190 20t-60 90-160-40zM930 960q110-60 190 10t-60 100-160-40zM590 1250q110-60 190 10t-60 90-160-30zM0 ${H}V1500Q400 1560 800 1510T${W} 1530V${H}z`,v('grass2'))+ln(river,v('edge'),86)+ln(river,v('water'),72)+ln('M60 628q60-8 110 14M300 676q70 18 130-4M590 640q80-18 150-14M960 690q70 24 130 22',v('water2'),6)+ln(roads,v('edge'),40)+ln(roads,v('road'),30)+BR.map(([x,y])=>R(x-25,y-46,9,92,v('wood'),3)+R(x+16,y-46,9,92,v('wood'),3)).join('')+flows()+TR.map(([x,y,s=1],i)=>tree(x,y,s,i)).join('')},
islands(){return R(0,0,W,H,v('water'))+ln([[60,60],[330,60],[660,90],[1000,60],[320,340],[660,360],[1010,350],[310,640],[640,690],[1000,670],[330,1010],[670,1000],[1000,1010],[320,1310],[660,1300],[1000,1300],[330,1530],[1280,680],[40,680],[660,1540],[1290,1310],[30,1300]].map(([x,y])=>`M${x} ${y}q11-11 22 0t22 0`).join(''),v('water2'),5)
 +ln(roads,v('wood2'),34,'transform="translate(0 7)"')+D(roads,'none',`stroke="${v('wood2')}" stroke-width="34"`)+D(roads,'none',`stroke="${v('wood')}" stroke-width="30" stroke-dasharray="12 3"`)
 +SL.map(([x,y],i)=>G(x,y-12,1,D(isl,v('water2'),`stroke="${v('water2')}" stroke-width="30" stroke-linejoin="round" opacity=".6" transform="translate(0 9)"`)+D(isl,v('sand2'),'transform="translate(0 11)"')+D(isl,v('sand'))+G(0,-5,.82,D(isl,v('grass')))+palm(-96,-22,.95)+(i%2?palm(100,-30,.85):rock(98,-28,.8))+flow(-60,44,i))).join('')
 +[[330,480,1],[1010,1180,1],[660,1170,.8]].map(([x,y,s])=>G(x,y-120,s,ln('M-36 14q36 12 72 0',v('water2'),5)+D('M-30 2h62l-11 17h-40z',v('route'))+D('M0-2V-48L33-2z',v('paper'))+D('M-5-2V-36L-26-2z',v('sand')))).join('')},
treasure(){const k=v('ink'),q=`stroke="${k}" stroke-width="3.500" stroke-linejoin="round" stroke-linecap="round"`,mt=(x,y,s)=>G(x,y,s,D('M-44 0L-8-60 8-46 18-56 50 0z',v('sand'),q)+D('M-8-60L4-26M18-56l6 24M10-34l8 22','none',q)+D('M-19-42L-8-60 0-52-5-40-11-46z',v('cap'))),pi=(x,y,s,i)=>G(x,y,s,D('M0 0V-9M-15-9L0-46 15-9z',v('leaf'+lf(i)),q)+D('M-6-30L0-46 6-30 2-34-1-29z',v('cap'))),id='fq'+ ++uid;
 return`<defs><radialGradient id="${id}" r=".78"><stop offset=".5" stop-color="${v('paper')}"/><stop offset="1" stop-color="${v('paper2')}"/></radialGradient></defs>`+R(0,0,W,H,`url(#${id})`)+[[200,330,90],[1010,420,110],[640,1010,120],[300,1330,80],[1090,1320,100]].map(([x,y,r])=>O(x,y,r,v('paper2'),r*.7,'opacity=".45"')).join('')
 +ln(river,k,80)+ln(river,v('water'),73)+ln('M60 640q14-9 28 0t28 0M300 690q14-9 28 0t28 0M620 636q14-9 28 0t28 0M980 700q14-9 28 0t28 0',k,3,'opacity=".6"')
 +ln(roads,v('road'),28)+ln(roads,v('route'),6,'stroke-dasharray="20 18"')+BR.map(([x,y])=>ln(`M${x-22} ${y-44}q-6 44 0 88M${x+22} ${y-44}q6 44 0 88`,k,5)).join('')
 +TR.map(([x,y,s=1],i)=>i%7==3?mt(x,y,s):pi(x,y,s*1.05,i)).join('')
 +G(1010,950,1.2,`<circle r="44" fill="${v('road')}" ${q}/>`+D('M0-62L12 0 0 62-12 0z',v('route'),q)+D('M-62 0L0-12 62 0 0 12z',v('sand'),q))
 +ln(`M24 28Q330 12 660 26T1316 22Q1330 400 1314 790T1318 1534Q900 1548 600 1534T22 1538Q10 1100 24 780T24 28z`,k,4,'opacity=".5"')},
grid(){const T=20,id='fq'+ ++uid,w=new Set,r=new Set,e=new Set,put=(S,x,y,n)=>{const a=Math.round(x/T-n/2),b=Math.round(y/T-n/2);for(let i=0;i<n;i++)for(let j=0;j<n;j++)S.add((a+i)+','+(b+j))};
 for(const b of RB)for(let i=0;i<=60;i++){const t=i/60,u=1-t,f=k=>u**3*b[0][k]+3*u*u*t*b[1][k]+3*u*t*t*b[2][k]+t**3*b[3][k];put(w,f(0),f(1),4)}
 for(const p of pts())for(const[x,y]of p){put(r,x,y,2);put(e,x,y,3)}
 const P=(S,f=()=>1)=>[...S].filter(f).map(k=>{const[x,y]=k.split(',');return`M${x*T} ${y*T}h${T}v${T}h-${T}z`}).join(''),ch=k=>{const[x,y]=k.split(',');return(+x+ +y)%2},px=(a,f)=>a.map(([x,y,w,h])=>R(x*5,y*5,w*5,h*5,f)).join('');
 const tr=(x,y,s,i)=>G(Math.round(x/10)*10,Math.round(y/10)*10,1,px([[-4,0,10,1]],v('shadow'))+px([[-1,-4,2,5]],v('trunk'))+px([[-4,-12,8,7],[-5,-10,10,4],[-3,-13,6,9]],v('leaf2'+lf(i)))+px([[-3,-12,4,4],[-4,-10,3,2]],v('leaf'+lf(i)))+px([[-3,-13,6,1],[-4,-12,3,1],[2,-12,2,1]],v('cap')));
 return`<defs><pattern id="${id}" width="40" height="40" patternUnits="userSpaceOnUse">${R(0,0,40,40,v('grass'))+R(0,0,20,20,v('grassb'))+R(20,20,20,20,v('grassb'))}</pattern></defs><g shape-rendering="crispEdges"><rect width="${W}" height="${H}" fill="url(#${id})"/>`+FL.map(([x,y],i)=>G(Math.round(x/20)*20,Math.round(y/20)*20,1,px([[0,1,1,2],[2,0,1,3]],v('leaf'))+px([[6,3,3,1],[7,2,1,3]],v('fl'+i%2))+px([[7,3,1,1]],v('flc')))).join('')
 +D(P(e,k=>!r.has(k)),v('edge'))+D(P(w),v('water'))+D(P(w,k=>ch(k)&&+k.split(',')[0]%3==0),v('water2'),'opacity=".55"')+D(P(r),v('road'))+D(P(r,k=>ch(k)&&+k.split(',')[1]%3==0),v('edge'),'opacity=".5"')+D(P(r,k=>w.has(k)),v('wood'))+D(P(r,k=>w.has(k)&&k.split(',')[1]%2),v('wood2'))+TR.map(([x,y,s],i)=>tr(x,y,s,i)).join('')+'</g>'},
sky(){const id='fq'+ ++uid,cl=(x,y,s,o)=>G(x,y,s,`<g opacity="${o}">${O(0,0,66,v('cloud'),24)+O(-28,-16,30,v('cloud'))+O(16,-26,38,v('cloud'))+O(52,-8,26,v('cloud'))}</g>`),a=128;
 return`<defs><linearGradient id="${id}" x2="0" y2="1"><stop stop-color="${v('sky')}"/><stop offset="1" stop-color="${v('sky2')}"/></linearGradient></defs>`+R(0,0,W,H,`url(#${id})`)+[[330,70,1,.8],[1010,90,1.2,.7],[660,350,1,.75],[320,390,.8,.6],[1010,640,1.2,.8],[330,690,1.1,.8],[660,690,.8,.6],[330,1010,1,.7],[1010,1020,.9,.7],[670,1010,1.2,.8],[320,1310,1.2,.8],[1010,1330,1,.7],[670,1350,.8,.6],[20,350,1,.7],[1330,360,1,.7],[20,1010,1,.7],[1330,1000,1.1,.7],[670,1550,1.5,.9],[330,1560,1.2,.9],[1010,1560,1.3,.9]].map(c=>cl(...c)).join('')
 +D(roads,'none',`stroke="${v('wood2')}" stroke-width="32"`)+D(roads,'none',`stroke="${v('wood')}" stroke-width="28" stroke-dasharray="11 4"`)
 +SL.map(([x,y],i)=>G(x,y-12,1,D(`M${-a} 4Q${-a*.8} 52-54 64T-10 112Q18 94 40 68T${a} 4z`,v('soil'))+D(`M24 6Q34 60-10 112Q18 94 40 68T${a} 4z`,v('soil2'))+O(0,9,a+3,v('leaf2'),71)+O(0,0,a+3,v('grass'),71)+O(-10,-7,a*.74,v('grassb'),47)+tree(-98,-10,.95,i)+(i%2?tree(100,-22,.8,i+1):rock(98,-18,.8))+flow(-56,42,i))).join('')}};
// --- Colours: by day, per world and season. Light tints them afterwards ---
const LAND={
 spring:{grass:'#a3dc8c',grass2:'#88ca78',grassb:'#b3e49c',leaf:'#5fbb6b',leaf2:'#3f9650',leafb:'#f6b3c4',leaf2b:'#dd86a0',fl0:'#ffffff',fl1:'#f79ab2',flc:'#ffd24a'},
 summer:{grass:'#8ed08b',grass2:'#76bf78',grassb:'#9bd896',leaf:'#3f9a5a',leaf2:'#2f7f4b',leafb:'#52a862',leaf2b:'#378a4f',fl0:'#ffffff',fl1:'#ffe07a',flc:'#f0a52c'},
 autumn:{grass:'#d8c582',grass2:'#c6ae67',grassb:'#e0d094',leaf:'#d98a35',leaf2:'#b3651f',leafb:'#b9502f',leaf2b:'#90381f',fl0:'#c9702f',fl1:'#e2ab45',flc:'#8f4a1f'},
 winter:{grass:'#e6eff6',grass2:'#d0dfea',grassb:'#f3f8fb',leaf:'#4f9080',leaf2:'#38705f',leafb:'#5b9a8a',leaf2b:'#427b6b',fl0:'#ffffff',fl1:'#b9d0e0',flc:'#e3edf4',cap:'#ffffff',water:'#86c3e2',water2:'#d4edf8',edge:'#b9cbd8',road:'#f5f1e8',sand:'#eef0ec',sand2:'#c3ccd0',shadow:'#a9c0cf',bank:'#a5bccb'}};
const BASE={road:'#fbf3dd',edge:'#d9c9a0',water:'#4bb4ea',water2:'#93d8f8',shadow:'#4f9c5e',trunk:'#8a5a3b',wood:'#b87a48',wood2:'#8a5730',stone:'#d9dbe2',stone2:'#b4b8c4',stone3:'#8f94a5',bank:'#b98f5e',sand:'#ffe3a1',sand2:'#d9a95f',route:'#c8432c',paper:'#f8ebca',paper2:'#e2c48d',ink:'#6b4a34',soil:'#b9704e',soil2:'#98533f',sky:'#5cc3e6',sky2:'#d6f1ef',cloud:'#ffffff',cap:''};
const MOD={miniature:{road:'#f3efe4',edge:'#c5bda6'},islands:{water:'#35bcd9',water2:'#8fe2ea'},
 treasure:{water:'#a9cfc6',road:'#fdf6e0',sand:'#f3dfb4'},grid:{road:'#f2d194',edge:'#d3a766'},sky:{}};
const INK={spring:{leaf:'#cbd7a2',leafb:'#ecc3bd'},summer:{leaf:'#b5c48a',leafb:'#c6cf9c'},autumn:{leaf:'#dfaa66',leafb:'#cc8253'},winter:{leaf:'#c3cfc4',leafb:'#d5dcd2',paper:'#f3efe2',paper2:'#cfcdbf',water:'#bcd6dc',sand:'#e8e2d0',road:'#fffdf6'}};
const MUN={miniature:['Miniature','Diamond meadow, kerbed streets and block trees. Made for the Miniature buildings.'],valley:['Valley','Gentle hills, a river and dirt paths.'],islands:['Islands','Every place is an island, joined to the others by walkways.'],treasure:['Treasure map','Parchment and ink, with routes marked in red.'],grid:['Grid','Tiles from a classic console game.'],sky:['Floating islands','Chunks of land in the sky, with wooden bridges.']};
const EST={spring:'Spring',summer:'Summer',autumn:'Autumn',winter:'Winter'},LUZ={auto:'Automatic',clock:'By the clock',day:'Day',dusk:'Sunset',night:'Night'};
const ok=(t,k,d)=>Object.hasOwn(t,k)?k:d,norm=o=>({f:ok(MUN,o?.f,'miniature'),e:ok(EST,o?.e,'summer'),l:ok(LUZ,o?.l,'auto')});
// auto follows light or dark mode; clock checks the time
const light=(o,dark)=>{const l=norm(o).l;if(l=='auto')return dark?'night':'day';if(l!='clock')return l;const h=new Date().getHours();return h>=7&&h<18?'day':h>=18&&h<21?'dusk':'night'};
function vars(o,dark){const{f,e}=norm(o),l=light(o,dark),c={...BASE,...MOD[f],...LAND[e],...(f=='treasure'?INK[e]:{})};
 if(f=='grid')c.grassb=mx(c.grass,c.grass2,.45);if(f=='islands'&&e!='winter')c.shadow='#4f9c5e';if(f=='islands'&&e=='winter')c.water='#6db9d4';if(e=='autumn')c.shadow='#a88f4c';if(f=='sky'&&e=='winter')c.sky='#9cc9e2';
 c.top=mx(c.leaf,'#ffffff',.22);c.topb=mx(c.leafb,'#ffffff',.22);if(e=='winter')c.top=c.topb='#ffffff';
 const t=k=>{if(!c[k])return'transparent';let x=c[k];if(l=='dusk'){if(k=='sky')return'#7a6bb0';if(k=='sky2')return'#ffc39a';return/water/.test(k)?mx(x,'#f48fb0',.34):mx(mx(x,'#ff9a4a',.15),'#8a3f7a',.06)}if(l=='night'){if(k=='sky')return'#141a42';if(k=='sky2')return'#3d4a86';if(k=='route')return'#e0674f';if(k=='ink')return'#1c1a36';if(k=='cloud')return'#5a669c';if(/paper|sand/.test(k)&&f=='treasure')return mx(x,'#2b2348',.6);return mx(x,/water/.test(k)?'#101f5c':e=='winter'?'#16275e':'#0f1c40',/leaf|top/.test(k)?(e=='winter'?.4:.5):k=='road'||k=='edge'&&f!='grid'?.54:e=='winter'?.56:.66)}return x};
 return Object.keys(c).map(k=>`--${k}:${t(k)}`).join(';')}
const draw=o=>DR[norm(o).f](),tint=l=>l=='dusk'?`<rect width="${W}" height="${H}" fill="#ff7a3c" opacity=".1" pointer-events="none"/>`:'';
// Thumbnail with buildings for the catalogue and the editor
const SHOW=[['library',4,'#2f8f9d'],['square',5,'#e8643c'],['clinic',6,'#3f9a5a'],['house',8,'#d8452b'],['market',9,'#1765c4'],['park',10,'#d8452b']];
function svg(o,dark,box='20 290 960 640',extra=''){const l=light(o,dark),n=l=='night';return`<svg viewBox="${box}" preserveAspectRatio="xMidYMid slice" style="${vars(o,dark)}" aria-hidden="true">${draw(o)}${SHOW.map(([m,s,c])=>`<g transform="translate(${SL[s][0]} ${SL[s][1]-26})scale(1.12)">${Buildings.draw({m,e:o.house||'iso',c,w:0,x:'none'},n)}</g>`).join('')}${extra}${tint(l)}</svg>`}
return{W,H,C,SL,E,link,seg,draw,vars,light,tint,norm,svg,MUN,EST,LUZ}})();
