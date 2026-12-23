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
const eyes=(cx,y,g=11,k=1)=>'<g class="ey">'+eye(cx-g/2,y,k)+eye(cx+g/2,y,k)+'</g>';
const cheeks=(cx,y,g=21,k=1)=>[-1,1].map(i=>O(cx+i*g/2,y,3.6*k,'#ff5f78',2.2*k,'opacity=".42"')).join('');
const smile=(x,y,w=4,c=INK,s=1.6)=>L(`M${x-w} ${y}q${w} ${w*.85} ${2*w} 0`,c,s);
const flake=(x,y,s,c='#fff')=>L(`M${x-s} ${y}h${2*s}M${x-s*.5} ${y-s*.87}l${s} ${s*1.74}M${x+s*.5} ${y-s*.87}l${-s} ${s*1.74}`,c,s*.32);
const mir=g=>`<g transform="scale(-1 1)">${g}</g>`,two=g=>g+mir(g);
const bell=(x,y,s=1)=>O(x,y,3.2*s,'#ffc629')+O(x-.9*s,y-1*s,1*s,'#fff3c4')+R(x-.6*s,y+1.2*s,1.2*s,1.6*s,'#9a6b00',.5);

// ---------- Gnome: tiny body, huge pointy hat, white beard down to the belt
function gnome(v){
 const hat=['#d8343a','#2f8a4a','#8d8a99'][v],tun=['#3d6fd6','#a8642e','#c23b3b'][v],boot='#5a3620',sk=SKIN;
 let g=O(-7,-3.5,7.5,boot,4.5)+O(8,-3.5,7.5,boot,4.5);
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
 const sut=['#2f9a52','#d8343a','#5aa6e0'][v],trim=['#d8343a','#2f9a52','#fff'][v],st=v==2?'#2f6db0':trim,sk=SKIN,hair=['#b8662e','#3a2620','#f3e2a0'][v],boot='#5a3620';
 // striped stockings that go into shoes with a curly toe
 let g=two(R(-9.400,-28,6.400,24,'#fff',3)+[0,1,2].map(i=>R(-9.400,-25+i*6,6.400,3,st)).join('')
  +D('M-2.600-8.600H-10Q-10.800-5.600-14.200-5.200Q-18.800-5-19-9.800Q-23.200-.6-14.600 0H-5.400Q-2.600 0-2.600-2.800z',boot)+R(-10.800,-10.400,9,3,trim==='#fff'?'#cfe6ff':trim,1.500)+O(-19,-10.800,2,'#ffc629')+O(-19.600,-11.400,.7,'#fff3c4'));
 // tunic with zigzag hem
 g+=D('M-10-50Q-14-36-15-26L-11-22-7-26-3-22 1-26 5-22 9-26 13-22 15-26Q14-36 10-50z',sut)+R(-13,-34,26,4.5,'#4a2e1a',2)+R(-2.5,-34.5,5,5.5,'#ffd34d',1)
  +D('M-9-50Q0-44 9-50L8-46Q0-40-8-46z',trim);
 g+=O(-13,-40,4.5,sut,7.5)+O(13,-40,4.5,sut,7.5)+two(R(-17.600,-36.600,8,3,trim,1.500))+O(-14,-31.600,4,sk)+O(14,-31.600,4,sk);
 // what it holds
 g+=v==0?R(8,-39,13,12,'#ffd34d',2)+R(13.5,-39,2,12,'#d8343a')+R(8,-34,13,2,'#d8343a')+D('M14.5-39q-4-5-5 0zM14.5-39q4-5 5 0z','#d8343a')
   :v==1?L('M17-30V-11','#fff',3.2)+L('M17-30v-6q0-5-5-5t-5 4','#fff',3.2)+L('M17-27l0 4M17-19l0 4M15-37l3 1M9-37l1 3','#d8343a',3.2)
   :flake(17,-38,6,'#e2f5ff');
 // head and pointy ears
 g+=two(D('M-12-65l-10-6q2 8 9 12z',sk)+D('M-13-63.600l-6-3.800q1.600 4.400 6 6.600z','#eeb49a'))+O(0,-62,13,sk,12)
  +two(D('M-13.200-68Q-14-60.600-11.600-57.400Q-9.400-61.600-8.400-67z',hair))+eyes(0,-61.600,11,.72)+cheeks(0,-56.800,19,.75)+smile(0,-55.600,3.2)+O(0,-58.600,1.6,'#e8a888');
 // hat, bent over with a bell
 g+=D('M-14-69Q-10-88 8-92Q20-94 22-84Q14-88 8-84Q12-76 14-69Q0-74-14-69z',sut)+D('M1-86Q9-90.600 16.600-88.800Q11-88 8-84Q10-80 11.600-76Q5-79 1-86z','#00000020')+D('M-14.6-69.600Q0-75 14.6-69.600L14.2-65Q0-70.200-14.2-65z',trim)+bell(22,-82,1.1);
 return g}

// ---------- Snowman: three snowballs
function snowman(v){
 let g='';
 const ball=(y,r,ry)=>O(0,y,r,SNOW,ry)+O(-r*.35,y-ry*.35,r*.3,'#ffffff',ry*.25)+D(`M${-r} ${y}Q0 ${y+ry*1.05} ${r} ${y}Q0 ${y+ry*.75} ${-r} ${y}z`,SN2);
 if(v==1){ // two balls, beanie, earmuffs and mittens
  g+=ball(-19.5,21,19)+ball(-53,17,15.600);
  g+=L('M-18-30l-9-6M18-30l9-6','#7a4a2c',2.4)+O(-28,-37,4.5,'#d8343a')+O(28,-37,4.5,'#d8343a');
  g+=[-30,-20,-10].map(y=>O(0,y,1.9,'#2a2140')).join('');
  g+=eyes(0,-54,11.6,.8)+cheeks(0,-47.600,22,.85)+D('M0-51l11 2.7-11 2.7z','#ff8a3d')+smile(0,-43.400,3.4);
  // the hat sits above the eyes and the earmuffs go over it
  g+=D('M-15.600-62Q-15.600-80.600 0-80.600Q15.600-80.600 15.600-62z','#2f6db0')+[-9,-3,3,9].map(x=>L(`M${x*1.150} -63Q${x} -72 ${x*.45} -79`,'#25589a',1.200)).join('')+R(-17,-66,34,6.4,'#bfe6ff',3.200)+[-12,-6,0,6,12].map(x=>L(`M${x} -64.600v3.600`,'#8cc4ea',1.300)).join('')+O(0,-82,4.6,'#fff')+L('M-17-54Q-19-78 0-78Q19-78 17-54','#e8558a',2.200)+O(-17,-53,4.200,'#ff6f9b',6)+O(17,-53,4.200,'#ff6f9b',6);
  return g}
 g+=ball(-15,19,16)+ball(-40.5,15,12.5)+ball(-65,13.4,12.4);
 g+=[-46,-38].map(y=>O(0,y,1.8,'#2a2140')).join('');
 g+=L('M-14-44l-12-9M-20-48l-2-6M14-44l12-9M20-48l3-5','#7a4a2c',2.3);
 g+=eyes(0,-68,10.600,.74)+cheeks(0,-62.4,19.6,.78)+D('M0-65.600l10.6 2.7-10.6 2.7z','#ff8a3d')+[[-5,-59.4],[-2.6,-57.9],[0,-57.4],[2.6,-57.9],[5,-59.4]].map(([x,y])=>O(x,y,.95,'#2a2140')).join('');
 g+=D('M4-51l6 .4 1.200 11.600-5.600.8z','#b02a30')+D('M5.200-41.800l5.700-.8.300 2.600-5.700.8z','#fff')+D('M-12.600-54Q0-48.600 12.600-54L13-49.400Q0-43.600-13-49.400z','#d8343a')+L('M-8-51.600l.6 3.600M-2.600-50.600l.2 3.800M3-50.600l-.2 3.800','#fff',1.500);
 g+=v==0?O(0,-76,12.6,'#2a2140',2.8)+D('M-8-76.400L-8.800-93.600Q0-96 8.800-93.600L8-76.400Q0-74.400-8-76.400z','#2a2140')+D('M-8.200-80.800Q0-78.600 8.200-80.800L8-76.800Q0-74.800-8-76.800z','#d8343a')+L('M-5.600-90.600L-5-83','#5a4f86',1.600)+D('M4.400-79l4.800-4.600-.8 5.600z','#2f9a52')+O(4.600,-78.4,1.300,'#ff6070')
        :`<g transform="rotate(-7 0 -76)">`+D('M-9.6-75L-7.400-90.600Q0-92.600 7.400-90.600L9.6-75Q0-72.600-9.6-75z','#e2476f')+D('M-10.6-76.600Q0-73.800 10.6-76.600L10.8-73.400Q0-70.600-10.8-73.400z','#c23660')+O(0,-90.800,7.400,'#a82c52',1.800)+L('M-7.200-90Q0-103 7.200-90','#c9c2e0',1.500)+L('M-6-87l-1 8','#ff8fae',1.600)+'</g>'+L('M27-56V-9','#a8642e',2.400)+D('M22-13h10l4 13h-18z','#e0b52f')+L('M25-8l-1.400 7M27-8v7M29-8l1.400 7','#b88a1c',1.200)+R(21.600,-14.600,10.800,2.800,'#d8343a',1.200)+O(27,-51,2.700,'#7a4a2c');
 return g}

// ---------- Father Christmas, with his sack, or Mother Christmas
function santa(v){
 const red='#d8343a',rd='#b02a30',fur='#fff',fs='#dde2ee',ink='#2a2140';let g='';
 // a mitten below its cuff, on the left; the other one is its mirror
 const arm=hand=>O(-18,-39.600,5.6,red,9)+hand+`<g transform="rotate(8 -19.400 -31)">`+R(-24.6,-33,10.6,4.2,fur,2.1)+'</g>';
 if(v==2){ // Mother Christmas: dress, apron, bun and her own little hat
  g+=O(-7,-3,6,ink,3.8)+O(7,-3,6,ink,3.8)+D('M-12-50Q-22-26-21.6-7Q0-1 21.6-7Q22-26 12-50z',red)+D('M-21.8-8.400Q0-2.400 21.8-8.400l-.2 5Q0 2.600-21.600-3.400z',fur)+D('M-9-46Q-12-26-11.400-12.400Q0-9 11.400-12.400Q12-26 9-46z',fur)+D('M-11.400-14Q0-10.600 11.400-14l0 1.600Q0-9-11.400-12.400z','#f0b9c4')+R(-6,-29,12,8.4,'#f7dfe4',2)+D('M0-23.400q-3.600-2.600-1.800-4q1.200-.6 1.800.8q.6-1.400 1.800-.8q1.800 1.400-1.800 4z','#d8343a');
  g+=two(O(-16,-39,5,red,9)+O(-17.400,-28.800,4.4,SKIN)+R(-21.600,-33.400,8.600,3.6,fur,1.8))+D('M-7.600-52.400Q0-47 7.600-52.400L7-47.6Q3-48.6 0-46.200Q-3-48.6-7-47.6z',fur)+O(0,-47.6,1.6,'#ffd34d');
  g+=O(0,-83.4,6.6,'#d5d2e2',5.6)+O(0,-64,14,SKIN,13)+D('M-15.200-60Q-17-79.600 0-79.600Q17-79.600 15.200-60Q12.600-66-.6-73.400Q-12-68-15.200-60z','#e8e6f0')+two(O(-14.200,-60.600,2.9,'#e8e6f0',3.4))+L('M-9-72.600Q-4-76.600 1-76','#cfcbe0',1.1);
  g+=`<g fill="#ffffff40" stroke="${INK}" stroke-width="1.3"><circle cx="-6" cy="-62.600" r="4.8"/><circle cx="6" cy="-62.600" r="4.8"/><path d="M-1.200-62.600h2.400"/></g>`+O(-6,-62.600,1.8,INK,2.4)+O(6,-62.600,1.8,INK,2.4)+O(-5.400,-63.600,.6,'#fff')+O(6.6,-63.600,.6,'#fff')+cheeks(0,-57,20,.8)+O(0,-59.400,1.5,'#e8a888')+smile(0,-55.600,3.4,'#b0283a',1.8);
  g+=`<g transform="translate(5 -76)rotate(14)scale(.62)">`+D('M-13 1Q-12-15-2.4-19Q9-22.8 18-8.6Q13.6-11 11.4-8.6Q12.4-4 12.4 1z',red)+R(-15,-3,30,7.4,fur,3.7)+O(18,-7.6,4.2,fur)+'</g>';
  return g}
 g+=O(-8,-3.5,7.4,ink,4.5)+O(8,-3.5,7.4,ink,4.5);
 // the sack over his shoulder, tied with a cord, and with presents looking out
 if(v==1)g+=`<g transform="rotate(9 28 -68)">`+R(22,-75,11,11,'#3f9ad8',1.500)+R(26.500,-75,2.200,11,'#fff')+'</g>'+L('M36-62V-74Q36-79 40-78','#fff',2.800)+L('M36-65.500v3M36-71.500v3M36.500-76.500l1.500-1','#d8343a',2.800)
  +D('M17-61Q38-69 42-49Q45.600-27 34-15.600Q24-8 15.6-16z','#a8642e')+D('M20-60Q14.600-58 13.600-63.600Q24-70.600 40-63.600Q39.600-57.600 34-59Q27-62.600 20-60z','#c17c40')+L('M17.600-58.600Q27-63 38-57.600','#f0d9a8',1.800)+L('M28-54Q35-44 33.600-29M23-50Q27.600-38 25.600-24','#83491f',1.500)+D('M30-37h7v7.6h-7z','#c98a4e')+L('M30.400-34h6M33.400-36.600v7','#83491f',.8);
 g+=D('M-14-50Q-24-30-21.6-8.6Q0-2.600 21.6-8.6Q24-30 14-50z',red)+D('M9-46Q17-28 15.6-6.8L21.6-8.6Q24-30 14-50z',rd,'opacity=".45"')+D('M-21.8-9.800Q0-3.800 21.8-9.800l-.2 5.400Q0 1.600-21.600-4.400z',fur)+R(-3.2,-48,6.4,42,fur,2);
 g+=D('M-22.4-25Q0-20.6 22.4-25L22.6-18.8Q0-14.4-22.6-18.8z',ink)+R(-5.4,-24.4,10.8,8.6,'#ffd34d',2)+R(-2.8,-21.8,5.6,3.4,ink,1);
 g+=two(arm(O(-20,-26.200,4.8,ink,4.6)+O(-16,-27.600,2,ink,2.8)));
 g+=O(0,-60,14,SKIN,13)+eyes(0,-62,12,.72)+cheeks(0,-56.800,21,.72);
 // beard in locks, moustache on top and a smile between them
 g+=D('M-15.200-62.600Q-20.400-51-17.200-42.600Q-15.800-36.400-10.800-36Q-8.400-30.600-3.800-31.400Q0-27.200 3.800-31.400Q8.400-30.600 10.800-36Q15.800-36.400 17.200-42.600Q20.400-51 15.200-62.600Q11.600-52.600 0-52.600Q-11.600-52.600-15.200-62.600z',fur)
  +L('M-12.600-49Q-13.400-42.600-10-38.600M12.600-49Q13.400-42.600 10-38.600M-4.600-42Q-4.800-37-2.600-34M4.600-42Q4.800-37 2.600-34',fs,1.500)
  +D('M-3.6-47.600Q0-46.200 3.600-47.600Q3-43.200 0-43.200T-3.600-47.600z','#8f2a3a')+O(0,-44.4,1.7,'#ff8a97',1)
  +two(D('M0-54Q-4.600-57.800-9.600-55Q-13-53-15.600-55.600Q-14.600-47.800-8-47.200Q-2.400-47-0-51z',fur)+L('M-13.400-51.400Q-10.600-48.600-7.6-48.600Q-3-48.400-.4-51.200',fs,1.100))+O(0,-55,4,'#ff9b8a',3.4)+O(-1.300,-56.200,1.200,'#ffffff90');
 g+=two(L('M-9.400-68.600l5-1.200',fur,2.400));
 g+=D('M-14-71Q-10-90 6-90Q18.600-88 23-71Q17-77 13.4-73Q12.6-71 14-70Q0-75-14-71z',red)+D('M4-86Q12-86 16-77.600Q14.600-75.600 13.400-73Q8-80 4-86z',rd)+R(-16,-74.600,32,7,fur,3.5)+R(-13.6,-70.2,27.200,2,fs,1)+O(23,-70.400,4.5,fur);
 return g}

// ---------- Pets: Rudolf the reindeer and the Tió de Nadal
function rudolf(v){
 const fur=v==2?'#c98a5a':'#9a5e36',cr='#f3dcc0',dk=v==2?'#a86e44':'#7a4626',hoof='#3a2620';
 const OR=(x,y,r,ry,a,f)=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${ry}" fill="${f}" transform="rotate(${a} ${x} ${y})"/>`;
 let g='';
 // far legs, body, belly, near legs with hooves, tail
 g+=R(-5,-14,6.4,14,dk,3.2)+R(16,-14,6.4,14,dk,3.2)+R(-5,-3,6.4,3,hoof,1.5)+R(16,-3,6.4,3,hoof,1.5);
 g+=O(8,-18,17,fur,10.5)+O(7,-12.5,11,cr,4.4)+O(25,-23,3.6,'#fff',3);
 g+=R(0,-13,7,13,fur,3.5)+R(21,-13,7,13,fur,3.5)+R(0,-3.2,7,3.2,hoof,1.6)+R(21,-3.2,7,3.2,hoof,1.6);
 if(v==2)g+=[[10,-23],[16,-19],[4,-21],[13,-15],[20,-21]].map(([x,y])=>O(x,y,1.6,'#fff4e4')).join('');
 // neck joins the head to the front of the body
 g+=D('M-6-21Q-13-26-13-35L-3-36Q-4-27 3-25z',fur);
 // antlers and ears go under the head so they grow out of it
 g+=v==2?O(-14,-45,2.6,'#d9b48a',3.4)+O(-4,-45,2.6,'#d9b48a',3.4)
   :(a=>a+`<g transform="translate(-18 0)scale(-1 1)">${a}</g>`)(L('M-13.4-43q-3.8-4.6-3.6-11.600M-16.200-48.600q-4.400-.6-6.400-4.200M-17-54.600q-.4-3.600 1.600-6.400M-17-54q-3.200-1-4.400-4.200','#c08a52',2.6));
 g+=OR(-20.5,-40,6.5,2.9,22,fur)+OR(-21,-40,3.6,1.4,22,'#e8a7a0')+OR(2.5,-40,6.5,2.9,-22,fur)+OR(3,-40,3.6,1.4,-22,'#e8a7a0');
 g+=O(-9,-35,11.5,fur,10.5)+O(-13,-29,7.2,cr,5)+eyes(-9,-37.5,10,.64)+cheeks(-8.5,-32,19,.7)+smile(-12,-26,2.3);
 g+=v==0?O(-19,-30.5,7,'#ff3040',7,'opacity=".25"')+O(-19,-30.5,3.8,'#ff3040',3.4)+O(-20.2,-31.8,1.2,'#ffd0d6')
        :O(-19,-30.5,3.4,'#ff3040',3)+O(-20.1,-31.7,1.1,'#ffd0d6');
 if(v==1)g+=D('M-13-24q9 5 17 1l.6 3.4q-9 5-18.4-1z','#d8343a')+bell(-5,-19,1.15);
 return g}

function tio(v,o={}){
 // A log with a painted face on its front end, a barretina and a blanket. Two stick legs hold up the front and its back end rests on the ground.
 // The blanket can be chosen: pattern (stripes, checks or a cross) and two colours. It is symmetric about its middle
 const wood='#9a6233',cut='#ecd0a4',ba=o.a||'#ffc629',bb=o.b||'#d8343a',pat=o.p||'stripes',id='tb'+(++tioN);let g='';
 const legs=L('M-15-12l-2 12M-5-12l-1 12','#6b4024',3.2);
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
 return legs+`<g transform="rotate(12 -10 -12)">${g}</g>`}

// head: [x, y, radius] of the face, to crop avatars. top: how tall it is, so that it fills its tile. M: the names of the three models
const SK={gnome:{top:101,sh:[0,19],n:_t('Gnome'),k:'char',t:'go',f:gnome,head:[0,-47,14],M:[_t('Garden gnome'),_t('Gnome with a lantern'),_t('Nordic gnome')]},elf:{top:92,sh:[0,20],n:_t('Elf'),k:'char',t:'br',f:elf,head:[0,-63,14],M:[_t('Green elf'),_t('Red elf'),_t('Ice elf')]},
 snowman:{top:98,sh:[0,21],n:_t('Snowman|skin'),k:'char',t:'sl',f:snowman,head:[0,-62,13],M:[_t('Snowman with a top hat'),_t('Snowman with earmuffs'),_t('Snowman with a bucket')]},santa:{top:91,sh:[0,23],n:_t('Father Christmas'),k:'char',t:'di',f:santa,head:[0,-61,15],M:[_t('Father Christmas'),_t('Father Christmas with his sack'),_t('Mother Christmas')]},

 rudolf:{sh:[7,21],n:_t('Rudolf'),k:'pet',t:'go',f:rudolf,head:[-9,-35,12],M:[_t('Rudolf'),_t('Rudolf with a bell'),_t('Fawn')]},tio:{sh:[4,26],n:_t('Tió de Nadal'),k:'pet',t:'my',f:tio,paint:1,head:[-16.4,-20.5,11],M:[_t('Tió with a blanket'),_t('Tió with a moustache'),_t('Tió with snow')],PAT:{stripes:_t('Stripes'),checks:_t('Checks'),cross:_t('Cross')}}};
// The shadow on the ground is apart: a sticker has its own
// How rare a skin is shows in its drawing, as with the pets: gold sparkles, diamond has light behind it and mythical has light and embers. z: b behind, f in front
const S=(...a)=>Pets.star(...a),LAY={
gnome:{f:()=>S(-20,-74,3.400,'#ffe28a')+S(22,-60,2.400,'#fff6c8')+S(-24,-34,2,'#ffe28a')},
santa:{b:()=>Pets.glow(0,-46,54,'#ffb65c',.62),f:()=>S(-26,-76,3.200,'#fff1b8')+S(28,-88,2.400,'#ffffff')+S(-30,-20,2.200,'#fff1b8')},
rudolf:{f:()=>S(-30,-54,3.200,'#ffe28a')+S(16,-48,2.400,'#fff6c8')+S(33,-34,2,'#ffe28a')},
tio:{b:()=>Pets.glow(3,-20,40,'#ffa23d',.85),f:()=>S(-32,-34,3,'#fff1b8')+S(12,-42,2.600,'#fff1b8')+S(34,-30,2.200,'#ffd34d')+D('M-31-14q2.600 2.600 1.400 5.200q-1.400 1.600-3 .2q-1-2.400 1.600-5.400zM24-38q2.200 2.200 1.200 4.400q-1.200 1.300-2.500.1q-.9-2 1.300-4.500zM-6-47q2 2 1.100 4q-1.100 1.200-2.300.1q-.8-1.800 1.200-4.100z','#ff9a3d')}};
const layer=(k,z)=>LAY[k]?.[z]?.()||'';
const shade=k=>SK[k]?O(SK[k].sh[0],1,SK[k].sh[1],'#1d1a3826',4):'',draw=(k,v=0,o)=>SK[k]?SK[k].f(v,o):'';
return{SK,draw,layer,shade}})();
