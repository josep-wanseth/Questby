// Questby extras: things from the shop that are drawn on top of the base art.
// Hats and a cape for your character, trails and auras that follow you on the map,
// things for your pet, two pets, decorations and buildings.
window.Extras=(()=>{
const INK='#2c1f3d';
const hx=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16));
const mx=(a,b,t)=>{const x=hx(a),y=hx(b);return'#'+x.map((v,i)=>Math.round(v+(y[i]-v)*t).toString(16).padStart(2,'0')).join('')};
const dk=(c,t=.2)=>mx(c,'#1a1040',t),lt=(c,t=.35)=>mx(c,'#ffffff',t);
const O=(x,y,r,f,ry=r,e='')=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${ry}" fill="${f}" ${e}/>`;
const OR=(x,y,r,ry,a,f,e='')=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${ry}" fill="${f}" transform="rotate(${a} ${x} ${y})" ${e}/>`;
const D=(d,f,e='')=>`<path d="${d}" fill="${f}" ${e}/>`;
const R=(x,y,w,h,f,r=0,e='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${e}/>`;
const L=(d,c,w=1.6,e='')=>D(d,'none',`stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${e}`);
const star=(x,y,s,c,e='')=>D(`M${x} ${y-s}Q${x+s*.16} ${y-s*.16} ${x+s} ${y}Q${x+s*.16} ${y+s*.16} ${x} ${y+s}Q${x-s*.16} ${y+s*.16} ${x-s} ${y}Q${x-s*.16} ${y-s*.16} ${x} ${y-s}z`,c,e);
const spark=(pts,c='#fff6c8')=>pts.map(([x,y,s])=>star(x,y,s,c)).join('');
const puffs=(pts,cols)=>pts.map(([x,y,r],i)=>O(x,y,r,cols[i%cols.length])).join('');
const sh=(w=26)=>O(0,1,w,'#00000040',4);
const eye=(x,y,k=1)=>O(x,y,3.3*k,INK,4.7*k)+O(x+1.1*k,y-1.8*k,1.3*k,'#fff',1.55*k)+O(x-.9*k,y+2.1*k,.55*k,'#fff');
const eyes=(cx,y,g=11,k=1)=>eye(cx-g/2,y,k)+eye(cx+g/2,y,k);
const cheeks=(cx,y,g=21,k=1)=>[-1,1].map(i=>O(cx+i*g/2,y,3.6*k,'#ff5f78',2.2*k,'opacity=".42"')).join('');
const smile=(x,y,w=4,c=INK,s=1.6)=>L(`M${x-w} ${y}q${w} ${w*.85} ${2*w} 0`,c,s);
let gid=0;const grad=(cols,v=1)=>{const id='xg'+(++gid);return[id,`<defs><linearGradient id="${id}" x1="0" y1="0" x2="${v?0:1}" y2="${v?1:0}">${cols.map((c,i)=>`<stop offset="${i/(cols.length-1)}" stop-color="${c}"/>`).join('')}</linearGradient></defs>`]};
const flower=(x,y,s,c)=>[0,72,144,216,288].map(a=>O(x+Math.cos(a*Math.PI/180)*s,y+Math.sin(a*Math.PI/180)*s,s*.82,c)).join('')+O(x,y,s*.6,'#fff6c8');

// --- Hats for your character: (head centre y, head width, head height, outline) ---
// Hats that are worn on the head hide all the hair under them
const HAT={
beanie:(cy,r,ry,e)=>{const y=cy-r*.55;return D(`M${-r*1.02} ${y}Q${-r} ${y-r*1.05} 0 ${y-r*1.08}Q${r} ${y-r*1.05} ${r*1.02} ${y}z`,'#e2476f',e)+R(-r*1.07,y-r*.18,r*2.14,r*.32,'#b8324f',r*.14,e)+[-.6,-.2,.2,.6].map(k=>L(`M${r*k} ${y-r*.15}v${r*.26}`,'#ff8fb3',1)).join('')+O(0,y-r*1.12,r*.24,'#fff6c8',r*.24,e)},
cap:(cy,r,ry,e)=>{const y=cy-r*.55;return O(0,y+r*.02,r*1.3,'#2f5fb0',r*.17,e)+D(`M${-r} ${y}Q${-r} ${y-r} 0 ${y-r*1.02}Q${r} ${y-r} ${r} ${y}z`,'#3f7ad8',e)+O(0,y-r*1.02,r*.1,'#2f5fb0')+O(0,y-r*.45,r*.22,'#ffd34d')},
bucket:(cy,r,ry,e)=>{const y=cy-r*.55;return O(0,y,r*1.3,'#b39d72',r*.22,e)+D(`M${-r*.85} ${y}L${-r*.7} ${y-r*.9}Q0 ${y-r*1.05} ${r*.7} ${y-r*.9}L${r*.85} ${y}z`,'#c9b48a',e)+R(-r*.8,y-r*.3,r*1.6,r*.14,'#8a7450')},
straw:(cy,r,ry,e)=>{const y=cy-r*.55;return O(0,y+r*.04,r*1.6,'#e8c66a',r*.28,e)+D(`M${-r*.78} ${y}Q${-r*.72} ${y-r*.95} 0 ${y-r*.98}Q${r*.72} ${y-r*.95} ${r*.78} ${y}z`,'#f0d27a',e)+R(-r*.8,y-r*.28,r*1.6,r*.2,'#e2476f')},
headband:(cy,r)=>{const y=cy-r*.55;return L(`M${-r*.98} ${y+r*.12}Q0 ${y-r*1.15} ${r*.98} ${y+r*.12}`,'#62d8c8',r*.2)+star(r*.55,y-r*.6,r*.2,'#ffd34d')},
scarf:(cy,r)=>{const n=cy+r*.98;return R(-r*.8,n-r*.14,r*1.6,r*.34,'#d8343a',r*.16)+R(r*.25,n,r*.3,r*.9,'#d8343a',r*.12)+L(`M${r*.25} ${n+r*.55}h${r*.3}M${r*.25} ${n+r*.7}h${r*.3}`,'#fff6c8',1.2)},
shades:(cy,r,ry)=>{const y=cy+ry*.1;return[-1,1].map(i=>R(i*r*.4-r*.28,y-r*.2,r*.56,r*.38,'#1d1830',r*.12)+L(`M${i*r*.4-r*.15} ${y-r*.09}l${r*.12} ${-r*.04}`,'#8af0ff',1.2)).join('')+L(`M${-r*.12} ${y-r*.06}h${r*.24}`,'#1d1830',1.6)}};
const COVER=new Set(['santa','elf','wizard','beanie','cap','bucket','straw']);

// --- Aurora cape: behind the body, with a clasp at the neck. (head centre y, head width, height) ---
const CAPE={aurora:{b:(cy,r,t)=>{const[id,df]=grad(['#62e6b0','#4fc0d8','#7a5cff','#b03ad0']);const y=cy+r+6;return df+D(`M-15 ${y}Q-46 ${-t*.35} -38 -2Q0 8 38 -2Q46 ${-t*.35} 15 ${y}z`,`url(#${id})`)+[[-20,-20],[18,-30],[-6,-12],[10,-14]].map(([x,yy])=>star(x,yy,2.2,'#ffffff')).join('')},
 f:(cy,r)=>D(`M-12 ${cy+r+6}q12 6 24 0l-2 3q-10 5-20 0z`,'#62e6b0')+O(0,cy+r+8,2.4,'#ffd34d')}};

// --- Trails (only while you walk) and auras (always, even standing still) ---
// Drawn around a character standing at 0,0 and about 100 tall. b: behind, f: in front
const FX={
steps:{k:'tr',b:()=>[[20,-1],[30,-3],[40,-1],[50,-3]].map(([x,y],i)=>O(x,y,3,'#ffffff',1.6,`opacity="${.55-i*.1}"`)+O(x+2,y-2.4,1,'#ffffff',.8,`opacity="${.55-i*.1}"`)).join('')},
dust:{k:'tr',b:()=>puffs([[22,-4,5],[30,-7,4],[37,-3,3.4],[44,-6,2.6]],['#d9c3a3','#c9b08c'])},
grass:{k:'tr',b:()=>[[20,0],[30,-1],[40,0],[50,-1]].map(([x,y],i)=>L(`M${x-3} ${y}l-1-6M${x} ${y}V${y-8}M${x+3} ${y}l1-6`,'#52c08a',1.6,`opacity="${1-i*.2}"`)).join('')},
flowers:{k:'tr',f:()=>[[-30,-2,'#ff8fb3'],[-18,2,'#ffd34d'],[22,0,'#b58cff'],[34,-3,'#ff8fb3'],[-40,-6,'#7cefff']].map(([x,y,c])=>[0,72,144,216,288].map(a=>OR(x+Math.cos(a*Math.PI/180)*2.6,y+Math.sin(a*Math.PI/180)*1.2,2.4,1.4,a,c)).join('')+O(x,y,1.3,'#fff6c8')).join('')+L('M-40-2q2-4 4-4M30 0q2-4 5-3','#4f9a52',1.4)},
stars:{k:'tr',b:()=>[...Array(7)].map((_,i)=>star(22+i*4,-6-i*9+(i%2)*4,3.6-i*.35,i%2?'#ffd34d':'#fff6c8',`opacity="${1-i*.1}"`)).join('')+L('M18-2q16-20 10-56','#ffd34d',1.4,'opacity=".5" stroke-dasharray="2 5"')},
leaves:{k:'au',f:()=>[[-32,-80,30,'#ff9a3d'],[30,-64,-20,'#e2476f'],[-26,-30,60,'#ffc629'],[36,-22,10,'#ff9a3d'],[14,-100,-40,'#ffc629']].map(([x,y,a,c])=>`<g transform="translate(${x} ${y}) rotate(${a})">${D('M0-6Q5-2 0 6Q-5-2 0-6z',c)+L('M0-5V5',dk(c,.3),.8)}</g>`).join('')},
bubbles:{k:'au',f:()=>[[-30,-70,6],[32,-86,4.5],[-36,-34,4],[30,-44,7],[18,-104,3.4]].map(([x,y,r])=>O(x,y,r,'#bfefff',r,'fill-opacity=".18" stroke="#e6fbff" stroke-width="1.3"')+O(x-r*.35,y-r*.35,r*.22,'#ffffff')).join('')},
notes:{k:'au',f:()=>[[-32,-78],[30,-92],[34,-50],[-30,-40]].map(([x,y],i)=>OR(x,y,3.4,2.6,-20,'#ffffff')+L(`M${x+3} ${y-1}v-12${i%2?'l6 2v4':''}`,'#ffffff',1.6)).join('')},
hearts:{k:'au',f:()=>[[-32,-74,1],[30,-88,.8],[34,-46,1.1],[-34,-36,.8],[16,-108,.7]].map(([x,y,k])=>`<g transform="translate(${x} ${y}) scale(${k})">${D('M0 5C-8-1-6-7-2-7Q0-7 0-4Q0-7 2-7C6-7 8-1 0 5z','#ff7aa8')}</g>`).join('')},
cloud:{k:'au',f:t=>{const y=-t-14;return puffs([[-10,y,7],[2,y-4,9],[13,y,6.5],[0,y+2,8]],['#ffffff','#f3f1ff'])+[-6,2,10].map((x,i)=>D(`M${x} ${y+12+i%2*4}q-2 3 0 4q2-1 0-4z`,'#7fb8ff')).join('')}},
ladybugs:{k:'au',f:()=>[[-32,-70,20],[30,-84,-30],[34,-40,60]].map(([x,y,a])=>`<g transform="translate(${x} ${y}) rotate(${a})">${O(0,0,4.6,'#e2476f',4)+L('M0-4v8',INK,.8)+O(0,-4.2,2.2,INK,1.6)+O(-2,1,1,INK)+O(2,-.5,1,INK)}</g>`).join('')},
snow:{k:'au',b:()=>O(0,-50,40,'#bfefff',60,'opacity=".08"'),f:()=>[[-34,-80],[30,-70],[-26,-40],[36,-30],[-38,-16],[16,-92]].map(([x,y],i)=>`<g transform="translate(${x} ${y}) rotate(${i*14})" stroke="#e6fbff" stroke-width="1.6" stroke-linecap="round">${[0,60,120].map(a=>`<path d="M0 -5V5" transform="rotate(${a})"/>`).join('')}</g>`).join('')},
gold:{k:'au',b:()=>O(0,-50,40,'#ffd34d',62,'opacity=".14"'),f:()=>[[-30,-90,3],[30,-80,3.4],[-36,-50,2.4],[34,-46,2.6],[-26,-20,2.2],[28,-12,3],[0,-108,2.4]].map(([x,y,s])=>star(x,y,s,'#ffd34d')).join('')}};
// Both layers for a character of height t: trails only when walking
const fx=(tr,au,t,walking)=>{const l=[walking&&FX[tr]?.k=='tr'?FX[tr]:null,FX[au]?.k=='au'?FX[au]:null].filter(Boolean);return{b:l.map(x=>x.b?.(t)||'').join(''),f:l.map(x=>x.f?.(t)||'').join('')}};

// --- For your pet. at: head (like a hat), neck (like a collar). b: behind the pet ---
const PA={
party:{at:'head',f:()=>D('M-7 2L0-16L7 2z','#62d8c8')+L('M-4.5-4l7 2M-2.5-10l4.5 1.5','#ffd34d',1.6)+O(0,-16,2.4,'#ff8fb3')},
round:{at:'head',f:()=>[-5.5,5.5].map(x=>O(x,8,4.6,'#bfefff',4.6,`fill-opacity=".25" stroke="${INK}" stroke-width="1.4"`)).join('')+L('M-1 8h2',INK,1.4)},
flower:{at:'head',f:()=>flower(-10,-2,3,'#ff8fb3')},
icecrown:{at:'head',f:()=>D('M-11 2L-13-8-6-3-2-13 2-3 9-10 8 2Q-2 0-11 2z','#bfefff')+D('M-6-3-2-13 2-3z','#ffffff','opacity=".7"')+O(-2,-1,2,'#3fd0ff')+O(-8,0,1.3,'#8af0ff')+O(5,0,1.3,'#8af0ff')+spark([[-18,-12,2.4],[16,-16,2]],'#e6fbff')},
bell:{at:'neck',f:w=>OR(0,-1,w*.9,3,0,'#3f7ad8')+O(0,3,3.2,'#ffc629')+L('M-1.6 4h3.2','#a8680a',1)+O(0,5.6,.9,'#a8680a')},
bowtie:{at:'neck',f:()=>D('M0 0l-7-4v8zM0 0l7-4v8z','#e2476f')+O(0,0,2,'#b8324f')},
cape:{at:'neck',b:()=>D('M4-6Q26-10 40 12L32 16Q22 6 6 1z','#d8343a'),f:w=>OR(0,-1,w*.8,2.6,0,'#d8343a')},
stars:{at:'neck',b:()=>O(6,-8,32,'#ffd34d',14,'opacity=".14"'),f:()=>[...Array(9)].map((_,i)=>{const a=i/9*Math.PI*2;return star(6+Math.cos(a)*30,-8+Math.sin(a)*12,i%2?2.4:3.4,i%3?'#ffd34d':'#fff6c8')}).join('')}};

// --- Two pets: (main colour, second colour) ---
const PET={
phoenix:(s='#ff7a3d',l='#ffd34d')=>{const r='#e2476f';return sh(22)
 +D('M8-16q22-6 34 4q-10-1-14 3q-2-4-8-3q2 4-2 6q-6-6-10-10z',r)+D('M10-16q18-2 26 6q-8-2-12 1q-4-4-14-7z',l)
 +L('M-4-1v-5M4-1v-5',l,2)+O(0,-18,14,s,13)+OR(10,-20,6,10,-20,r)+OR(10,-20,3.5,7,-20,l,'opacity=".8"')+O(-2,-14,8,lt(s,.35),7)
 +O(-2,-33,12.6,s,12)+D('M-6-44q-4-10 2-16q0 6 4 8q2-8 8-10q-2 8 0 12q-6 4-14 6z',l)+D('M-4-44q0-6 3-9q0 5 3 7z',r)
 +eyes(-2,-34,11)+cheeks(-2,-28,20)+D('M-8-30q6-3 12 0l-6 6z','#ffb52e')+spark([[-22,-40,3],[24,-44,2.6],[-26,-14,2]],l)},
whale:(s='#6f8fff',b='#cfe0ff')=>{const[id,df]=grad(['#ffffff','#cfe0ff']);return df
 +puffs([[-18,-6,8],[-6,-4,10],[8,-5,9],[20,-6,7]],[`url(#${id})`])
 +D('M22-38q12-14 22-10q-6 2-8 8q8-2 12 4q-10 0-16 4z',dk(s,.1))
 +O(0,-34,28,s,18)+O(-4,-26,20,b,8)+R(-4,-42,4,3,lt(s,.3),1.5)+R(4,-45,4,3,lt(s,.3),1.5)+R(12,-42,4,3,lt(s,.3),1.5)
 +L('M-18-52q-2-8 2-12M-18-52q-6-6-4-12M-18-52q4-6 8-6','#bfefff',2)+O(-18,-52,2.4,'#bfefff')
 +eyes(-16,-36,11)+cheeks(-16,-30,21)+smile(-16,-28,3)+spark([[-34,-56,3],[34,-54,2.6],[30,-16,2],[-36,-22,2.2]])}};
// Where hats and collars go on them: [head x, y, size, neck x, y, width]
const SPOT={phoenix:[-2,-43,.95,-2,-21,9],whale:[-14,-50,1,-16,-22,12]};

// --- Decorations, standing on 0,0 and about 60 wide. night lights them up ---
const DECO={
bench:()=>sh(30)+R(-24,-14,4,14,'#3d4256')+R(20,-14,4,14,'#3d4256')+R(-24,-38,4,24,'#3d4256')+R(20,-38,4,24,'#3d4256')+R(-28,-18,56,6,'#a8683d',2)+R(-28,-38,56,5,'#a8683d',2)+R(-28,-30,56,5,'#a8683d',2),
mailbox:()=>sh(14)+R(-2,-30,5,30,'#8a5a3c')+D('M-14-30v-12a8 8 0 0 1 8-8h12a8 8 0 0 1 8 8v12z','#3f7ad8')+R(-14,-44,4,14,'#2f5fb0')+R(12,-56,3,16,'#3d4256')+R(12,-56,9,6,'#e2476f',1),
pot:()=>sh(18)+D('M-14-20h28l-4 20h-20z','#c9673a')+R(-16,-24,32,6,'#b35a32',2)+[[-8,-38,'#ff8fb3'],[0,-46,'#ffd34d'],[8,-36,'#b58cff']].map(([x,y,c])=>L(`M${x} ${y}V-24`,'#4f9a52',1.6)+flower(x,y,3.4,c)).join(''),
fence:()=>sh(40)+R(-40,-26,80,5,'#c9a070',1)+R(-40,-14,80,5,'#c9a070',1)+[-36,-18,0,18,36].map(x=>D(`M${x-4} 0V-32l4-6 4 6V0z`,'#e0b884')).join(''),
fire:n=>(n?O(0,-14,30,'#ffb347',22,'opacity=".25"'):'')+sh(24)+[[-16,-3],[-8,-1],[0,0],[8,-1],[16,-3]].map(([x,y])=>O(x,y,5,'#9aa1b3',3.6)).join('')+OR(0,-6,16,3,18,'#8a5a3c')+OR(0,-6,16,3,-18,'#6b4028')+D('M-10-8Q-12-22-2-30Q-4-20 2-18Q2-28 8-34Q14-22 10-8z','#ff7a3d')+D('M-5-8Q-6-16 0-22Q2-14 5-12Q8-18 8-20Q10-14 6-8z','#ffd34d')+spark([[-16,-36,1.8],[14,-42,2]],'#ffd34d'),
logs:()=>sh(30)+[[-14,-7],[0,-7],[14,-7],[-7,-19],[7,-19],[0,-31]].map(([x,y])=>O(x,y,6.4,'#d9a46a',6.4)+O(x,y,3.4,'none',3.4,'stroke="#a8683d" stroke-width="1"')+O(x,y,6.4,'none',6.4,'stroke="#8a5a3c" stroke-width="1.6"')).join(''),
birdhouse:()=>sh(12)+R(-2,-40,4,40,'#8a5a3c')+R(-11,-62,22,22,'#62d8c8',2)+D('M-15-60L0-74L15-60z','#e2476f')+O(0,-52,4,INK)+R(-1.5,-46,3,5,'#8a5a3c')+O(12,-76,4.5,'#ffc629',4)+O(9.5,-77,.9,INK)+D('M7-76l-3 1 3 1z','#ff7a3d'),
mushroom:()=>sh(22)+D('M-9 0Q-10-18-7-24H7Q10-18 9 0z','#f3e7cf')+D('M-28-22Q-26-52 0-54Q26-52 28-22Q0-16-28-22z','#e2476f')+[[-14,-38,4],[4,-46,3.4],[14,-32,3],[-2,-30,2.6]].map(([x,y,r])=>O(x,y,r,'#fff6c8')).join('')+R(-3,-12,6,12,'#a8683d',3),
swing:()=>sh(34)+L('M-30 0L-22-60M-14 0L-22-60M30 0L22-60M14 0L22-60','#a8683d',3.4)+R(-26,-62,52,5,'#8a5a3c',2)+L('M-10-58V-18M10-58V-18','#c9b48a',1.4)+R(-14,-20,28,4,'#e2476f',2),
pond:()=>O(0,-8,38,'#9aa1b3',12)+O(0,-9,34,'#3fa9e0',9.5)+O(14,-6,7,'#52c08a',2.6)+O(14,-7,1.8,'#ff8fb3')+[[-14,-12,1],[4,-14,.8]].map(([x,y,k])=>`<g transform="translate(${x} ${y}) scale(${k})">${O(0,0,7,'#ffffff',4.6)+O(-5,-5,4,'#ffffff')+D('M-10-5l-3 1 3 1z','#ffb52e')+O(-6,-6,.9,INK)}</g>`).join(''),
fountain:()=>sh(36)+O(0,-6,34,'#9aa1b3',8)+O(0,-9,30,'#3fa9e0',6)+O(0,-9,24,lt('#3fa9e0',.3),3.4)+R(-5,-36,10,28,'#bfefff',3)+O(0,-36,18,'#9aa1b3',5)+O(0,-38,15,'#3fa9e0',3.6)+D('M-6-46l6-18 6 18z','#e6fbff')+D('M0-64l6 18h-6z','#bfefff')
 +L('M-3-60q-16-4-20 20M3-60q16-4 20 20M-14-40q-12 4-14 26M14-40q12 4 14 26','#8af0ff',1.6,'opacity=".8"')+spark([[-30,-60,3],[30,-66,2.6],[0,-72,2.4]],'#e6fbff'),
lifetree:()=>sh(30)+D('M-6 0q2-20 0-34h12q-2 14 0 34z','#8a5a3c')+L('M-2-20q-8-6-12-4M4-26q8-4 10-2','#8a5a3c',3)
 +puffs([[-18,-48,14],[16,-50,14],[0,-62,16],[-10,-38,12],[12,-38,12],[0,-46,16]],['#3fae7a','#52c08a','#2f9a6a'])
 +[[-14,-50],[10,-56],[2,-40],[-4,-64],[18,-42],[-20,-38]].map(([x,y],i)=>O(x,y,3,i%2?'#ffd34d':'#ff8fb3')+O(x-.8,y-.9,1,'#fff')).join('')+spark([[-32,-70,2.6],[30,-72,3]]),
auroralamp:n=>{const[id,df]=grad(['#62e6b0','#7a5cff00'],1);return df+sh(16)+R(-3,-58,6,58,'#3d4256',2)+O(0,-2,9,'#3d4256',3)
 +D('M-24-110q10-20 24-6q12-16 26 0q-4 30-25 40q-21-10-25-34z',`url(#${id})`,`opacity="${n?.95:.75}"`)
 +R(-10,-74,20,18,'#bfefff',4)+R(-7,-71,14,12,'#e6fbff',3)+D('M-12-74l12-8 12 8z','#3d4256')+O(0,-65,4,'#fff6c8')+O(0,-65,14,'#62e6b0',12,`opacity="${n?.5:.25}"`)}};
// Map letter for each decoration, and how big it stands on its plot
const DL={bench:'B',mailbox:'M',pot:'p',fence:'F',fire:'H',logs:'L',birdhouse:'A',mushroom:'S',swing:'C',pond:'O',fountain:'U',lifetree:'V',auroralamp:'N'};
const DS={lifetree:.7,auroralamp:.55,fountain:.75,birdhouse:.75};
const deco=(k,night)=>{const d=Object.keys(DL).find(x=>DL[x]==k);return d?DECO[d](night):''};

// --- Buildings, standing on 0,0. Sheet size: about 70 wide ---
const BLD={
logcabin:()=>{const w='#a8683d';return sh(34)+R(-28,-38,56,38,w,2)+[-30,-22,-14,-6].map(y=>L(`M-28 ${y}H28`,dk(w,.25),1.4)).join('')+R(14,-62,8,18,'#7a7480',1)
 +D('M-34-36L0-62L34-36z','#6b3f24')+R(-7,-24,14,24,'#5a3520',3)+O(4,-12,1.2,'#ffd34d')+R(-24,-28,12,10,'#fff3a8',2)+L('M-18-28v10M-24-23h12','#6b3f24',1.4)+O(18,-70,4,'#e6e1f0',3,'opacity=".7"')},
coop:()=>sh(34)+[-20,16].map(x=>R(x,-14,4,14,'#8a5a3c')).join('')+R(-24,-40,44,26,'#d8343a',3)+D('M-28-38L-2-56L24-38z','#8a2a2e')+R(-8,-30,12,16,'#5a2a20',6)+L('M20-16l14 16','#c9a070',3)
 +[[34,-6,1],[-36,-6,-1]].map(([x,y,s])=>`<g transform="translate(${x} ${y}) scale(${s} 1)">${O(0,0,7,'#ffffff',6)+O(-6,-6,4.4,'#ffffff')+D('M-8-11l2-3 2 2 2-3 1 4z','#e2476f')+D('M-11-6l-3 1 3 1z','#ffb52e')+O(-7,-7,.9,INK)+L('M-1 5v3M2 5v3','#ffb52e',1.2)}</g>`).join(''),
garden:()=>sh(40)+[-6,-14].map((y,i)=>R(-40,y-4,64,7,'#7a4a2c',3)+[-34,-22,-10,2,14].map(x=>O(x+i*4,y-4,4,'#52c08a',3.4)+O(x+i*4+1,y-6,1.4,i?'#ff7a3d':'#e2476f')).join('')).join('')
 +L('M32 0V-50M22-38H42','#8a5a3c',3)+O(32,-52,7,'#f3d9a0')+D('M22-56h20l-4-8h-12z','#c9a070')+R(20,-58,24,3,'#c9a070',1)+D('M24-38h16l2 16h-20z','#3f7ad8')+O(29.5,-53,1,INK)+O(34.5,-53,1,INK)+L('M29-49q3 2 6 0',INK,1),
windmill:()=>sh(28)+D('M-18 0L-12-62H12L18 0z','#e9e3f6')+R(-6,-20,12,20,'#5a3520',6)+O(0,-40,4.5,'#7fb8ff',5.5)+D('M-15-62L0-80L15-62z','#d8343a')
 +`<g transform="translate(0 -66) rotate(20)">${[0,90,180,270].map(a=>`<g transform="rotate(${a})">${R(-3,-46,6,44,'#8a5a3c',1)+R(-2,-46,12,30,'#fff6c8',1,'opacity=".9"')+L('M-2-38h12M-2-30h12M-2-22h12','#c9a070',1)}</g>`).join('')}</g>`+O(0,-66,4,'#3d4256'),
greenhouse:()=>sh(40)+R(-38,-30,76,30,'#bfefff',3,'opacity=".55"')+D('M-38-30Q0-62 38-30z','#bfefff','opacity=".55"')
 +L('M-38-30Q0-62 38-30M-19 0V-42M0 0V-46M19 0V-42M-38-30H38','#e6fbff',2)+R(-38,-30,76,30,'none',3,'stroke="#e6fbff" stroke-width="2"')+R(-6,-24,12,24,'#e6fbff',2,'opacity=".5"'),
bakery:()=>{const w='#f3d9a0';return sh(34)+R(-30,-44,60,44,w,3)+D('M-36-42L0-66L36-42z','#c95a3a')+R(18,-66,8,16,'#a8683d',1)
 +[...Array(6)].map((_,i)=>D(`M${-32+i*11} -34h11v6q-5.5 4-11 0z`,i%2?'#ffffff':'#e2476f')).join('')
 +R(-24,-24,18,14,'#fff3a8',2)+O(-15,-14,6,'#d99a4e',2.6)+R(4,-22,14,22,'#7a3a2c',3)+O(0,-54,8,'#d99a4e',4.6)+L('M-5-55l2 2M-1-56l2 2M3-55l2 2','#a8683d',1.2)},
stand:()=>sh(36)+R(-30,-30,60,30,'#c9a070',2)+R(-34,-34,68,6,'#a8683d',2)+R(-33,-64,2,30,'#8a5a3c')+R(31,-64,2,30,'#8a5a3c')+[...Array(6)].map((_,i)=>D(`M${-34+i*11.4} -64h11.4v8q-5.7 4-11.4 0z`,i%2?'#ffffff':'#3fae7a')).join('')
 +[[-20,'#e2476f'],[0,'#ffb52e'],[20,'#52c08a']].map(([x,c])=>R(x-8,-42,16,8,'#8a5a3c',1)+[-4,0,4].map(d=>O(x+d,-43,3,c)).join('')).join(''),
barn:()=>sh(40)+R(-32,-44,64,44,'#c8383a',2)+D('M-38-42L-20-66H20L38-42z','#7a2a2e')+R(-12,-30,24,30,'#f3f1ff',1)+R(-10,-28,20,26,'#c8383a')+L('M-10-28L10-2M10-28L-10-2','#f3f1ff',2)+R(-6,-58,12,10,'#f3f1ff',1)+R(-4,-56,8,6,'#5a2a20'),
observatory:()=>{const w='#e9e3f6';return sh(36)+R(-30,-34,60,34,w,4)+R(-8,-24,16,24,'#7a5cff',8)+[[-22,-26],[14,-26]].map(([x,y])=>R(x,y,8,10,'#fff3a8',3)).join('')
 +D('M-34-34a34 30 0 0 1 68 0z',dk(w,.12))+D('M-4-62l10-1 4 27h-10z','#3d4256')+D('M4-60l26-20 6 8-26 18z','#ffc629')+O(33,-76,4,'#bfefff')+R(-36,-36,72,5,dk(w,.25),2)+spark([[-30,-86,3],[0,-96,2.4],[40,-94,3.2],[-16,-76,2]])},
magetower:()=>{const st='#8d87a8',rf='#5b4fc8';return sh(30)+R(-18,-70,36,70,st,3)+[[-10,-12],[4,-30],[-8,-46],[6,-60]].map(([x,y])=>R(x,y,8,4,dk(st,.12),1)).join('')
 +R(-6,-22,12,22,'#4a3a6a',6)+O(0,-44,6,'#fff3a8',8)+R(-1,-52,2,16,dk(st,.2))+R(-6,-45,12,2,dk(st,.2))
 +D('M-24-70L0-118L24-70z',rf)+D('M-24-70q24 6 48 0v4q-24 6-48 0z',dk(rf,.2))+[[-8,-84,3],[6,-96,2.4],[-2,-104,2]].map(([x,y,s])=>star(x,y,s,'#ffd34d')).join('')
 +L('M0-118v-10',INK,1.4)+D('M0-128q8 1 10 5q-6-1-10 1z','#ffd34d')},
lighthouse:()=>{const[id,df]=grad(['#62e6b0cc','#7a5cff00'],0);return df+sh(26)+D('M-16 0l6-70h20l6 70z','#f3f1ff')+D('M-15-14h30l1.4 14h-32.8zM-13-40h26l1.2 13h-28.4z','#e2476f')
 +R(-14,-82,28,12,'#3d4256',3)+R(-10,-80,20,8,'#fff6c8',2)+D('M-14-82l14-12 14 12z','#e2476f')+R(-18,-72,36,3,'#3d4256',1)
 +D('M12-80L60-104L60-64z',`url(#${id})`)+D('M-12-80L-60-100L-60-66z',`url(#${id})`,'opacity=".6"')+R(-4,-14,8,14,'#4a3a6a',4)},
icecastle:()=>{const ic='#bfefff',dd='#8fd8f0',rf='#4a9cc0';const tw=(x,h)=>R(x-9,-h,18,h,ic,2)+D(`M${x-12} ${-h}L${x} ${-h-24}L${x+12} ${-h}z`,rf)+R(x-3,-h+10,6,8,'#3fd0ff',3);return sh(40)
 +R(-26,-50,52,50,dd,3)+tw(-30,62)+tw(30,62)+tw(0,82)+D('M-10 0v-18a10 10 0 0 1 20 0v18z','#2f6f92')+[[-18,-40],[12,-40]].map(([x,y])=>R(x,y,6,8,'#e6fbff',3)).join('')
 +[-24,-12,0,12].map(x=>R(x+1,-54,8,6,ic,1)).join('')+spark([[-44,-96,3],[44,-90,2.6],[0,-116,2.4]],'#ffffff')}};
// At night their windows glow a little
const bld=(m,night)=>BLD[m]?(night?`<g style="filter:brightness(.72) saturate(.9)">${BLD[m]()}</g>`:BLD[m]()):'';
// --- For the wardrobe: things on their own, without a person. Clothes hang from a hanger in the colour you wear them ---
const hang=b=>L('M0-7a3.4 3.4 0 1 1 2.6 3.3Q0-2 0 2','#e6e1f5',1.8)+L('M-14 10L0 2l14 8','#c98a52',2.6)+b;
const slv=(c,l)=>D(`M-11 9L-19 ${l}l6.5 2L-8 20zM11 9L19 ${l}l-6.5 2L8 20z`,c);
const GAR={
tshirt:c=>D('M-10 7L-21 14l4.500 9 5-2.500V48q11.500 3 23 0V20.500l5 2.500L21 14 10 7Q0 15-10 7z',c)+D('M-11.500 27q11.500 3 23 0v7q-11.500 3-23 0z',lt(c,.6)),
hoodie:c=>slv(dk(c,.12),44)+D('M-11 8Q-14 9-13 20V48q13 3 26 0V20q1-11-2-12Q0 18-11 8z',c)+D('M-10 9Q0-1 10 9Q0 20-10 9z',dk(c,.24))+D('M-7 34h14l3 9h-20z',dk(c,.14))+L('M-3 17v7M3 17v6','#fff',1.4),
dress:c=>D('M-7 7l-5 4 3 13-9 27q18 6 36 0L9 24l3-13-5-4Q0 13-7 7z',c)+D('M-9.500 23q9.500 3 19 0l1.300 4q-10.800 3-21.600 0z',lt(c,.6))+L('M-16 49q16 5 32 0',lt(c,.6),2),
coat:c=>slv(dk(c,.14),46)+D('M-11 8Q-15 9-14 20L-16 56q16 4 32 0L14 20q1-11-3-12Q0 14-11 8z',c)+L('M0 14V57',dk(c,.35),1.6)+[22,31,40].map(y=>O(4,y,1.5,'#ffd34d')).join('')+D('M-10 8Q0 17 10 8l-2 6Q0 22-8 14z',lt(c,.62)),
adventure:c=>D('M-10 9Q-22 30-19 54Q0 60 19 54Q22 30 10 9z',c=='#f39b1d'?'#1c7ed6':'#f7b928')+D('M-10 7Q-14 9-13 20V46q13 3 26 0V20q1-11-3-13Q0 15-10 7z',c)+D('M-6 7L0 17l6-10Q0 12-6 7z','#fff')+R(-13.5,30,27,5.5,'#7a4526',1)+R(-3,29.5,6,6.5,'#ffd34d',1),
jumper:c=>slv(dk(c,.16),44)+D('M-11 8Q-14 9-13 20V48q13 3 26 0V20q1-11-2-12Q0 16-11 8z',c)+L('M-12 24l4 4 4-4 4 4 4-4 4 4 4-4','#fff',2)+L('M0 33v8M-3.500 35l7 4M3.500 35l-7 4','#fff',1.5)+L('M-11.500 47q11.500 3 23 0',dk(c,.3),2.5)};
const box=(b,g)=>`<svg viewBox="${b}" aria-hidden="true">${g}</svg>`;
const gar=(k,c)=>GAR[k]?box('-25 -12 50 72',hang(GAR[k](c))):'';
const capeA=k=>CAPE[k]?box('-46 -74 92 82',CAPE[k].b(-92,20,100)+CAPE[k].f(-92,20)):'';
const step=(x,y,o)=>`<g transform="translate(${x} ${y})rotate(45)" opacity="${o}">${O(0,-2.4,3.4,'#fff',5)+O(0,5.4,2.5,'#fff',2.2)}</g>`;
// Each trail close up: [what the box shows, drawing]
const TRA={steps:['-22 -22 44 44',()=>[[-7.7,13.3,.5],[-6.3,.7,.7],[6.3,-.7,.88],[7.7,-13.3,1]].map(a=>step(...a)).join('')],dust:['14 -20 38 24'],grass:['13 -16 44 20'],flowers:['-46 -15 36 22'],stars:['7 -70 54 74']};
const trail=k=>{const t=TRA[k];return t?box(t[0],t[1]?t[1]():(FX[k].b?.(100)||'')+(FX[k].f?.(100)||'')):''};
return{HAT,COVER,CAPE,FX,fx,gar,capeA,trail,PA,PET,SPOT,DECO,DL,DS,deco,BLD,bld}})();
