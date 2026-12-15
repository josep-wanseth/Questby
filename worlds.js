// SideQuest worlds. A background is{f world, e season, l light}. Draws the map ground and gives its colours.
window.Worlds=(()=>{
// --- Town geometry: 20 plots joined by streets and a river ---
const W=1340,H=1560,C=4;
const SL=[[165,215],[495,190],[830,220],[1165,200],[150,490],[490,485],[840,505],[1180,485],[185,850],[520,860],[840,840],[1175,855],[160,1150],[500,1165],[845,1145],[1185,1160],[180,1450],[515,1460],[835,1445],[1170,1460]];
const CV={'0-1':[330,165],'1-2':[665,235],'4-5':[320,530],'5-6':[665,450],'8-9':[350,895],'9-10':[680,815],'0-4':[120,350],'1-5':[535,335],'2-6':[880,365],'4-8':[125,670],'5-9':[465,670],'6-10':[885,670]};
const E=[];SL.forEach((a,i)=>{for(const j of[i%C<C-1?i+1:-1,i+C])if(SL[j]){const b=SL[j],z=j==i+1,w=i%2?38:-38;E.push([i,j,...(CV[i+'-'+j]||[(a[0]+b[0])/2+(z?0:w),(a[1]+b[1])/2+(z?w:0)])])}});
const link=(a,b)=>E.find(e=>e[0]==a&&e[1]==b||e[0]==b&&e[1]==a),seg=(a,b)=>{const e=link(a,b);return`M${SL[a]}Q${e[2]} ${e[3]} ${SL[b]}`};
let NE=E,roads='';const use=(n=E)=>{NE=n;roads=n.map(e=>seg(e[0],e[1])).join('')};use();
const river='M-40 650C140 600 260 720 480 665S800 620 1040 700 1250 740 1400 660';
const key=(a,b)=>Math.min(a,b)+'-'+Math.max(a,b),nb=i=>E.filter(e=>e[0]==i||e[1]==i).map(e=>e[0]==i?e[1]:e[0]);
function net(occ,root){const on=new Set(occ),T=new Set,K=new Set;if(!on.size)return[];T.add(on.has(root)?root:occ[0]);
 for(const e of E)if(on.has(e[0])&&on.has(e[1]))K.add(key(e[0],e[1]));
 for(;;){const p={},q=[...T];for(const t of T)p[t]=-1;let hit=null;
  while(q.length){const x=q.shift();if(on.has(x)&&!T.has(x)){hit=x;break}for(const n of nb(x))if(!(n in p)){p[n]=x;q.push(n)}}
  if(hit==null)break;for(let x=hit;p[x]!=-1;x=p[x]){K.add(key(x,p[x]));T.add(x)}}
 return E.filter(e=>K.has(key(e[0],e[1])))}
const RB=[[[-40,650],[140,600],[260,720],[480,665]],[[480,665],[700,610],[800,620],[1040,700]],[[1040,700],[1280,780],[1250,740],[1400,660]]];
const BR=[[146,652],[481,663],[869,658],[1196,712]],brs=()=>BR.filter((b,i)=>NE.some(e=>e[0]==4+i&&e[1]==8+i));
const TR=[],FL=[];[[330,350],[665,345],[1005,350],[335,1000],[675,1000],[1010,1000],[340,1305],[680,1310],[1010,1305],[40,350],[1300,350],[40,1000],[1300,1000],[40,1300],[1300,1300],[330,60],[1010,60],[340,1545],[1010,1545]].forEach(([x,y],i)=>{const e=x<60||x>1280||y<80||y>1520;
 TR.push(...(i%2?[[x-34,y-6,.95],[x+30,y-16,1.05],[x+2,y+20,.9]]:[[x-26,y,.95],[x+24,y-8,1.05]]));if(!e)FL.push([x+(i%2?58:-56),y+34])});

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
 +brs().map(([x,y])=>R(x-27,y-40,10,94,v('wood2'))+R(x-27,y-52,10,92,v('wood'))+R(x+17,y-40,10,94,v('wood2'))+R(x+17,y-52,10,92,v('wood'))).join('')
 +flows()+TR.map(([x,y,s=1],i)=>cube(x,y,s*1.05,i)).join('')},
valley(){return R(0,0,W,H,v('grass'))+D(`M0 0H${W}V80Q1000 20 480 90T0 70zM240 300q90-60 190 0t-30 110-190-20zM610 320q100-70 190 10t-60 90-150-30zM930 300q110-60 180 10t-50 100-150-30zM250 950q110-50 190 20t-60 90-160-40zM930 960q110-60 190 10t-60 100-160-40zM590 1250q110-60 190 10t-60 90-160-30zM0 ${H}V1500Q400 1560 800 1510T${W} 1530V${H}z`,v('grass2'))+ln(river,v('edge'),86)+ln(river,v('water'),72)+ln('M60 628q60-8 110 14M300 676q70 18 130-4M590 640q80-18 150-14M960 690q70 24 130 22',v('water2'),6)+ln(roads,v('edge'),40)+ln(roads,v('road'),30)+brs().map(([x,y])=>R(x-25,y-46,9,92,v('wood'),3)+R(x+16,y-46,9,92,v('wood'),3)).join('')+flows()+TR.map(([x,y,s=1],i)=>tree(x,y,s,i)).join('')},
islands(){return R(0,0,W,H,v('water'))+ln([[60,60],[330,60],[660,90],[1000,60],[320,340],[660,360],[1010,350],[310,640],[640,690],[1000,670],[330,1010],[670,1000],[1000,1010],[320,1310],[660,1300],[1000,1300],[330,1530],[1280,680],[40,680],[660,1540],[1290,1310],[30,1300]].map(([x,y])=>`M${x} ${y}q11-11 22 0t22 0`).join(''),v('water2'),5)
 +ln(roads,v('wood2'),34,'transform="translate(0 7)"')+D(roads,'none',`stroke="${v('wood2')}" stroke-width="34"`)+D(roads,'none',`stroke="${v('wood')}" stroke-width="30" stroke-dasharray="12 3"`)
 +SL.map(([x,y],i)=>G(x,y-12,1,D(isl,v('water2'),`stroke="${v('water2')}" stroke-width="30" stroke-linejoin="round" opacity=".6" transform="translate(0 9)"`)+D(isl,v('sand2'),'transform="translate(0 11)"')+D(isl,v('sand'))+G(0,-5,.82,D(isl,v('grass')))+palm(-96,-22,.95)+(i%2?palm(100,-30,.85):palm(98,-26,.7))+flow(-60,44,i))).join('')
 +[[330,480,1],[1010,1180,1],[660,1170,.8]].map(([x,y,s])=>G(x,y-120,s,ln('M-36 14q36 12 72 0',v('water2'),5)+D('M-30 2h62l-11 17h-40z',v('route'))+D('M0-2V-48L33-2z',v('paper'))+D('M-5-2V-36L-26-2z',v('sand')))).join('')},
treasure(){const k=v('ink'),q=`stroke="${k}" stroke-width="3.500" stroke-linejoin="round" stroke-linecap="round"`,mt=(x,y,s)=>G(x,y,s,D('M-44 0L-8-60 8-46 18-56 50 0z',v('sand'),q)+D('M-8-60L4-26M18-56l6 24M10-34l8 22','none',q)+D('M-19-42L-8-60 0-52-5-40-11-46z',v('cap'))),pi=(x,y,s,i)=>G(x,y,s,D('M0 0V-9M-15-9L0-46 15-9z',v('leaf'+lf(i)),q)+D('M-6-30L0-46 6-30 2-34-1-29z',v('cap'))),id='fq'+ ++uid;
 return`<defs><radialGradient id="${id}" r=".78"><stop offset=".5" stop-color="${v('paper')}"/><stop offset="1" stop-color="${v('paper2')}"/></radialGradient></defs>`+R(0,0,W,H,`url(#${id})`)+[[200,330,90],[1010,420,110],[640,1010,120],[300,1330,80],[1090,1320,100]].map(([x,y,r])=>O(x,y,r,v('paper2'),r*.7,'opacity=".45"')).join('')
 +ln(river,k,80)+ln(river,v('water'),73)+ln('M60 640q14-9 28 0t28 0M300 690q14-9 28 0t28 0M620 636q14-9 28 0t28 0M980 700q14-9 28 0t28 0',k,3,'opacity=".6"')
 +ln(roads,v('road'),28)+ln(roads,v('route'),6,'stroke-dasharray="20 18"')+brs().map(([x,y])=>ln(`M${x-22} ${y-44}q-6 44 0 88M${x+22} ${y-44}q6 44 0 88`,k,5)).join('')
 +TR.map(([x,y,s=1],i)=>i%7==3?mt(x,y,s):pi(x,y,s*1.05,i)).join('')
 +G(1010,950,1.2,`<circle r="44" fill="${v('road')}" ${q}/>`+D('M0-62L12 0 0 62-12 0z',v('route'),q)+D('M-62 0L0-12 62 0 0 12z',v('sand'),q))
 +ln(`M24 28Q330 12 660 26T1316 22Q1330 400 1314 790T1318 1534Q900 1548 600 1534T22 1538Q10 1100 24 780T24 28z`,k,4,'opacity=".5"')}};
// --- Colours: by day, per world and season. Light tints them afterwards ---
const LAND={
 spring:{grass:'#a3dc8c',grass2:'#88ca78',grassb:'#b3e49c',leaf:'#5fbb6b',leaf2:'#3f9650',leafb:'#f6b3c4',leaf2b:'#dd86a0',fl0:'#ffffff',fl1:'#f79ab2',flc:'#ffd24a'},
 summer:{grass:'#8ed08b',grass2:'#76bf78',grassb:'#9bd896',leaf:'#3f9a5a',leaf2:'#2f7f4b',leafb:'#52a862',leaf2b:'#378a4f',fl0:'#ffffff',fl1:'#ffe07a',flc:'#f0a52c'},
 autumn:{grass:'#d8c582',grass2:'#c6ae67',grassb:'#e0d094',leaf:'#d98a35',leaf2:'#b3651f',leafb:'#b9502f',leaf2b:'#90381f',fl0:'#c9702f',fl1:'#e2ab45',flc:'#8f4a1f'},
 winter:{grass:'#e6eff6',grass2:'#d0dfea',grassb:'#f3f8fb',leaf:'#4f9080',leaf2:'#38705f',leafb:'#5b9a8a',leaf2b:'#427b6b',fl0:'#ffffff',fl1:'#b9d0e0',flc:'#e3edf4',cap:'#ffffff',water:'#86c3e2',water2:'#d4edf8',edge:'#b9cbd8',road:'#f5f1e8',sand:'#eef0ec',sand2:'#c3ccd0',shadow:'#a9c0cf',bank:'#a5bccb'}};
const BASE={road:'#fbf3dd',edge:'#d9c9a0',water:'#4bb4ea',water2:'#93d8f8',shadow:'#4f9c5e',trunk:'#8a5a3b',wood:'#b87a48',wood2:'#8a5730',stone:'#d9dbe2',stone2:'#b4b8c4',stone3:'#8f94a5',bank:'#b98f5e',sand:'#ffe3a1',sand2:'#d9a95f',route:'#c8432c',paper:'#f8ebca',paper2:'#e2c48d',ink:'#6b4a34',soil:'#b9704e',soil2:'#98533f',sky:'#5cc3e6',sky2:'#d6f1ef',cloud:'#ffffff',cap:''};
const MOD={miniature:{road:'#f3efe4',edge:'#c5bda6'},islands:{water:'#35bcd9',water2:'#8fe2ea'},
 treasure:{water:'#a9cfc6',road:'#fdf6e0',sand:'#f3dfb4'}};
const INK={spring:{leaf:'#cbd7a2',leafb:'#ecc3bd'},summer:{leaf:'#b5c48a',leafb:'#c6cf9c'},autumn:{leaf:'#dfaa66',leafb:'#cc8253'},winter:{leaf:'#c3cfc4',leafb:'#d5dcd2',paper:'#f3efe2',paper2:'#cfcdbf',water:'#bcd6dc',sand:'#e8e2d0',road:'#fffdf6'}};
const MUN={miniature:[_t('Miniature'),_t('Diamond meadow, kerbed streets and block trees. Made for the Miniature buildings.')],valley:[_t('Valley'),_t('Gentle hills, a river and dirt paths.')],islands:[_t('Islands'),_t('Every place is an island, joined to the others by walkways.')],treasure:[_t('Treasure map'),_t('Parchment and ink, with routes marked in red.')]};
const EST={spring:_t('Spring'),summer:_t('Summer'),autumn:_t('Autumn'),winter:_t('Winter')},LUZ={auto:_t('Automatic'),clock:_t('By the clock'),day:_t('Day'),dusk:_t('Sunset'),night:_t('Night')};
const ok=(t,k,d)=>Object.hasOwn(t,k)?k:d,norm=o=>({f:ok(MUN,o?.f,'miniature'),e:ok(EST,o?.e,'summer'),l:ok(LUZ,o?.l,'auto')});
// auto follows light or dark mode; clock checks the time
const light=(o,dark)=>{const l=norm(o).l;if(l=='auto')return dark?'night':'day';if(l!='clock')return l;const h=new Date().getHours();return h>=7&&h<18?'day':h>=18&&h<21?'dusk':'night'};
function vars(o,dark){const{f,e}=norm(o),l=light(o,dark),c={...BASE,...MOD[f],...LAND[e],...(f=='treasure'?INK[e]:{})};
 if(f=='islands'&&e!='winter')c.shadow='#4f9c5e';if(f=='islands'&&e=='winter')c.water='#6db9d4';if(e=='autumn')c.shadow='#a88f4c';
 c.top=mx(c.leaf,'#ffffff',.22);c.topb=mx(c.leafb,'#ffffff',.22);if(e=='winter')c.top=c.topb='#ffffff';
 const t=k=>{if(!c[k])return'transparent';let x=c[k];if(l=='dusk'){if(k=='sky')return'#7a6bb0';if(k=='sky2')return'#ffc39a';return/water/.test(k)?mx(x,'#f48fb0',.34):mx(mx(x,'#ff9a4a',.15),'#8a3f7a',.06)}if(l=='night'){if(k=='sky')return'#141a42';if(k=='sky2')return'#3d4a86';if(k=='route')return'#e0674f';if(k=='ink')return'#1c1a36';if(k=='cloud')return'#5a669c';if(/paper|sand/.test(k)&&f=='treasure')return mx(x,'#2b2348',.6);return mx(x,/water/.test(k)?'#101f5c':e=='winter'?'#16275e':'#0f1c40',/leaf|top/.test(k)?(e=='winter'?.4:.5):k=='road'||k=='edge'&&f!='grid'?.54:e=='winter'?.56:.66)}return x};
 return Object.keys(c).map(k=>`--${k}:${t(k)}`).join(';')}
const draw=(o,ed)=>{if(ed)use(ed);const s=DR[norm(o).f]();use();return s},tint=l=>l=='dusk'?`<rect width="${W}" height="${H}" fill="#ff7a3c" opacity=".1" pointer-events="none"/>`:'';
// Thumbnail with buildings for the catalogue and the editor
const SHOW=[['library',4,'#2f8f9d'],['square',5,'#e8643c'],['clinic',6,'#3f9a5a'],['house',8,'#d8452b'],['market',9,'#1765c4'],['park',10,'#d8452b']];
function svg(o,dark,box='20 290 960 640',extra=''){const l=light(o,dark),n=l=='night';return`<svg viewBox="${box}" preserveAspectRatio="xMidYMid slice" style="${vars(o,dark)}" aria-hidden="true">${draw(o)}${SHOW.map(([m,s,c])=>`<g transform="translate(${SL[s][0]} ${SL[s][1]-26})scale(1.12)">${Buildings.draw({m,e:o.house||'iso',c,w:0,x:'none'},n)}</g>`).join('')}${extra}${tint(l)}</svg>`}
return{W,H,C,SL,E,link,seg,net,draw,vars,light,tint,norm,svg,MUN,EST,LUZ}})();
