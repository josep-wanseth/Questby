// Questby pets: 26 animals, real and magic. Each stands on y=0, about 50 units tall, and leans a little to the left.
// draw(k,fur,colour,finish): fur and colour are optional (each pet has its own); the finish is one of People.FI
window.Pets=(()=>{let PL=0,ST=0;
const INK='#2c1f3d';
const hx=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16));
const mx=(a,b,t)=>{const x=hx(a),y=hx(b);return'#'+x.map((v,i)=>Math.round(v+(y[i]-v)*t).toString(16).padStart(2,'0')).join('')};
const dk=(c,t=.2)=>mx(c,'#1a1040',t),lt=(c,t=.4)=>mx(c,'#ffffff',t);
const O=(x,y,r,f,ry=r,e='')=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${ry}" fill="${f}" ${e}/>`;
const OR=(x,y,r,ry,a,f,e='')=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${ry}" fill="${f}" transform="rotate(${a} ${x} ${y})" ${e}/>`;
const D=(d,f,e='')=>`<path d="${d}" fill="${f}" ${e}/>`;
const R=(x,y,w,h,f,r=0,e='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${e}/>`;
const L=(d,c,w=1.6,e='')=>D(d,'none',`stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${e}`);
// Face pieces
const eye=(x,y,k=1)=>PL?O(x,y,2.2*k,INK,2.6*k):O(x,y,3.3*k,INK,4.7*k)+O(x+1.1*k,y-1.8*k,1.3*k,'#fff',1.55*k)+O(x-.9*k,y+2.1*k,.55*k,'#fff');
const eyes=(cx,y,g=11,k=1)=>eye(cx-g/2,y,k)+eye(cx+g/2,y,k);
const happy=(cx,y,g=11,k=1)=>[-1,1].map(i=>L(`M${cx+i*g/2-3.4*k} ${y+1}q${3.4*k} ${-4.4*k} ${6.8*k} 0`,INK,1.9*k)).join('');
const cheeks=(cx,y,g=21,k=1)=>PL?'':[-1,1].map(i=>O(cx+i*g/2,y,3.6*k,'#ff5f78',2.2*k,'opacity=".42"')).join('');
const nose=(x,y,c=INK,k=1)=>D(`M${x-2.7*k} ${y-1.3*k}Q${x} ${y-2.8*k} ${x+2.7*k} ${y-1.3*k}Q${x+1.7*k} ${y+1.7*k} ${x} ${y+1.9*k}Q${x-1.7*k} ${y+1.7*k} ${x-2.7*k} ${y-1.3*k}z`,c);
const mouth=(x,y,k=1)=>L(`M${x-3.4*k} ${y}q${1.7*k} ${2.2*k} ${3.4*k} 0q${1.7*k} ${2.2*k} ${3.4*k} 0`,INK,1.5*k);
const smile=(x,y,w=4,c=INK,s=1.6)=>L(`M${x-w} ${y}q${w} ${w*.85} ${2*w} 0`,c,s);
const leg=(x,y,w,h,c)=>R(x-w/2,y,w,h,c,w/2);
const star=(x,y,s,c,e='')=>D(`M${x} ${y-s}Q${x+s*.16} ${y-s*.16} ${x+s} ${y}Q${x+s*.16} ${y+s*.16} ${x} ${y+s}Q${x-s*.16} ${y+s*.16} ${x-s} ${y}Q${x-s*.16} ${y-s*.16} ${x} ${y-s}z`,c,e);
const collar=(cx,y,w,c,tag='#ffd34d')=>D(`M${cx-w} ${y}q${w} ${w*.62} ${2*w} 0l.3 3.6q${-w-.3} ${w*.7} ${-2*w-.6} 0z`,c)+O(cx,y+w*.5+2.2,2.5,tag)+O(cx-.7,y+w*.5+1.5,.8,'#fff8c8');
// A 4-legged body leaning left: far legs (dark), body, belly, near legs with paws
const quad=(s,cr,{far=dk(s,.14),paw=cr,bx=6,by=-15,rx=16,ry=10.5,lw=7.2,legs=[-8,13,-2,18],h=12,belly=1}={})=>
 leg(legs[0],-h,lw*.95,h,far)+leg(legs[1],-h,lw*.95,h,far)+O(bx,by,rx,s,ry)+(belly?O(bx-2,by+5,rx*.62,cr,ry*.45):'')+leg(legs[2],-h+1,lw,h-1,s)+leg(legs[3],-h+1,lw,h-1,s)+(paw?O(legs[2],-1.3,lw*.54,paw,2.1)+O(legs[3],-1.3,lw*.54,paw,2.1):'');
// Bushy tail made of overlapping puffs along a curve
const puffs=(pts,cols)=>pts.map(([x,y,r],i)=>O(x,y,r,cols[i%cols.length])).join('');

const PETS={
// ---------- Real animals ----------
dog:{n:_t('Dog|pet'),k:'real',f:(s='#dfa067',c='#e8482f')=>{const cr='#fff4e4',ea='#8f5232';return ''
 +L('M21-17q9-3 10-11q.5-4-2.5-6',s,6.4)
 +quad(s,cr)
 +collar(-7,-21.5,10.5,c)
 +O(-7,-33,15.6,s,14.2)
 +D('M-9.4-46.6q2.4 6 2.4 13.6q0-7.6 2.4-13.6q-2.4-.8-4.8 0z',cr)
 +O(-7,-26.4,7.8,cr,5.6)
 +D('M-18.5-44.5q-7.5-.5-8.5 8.5q-.8 8 3.8 11.5q4.6-2.8 5.6-10.5q.5-6.2-.9-9.5z',ea)
 +D('M4.5-44.5q7.5-.5 8.5 8.5q.8 8-3.8 11.5q-4.6-2.8-5.6-10.5q-.5-6.2.9-9.5z',ea)
 +eyes(-7,-33.5,11.4)+cheeks(-7,-27.6,22)
 +O(-7,-23.6,2.1,'#ff7d93',2.6)+nose(-7,-29.4)+mouth(-7,-26.4)}},
cat:{n:_t('Cat|pet'),k:'real',f:(s='#9e9bb0',c='#2f8fd0')=>{const cr='#f6f1fb',st=dk(s,.28);return ''
 +L('M20-15q12-1 13-12q.6-7-4.5-9.5',s,5.6)+L('M30.5-35.5q-2.6-1.6-5.2-.4',st,5.6)
 +quad(s,cr,{rx:15.5,ry:10})
 +L('M2-24.5q1.5 4 0 7M8-24.5q1.5 4 0 7M14-23.5q1.5 4 0 6.6',st,2.2)
 +collar(-7,-21.5,10,c,'#ffd34d')
 +D('M-22.5-36.5l-1.6-15.5 12.2 8.2z',s)+D('M-21.2-39.2l-1-9.2 7.2 4.9z','#ff9fb4')
 +D('M8.5-36.5l1.6-15.5-12.2 8.2z',s)+D('M7.2-39.2l1-9.2-7.2 4.9z','#ff9fb4')
 +O(-7,-32.4,16.2,s,13.6)
 +L('M-7-46v4.6M-11.6-45.2l1 3.8M-2.4-45.2l-1 3.8',st,2)
 +O(-9.8,-26.6,4.2,cr,3.3)+O(-4.2,-26.6,4.2,cr,3.3)
 +L('M-16-28.6l-7.5-1.8M-16-26.4l-7.4.9M2-28.6l7.5-1.8M2-26.4l7.4.9',lt(s,.75),1.1)
 +eyes(-7,-33.4,11.8)+cheeks(-7,-27.8,23)
 +nose(-7,-29.2,'#ff7d93',.85)+mouth(-7,-27.2,.9)}},
bunny:{n:_t('Bunny|pet'),k:'real',f:(s='#f6f1ea',c='#f08fb6')=>{const sh='#e2d8cc',pk='#ffadc2';return ''
 +O(23,-16,6,'#ffffff')+O(22,-17.5,3.8,'#f4f0f8')
 +leg(-8,-11,6.6,11,sh)
 +O(7,-14,15.5,s,11)+O(15,-10,9.5,s,9.5)+O(4,-9,9,'#fffaf4',4.6)
 +leg(-2,-10,6.8,10,s)+O(-2,-1.4,3.6,'#fffaf4',2)+O(16,-1.8,8.2,s,3)
 +collar(-7,-20.5,9.6,c,'#fff')
 +OR(-12.5,-53,5,13.5,-10,s)+OR(-12.3,-52,2.6,10,-10,pk)
 +D('M-5-42.4Q-7-55-1.6-60.6Q3.4-64.6 8.6-61Q12.4-57.6 8-54.4Q4.6-57 2.4-54.6Q1-49.4 2.4-42.4z',s)+D('M-3-43.4Q-4.6-53-1-57.4Q1-58.8 2.4-57.6Q.2-54-.6-49.6Q-.8-46.4-.4-43.4z',pk)+D('M3.4-60.6Q7.6-62 9.4-59Q10.4-56.6 8-54.4Q5.6-56.6 3.4-55.6z',sh)
 +O(-7,-31.6,14.6,s,13.4)
 +O(-7,-25.4,6.4,'#fffaf4',4.4)
 +eyes(-7,-32.6,11)+cheeks(-7,-26.8,21)
 +nose(-7,-28.2,'#ff8aa5',.8)+mouth(-7,-26.4,.85)+R(-8.6,-25.2,3.2,3,'#fff',.8,`stroke="${sh}" stroke-width=".7"`)}},
hamster:{n:_t('Hamster|pet'),k:'real',f:(s='#efaa5c',c='#6db1ee')=>{const cr='#fff5e6',pk='#ffa9b8';return ''
 +O(-9,-1.4,5,pk,2.4)+O(9,-1.4,5,pk,2.4)
 +O(0,-21,20,s,20.5)
 +O(-13,-39,5.6,s)+O(13,-39,5.6,s)+O(-13,-39,3.2,pk)+O(13,-39,3.2,pk)
 +O(0,-12.5,13.5,cr,11.5)+O(-11.5,-21.5,7.4,cr,6.4)+O(11.5,-21.5,7.4,cr,6.4)
 +D('M-6-38q6-5 12 0q-6-2.4-12 0z',dk(s,.12))
 +eyes(0,-27.5,13,.95)+cheeks(0,-20.6,24)
 +nose(0,-22.6,'#ff8aa5',.7)+mouth(0,-20.8,.8)
 +OR(0,-10.6,3,5,0,'#4a4458')+L('M0-14.4v7.6',lt('#4a4458',.55),1)
 +O(-3.8,-9.6,2.6,pk,2.2)+O(3.8,-9.6,2.6,pk,2.2)
 +D('M14-44.6l-5.4-3.4v7z',c)+D('M14-44.6l5.4-3.4v7z',c)+O(14,-44.6,1.8,dk(c,.2))}},
fox:{n:_t('Fox|pet'),k:'real',f:(s='#f0883a',c='#3fbf6a')=>{const w='#fffaf2',bk='#3a2a36';return ''
 +D('M17-17q20 2 20-19q0-9-7-12q-6 9-8 15q-3 8-9 11z',s)+D('M30-48q-7-3-8 6q4-1 8 2q2-5 0-8z',w)
 +quad(s,w,{far:dk(s,.16),paw:0})
 +R(-11.6,-6,7.2,6,bk,3)+R(14.4,-6,7.2,6,bk,3)+R(-5.6,-5.6,7.2,5.6,bk,3)+R(14.4-.0,-5.6,7.2,5.6,bk,3)
 +collar(-7,-21.5,10,c)
 +D('M-22.4-37.5l-2-16 12.6 8.6z',s)+D('M-24.4-53.5l.9 6.2 4.8-.4z',bk)+D('M-20.8-40.2l-1-8.8 7.4 5z',dk(s,.35))
 +D('M8.4-37.5l2-16-12.6 8.6z',s)+D('M10.4-53.5l-.9 6.2-4.8-.4z',bk)+D('M6.8-40.2l1-8.8-7.4 5z',dk(s,.35))
 +O(-7,-33,15.6,s,13.4)
 +D('M-24.8-30.5q1.6 5.5 6.6 7.4l3.8-5z',w)+D('M10.8-30.5q-1.6 5.5-6.6 7.4l-3.8-5z',w)
 +D('M-17.6-29.8q10.6 13.4 21.2 0q-2.6 9.4-10.6 10.8q-8-1.4-10.6-10.8z',w)
 +eyes(-7,-34,11.4)+cheeks(-7,-28.6,22.4)
 +nose(-7,-28.8)+mouth(-7,-26.2,.85)}},
raccoon:{n:_t('Raccoon|pet'),k:'real',f:(s='#9b9aab',c='#f39b1d')=>{const bk='#3e3a4c',w='#fbfaff';return ''
 +puffs([[20.6,-17,6.4],[24,-21.4,6.6],[26.8,-26,6.6],[29,-30.8,6.3],[30.4,-35.6,5.8],[30.8,-40,5],[30.6,-43.6,3.8]],[s,bk])
 +quad(s,w,{far:dk(s,.16),paw:0})
 +R(-6.4,-5.2,8,5.2,bk,3.4)+R(14,-5.2,8,5.2,bk,3.4)
 +collar(-7,-21.5,10,c)
 +D('M-22-37.5q-2-10 4-13q5 2 7 7z',s)+D('M-20-39.6q-1-6 2.6-8q3 1.4 4 4.4z',bk)
 +D('M8-37.5q2-10-4-13q-5 2-7 7z',s)+D('M6-39.6q1-6-2.6-8q-3 1.4-4 4.4z',bk)
 +O(-7,-32.8,16,s,13.6)
 +L('M-17.6-41q4.2-2.4 8-.6M3.6-41q-4.2-2.4-8-.6',w,2.4)
 +D('M-23-35q8-5.6 16-1.4q8-4.2 16 1.4q-.6 7.4-7.4 7.8q-5.6.2-8.6-4q-3 4.2-8.6 4q-6.8-.4-7.4-7.8z',bk)
 +O(-7,-25.8,7.4,w,5.6)
 +[-1,1].map(i=>O(-7+i*5.8,-33.6,3.8,'#fff',4.4)+O(-7+i*5.8+.5,-33.2,2.6,INK,3.4)+O(-7+i*5.8+1.4,-34.8,.95,'#fff')).join('')
 +cheeks(-7,-27.2,24)+nose(-7,-28.2)+mouth(-7,-25.6,.85)}},
redpanda:{n:_t('Red panda|pet'),k:'real',f:(s='#c9562f',c='#2fa866')=>{const w='#fffaf2',bk='#4a2830',ri='#e8a273';return ''
 +puffs([[20.6,-16.6,6.8],[24,-20.8,7],[26.8,-25.4,7],[29,-30.2,6.7],[30.4,-35,6.2],[30.8,-39.6,5.4],[30.6,-43.4,4.2]],[s,ri])
 +leg(-8,-12,6.8,12,dk(bk,.1))+leg(13,-12,6.8,12,dk(bk,.1))
 +O(6,-15,16,s,10.5)+O(4,-10.4,10,bk,4.4)
 +leg(-2,-11,7.2,11,bk)+leg(18,-11,7.2,11,bk)
 +collar(-7,-21.5,10,c)
 +D('M-23-36q-3-11 4-15q6 2 8.6 7.6z',w)+D('M-21-38.4q-1.6-6.6 2.6-9q3.4 1.2 5 4.6z',bk)
 +D('M9-36q3-11-4-15q-6 2-8.6 7.6z',w)+D('M7-38.4q1.6-6.6-2.6-9q-3.4 1.2-5 4.6z',bk)
 +O(-7,-32.8,16.2,s,13.6)
 +O(-12.4,-41.6,3,w,2.2)+O(-1.6,-41.6,3,w,2.2)
 +D('M-22.6-30q2.6 9.6 15.6 10.4q13-.8 15.6-10.4q-5 2.4-9.4 1q-3.4 3.2-6.2 3.2q-2.8 0-6.2-3.2q-4.4 1.4-9.4-1z',w)
 +L('M-12.6-30.4q-.6 3-2.4 4.6M-1.4-30.4q.6 3 2.4 4.6',dk(s,.25),2.2)
 +eyes(-7,-33.8,11.4)+cheeks(-7,-27,23)
 +nose(-7,-27.6)+mouth(-7,-25.2,.8)}},
capybara:{n:_t('Capybara|pet'),k:'real',f:(s='#ab774e',c='#1c7ed6')=>{const d2=dk(s,.18),mu=lt(s,.2);return ''
 +leg(-8,-11,7.4,11,d2)+leg(15,-11,7.4,11,d2)
 +O(6,-16,19,s,12.5)
 +leg(-2,-10,7.8,10,s)+leg(20,-10,7.8,10,s)
 +collar(-7,-21.6,11,c)
 +O(-19.5,-44,3.6,d2,3)+O(5.5,-44,3.6,d2,3)
 +R(-21,-46,28,25,s,12)
 +R(-19,-35,24,14,mu,7)
 +happy(-7,-38.4,12.6,.9)
 +O(-11,-31.4,1.6,INK,1.1)+O(-3,-31.4,1.6,INK,1.1)
 +smile(-9,-27,2,INK,1.4)+smile(-5,-27,2,INK,1.4)
 +cheeks(-7,-33,24)
 +O(-7,-49.6,6.2,'#f6962c',5.6)+O(-8.6,-51.4,1.6,'#ffc06a',1.2)+D('M-7-55q3-4 6-2q-3 2.4-6 2z','#3fae5a')+L('M-7-55.2v-1.6',dk('#3fae5a',.3),1.2)}},
hedgehog:{n:_t('Hedgehog|pet'),k:'real',f:(s='#f0d3ae',c='#e8482f')=>{const p1='#6b4734',p2='#8d6448';
 const sp=(cx,cy,rx,ry,n,a0,a1,k)=>{let p='';for(let i=0;i<=n*2;i++){const t=a0+(a1-a0)*i/(n*2),r=i%2?1:k;p+=(i?'L':'M')+(cx+Math.cos(t)*rx*r).toFixed(1)+' '+(cy-Math.sin(t)*ry*r).toFixed(1)}return p};
 return ''
 +leg(-6,-7,6.4,7,dk(s,.15))+leg(16,-7,6.4,7,dk(s,.15))
 +D(sp(8,-12,23,25,9,-0.15,Math.PI+.3,.78)+'L-14-4L28-4z',p1)
 +D(sp(8,-12,18,20,8,-0.05,Math.PI+.2,.8)+'L-8-6L24-6z',p2)
 +O(6,-7.4,14,s,6)
 +leg(0,-6,6.8,6,s)+leg(20,-6,6.8,6,s)
 +O(-12,-21,12.6,s,12)
 +O(-18,-31.6,3.6,s)+O(-18,-31.6,2,'#ffb0bf')+O(-4.4,-32.6,3.6,s)+O(-4.4,-32.6,2,'#ffb0bf')
 +D('M-21.6-24Q-30-22.4-35-16.6Q-30.6-12.8-21-14.4z',s)
 +O(-32.6,-16.8,2.5,INK,2.2)+O(-33.3,-17.6,.8,'#fff')
 +eyes(-11.6,-22.8,10.4,.85)+cheeks(-11,-17.6,19)
 +smile(-17,-15.6,2.4,INK,1.3)
 +collar(-11,-10.8,8,c)}},
penguin:{n:_t('Penguin|pet'),k:'real',f:(s='#2f3554',c='#e8482f')=>{const w='#fbfcff',or='#ff9d2e';return ''
 +O(-7,-1.6,6.2,or,2.6)+O(7,-1.6,6.2,or,2.6)
 +OR(-16.5,-18,4.6,11,22,dk(s,.1))+OR(16.5,-18,4.6,11,-22,dk(s,.1))
 +O(0,-23,17,s,22.4)
 +O(0,-17,12,w,15.6)+O(-5.6,-32,7.6,w,8.4)+O(5.6,-32,7.6,w,8.4)
 +eyes(0,-32.4,11.6)+cheeks(0,-26.6,20)
 +D('M-3.4-28.8q3.4-1.8 6.8 0q-1.6 3.4-3.4 3.6q-1.8-.2-3.4-3.6z',or)
 +D('M-14-21.6q14 6 28 0l.4 4.4q-14.4 6-28.8 0z',c)+D('M7-17.6l5.6 9.6-5.2 1.6-3.6-9.4z',dk(c,.12))
 +L('M-9.6-19.4l1.6 2.8M-3.4-18.2l1.2 3M2.8-18.2l-1.2 3',lt(c,.5),1.4)
 +O(-.4,-47,2,s,1.6)}},
duck:{n:_t('Duckling|pet'),k:'real',f:(s='#ffd54a',c='#6db1ee')=>{const or='#ff9d2e',sh=dk(s,.1);return ''
 +D('M-9-1.4l-5 .8 1-3.6h8z',or)+D('M9-1.4l5 .8-1-3.6h-8z',or)
 +R(-11,-8,8,6.6,c,2.6)+R(3,-8,8,6.6,c,2.6)
 +D('M18-18l9-5-2 9z',sh)
 +O(4,-15,17,s,11.6)+OR(10,-16,8,5.2,-16,sh)
 +O(-5,-32,14.2,s,13.4)
 +L('M-7-45.6q-1-4.4 2.6-5.6M-4-45.6q1.4-3.6 4.6-3',s,2.6)
 +eyes(-5,-33.2,11.2)+cheeks(-5,-27.4,21.6)
 +O(-5,-27.2,6.6,or,2.9)+O(-5,-28.2,4.8,lt(or,.3),1.2)}},
owl:{n:_t('Owl|pet'),k:'real',f:(s='#a8754f',c='#7a55d6')=>{const cr='#f3dcb8',d2=dk(s,.2),y='#ffcf3e';return ''
 +L('M-6-2.4l-2 2.4M-4-2.4v2.4M-2-2.4l2 2.4M6-2.4l-2 2.4M8-2.4v2.4M10-2.4l2 2.4','#e6a23a',1.8)
 +O(2,-22,18,s,21)
 +D('M-14-38l-3-12 9 6z',s)+D('M18-38l3-12-9 6z',s)
 +OR(-13.6,-17,6,12.4,12,d2)+OR(17.6,-17,6,12.4,-12,d2)
 +O(2,-12,11,cr,10.4)
 +L('M-3-15l2 2 2-2M5-15l2 2 2-2M1-9l2 2 2-2M-5-9.6l1.6 1.6M9-9.6l-1.6 1.6',d2,1.4)
 +O(-5,-29,8.4,cr,8)+O(9,-29,8.4,cr,8)
 +[-5,9].map(x=>O(x,-29,5.4,y)+O(x,-29,3.4,INK,3.8)+O(x+1.2,-30.6,1.2,'#fff')).join('')
 +D('M0-25.6h4l-2 4.6z','#e6a23a')
 }},
parrot:{n:_t('Parrot|pet'),k:'real',f:(s='#36b865',c='#e8482f')=>{const y='#ffd54a',b='#2f8fd0',r='#e8432c';return ''
 +D('M8-12l18 12-4.6 2.4-17-10z',b)+D('M10-14l16 6-3 3.6-15-6z',r)
 +L('M-4-2v-3M3-2v-3',dk('#9aa0b0',.1),2.2)+L('M-7-1h6M0-1h6',dk('#9aa0b0',.1),1.8)
 +OR(2,-17,12.4,15,-14,s)
 +OR(8,-18,6.4,11,-24,dk(s,.16))+D('M10-9l6 4-2-8z',b)
 +O(1,-13,7.6,lt(s,.35),8.6)
 +O(-3,-34,13.4,s,12.6)
 +O(-3,-44.4,6,r,3)+O(-3,-46,3.4,lt(r,.25),1.2)
 +O(-13.2,-29.4,3.6,y,3.4)+O(7.2,-29.4,3.6,y,3.4)
 +eyes(-3,-35,11.4,.95)
 +D('M-7.4-30.6Q-3-34.2 1.4-30.6Q2-25.4-1-22Q-1.4-25.2-3-26.2Q-5.6-26.6-7.4-30.6z','#f4ead8')+D('M-6.2-27.6Q-4.6-24.2-1.8-25.2Q-3-22-5.2-23.2z','#3a3448')
 +cheeks(-3,-27.4,24)}},
turtle:{n:_t('Turtle|pet'),k:'real',f:(s='#94cf6e',c='#4f9a5a')=>{const rim='#d9b56a',p=lt(c,.22);return ''
 +leg(-6,-8,7,8,dk(s,.15))+leg(18,-8,7,8,dk(s,.15))
 +O(27,-6,4.4,s,3)
 +D('M-10-6Q-11-31 8-32Q27-31 26-6z',c)
 +D('M2-29l6-2.4 6 2.4v6l-6 3-6-3zM-6-20l5-1.6 3 4.4-2 5.6h-6zM22-20l-5-1.6-3 4.4 2 5.6h6zM2-12l6-2.6 6 2.6-1 5h-10z',p)
 +R(-12,-9,40,5,rim,2.5)
 +leg(0,-6,7.4,6,s)+leg(22,-6,7.4,6,s)
 +O(-14,-17,10.6,s,10)+O(-15,-9.6,7,s,5)
 +eyes(-15,-19,9.4,.85)+cheeks(-15,-14,17.4)
 +smile(-17.6,-12.6,2.6,INK,1.4)}},
frog:{n:_t('Frog|pet'),k:'real',f:(s='#69c95a',c='#ff9d2e')=>{const be='#dcf3b2',d2=dk(s,.14);return ''
 +OR(-15,-6,8.6,5.4,-12,d2)+OR(15,-6,8.6,5.4,12,d2)
 +D('M-24-1.4l3-3h7v3.4zM24-1.4l-3-3h-7v3.4z',d2)
 +O(0,-14,16,s,12.6)+O(0,-10,10.4,be,7.6)
 +leg(-7,-9,5.6,9,s)+leg(7,-9,5.6,9,s)
 +O(0,-25,18.4,s,11.6)
 +O(-9,-35,7.4,s,6.8)+O(9,-35,7.4,s,6.8)
 +[-9,9].map(x=>O(x,-35.6,5,'#fff',5.2)+O(x+.4,-35.2,3,INK,3.6)+O(x+1.4,-36.8,1,'#fff')).join('')
 +L('M-11-22.6q11 9.4 22 0',INK,1.8)+cheeks(0,-23.8,27)
 +O(-2.6,-29.4,.9,dk(s,.4))+O(2.6,-29.4,.9,dk(s,.4))
 +D('M-6-44.6l2.4-4 2 3 1.6-3 1.6 3 2-3 2.4 4z',`#ffd34d`)}},
axolotl:{n:_t('Axolotl|pet'),k:'real',f:(s='#f7a8c4',c='#6db1ee')=>{const gi='#e8608a',be=lt(s,.45);return ''
 +D('M16-10q12-2 18-12q2 8-4 14q-6 3-14 2z',lt(s,.2))+L('M16-9q10-2 15-10',s,5)
 +leg(-6,-7,5.6,7,dk(s,.12))+leg(17,-7,5.6,7,dk(s,.12))
 +O(6,-11,16,s,8.6)+O(4,-7.6,10,be,3.8)
 +leg(-1,-6,6,6,s)+leg(20,-6,6,6,s)
 +[-1,1].map(i=>[[-33.6,-38],[-29,-8],[-24.6,22]].map(([y,a])=>{const x=-7+i*13.6,an=i<0?180-a:a,cx=x+Math.cos(an*Math.PI/180)*6.4,cy=y+Math.sin(an*Math.PI/180)*6.4;return OR(cx,cy,7,2.8,an,gi)+OR(cx,cy,4.6,1.1,an,lt(gi,.45))}).join('')).join('')
 +O(-7,-26,15.6,s,12)
 +O(-10,-32,4,'#fff',2.2,'opacity=".35"')
 +eyes(-7,-27,15,.72)+cheeks(-7,-22.6,23)
 +L('M-15-22.2q8 6 16 0',INK,1.6)
 +O(4,-16,1.4,dk(s,.18))+O(10,-13,1.2,dk(s,.18))+O(14,-17,1,dk(s,.18))}},
// ---------- Magical ----------
dragon:{n:_t('Baby dragon|pet'),k:'magic',f:(s='#9a78e0',c='#ffb547')=>{const be='#ffe4a8',hn='#fff1cc',d2=dk(s,.16);return ''
 +L('M20-15q14 0 14-12',s,6)+D('M31-31l6-4-1.4 7.6-5.6.6z',c)
 +D('M3-24q6-20 22-24q-4 7-1 11q-6 1-6 6q-6-1-15 7z',d2)+D('M6-24q6-15 17-19q-2.4 5 0 8q-5 1-5 5q-5-.6-12 6z',c)
 +quad(s,be,{far:d2,paw:0})
 +L('M-3-25.4l2.4-3 2.4 3 2.4-3 2.4 3',d2,2.2)
 +L('M-1-11.6h10M0-8.4h8',dk(be,.08),1.2)
 +D('M-19-41l-4-10 9 5.6z',hn)+D('M5-41l4-10-9 5.6z',hn)
 +O(-7,-33,15.6,s,13.8)
 +O(-7,-26.6,8.2,lt(s,.3),5.6)
 +O(-9.6,-27.6,1.1,INK,1.3)+O(-4.4,-27.6,1.1,INK,1.3)
 +eyes(-7,-34,11.4)+cheeks(-7,-28.4,22.4)
 +smile(-9,-24.8,2,INK,1.4)
 
 +O(-24,-25,3.6,'#ffffff',3.2,'opacity=".55"')+O(-29,-28.6,2.6,'#ffffff',2.4,'opacity=".4"')+O(-32.6,-32.4,1.8,'#ffffff',1.7,'opacity=".28"')}},
unicorn:{n:_t('Unicorn|pet'),k:'magic',f:(s='#fbf7ff',c='#b9a0ff')=>{const sh='#e4def0',m=['#ff9ec4','#ffcf6e','#8fe0c4','#8ec8ff','#c3a6ff'],go='#ffcf4a';return ''
 +puffs([[22,-20,5.6],[25.6,-16,5.4],[27,-10.6,4.8],[26.4,-5.4,4]],m.slice(1))
 +leg(-8,-14,6.6,14,sh)+leg(13,-14,6.6,14,sh)+R(-11.3,-4,6.6,4,dk(c,.05),2)+R(9.7,-4,6.6,4,dk(c,.05),2)
 +O(6,-18,15.6,s,10)
 +leg(-2,-13,7,13,s)+leg(18,-13,7,13,s)+R(-5.5,-4,7,4,c,2)+R(14.5,-4,7,4,c,2)
 +D('M-16-40q-6-12 3-15q6 1 8 6z',s)+D('M-14.6-42q-3.6-8 1.6-10q3.4 1 4.6 4.4z','#ffc2d8')
 +O(-6,-32,13.6,s,13)
 +O(-8,-24,9.6,'#fff',6.6)+O(-11.6,-24.4,1.2,'#d8cfe6',1.5)+O(-4.4,-24.4,1.2,'#d8cfe6',1.5)
 +puffs([[4,-42,5.4],[7.6,-37,5],[9.4,-31,4.6],[9.6,-25,4],[-2,-45.6,5]],m)
 +D('M-9.6-44.4l3.4-17 3.6 16.6q-3.6 1.6-7 .4z',go)+L('M-9.2-47.6l6.6-1.4M-8.6-51.4l5.4-1.2M-7.8-55.2l3.8-.8',lt(go,.5),1.2)
 +eyes(-8,-32.4,11)+L('M-17.2-36.8l-2.2-1.6M-15.4-38.2l-1.4-2.2M1.2-36.8l2.2-1.6',INK,1.3)
 +cheeks(-8,-27.4,21)+smile(-10,-21.8,2,INK,1.3)
 +star(-22,-48,3.4,'#fff2a8')+star(17,-50,2.4,'#ffffff')}},
phoenix:{n:_t('Phoenix|pet'),k:'magic',f:(s,c)=>window.Extras?Extras.PET.phoenix(s,c):''},
whale:{n:_t('Cloud whale|pet'),k:'magic',f:(s,c)=>window.Extras?Extras.PET.whale(s,c):''},
wisp:{n:_t('Will-o’-the-wisp|pet'),k:'magic',f:(s='#7fe0ff',c='#ffffff')=>{const b=lt(s,.55);return ''
 +O(0,-4,14,s,3,'opacity=".25"')
 +D('M0-58q6 10 4 16q6-4 6-10q8 12 4 24q-2 14-14 14t-14-14q-2-10 4-18q0 6 4 8q-2-10 6-20z',s)
 +D('M0-46q4 8 2 12q4-2 4-6q4 8 2 14q-2 8-8 8t-8-8q0-6 4-10q0 4 2 4q-1-6 2-14z',b)
 +eyes(-1,-24,10,.9)+cheeks(-1,-19,18,.9)+smile(-1,-17,2,INK,1.2)
 +star(-16,-46,2.6,c)+star(15,-50,2,c)+star(18,-14,1.8,b)}},
ghost:{n:_t('Little ghost|pet'),k:'magic',f:(s='#f6f4ff',c='#b9a0ff')=>{const sh='#d9d3f2';return ''
 +(ST?'':O(0,1,11,'#0b0a1a',2.6,'opacity=".35"'))
  +D('M-16-12Q-19-47 0-49Q19-47 16-12Q13-6 9.6-11Q6.4-5 3.2-11Q0-5-3.2-11Q-6.4-5-9.6-11Q-13-6-16-12z',s)
 +D('M10-40Q17-30 16-12Q13-6 9.6-11Q6.4-5 3.2-11Q8-20 10-40z',sh)
 +OR(-17,-26,4,6.4,30,s)+OR(17,-24,4,6.4,-36,s)
 +O(-7,-41,4,'#fff',2.4,'opacity=".9"')
 +eyes(-1,-32,12)+cheeks(-1,-26.4,22)
 +O(-1,-24.8,3.4,'#6b3a5a',3.2)+O(-1,-23,2,'#ff8aa5',1.4)
 +star(20,-46,2.8,'#ffffff')+star(-21,-40,2,'#dcd3ff')}},
starcat:{n:_t('Star cat|pet'),k:'magic',f:(s='#2e3a7a',c='#fff3a8')=>{return ''
 +L('M21-17q9-3 10-11q.5-4-2.5-6',s,5)+quad(s,lt(s,.2),{paw:0})
 +D('M-18-40l-3-12 10 6zM4-40l3-12-10 6z',s)+D('M-17-43l-1.6-6 5 3zM3-43l1.6-6-5 3z',lt(s,.3))
 +O(-7,-32,14,s,12.6)
 +L('M2-22l8-2 6 4 8-8',c,.8,'opacity=".7"')+[[2,-22],[10,-24],[16,-20],[24,-28],[-14,-46],[8,-46]].map(([x,y])=>star(x,y,2.2,c)).join('')
 +eyes(-7,-33,11)+cheeks(-7,-27,21)+nose(-7,-28,'#ff9ec4',.8)+smile(-7,-25,2,lt(s,.6),1.2)}},
raven:{n:_t('Odin’s raven|pet'),k:'magic',f:(s='#3a3550',c='#ffd34d')=>{const l=lt(s,.18);return ''
 +L('M-4-1v-5M4-1v-5',c,2)+L('M-7-1h6M1-1h6',c,1.6)
 +D('M10-16q14 0 18 6q-8 0-16 2z',l)+O(0,-18,14,s,13)+OR(10,-19,5,9,-20,l)+O(-2,-14,8,l,7)
 +O(-2,-33,12.6,s,12)+puffs([[-2,-45,3],[2,-46,2.6]],[s])
 +O(-7.5,-34,5,c,5)+O(3.5,-34,5,c,5)+eyes(-2,-34,11)+cheeks(-2,-28,20)
 +D('M-8-30q6-3 12 0l-6 6z','#ffb52e')+star(-18,-44,3,c)}},
golem:{n:_t('Golem|pet'),k:'magic',f:(s='#9aa1b3',c='#7cefff')=>{const d2=dk(s,.18),mo='#5fae5a',cr='#b58cff';return ''
 +R(-10,-11,8.4,11,d2,3)+R(2,-11,8.4,11,d2,3)
 +R(-13.6,-29,27.2,20,s,7)+R(-24,-29,9,17,d2,4.4)+R(15,-29,9,17,d2,4.4)
 +L('M-5-21l3 3 3-3 3 3',c,1.6)+O(0,-19,6,c,4,'opacity=".18"')
 +R(-16,-51,32,23,s,9)+R(-16,-35,32,7,d2,3.4)
 +D('M-14-50q6-4 12-1q4-3 10 0q4-1 6 3q-6 1-14 0q-8 1-14-2z',mo)+O(-20,-27,4,mo,2.6)
 +D('M2-51l3-9 4 9z',cr)+D('M5-60l4 9h-4z',dk(cr,.2))
 +O(-6,-41,6,c,6,'opacity=".25"')+O(6,-41,6,c,6,'opacity=".25"')
 +O(-6,-41,3.4,c,3.8)+O(6,-41,3.4,c,3.8)+O(-5,-42.4,1.1,'#fff')+O(7,-42.4,1.1,'#fff')
 +L('M-3-34.4h6',dk(s,.35),1.6)+cheeks(0,-36.4,22,.8)}},
kitsune:{n:_t('Kitsune|pet'),k:'magic',f:(s='#fbf6ef',c='#e8445a')=>{const fl='#7cc8ff',f2='#c6a6ff',sh='#e6dcd2';
 const tail=(a)=>`<g transform="rotate(${a} 16 -16)">`+D('M16-16q16 0 18-16q0-7-5-9q-4 8-7 12q-3 7-6 9z',s)+D('M29-41q-6 3-5 9q4-2 7 1q2-5-2-10z',fl)+D('M29-38q-3 2-3 5q2-1 4 1q1-3-1-6z',f2)+'</g>';
 return ''
 +tail(-28)+tail(0)+tail(26)
 +quad(s,'#fff',{far:sh,paw:0})
 +collar(-7,-21.5,10,c,'#ffd34d')
 +D('M-22.4-37.5l-2-16 12.6 8.6z',s)+D('M-20.8-40.2l-1-8.8 7.4 5z','#ffb3c2')
 +D('M8.4-37.5l2-16-12.6 8.6z',s)+D('M6.8-40.2l1-8.8-7.4 5z','#ffb3c2')
 +O(-7,-33,15.6,s,13.4)
 +D('M-9.4-45q2.4 3 2.4 6q0-3 2.4-6q-2.4 1-4.8 0z',c)
 +L('M-19-31.6l4 1.2M5-31.6l-4 1.2',c,1.8)
 +eyes(-7,-34,11.4)+cheeks(-7,-28.6,22.4)
 +nose(-7,-28.8)+mouth(-7,-26.2,.85)
 +O(-27,-44,4.6,fl,5.6,'opacity=".85"')+O(-27,-45,2.6,'#fff',3.2)+D('M-27-53q2 3 0 5q-2-2 0-5z',fl)}},
};
const ok=k=>Object.hasOwn(PETS,k)?k:'dog';
// f: the finish. Ink gets plain faces (no shine, no blush); a sticker has no shadow of its own
// Accessories from the shop: a hat on the head or something round the neck.
// Where each pet's head top is (x, y, size) and its neck (x, y, half width)
// Otter: stands up holding a pebble, like otters do
PETS.otter={n:_t('Otter|pet'),k:'real',f:(s='#8a5a3a',c='#9aa3b8')=>{const cr='#efdcc0',d=dk(s,.18);return ''
 +D('M12-6q12 1 19-7q1 8-6 12q-6 3-13 1z',s)
 +leg(-7,-9,7.4,9,d)+leg(9,-9,7.4,9,d)+O(-7,-1.4,4.4,dk(s,.3),2)+O(9,-1.4,4.4,dk(s,.3),2)
 +O(1,-18,13.4,s,14.4)+O(-1,-15.6,8.8,cr,11)
 +O(-13.4,-45,3.4,s)+O(9.4,-45,3.4,s)+O(-13.4,-45,1.6,d)+O(9.4,-45,1.6,d)
 +O(-2,-37,13,s,11.8)+O(-2,-31,8.2,cr,5.8)
 +eyes(-2,-39,10.4)+cheeks(-2,-32.6,20)+nose(-2,-33.4)+smile(-2,-29.4,2,INK,1.2)
 +L('M-8-32h-6M-8-30.4l-5.6 1.4M4-32h6M4-30.4l5.6 1.4',INK,.7)
 +O(-1,-21,5.2,c,4.2)+O(-2.4,-22.4,1.6,lt(c,.5),1)
 +OR(-7.6,-20,4.2,3,-20,s)+OR(5.6,-20,4.2,3,20,s)}};
// Moose calf, for Sweden: soft antler buds and a big nose
PETS.moose={n:_t('Moose calf|pet'),k:'real',f:(s='#8a5a36',c='#d8343a')=>{const cr='#d9b48a',an='#e8c98a';return ''
 +leg(-8,-14,6.4,14,dk(s,.15))+leg(14,-14,6.4,14,dk(s,.15))+O(6,-20,16,s,10)+leg(-2,-13,6.8,13,s)+leg(19,-13,6.8,13,s)
 +collar(-8,-24,9,c)
 +D('M-20-46q-8-2-10-8q4 1 6 0q-4-3-4-8q4 3 7 3q0-4 2-6q1 5 4 8zM4-46q8-2 10-8q-4 1-6 0q4-3 4-8q-4 3-7 3q0-4-2-6q-1 5-4 8z',an)
 +O(-8,-34,12,s,11.6)+OR(-10,-25,8,6,0,cr)+O(-12,-26,1.2,INK,1.6)+O(-7,-26,1.2,INK,1.6)
 +eyes(-8,-37,10)+cheeks(-8,-31,21)}};
const SPOT={dog:[-7,-43,1,-7,-19,10],cat:[-8,-41,1,-8,-18,10],bunny:[-8,-37,.85,-8,-16,9],hamster:[-2,-42,1,0,-15,13],fox:[-8,-40,1,-8,-17,10],raccoon:[-7,-42,1,-8,-18,10],
 redpanda:[-8,-40,1,-8,-15,10],capybara:[-8,-37,1,-8,-15,11],hedgehog:[-10,-27,.8,-11,-8,8],penguin:[0,-42,1,0,-17,14],duck:[-7,-40,.95,-7,-19,10],owl:[0,-40,1.1,0,-21,12],
 parrot:[-3,-45,.9,-3,-25,8],turtle:[-25,-25,.7,-24,-13,6],frog:[0,-39,1,0,-17,12],axolotl:[-8,-34,1,-8,-15,10],dragon:[-10,-38,1,-10,-17,10],unicorn:[-8,-36,.95,-6,-16,9],
 wisp:[0,-55,.85,0,-11,10],starcat:[-7,-42,1,-7,-19,10],ghost:[-2,-48,1,-2,-24,14],raven:[-2,-43,.95,-2,-21,9],golem:[-2,-45,1.1,-2,-27,14],kitsune:[-8,-38,1,-8,-16,10],otter:[-2,-46,.95,-2,-26,9],moose:[-8,-45,.95,-8,-22,9]};
const ACC={none:_t('Nothing|pet accessory'),santa:_t('Santa hat'),antlers:_t('Reindeer antlers'),scarf:_t('Christmas scarf'),crown:_t('Crown'),bow:_t('Bow'),bandana:_t('Bandana'),party:_t('Party hat'),round:_t('Round glasses'),flower:_t('Flower by the ear'),bell:_t('Collar with a bell'),bowtie:_t('Bow tie'),cape:_t('Hero cape'),icecrown:_t('Ice crown'),stars:_t('Ring of stars')},NECK=['scarf','bandana'];
const HAT={santa:()=>D('M-13 0Q-11-16-1-19Q9-21 15-7Q10-10 7-7L4 0z','#d8343a')+O(15,-7,3.6,'#fff')+R(-15,-3,30,7,'#fff',3.5),
 antlers:()=>L('M-12 2q-3-4-1-6M-13-4q-5-6-3-13M-15-12l-5-3M-14-9l4-4M12 2q3-4 1-6M13-4q5-6 3-13M15-12l5-3M14-9l-4-4','#8a5a32',3)+D('M-14 3Q0-4 14 3','none','stroke="#d8343a" stroke-width="2.6" stroke-linecap="round"'),
 crown:()=>D('M-10 1L-11-10-5-5 0-13 5-5 11-10 10 1Q0-1-10 1z','#ffc629')+O(0,-4,1.8,'#e2476f')+O(-6,-2,1.3,'#4fc0ad')+O(6,-2,1.3,'#4fc0ad'),
 bow:()=>D('M8-2l-9-6q-3 0-3 6t3 6zM8-2l9-6q3 0 3 6t-3 6z','#ff6f9b')+O(8,-2,2.6,'#e2476f')};
const NK={scarf:w=>R(-w-1,-3,2*w+2,7,'#d8343a',3.5)+[-.5,.2].map(t=>R(w*t-1,-3,3,7,'#fff')).join('')+R(w*.35,1,6,12,'#d8343a',2.5)+R(w*.35,9,6,2.5,'#fff'),
 bandana:w=>D(`M${-w-1} -2Q0 3 ${w+1} -2L2 12z`,'#3d7fd6')+[[-4,1],[3,1],[0,6]].map(([a,b])=>O(a,b,1.1,'#fff')).join('')};
// Things for your pet from the shop (extras.js): on the head, at the neck, and some with a part behind
const XA=a=>window.Extras?.PA?.[a],XS=k=>SPOT[k]||window.Extras?.SPOT?.[k];
const xat=(p,x)=>x.at=='head'?`translate(${p[0]} ${p[1]})rotate(-8)scale(${p[2]})`:`translate(${p[3]} ${p[4]})`;
const behind=(k,a)=>{const p=XS(k),x=XA(a);return p&&x?.b?`<g transform="${xat(p,x)}">${x.b(p[5])}</g>`:''};
const wear=(k,a)=>{const p=XS(k);if(!p||!a||a=='none')return'';const x=XA(a);if(x)return x.f?`<g transform="${xat(p,x)}">${x.f(p[5])}</g>`:'';if(NECK.includes(a))return NK[a]?`<g transform="translate(${p[3]} ${p[4]})">${NK[a](p[5])}</g>`:'';return HAT[a]?`<g transform="translate(${p[0]} ${p[1]})rotate(-8)scale(${p[2]})">${HAT[a]()}</g>`:''};
const draw=(k,s,c,f,a)=>{PL=f=='hand'?1:0;ST=f=='sticker'?1:0;try{return behind(ok(k),a)+PETS[ok(k)].f(s||undefined,c||undefined)+wear(ok(k),a)}finally{PL=ST=0}};
// An accessory on its own, for the wardrobe. The box frames each one
const BOX={antlers:'-22 -29 44 44',bandana:'-15.5 -10.5 31 31',bell:'-13 -12 26 26',bow:'-6.5 -16.5 29 29',bowtie:'-10 -10 20 20',cape:'-12 -22 54 54',crown:'-13.5 -19.5 27 27',flower:'-17.25 -9.5 15 15',icecrown:'-22.5 -29.5 43 43',party:'-12.5 -20.5 25 25',round:'-13 -5 26 26',santa:'-17 -26.5 38 38',scarf:'-15.5 -10.5 31 31',stars:'-28 -42 69 69'};
const one=a=>{const x=XA(a);return`<svg viewBox="${BOX[a]||'-24 -24 48 48'}" aria-hidden="true">${x?(x.b?.(12)||'')+(x.f?.(12)||''):NECK.includes(a)?NK[a](12):HAT[a]?.()||''}</svg>`};
return{PETS,ACC,ok,draw,one}})();
