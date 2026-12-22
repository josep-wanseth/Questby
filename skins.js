// Questby skins: closed characters and pets from the shop. They take no clothes; only the drawing style (People.FI) changes.
// Characters stand on y=0 and are about 100 units tall; pets about 50 and lean a little to the left, like Pets.
// draw(k,v): k a skin key, v the model (0, 1 or 2) while the final one is being chosen
window.Skins=(()=>{let tioN=0;
const INK='#2c1f3d',SKIN='#f6d2b3',SNOW='#f4f7ff',SN2='#dfe6f5';
const O=(x,y,r,f,ry=r,e='')=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${ry}" fill="${f}" ${e}/>`;
const D=(d,f,e='')=>`<path d="${d}" fill="${f}" ${e}/>`;
const R=(x,y,w,h,f,r=0,e='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${e}/>`;
const L=(d,c,w=1.6,e='')=>D(d,'none',`stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${e}`);
const eye=(x,y,k=1)=>O(x,y,3.3*k,INK,4.7*k)+O(x+1.1*k,y-1.8*k,1.3*k,'#fff',1.55*k)+O(x-.9*k,y+2.1*k,.55*k,'#fff');
const eyes=(cx,y,g=11,k=1)=>eye(cx-g/2,y,k)+eye(cx+g/2,y,k);
const cheeks=(cx,y,g=21,k=1)=>[-1,1].map(i=>O(cx+i*g/2,y,3.6*k,'#ff5f78',2.2*k,'opacity=".42"')).join('');
const smile=(x,y,w=4,c=INK,s=1.6)=>L(`M${x-w} ${y}q${w} ${w*.85} ${2*w} 0`,c,s);
const shadow=(w=22)=>O(0,1,w,'#1d1a3826',4);
const flake=(x,y,s,c='#fff')=>L(`M${x-s} ${y}h${2*s}M${x-s*.5} ${y-s*.87}l${s} ${s*1.74}M${x+s*.5} ${y-s*.87}l${-s} ${s*1.74}`,c,s*.32);
const bell=(x,y,s=1)=>O(x,y,3.2*s,'#ffc629')+O(x-.9*s,y-1*s,1*s,'#fff3c4')+R(x-.6*s,y+1.2*s,1.2*s,1.6*s,'#9a6b00',.5);

// ---------- Gnome: tiny body, huge pointy hat, white beard down to the belt
function gnome(v){
 const hat=['#d8343a','#2f8a4a','#8d8a99'][v],tun=['#3d6fd6','#a8642e','#c23b3b'][v],boot='#5a3620',sk=SKIN;
 let g=shadow(19)+O(-7,-3.5,7.5,boot,4.5)+O(8,-3.5,7.5,boot,4.5);
 g+=D('M-12-38Q-18-20-16-7Q0-1 16-7Q18-20 12-38z',tun)+R(-16.5,-15,33,5,'#4a2e1a',2.5)+R(-3,-15.5,6,6,'#ffd34d',1.5);
 g+=O(-15,-27,5,tun,8)+O(15,-27,5,tun,8)+O(-16,-19,4.6,sk)+O(16,-19,4.6,sk);
 if(v==1)g+=L('M16-19v-14','#7a4a2c',2.2)+R(12,-40,8,9,'#ffd34d',2)+R(13.5,-38.5,5,6,'#fff3c4',1.5)+D('M12-40h8l-4-4z','#5a3620');
 g+=O(0,-46,12.5,sk,11);
 // beard: braided in model 1
 g+=v==1?D('M-13-47Q-15-30-5-25L0-12 5-25Q15-30 13-47Q7-39 0-41Q-7-39-13-47z','#fff')+L('M-2-24l4 3M-2-19l4 3M-2-14l4 3','#d9dde8',1.4)
        :D('M-14-47Q-17-26 0-13Q17-26 14-47Q8-38 0-40Q-8-38-14-47z','#fff')+L('M-7-34q2 6 0 12M7-34q-2 6 0 12','#dfe3ee',1.3);
 g+=O(-5,-40,5.5,'#fff',3.2)+O(5,-40,5.5,'#fff',3.2)+O(0,-43.5,4.6,'#ff9b8a',4)+O(-1.4,-45,1.3,'#ffffff90');
 if(v==2){ // Nordic: the hat hides the eyes
  g+=D('M-17-45Q-16-78 6-100Q13-104 12-94Q8-74 17-45Q0-50-17-45z',hat)+D('M-17-45Q0-50 17-45L16-49Q0-54-16-49z','#6f6c80')+O(12,-96,4.5,'#fff')+O(-6,-58,2,'#ffffff30')}
 else g+=eyes(0,-50,12,.7)+cheeks(0,-45,19,.75)
  +D('M-16-53Q-12-82 5-100Q12-103 11-94Q7-77 16-53Q0-58-16-53z',hat)+D('M-16-53Q0-58 16-53L15.5-57Q0-62-15.5-57z',v?'#246e3a':'#b02a2f')
  +(v==1?flake(-3,-70,3)+flake(5,-84,2.4)+flake(-8,-60,2):O(11,-95,4,'#fff')+O(-5,-66,2.2,'#ffffff35'));
 return g}

// ---------- Elf: child size, pointy ears, hat with a bell
function elf(v){
 const sut=['#2f9a52','#d8343a','#5aa6e0'][v],trim=['#d8343a','#2f9a52','#fff'][v],sk=SKIN,hair=['#b8662e','#3a2620','#f3e2a0'][v];
 let g=shadow(17);
 // striped stockings and curly shoes
 for(const x of[-6,6]){g+=R(x-3,-26,6,22,'#fff',3)+[0,1,2].map(i=>R(x-3,-24+i*7,6,3.4,trim==='#fff'?'#2f6db0':trim)).join('')}
 g+=D('M-11-6q-6 0-8 4q4 2 8 0q2-2 0-4zM11-6q6 0 8 4q-4 2-8 0q-2-2 0-4z','#5a3620').replace('-8 4','-8 4')+O(-18,-3,1.6,'#ffc629')+O(18,-3,1.6,'#ffc629');
 // tunic with zigzag hem
 g+=D('M-10-50Q-14-36-15-26L-11-22-7-26-3-22 1-26 5-22 9-26 13-22 15-26Q14-36 10-50z',sut)+R(-13,-34,26,4.5,'#4a2e1a',2)+R(-2.5,-34.5,5,5.5,'#ffd34d',1)
  +D('M-9-50Q0-44 9-50L8-46Q0-40-8-46z',trim);
 g+=O(-13,-40,4.5,sut,7.5)+O(13,-40,4.5,sut,7.5)+O(-14,-33,4,sk)+O(14,-33,4,sk);
 // what it holds
 g+=v==0?R(8,-40,13,12,'#ffd34d',2)+R(13.5,-40,2,12,'#d8343a')+R(8,-35,13,2,'#d8343a')+D('M14.5-40q-4-5-5 0zM14.5-40q4-5 5 0z','#d8343a')
   :v==1?L('M17-31V-12','#fff',3.2)+L('M17-31v-6q0-5-5-5t-5 4','#fff',3.2)+L('M17-28l0 4M17-20l0 4M15-38l3 1M9-38l1 3','#d8343a',3.2)
   :flake(16,-40,6,'#bfe6ff');
 // head and pointy ears
 g+=D('M-13-64l-9-6q2 7 8 11zM13-64l9-6q-2 7-8 11z',sk)+O(0,-62,13,sk,12)
  +O(-8,-71,6,hair,4)+O(8,-71,6,hair,4)+eyes(0,-62,11,.72)+cheeks(0,-57,19,.75)+smile(0,-56,3.2)+O(0,-59,1.6,'#e8a888');
 // hat, bent over with a bell
 g+=D('M-14-69Q-10-88 8-92Q20-94 22-84Q14-88 8-84Q12-76 14-69Q0-74-14-69z',sut)+D('M-14.5-69Q0-74 14.5-69L14-65Q0-70-14-65z',trim)+bell(22,-82,1.1);
 return g}

// ---------- Snowman: three snowballs
function snowman(v){
 let g=shadow(21);
 const ball=(y,r,ry)=>O(0,y,r,SNOW,ry)+O(-r*.35,y-ry*.35,r*.3,'#ffffff',ry*.25)+D(`M${-r} ${y}Q0 ${y+ry*1.05} ${r} ${y}Q0 ${y+ry*.75} ${-r} ${y}z`,SN2);
 if(v==1){ // two balls, beanie, earmuffs and mittens
  g+=ball(-20,21,19)+ball(-54,16,15);
  g+=L('M-18-30l-9-6M18-30l9-6','#7a4a2c',2.4)+O(-28,-37,4.5,'#d8343a')+O(28,-37,4.5,'#d8343a');
  g+=[-30,-20,-10].map(y=>O(0,y,1.9,'#2a2140')).join('');
  g+=eyes(0,-56,11,.75)+cheeks(0,-50,20,.8)+D('M0-52l10 2.5-10 2.5z','#ff8a3d')+smile(0,-46,3.2);
  g+=D('M-16-60Q-15-78 0-78Q15-78 16-60Q0-66-16-60z','#2f6db0')+R(-17,-63,34,6,'#bfe6ff',3)+O(0,-80,4.5,'#fff')+O(-16,-56,4,'#ff6f9b',5.5)+O(16,-56,4,'#ff6f9b',5.5)+L('M-16-60Q0-84 16-60','#ff6f9b',1.6);
  return g}
 g+=ball(-15,19,16)+ball(-41,15,12.5)+ball(-63,12,11);
 g+=[-46,-38].map(y=>O(0,y,1.8,'#2a2140')).join('');
 g+=L('M-14-44l-12-9M-20-48l-2-6M14-44l12-9M20-48l3-5','#7a4a2c',2.3);
 g+=eyes(0,-64,10,.68)+cheeks(0,-59,18,.75)+D('M0-60.5l10 2.5-10 2.5z','#ff8a3d')+[-4,-1.3,1.3,4].map((x,i)=>O(x,-55.5+(i%3?0.8:0),.95,'#2a2140')).join('');
 g+=R(-12,-55,24,5,'#d8343a',2.5)+R(5,-53,5,11,'#d8343a',2)+R(5,-44,5,2,'#fff');
 g+=v==0?R(-10,-74,20,4,'#2a2140',1)+R(-7,-90,14,17,'#2a2140',2)+R(-7,-79,14,3,'#d8343a')
        :D('M-9-72L-7-86H7L9-72z','#e2476f')+R(-10,-74,20,3,'#c23660',1.5)+L('M-7-84Q0-96 7-84','#8d86a6',1.2)+L('M26-53V-8','#a8642e',2.2)+D('M21-10h10l3 9h-16z','#e0b52f');
 return g}

// ---------- Father Christmas, with his sack, or Mother Christmas
function santa(v){
 const red='#d8343a',dk='#a8242a';let g=shadow(23);
 if(v==2){ // Mother Christmas: dress, apron and a bun
  g+=O(-7,-3,6,'#2a2140',3.8)+O(7,-3,6,'#2a2140',3.8)+D('M-12-50Q-22-26-21-6Q0 0 21-6Q22-26 12-50z',red)+D('M-21-6Q0 0 21-6l-1 4Q0 4-20-2z','#fff')+D('M-9-44Q-12-24-11-10Q0-7 11-10Q12-24 9-44z','#fff')+L('M-6-26h12','#f0d0d8',1.2);
  g+=O(-16,-38,5,red,9)+O(16,-38,5,red,9)+O(-17,-29,4.6,SKIN)+O(17,-29,4.6,SKIN)+R(-6,-52,12,6,'#fff',3);
  g+=O(0,-64,14,SKIN,13)+O(0,-80,7,'#e8e6f0')+D('M-14-66Q-15-80 0-80Q15-80 14-66Q8-74 0-73Q-8-74-14-66z','#e8e6f0');
  g+=`<g fill="#ffffff40" stroke="${INK}" stroke-width="1.3"><circle cx="-6" cy="-64" r="5"/><circle cx="6" cy="-64" r="5"/><path d="M-1-64h2"/></g>`+O(-6,-64,1.8,INK,2.3)+O(6,-64,1.8,INK,2.3)+cheeks(0,-58,21,.8)+smile(0,-56,3.4,'#b0283a',1.8);
  g+=D('M-10-77Q-4-90 6-86Q2-82 6-76Q0-79-10-77z',red)+O(7,-85,2.6,'#fff');
  return g}
 g+=O(-8,-3.5,7,'#2a2140',4.5)+O(8,-3.5,7,'#2a2140',4.5);
 if(v==1)g+=D('M14-58Q30-64 32-44Q34-24 20-20Q10-30 14-58z','#a8642e')+D('M14-58q-2-6 4-8q5 2 2 7z','#8a5226')+O(25,-40,3,'#ffffff30');
 g+=D('M-14-48Q-24-30-21-8Q0-2 21-8Q24-30 14-48z',red)+D('M-21-9Q0-3 21-9l-.4 4Q0 1-20.6-5z','#fff')+R(-3,-48,6,40,'#fff',2);
 g+=R(-22,-24,44,6,'#2a2140',3)+R(-5,-25,10,8,'#ffd34d',2)+R(-2.6,-22.6,5.2,3.2,'#2a2140',1);
 g+=O(-18,-38,5.5,red,9)+O(18,-38,5.5,red,9)+O(-19,-29,5,'#2a2140')+O(19,-29,5,'#2a2140')+R(-23,-33,8,3.5,'#fff',1.7)+R(15,-33,8,3.5,'#fff',1.7);
 g+=O(0,-60,14,SKIN,13)+D('M-15-60Q-18-34 0-28Q18-34 15-60Q8-48 0-50Q-8-48-15-60z','#fff')+O(-5.5,-52,6,'#fff',3.4)+O(5.5,-52,6,'#fff',3.4)+O(0,-55,4,'#ff9b8a',3.4);
 g+=eyes(0,-61,12,.72)+cheeks(0,-55,22,.7)+L('M-9-67l5-1.5M9-67l-5-1.5','#fff',2.4);
 g+=D('M-14-70Q-10-88 6-88Q18-86 22-70Q16-76 13-72Q12-70 14-70Q0-75-14-70z',red)+R(-15.5,-73,31,6.5,'#fff',3.2)+O(22,-70,4.3,'#fff');
 return g}

// ---------- Pets: Rudolf the reindeer and the Tió de Nadal
function rudolf(v){
 const fur=v==2?'#c98a5a':'#9a5e36',cr='#f3dcc0',dk=v==2?'#a86e44':'#7a4626',hoof='#3a2620';
 const OR=(x,y,r,ry,a,f)=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${ry}" fill="${f}" transform="rotate(${a} ${x} ${y})"/>`;
 let g=O(5,1,21,'#1d1a3826',4);
 // far legs, body, belly, near legs with hooves, tail
 g+=R(-5,-14,6.4,14,dk,3.2)+R(16,-14,6.4,14,dk,3.2)+R(-5,-3,6.4,3,hoof,1.5)+R(16,-3,6.4,3,hoof,1.5);
 g+=O(8,-18,17,fur,10.5)+O(7,-12.5,11,cr,4.4)+O(25,-23,3.6,'#fff',3);
 g+=R(0,-13,7,13,fur,3.5)+R(21,-13,7,13,fur,3.5)+R(0,-3.2,7,3.2,hoof,1.6)+R(21,-3.2,7,3.2,hoof,1.6);
 if(v==2)g+=[[10,-23],[16,-19],[4,-21],[13,-15],[20,-21]].map(([x,y])=>O(x,y,1.6,'#fff4e4')).join('');
 // neck joins the head to the front of the body
 g+=D('M-6-21Q-13-26-13-35L-3-36Q-4-27 3-25z',fur);
 // antlers and ears go under the head so they grow out of it
 g+=v==2?O(-14,-45,2.6,'#d9b48a',3.4)+O(-4,-45,2.6,'#d9b48a',3.4)
   :L('M-14-43q-3-6-1-12M-14.6-50l-5-3M-14.2-47l4-4.5M-4-43q3-6 1-12M-3.4-50l5-3M-3.8-47l-4-4.5','#c08a52',2.6);
 g+=OR(-20.5,-40,6.5,2.9,22,fur)+OR(-21,-40,3.6,1.4,22,'#e8a7a0')+OR(2.5,-40,6.5,2.9,-22,fur)+OR(3,-40,3.6,1.4,-22,'#e8a7a0');
 g+=O(-9,-35,11.5,fur,10.5)+O(-13,-29,7.2,cr,5)+eyes(-9,-37.5,10,.64)+cheeks(-8.5,-32,19,.7)+smile(-12,-26,2.3);
 g+=v==0?O(-19,-30.5,7,'#ff3040',7,'opacity=".25"')+O(-19,-30.5,3.8,'#ff3040',3.4)+O(-20.2,-31.8,1.2,'#ffd0d6')
        :O(-19,-30.5,3.4,'#ff3040',3)+O(-20.1,-31.7,1.1,'#ffd0d6');
 if(v==1)g+=D('M-13-24q9 5 17 1l.6 3.4q-9 5-18.4-1z','#d8343a')+bell(-5,-19,1.15);
 return g}

function tio(v,o={}){
 // A log lying down with a painted face on its front end, two stick legs, a barretina and a blanket.
 // The blanket can be chosen: pattern (stripes, checks or a cross) and two colours. It is symmetric about its middle
 const wood='#9a6233',cut='#ecd0a4',ba=o.a||'#ffc629',bb=o.b||'#d8343a',pat=o.p||'stripes',id='tb'+(++tioN);let g=O(4,1,26,'#1d1a3826',4);
 g+=L('M-15-12l-2 12M-5-12l-1 12','#6b4024',3.2);
 g+=R(-18,-30,46,22,wood,11)+O(27,-19,5,'#7a4a2a',10.5)+O(27.5,-19,3,cut,7)+L('M-4-27q8 2 14 0M-2-12q10 2 16 0','#7a4a2a',1.4);
 // blanket from x=0 to x=21, centred on 10.5: a curved top and five even scallops at the bottom
 const bk='M0-31.5Q10.5-35.5 21-31.5L21-14Q18.4-10.6 15.75-14Q13.1-10.6 10.5-14Q7.9-10.6 5.25-14Q2.6-10.6 0-14z';
 const pt=pat=='checks'?[...Array(7)].map((_,i)=>[...Array(7)].map((_,j)=>(i+j)%2?R(i*3,-35+j*3.2,3,3.2,bb):'').join('')).join('')
  :pat=='cross'?R(9,-36,3,24,bb)+R(0,-24.5,21,3,bb)
  :[1,3,5].map(i=>R(i*3,-36,3,24,bb)).join('');
 if(!o.nb)g+=`<clipPath id="${id}"><path d="${bk}"/></clipPath>`+D(bk,ba)+`<g clip-path="url(#${id})">${pt}</g>`+L('M0-31.5Q10.5-35.5 21-31.5','#00000030',.8);
 if(v==2)g+=D('M-.5-31.6Q10.5-39 21.5-31.6Q10.5-33.6-.5-31.6z','#fff')+D('M8-35l2.5-6 2 6zM13-35l-.5-6 4.5 5z','#2f9a52')+O(10.5,-35,1.6,'#d8343a');
 // the front end with its face
 g+=O(-18,-19,11,cut,11)+L('M-18-30a11 11 0 1 1-.1 0','#c9a070',1.2);
 g+=eyes(-18,-19,8,.55)+cheeks(-18,-15,13,.6)+smile(-18,-12,2.6,'#7d2f45',1.5)+O(-18,-16,1.3,'#d17a5a');
 if(v==1)g+=D('M-23-14q2.5-2 5 0q2.5-2 5 0q-2.5 2.5-5 .6q-2.5 1.9-5-.6z','#3a2620');
 // barretina: a long red wool bag; the top falls back over the head and its end hangs behind. A black lining shows at the rim
 g+=D('M-28.5-25Q-29-33-18-33.5Q-7-33-7.5-25Q-18-27.5-28.5-25z','#c42a32');
 g+=D('M-27-26C-28.5-36-20-40.5-12-40.5C-4.5-40.5 1.5-37 2.5-30.5C3-27.5-.5-26.5-1.8-29.2C-3.2-32.5-6-33.5-8-27z','#c42a32')+L('M-12.5-36.5C-7-37-3.5-34.5-2.5-31','#9e1f2a',1.5,'opacity=".7"')+L('M-23-31C-22-36-17-38.5-12-38.5','#e0484f',2.2,'opacity=".6"');
 g+=D('M-29-25Q-18-28.3-7-25.4l.2 2.4Q-18-26-29.2-22.8z','#2a1a22');
 return g}

// head: [x, y, radius] of the face, to crop avatars. M: the names of the three models
const SK={gnome:{n:_t('Gnome'),k:'char',t:'go',f:gnome,head:[0,-47,14],M:[_t('Garden gnome'),_t('Gnome with a lantern'),_t('Nordic gnome')]},elf:{n:_t('Elf'),k:'char',t:'br',f:elf,head:[0,-63,14],M:[_t('Green elf'),_t('Red elf'),_t('Ice elf')]},
 snowman:{n:_t('Snowman|skin'),k:'char',t:'sl',f:snowman,head:[0,-62,13],M:[_t('Snowman with a top hat'),_t('Snowman with earmuffs'),_t('Snowman with a bucket')]},santa:{n:_t('Father Christmas'),k:'char',t:'di',f:santa,head:[0,-61,15],M:[_t('Father Christmas'),_t('Father Christmas with his sack'),_t('Mother Christmas')]},

 rudolf:{n:_t('Rudolf'),k:'pet',t:'go',f:rudolf,head:[-9,-35,12],M:[_t('Rudolf'),_t('Rudolf with a bell'),_t('Fawn')]},tio:{n:_t('Tió de Nadal'),k:'pet',t:'my',f:tio,paint:1,head:[-18,-19,11],M:[_t('Tió with a blanket'),_t('Tió with a moustache'),_t('Tió with snow')],PAT:{stripes:_t('Stripes'),checks:_t('Checks'),cross:_t('Cross')}}};
const draw=(k,v=0,o)=>SK[k]?SK[k].f(v,o):'';
return{SK,draw}})();
