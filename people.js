// Questby people: draws people and pets from pieces that can be combined.
// A saved look is{b,e,h,hc,s,w,c,a,g} or {pet,s,c}; colours are indices or a #hex.
window.People=(()=>{
const INK='#2c1f3d',DEFS=`<filter id="peg" color-interpolation-filters="sRGB" x="-20%" y="-20%" width="140%" height="140%"><feMorphology in="SourceAlpha" operator="dilate" radius="1.6" result="d0"/><feGaussianBlur in="d0" stdDeviation="1.7" result="d1"/><feComponentTransfer in="d1" result="d"><feFuncA type="linear" slope="9" intercept="-1.6"/></feComponentTransfer><feFlood flood-color="#fff"/><feComposite in2="d" operator="in" result="w"/><feOffset in="d" dx="2" dy="3" result="s"/><feFlood flood-color="#1d1a38" flood-opacity=".28"/><feComposite in2="s" operator="in" result="sh"/><feMerge><feMergeNode in="sh"/><feMergeNode in="w"/><feMergeNode in="SourceGraphic"/></feMerge></filter><filter id="pla" color-interpolation-filters="sRGB" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur in="SourceAlpha" stdDeviation="2.2" result="b"/><feOffset in="b" dx="-2.6" dy="-3.4" result="o1"/><feComposite in="SourceAlpha" in2="o1" operator="out" result="e1"/><feFlood flood-color="#2a1250" flood-opacity=".42"/><feComposite in2="e1" operator="in" result="dk"/><feOffset in="b" dx="2" dy="2.600" result="o2"/><feComposite in="SourceAlpha" in2="o2" operator="out" result="e2"/><feFlood flood-color="#fff" flood-opacity=".42"/><feComposite in2="e2" operator="in" result="lt"/><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="dk"/><feMergeNode in="lt"/></feMerge></filter><filter id="hnw" x="-8%" y="-8%" width="116%" height="116%" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency=".06" numOctaves="2" seed="3" result="n1"/><feDisplacementMap in="SourceGraphic" in2="n1" scale="2.2" xChannelSelector="R" yChannelSelector="G" result="d"/><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="5" result="n2"/><feColorMatrix in="n2" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  1.6 0 0 0 -.62" result="sp"/><feComposite in="sp" in2="d" operator="in" result="sp2"/><feFlood flood-color="#2a1e1a" flood-opacity=".22"/><feComposite in2="sp2" operator="in" result="dt"/><feMerge><feMergeNode in="d"/><feMergeNode in="dt"/></feMerge></filter><filter id="thn" x="-20%" y="-20%" width="140%" height="140%"><feMorphology in="SourceAlpha" operator="dilate" radius="1.7" result="d"/><feFlood flood-color="#3b2a22"/><feComposite in2="d" operator="in" result="w"/><feMerge><feMergeNode in="w"/><feMergeNode in="SourceGraphic"/></feMerge></filter><filter id="tin" x="-20%" y="-20%" width="140%" height="140%"><feMorphology in="SourceAlpha" operator="dilate" radius="1.9" result="d"/><feFlood flood-color="#2c1f3d"/><feComposite in2="d" operator="in" result="w"/><feMerge><feMergeNode in="w"/><feMergeNode in="SourceGraphic"/></feMerge></filter>`;
document.body.insertAdjacentHTML('afterbegin',`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs id="pdf">${DEFS}</defs></svg>`);
// Gradients that drawings ask for: each one is written once, here, and travels with the images of the map
const GR={},def=(id,m)=>{if(!GR[id]){GR[id]=m;document.getElementById('pdf').insertAdjacentHTML('beforeend',m)}return''};
const hx=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)),mx=(a,b,t)=>{const x=hx(a),y=hx(b);return'#'+x.map((v,i)=>Math.round(v+(y[i]-v)*t).toString(16).padStart(2,'0')).join('')};
const dk=(c,t=.2)=>mx(c,'#1a1040',t),lt=(c,t=.4)=>mx(c,'#ffffff',t);
const D=(d,f,e='')=>`<path d="${d}" fill="${f}" ${e}/>`,O=(x,y,r,f,ry=r,e='')=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${ry}" fill="${f}" ${e}/>`;
// The first 5 are natural and the rest are fantasy. Always add at the end: they are saved by position
const SK=['#ffdcc2','#f0bd92','#cf9060','#99613a','#63402c','#86c96b','#4fc0ad','#6db1ee','#a98ae0','#f08fb6','#f0954a','#ffd75e','#e2604f','#a7acba'],SN=[_t('Very light'),_t('Light|skin'),_t('Medium'),_t('Tan'),_t('Dark'),_t('Green'),_t('Turquoise'),_t('Blue'),_t('Purple'),_t('Pink'),_t('Orange'),_t('Yellow'),_t('Red'),_t('Grey')],HC=['#2b1d1a','#6b3f25','#c0642a','#f2c14b','#e8e6f0','#e2497a','#2fa6a0'],CC=['#e8482f','#f39b1d','#2fa866','#1c7ed6','#7a55d6','#e2497a','#27304f'];

// Sizes: head (width, height, squareness), shoulders, torso, legs
const BD={
 bighead:{n:_t('Big head'),d:_t('The head is over half the body. Expressions read even when tiny, but clothes show less.'),r:29,y:27,k:.6,s:14,b:22,l:10},
 compact:{n:_t('Compact'),d:_t('Short and sturdy, with an almost square head. Easy to read, and clothes stand out.'),r:20,y:20,k:.76,s:18,b:30,l:15},
 balanced:{n:_t('Balanced'),d:_t('Classic cartoon proportions. Allows more poses; the face is a bit small.'),r:17,y:18,k:.56,s:15,b:33,l:27},
 lanky:{n:_t('Lanky'),d:_t('Long legs and a small head. Elegant, though expressions get lost on the map.'),r:13.5,y:15,k:.56,s:11.5,b:37,l:40},
 bean:{n:_t('Jelly'),d:_t('Head and body in one piece. The simplest to animate and the least human.'),r:23,y:23,k:.6,s:23,b:34,l:9,one:1}};
const FI={flat:[_t('Plain'),_t('Flat colours with no outline. Clean and modern, like Duolingo.')],ink:[_t('Outlined'),_t('A dark line around it. Stands out on any background and looks like a comic.')],clay:[_t('Clay'),_t('Soft light and shade, with volume. The showiest; a bit heavier on phones.')],sticker:[_t('Sticker'),_t('White border and shadow. Stands apart from the map very well.')],hand:[_t('Ink|drawing'),_t('Drawn by hand: the ink line wobbles and the colour is grainy, like a storybook.')]};
const EY={shiny:[_t('Shiny oval'),_t('Simple and lively. Works at any size.')],dot:[_t('Dot'),_t('The bare minimum. Calm and sweet.')],white:[_t('Bulging'),_t('With white around them: you can see where they look.')],sparkle:[_t('Sparkling'),_t('Big and colourful. Very expressive, anime style.')],smile:[_t('Smiling'),_t('Always happy. Leaves less room to look sad or angry.')]};
const HS={short:_t('Short'),long:_t('Long'),curls:_t('Curls'),bun:_t('Bun'),fringe:_t('Fringe'),pigtails:_t('Pigtails'),braids:_t('Braids'),mohawk:_t('Mohawk'),headscarf:_t('Headscarf'),bald:_t('Bald')};
const WE={tshirt:[_t('T-shirt'),_t('Everyday wear. The basis for everyone.')],hoodie:[_t('Hoodie'),_t('Hood, strings and pocket.')],dress:[_t('Dress'),_t('Flared skirt and belt.')],coat:[_t('Coat'),_t('Long, with buttons and a scarf.')],jumper:[_t('Christmas jumper'),_t('Knitted, with a snowflake and a zigzag. From the Christmas shop.')],adventure:[_t('Adventure'),_t('Tunic, belt and cape. Fits the tasks.')]};
const AC={none:_t('None'),glasses:_t('Glasses'),beard:_t('Beard'),headphones:_t('Headphones')};
// Hats, from the shop. They sit on top of the hair
const HT={none:_t('No hat'),santa:_t('Santa hat'),elf:_t('Elf hat'),crown:_t('Crown'),wizard:_t('Wizard hat'),beanie:_t('Wool hat'),cap:_t('Cap'),bucket:_t('Bucket hat'),headband:_t('Headband'),scarf:_t('Scarf'),shades:_t('Sunglasses'),straw:_t('Straw hat')};
// Hats worn on the head hide the hair; a cape from the shop goes on the back
const XT=()=>window.Extras||{HAT:{},COVER:new Set,CAPE:{}};

const cap=(c,e)=>D('M-1.070 0Q-1.160-1.200 0-1.200T1.070 0Q.78-.72 0-.72T-1.070 0z',c,e);
const back=(h,c,e)=>({long:()=>D('M-1.200-.1Q-1.220-1.250 0-1.250T1.200-.1V1.050Q.7 1.350 0 1.300T-1.200 1.050z',c,e),curls:()=>[...Array(9)].map((_,i)=>{const a=Math.PI*(.88+i*.155);return O((Math.cos(a)*1.02).toFixed(2),(Math.sin(a)*1.02).toFixed(2),.42,c,.42,e)}).join(''),bun:()=>O(0,-1.35,.46,c,.46,e),fringe:()=>D('M-1.180-.1Q-1.200-1.230 0-1.230T1.180-.1L1.220.75Q.7.95 0 .95T-1.220.75z',c,e),pigtails:()=>[-1,1].map(s=>D(`M${s*.85}-.55Q${s*1.500}-1 ${s*1.480}-.1Q${s*1.500}.5 ${s*1.150}.65Q${s*1.200} 0 ${s*.85}-.2z`,c,e)+O(s*.98,-.42,.14,'#ff6f83',.14)).join(''),braids:()=>[-1,1].map(s=>[.35,.68,.98,1.240].map((y,i)=>O(s*(1.020+i*.04),y,.25-i*.02,c,.23,e)).join('')+O(s*1.160,1.440,.11,'#ffd34d',.11)).join(''),headscarf:()=>D('M-1.150-.1Q-1.250 1-1.250 1.350Q0 1.750 1.250 1.350Q1.250 1 1.150-.1z',c,e)}[h]||(()=>''))();
const front=(h,c,e)=>({short:()=>D('M-1.080.02Q-1.280-1.250-.05-1.250Q1.250-1.300 1.080.02Q.95-.45.55-.62Q-.1-.35-.62-.6Q-.95-.4-1.080.02z',c,e),long:()=>D('M-1.100.2Q-1.200-1.220 0-1.220T1.100.2Q.9-.35.25-.8Q-.5-.4-1.100.2z',c,e),curls:()=>[-.62,-.2,.22,.64].map((x,i)=>O(x,-.8+(i%3?-.08:.1),.31,c,.31)).join(''),bun:()=>cap(c,e),pigtails:()=>D('M-1.070 0Q-1.160-1.200 0-1.200T1.070 0Q.75-.45 0-.85Q-.75-.45-1.070 0z',c,e),braids:()=>D('M-1.090.3Q-1.180-1.200 0-1.200T1.090.3Q.85-.4 0-.88Q-.85-.4-1.090.3z',c,e),fringe:()=>D('M-1.120.25Q-1.200-1.220 0-1.220T1.120.25L.95-.33Q0-.22-.95-.33z',c,e),mohawk:()=>D('M-1.020-.1Q-1.050-1.080 0-1.080T1.020-.1Q.8-.72 0-.78T-1.020-.1z',c,'opacity=".35"')+D('M-.34-.72Q-.75-1.350-.3-1.750L-.08-1.450.12-1.850.28-1.480.6-1.650Q.6-1.100.36-.72Q0-.86-.34-.72z',c,e),headscarf:()=>D('M-1.180 0A1.180 1.200 0 1 1 1.180 0Q1.150 1.200 0 1.200T-1.180 0zM-.84.05Q-.82.86 0 .86T.84.05Q.82-.7 0-.7T-.84.05z',c,'fill-rule="evenodd" '+e)}[h]||(()=>''))();

// With a hat on, the hair still shows below the brim (y=-.6 in head units). bk: behind the body, ft: over the face
const mr=(d,c,e)=>D(d,c,e)+`<g transform="scale(-1 1)">${D(d,c,e)}</g>`,
hatB=(h,c,e)=>({long:()=>D('M-1.060-.62Q-1.260-.3-1.230.1V1.050Q-.7 1.350 0 1.300T1.230 1.050V.1Q1.260-.3 1.060-.62z',c,e),fringe:()=>D('M-1.060-.62Q-1.230-.3-1.190.1L-1.220.75Q-.7.95 0 .95T1.220.75L1.190.1Q1.230-.3 1.060-.62z',c,e),
 curls:()=>[[-1.020,-.3,.33],[-1.130,.08,.36],[-1.020,.46,.34]].flatMap(([x,y,r])=>[O(x,y,r,c,r,e),O(-x,y,r,c,r,e)]).join(''),bun:()=>mr('M-1.040-.62Q-1.200-.2-1.080.3Q-.98.46-.86.2V-.62z',c,e)}[h]||(()=>['pigtails','braids','headscarf'].includes(h)?back(h,c,e):''))(),
hatF=(h,c,e)=>({short:()=>mr('M-1.080-.6Q-1.170-.2-1.060.2Q-.94.1-.9-.16Q-.8-.36-.46-.48L-.4-.82Q-.8-.8-1.080-.6z',c,e),long:()=>mr('M-1.100.24Q-1.180-.3-1.060-.62Q-.6-.86-.05-.88Q-.8-.4-1.100.24z',c,e),
 curls:()=>[[-.96,-.4,.2],[-.7,-.5,.21],[-.4,-.6,.2],[-.13,-.66,.17]].flatMap(([x,y,r])=>[O(x,y,r,c),O(-x,y,r,c)]).join(''),bun:()=>mr('M-1.070.04Q-1.140-.3-1.040-.62Q-.7-.84-.3-.86Q-.86-.44-1.070.04z',c,e),
 pigtails:()=>mr('M-1.070.04Q-1.140-.3-1.040-.62Q-.6-.86 0-.88Q-.74-.46-1.070.04z',c,e),braids:()=>mr('M-1.090.32Q-1.160-.3-1.050-.62Q-.6-.86 0-.88Q-.8-.38-1.090.32z',c,e),
 fringe:()=>D('M-1.120.28Q-1.200-.3-1.050-.62Q0-1.080 1.050-.62Q1.200-.3 1.120.28L.94-.3Q0-.18-.94-.3z',c,e),mohawk:()=>mr('M-1.020-.06Q-1.050-.4-1-.62Q-.9-.72-.76-.76Q-.94-.4-1.020-.06z',c,'opacity=".35"')}[h]||(()=>h=='headscarf'?front(h,c,e):''))();

function person(o){
 const q=BD[o.b];let{r,y:ry,k,s:sw,b:bh,l:leg,one}=q,hair=o.hc;const kid=o.g=='child',old=o.g=='elder';
 if(kid){bh*=.68;leg*=.6;sw*=.82;r*=.9;ry*=.9}if(old)hair='#dfdce8';
 const ink=o.f=='ink'||o.f=='hand',pl=o.f=='hand',cl=x=>o.f=='clay'&&x?`<g filter="url(#pla)">${x}</g>`:x;
 const e=ink?`stroke="${INK}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"`:'',eu=ink?`stroke="${INK}" stroke-width="${(2.4/r).toFixed(3)}" stroke-linejoin="round"`:'';
 const limb=(d,w,c)=>(ink?D(d,'none',`stroke="${INK}" stroke-width="${w+4.6}" stroke-linecap="round" stroke-linejoin="round"`):'')+D(d,'none',`stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`);
 const W=o.w,c=o.c,sk=o.s,hip=-leg,sh=-(leg+bh),cy=one?sh-ry*.1:sh-ry*.84,u=x=>x?`<g transform="translate(0 ${cy})scale(${r} ${ry})">${x}</g>`:'';
 const fl={tshirt:[.96,0],hoodie:[1.080,.05],dress:[1.600,.45],coat:[1.320,.5],adventure:[1.180,.25],jumper:[1.040,.06]}[W],wb=(one?sw*(1+(fl[0]-1)*.35):sw*fl[0]),bot=hip+leg*fl[1],p=o.p||'still',walk=p=='walk';
 // legs
 const lc=W=='dress'?sk:'#33406b',lx=sw*.46,lw=Math.max(5.5,sw*.48),shoe=(x,y)=>D(`M${x-lw*.6} ${y}q0-5.500 ${lw*.6}-5.500 ${lw*.95} .5 ${lw*1.050} 5.500z`,W=='adventure'?'#8a4f2c':'#fff',e);
 let g=cl(limb(`M${-lx} ${hip-3}L${-lx-(walk?5:0)} -4`,lw,lc)+limb(`M${lx} ${hip-3}L${lx+(walk?5:0)} ${walk?-7:-4}`,lw,dk(lc,.12))+shoe(-lx-(walk?5:0),0)+shoe(lx+(walk?5:0),walk?-3:0));
 // cape and back hair
 const cape=W=='adventure'&&!XT().CAPE[o.cp]?D(`M${-sw*.8} ${sh+2}Q${-sw*1.900} ${hip-4} ${-sw*1.700} ${hip+leg*.4}Q0 ${hip+leg*.6} ${sw*1.700} ${hip+leg*.4}Q${sw*1.900} ${hip-4} ${sw*.8} ${sh+2}z`,c=='#f39b1d'?'#1c7ed6':'#f7b928',e):'';
 const cov=XT().COVER.has(o.t),xc=XT().CAPE[o.cp],ny0=one?cy+ry*.86:sh;
 g=(xc?cl(xc.b(ny0,sw,tall(o))):'')+cl(cape)+cl(u((cov?hatB:back)(o.h,hair,eu)))+g;
 // arms
 const aw=Math.max(5.5,sw*.44),ax=sw*.86,ay=sh+(one?bh*.42:7),hx1=Math.max(sw+9,r+6),pos={still:[[sw+6,hip-2],[sw+6,hip-2]],wave:[[sw+6,hip-2],[hx1,sh-12]],cheer:[[hx1,sh-14],[hx1,sh-14]],walk:[[sw+8,hip-6],[sw+3,hip-1]]}[p];
 const ac=dk(c,.1),arm=(i)=>{const z=i?1:-1,[x,y]=pos[i],X=x*z,A=ax*z,mxx=(Math.max(x,ax)+3)*z,my=(ay+y)/2,d=`M${A} ${ay}Q${mxx} ${my} ${X} ${y}`,hf=`M${A} ${ay}Q${(A+mxx)/2} ${(ay+my)/2} ${(A+2*mxx+X)/4} ${(ay+2*my+y)/4}`;
  return (W=='tshirt'||W=='dress'?limb(d,aw*.86,sk)+limb(hf,aw*1.150,ac):limb(d,aw*1.080,ac))+O(X,y,aw*.62,sk,aw*.62,e)};
 g+=cl(arm(0)+arm(1));
 // torso
 const top=one?cy:sh,body=one?`M${-sw} ${cy}L${-wb} ${bot-8}Q${-wb} ${bot+2} 0 ${bot+2}T${wb} ${bot-8}L${sw} ${cy}z`:`M${-sw*.55} ${sh}Q${-sw} ${sh} ${-sw} ${sh+9}L${-wb} ${bot-3}Q${-wb} ${bot+1} ${-wb+4} ${bot+1}Q0 ${bot+4} ${wb-4} ${bot+1}Q${wb} ${bot+1} ${wb} ${bot-3}L${sw} ${sh+9}Q${sw} ${sh} ${sw*.55} ${sh}z`;
 const line=(d,cc,w=2)=>D(d,'none',`stroke="${cc}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`),ny=one?cy+ry*.86:sh,m=ny+(hip-ny)*.55;
 let dt='';
 if(W=='tshirt')dt=(one?'':D(`M${-sw*.45} ${sh-1}Q0 ${sh+9} ${sw*.45} ${sh-1}z`,sk))+D(`M${-sw*.97} ${m-3}Q0 ${m} ${sw*.97} ${m-3}V${m+3}Q0 ${m+6} ${-sw*.97} ${m+3}z`,lt(c,.6));
 if(W=='hoodie')dt=D(`M${-sw*.95} ${ny+1}Q0 ${ny+15} ${sw*.95} ${ny+1}Q0 ${ny-5} ${-sw*.95} ${ny+1}z`,dk(c,.22),e)+(one?'':line(`M-4 ${ny+7}v7M4 ${ny+7}v6`,'#fff',1.800))+(one?'':D(`M${-sw*.5} ${hip-3}l3-${bh*.24}h${sw-6}l3 ${bh*.24}z`,dk(c,.14)));
 if(W=='dress')dt=D(`M${-sw*1.080} ${m}Q0 ${m+4} ${sw*1.080} ${m}l1.500 5Q0 ${m+9} ${-sw*1.080-1.5} ${m+5}z`,lt(c,.6))+line(`M${-wb+3} ${bot-4}Q0 ${bot} ${wb-3} ${bot-4}`,lt(c,.6),2.400);
 if(W=='coat')dt=line(`M0 ${ny+10}V${bot+1}`,dk(c,.35))+[0,1,2].filter(i=>ny+16+i*Math.max(5.5,bh*.17)<bot-2).map(i=>O(4.500,ny+16+i*Math.max(5.5,bh*.17),1.600,'#ffd34d')).join('')+D(`M${-sw*.9} ${ny}Q0 ${ny+12} ${sw*.9} ${ny}L${sw*.82} ${ny+6}Q0 ${ny+17} ${-sw*.82} ${ny+6}z`,lt(c,.62),e)+D(`M${-sw*.5} ${ny+8}l-1 13 7 1 0-12z`,lt(c,.62),e);
 if(W=='jumper'){const zy=m-2,zz=[...Array(9)].map((_,i)=>`${i?'L':'M'}${-sw*.98+i*sw*.245} ${zy+(i%2?4:0)}`).join('');dt=D(`M${-sw*.62} ${ny}Q0 ${ny+9} ${sw*.62} ${ny}V${ny+3}Q0 ${ny+12} ${-sw*.62} ${ny+3}z`,'#fff')+line(zz,'#fff',2.200)+line(`M0 ${m+7}v8M-3.5 ${m+9}l7 4M3.5 ${m+9}l-7 4`,'#fff',1.600)+D(`M${-wb+2} ${bot-3}Q0 ${bot+1} ${wb-2} ${bot-3}`,'none',`stroke="${dk(c,.25)}" stroke-width="3" stroke-linecap="round"`)}
 if(W=='adventure')dt=D(`M${-sw*.6} ${ny-1}L0 ${ny+11}L${sw*.6} ${ny-1}L0 ${ny+4}z`,'#fff')+D(`M${-sw*1.040} ${m+2}Q0 ${m+6} ${sw*1.040} ${m+2}v5Q0 ${m+12} ${-sw*1.040} ${m+7}z`,'#7a4526',e)+D(`M-3.500 ${m+3}h7v7h-7z`,'#ffd34d',e);
 const neck=one?'':D(`M${-r*.3} ${sh-6}h${r*.6}v8h${-r*.6}z`,dk(sk,.12));
 g+=cl(neck+D(body,c,e))+dt+(xc?cl(xc.f(ny0,sw)):'');
 // head
 const K=(a)=>a*k,hp=`M0 ${cy-ry}C${K(r)} ${cy-ry} ${r} ${cy-K(ry)} ${r} ${cy}S${K(r)} ${cy+ry} 0 ${cy+ry}S${-r} ${cy+K(ry)} ${-r} ${cy}S${-K(r)} ${cy-ry} 0 ${cy-ry}z`;
 g+=cl((o.h=='headscarf'?'':O(-r,cy+ry*.12,r*.17,dk(sk,.06),r*.2,e)+O(r,cy+ry*.12,r*.17,dk(sk,.06),r*.2,e))+D(hp,sk,e));
 if(o.a=='beard')g+=cl(u(D('M-1.010.1Q-1 1.180 0 1.180T1.010.1Q.8.45.42.42Q0 .3-.42.42Q-.8.45-1.010.1z',old?hair:mx(hair,'#2b1d1a',.12),eu)));
 // face
 const z=r/20,X=r*.4,Y=cy+ry*.1,mo=o.m||'normal',arc=(x,up)=>line(`M${x-4.500*z} ${Y+(up?1.5:-1)*z}Q${x} ${Y+(up?-5.5:5)*z} ${x+4.500*z} ${Y+(up?1.5:-1)*z}`,INK,2.500*z),big=mo=='surprised'?1.180:1;
 g+=[-1,1].map(i=>{const x=X*i;if(mo=='happy'||(o.e=='smile'&&!['asleep','surprised'].includes(mo)))return arc(x,1);if(mo=='asleep')return arc(x,0);
  return({dot:()=>O(x,Y,2.500*z*big,INK,3*z*big),smile:()=>O(x,Y,2.500*z*big,INK,3*z*big),shiny:()=>pl?O(x,Y,2.800*z*big,INK,3.800*z*big):O(x,Y,3.800*z*big,INK,5.600*z*big)+O(x+1.300*z,Y-2.200*z,1.300*z,'#fff',1.600*z),white:()=>O(x,Y-z,6.600*z*big,'#fff',7.600*z*big,ink?e:'')+O(x+1.200*z,Y,3.200*z,INK,4*z)+(pl?'':O(x+2.200*z,Y-1.500*z,1.100*z,'#fff')),sparkle:()=>O(x,Y,5.400*z*big,INK,7.600*z*big)+O(x,Y+2.800*z,3.800*z,mx(c,'#4ab8ff',.45),3.900*z)+(o.f=='hand'?'':O(x+1.800*z,Y-3*z,1.900*z,'#fff',2.300*z))+(pl?'':O(x-2*z,Y+3*z,1*z,'#fff'))+line(`M${x-5.500*z} ${Y-5*z}Q${x} ${Y-10*z} ${x+5.500*z} ${Y-5*z}`,INK,1.600*z)}[o.e])()}).join('');
 if(mo=='sad'||mo=='angry'){const t=mo=='sad'?-1:1;g+=[-1,1].map(i=>line(`M${i*(X-4.500*z)} ${Y-(10.500-3*t)*z}L${i*(X+4.500*z)} ${Y-(10.500+1.500*t)*z}`,INK,2.300*z)).join('')}
 const MY=cy+ry*.56,wc=o.a=='beard'?'#fff':'#7d2f45';
 g+=O(0,cy+ry*.32,2.200*z,dk(sk,.2),1.700*z)+(o.a=='beard'||pl?'':[-1,1].map(i=>O(i*r*.66,cy+ry*.42,3.600*z,'#ff5f78',2.300*z,'opacity=".42"')).join(''));
 g+=mo=='happy'?D(`M${-5.500*z} ${MY-2*z}Q0 ${MY-.5*z} ${5.500*z} ${MY-2*z}Q${5*z} ${MY+6*z} 0 ${MY+6*z}T${-5.500*z} ${MY-2*z}z`,'#7d2f45')+O(0,MY+3.800*z,2.800*z,'#ff8a97',1.700*z):mo=='surprised'?O(0,MY+1.500*z,2.600*z,wc,3.500*z):mo=='asleep'?O(0,MY+z,1.700*z,wc,1.500*z):line(mo=='sad'?`M${-4*z} ${MY+3*z}Q0 ${MY-2*z} ${4*z} ${MY+3*z}`:mo=='angry'?`M${-3.500*z} ${MY+z}H${3.500*z}`:`M${-4*z} ${MY-z}Q0 ${MY+4*z} ${4*z} ${MY-z}`,wc,2*z);
 g+=cl(u((cov?hatF:front)(o.h,hair,eu)));
 if(o.a=='glasses'||old)g+=`<g fill="#ffffff40" stroke="${INK}" stroke-width="${1.900*z}"><circle cx="${-X*1.040}" cy="${Y}" r="${7.300*z}"/><circle cx="${X*1.040}" cy="${Y}" r="${7.300*z}"/><path d="M${-X*1.040+7.300*z} ${Y-z}H${X*1.040-7.300*z}"/></g>`;
 if(o.a=='headphones')g+=cl(line(`M${-r*1.080} ${cy}C${-r*1.100} ${cy-ry*1.680} ${r*1.100} ${cy-ry*1.680} ${r*1.080} ${cy}`,INK,3.200*z)+[-1,1].map(i=>O(i*r*1.080,cy+ry*.1,4.500*z,'#ff5f78',6.500*z,e)).join(''));
 // hat: on top of the head, over the hair
 const ht=o.t,hy=cy-ry*.82;
 if(ht=='santa')g+=cl(D(`M${-r*.98} ${hy}Q${-r*.7} ${hy-ry*1.05} ${r*.15} ${hy-ry*1.02}Q${r*.95} ${hy-ry*.95} ${r*1.15} ${hy-ry*.25}Q${r*.6} ${hy-ry*.55} ${r*.55} ${hy}z`,'#d8343a',e)+O(r*1.15,hy-ry*.25,r*.2,'#fff',r*.2,e)+D(`M${-r*1.08} ${hy}Q0 ${hy-ry*.32} ${r*1.08} ${hy}Q${r*1.1} ${hy+ry*.26} ${r*.9} ${hy+ry*.24}Q0 ${hy+ry*.02} ${-r*.9} ${hy+ry*.24}Q${-r*1.1} ${hy+ry*.26} ${-r*1.08} ${hy}z`,'#fff',e));
 if(ht=='elf')g+=cl(D(`M${-r*.96} ${hy+ry*.06}Q${-r*.72} ${hy-ry*1.02} ${r*.26} ${hy-ry*1.34}Q${r*1.22} ${hy-ry*1.52} ${r*1.36} ${hy-ry*.72}Q${r*.92} ${hy-ry*1.040} ${r*.58} ${hy-ry*.8}Q${r*.86} ${hy-ry*.42} ${r*.96} ${hy+ry*.06}Q0 ${hy-ry*.2} ${-r*.96} ${hy+ry*.06}z`,'#2f9a52',e)+D(`M${r*.02} ${hy-ry*.94}Q${r*.5} ${hy-ry*1.240} ${r*1.020} ${hy-ry*1.050}Q${r*.76} ${hy-ry*.96} ${r*.58} ${hy-ry*.8}Q${r*.68} ${hy-ry*.64} ${r*.74} ${hy-ry*.5}Q${r*.36} ${hy-ry*.62} ${r*.02} ${hy-ry*.94}z`,'#23793f')+D(`M${-r*1.040} ${hy+ry*.03}Q0 ${hy-ry*.3} ${r*1.040} ${hy+ry*.03}L${r*.9} ${hy+ry*.26}L${r*.62} ${hy+ry*.06}L${r*.36} ${hy+ry*.17}L${r*.12} ${hy-ry*.02}L0 ${hy+ry*.13}L${-r*.12} ${hy-ry*.02}L${-r*.36} ${hy+ry*.17}L${-r*.62} ${hy+ry*.06}L${-r*.9} ${hy+ry*.26}z`,'#d8343a',e)+O(r*1.36,hy-ry*.62,r*.17,'#ffd34d',r*.17,e)+O(r*1.31,hy-ry*.67,r*.05,'#fff8d8')+D(`M${r*1.28} ${hy-ry*.57}h${r*.16}`,'none',`stroke="#a8740a" stroke-width="${r*.045}"`));
 if(ht=='crown')g+=cl(D(`M${-r*.66} ${hy+ry*.08}L${-r*.72} ${hy-ry*.42}L${-r*.36} ${hy-ry*.16}L0 ${hy-ry*.56}L${r*.36} ${hy-ry*.16}L${r*.72} ${hy-ry*.42}L${r*.66} ${hy+ry*.08}Q0 ${hy-ry*.06} ${-r*.66} ${hy+ry*.08}z`,'#ffc629',e)+O(0,hy-ry*.06,r*.09,'#e2476f')+O(-r*.4,hy,r*.07,'#4fc0ad')+O(r*.4,hy,r*.07,'#4fc0ad')+O(0,hy-ry*.56,r*.07,'#fff3c4'));
 if(ht=='wizard')g+=cl(D(`M${-r*.78} ${hy}Q${-r*.1} ${hy-ry*.9} ${r*.05} ${hy-ry*1.75}Q${r*.2} ${hy-ry*1.4} ${r*.42} ${hy-ry*1.48}Q${r*.4} ${hy-ry*.7} ${r*.78} ${hy}z`,'#5b4fc8',e)+O(0,hy+ry*.04,r*1.32,'#4a3fae',ry*.2,e)+[[-.25,-.5,.13],[.2,-.95,.1],[.1,-.25,.08]].map(([a,b,s])=>D(`M${r*a} ${hy+ry*b-r*s}l${r*s*.3} ${r*s*.7} ${r*s*.7} ${r*s*.3} ${-r*s*.7} ${r*s*.3} ${-r*s*.3} ${r*s*.7} ${-r*s*.3} ${-r*s*.7} ${-r*s*.7} ${-r*s*.3} ${r*s*.7} ${-r*s*.3}z`,'#ffd34d')).join(''));
 if(XT().HAT[ht])g+=cl(XT().HAT[ht](cy,r,ry,e));
 if(old)g+=line(`M${sw+7} ${hip-5}V0M${sw+3} ${hip-5}q5-5 8 1`,'#8a4f2c',3);
 if(mo=='asleep')g+=`<text x="${r*.92}" y="${cy-ry*.95}" font-family="Figtree,sans-serif" font-weight="800" font-size="13" fill="${INK}">z</text>`;
 return(xc?.l?xc.l(ny0,sw,tall(o)):'')+(o.f=='sticker'?'':O(0,1,sw+9,'#1d1a3826',4))+(o.f=='sticker'?`<g filter="url(#peg)">${g}</g>`:o.f=='hand'?`<g filter="url(#hnw)">${g.replaceAll(INK,HINK)}</g>`:g)}


const AG={child:_t('Child'),adult:_t('Adult'),elder:_t('Elderly')},FUR=['#f6d2b3','#e0a878','#a86b42','#6b4028','#8d8a99','#f7f3ea',...SK.slice(5)];
// The 8 ready-made characters: body, eyes, hair, hair colour, skin, clothes, colour, accessory
const PRE=[['bighead','shiny','short',1,1,'adventure',0,'none'],['compact','white','bald',0,4,'hoodie',1,'beard'],['balanced','shiny','mohawk',5,0,'coat',2,'glasses'],['lanky','shiny','short',0,3,'tshirt',3,'headphones'],
['bighead','sparkle','long',2,0,'adventure',4,'none'],['balanced','shiny','headscarf',6,2,'coat',5,'none'],['compact','white','braids',0,3,'dress',1,'none'],['bean','shiny','bun',3,1,'tshirt',2,'glasses'],
['bean','dot','curls',1,2,'hoodie',0,'none'],['lanky','sparkle','pigtails',3,1,'dress',4,'none'],['compact','shiny','fringe',4,3,'tshirt',5,'headphones'],['bighead','white','short',2,4,'coat',3,'beard'],
['balanced','dot','long',5,0,'hoodie',2,'glasses'],['bean','sparkle','bald',0,2,'adventure',6,'none'],['lanky','shiny','bun',6,1,'coat',0,'none'],['bighead','dot','braids',1,3,'tshirt',1,'headphones']].map(x=>({o:{b:x[0],e:x[1],h:x[2],hc:x[3],s:x[4],w:x[5],c:x[6],a:x[7],g:'adult'}}));
const pick=(t,k,d)=>Object.hasOwn(t,k)?k:d,col=(l,v)=>/^#[0-9a-f]{6}$/i.test(v)?v:l[v]||l[0];
// Saved look -> data ready to draw
const own=(t,v)=>v==null||v<0?'':col(t,v);
const ready=(l,f,x={})=>l.sk&&window.Skins?.SK[l.sk]?{sk:l.sk,v:l.v|0,so:l.so||{},f,...x}:l.pet?{pet:Pets.ok(l.pet),s:own(FUR,l.s),c:own(CC,l.c),pa:l.pa||'',f,...x}:{b:pick(BD,l.b,'compact'),e:pick(EY,l.e,'shiny'),h:pick(HS,l.h,'short'),w:pick(WE,l.w,'tshirt'),a:pick(AC,l.a,'none'),t:pick(HT,l.t,'none'),cp:XT().CAPE[l.cp]?l.cp:'',g:pick(AG,l.g,'adult'),hc:col(HC,l.hc),s:col(SK,l.s),c:col(CC,l.c),f,...x};
// The finish of any drawing: outline, clay, sticker or ink (hand-drawn, in brown ink).
const HINK='#3b2a22',fin=(g,f)=>{if(f=='hand')return`<g filter="url(#hnw)"><g filter="url(#thn)">${g.replaceAll(INK,HINK)}</g></g>`;const q={ink:'tin',sticker:'peg',clay:'pla'}[f];return q?`<g filter="url(#${q})">${g}</g>`:g};
function petG({pet,s,c,f,pa,ns}){const L=z=>{const x=Pets.layer(pet,s,pa,z);return x?`<g transform="scale(1.25)">${x}</g>`:''};return(ns||f=='sticker'?'':Pets.shade(pet))+L('b')+fin(`<g transform="scale(1.25)">${Pets.draw(pet,s,c,f,pa)}</g>`,f)+L('f')}
// A skin from the shop: a closed drawing (Skins) that only takes the finish. Pet skins are drawn at pet size
const skP=o=>Skins.SK[o.sk]?.k=='pet';
function skinG({sk,v,so,f,ns}){const p=skP({sk}),w=x=>x&&`<g transform="scale(${p?1.25:1.06})">${x}</g>`;return(ns||f=='sticker'?'':w(Skins.shade(sk)))+w(Skins.layer(sk,'b'))+fin(w(Skins.draw(sk,v,so)),f)+w(Skins.layer(sk,'f'))}
// The shadow on the ground, apart: on the map it stays still while a pet or a skin waddles (ns: drawn without it)
const shd=o=>o.f=='sticker'?'':o.sk?`<g transform="scale(${skP(o)?1.25:1.06})">${Skins.shade(o.sk)}</g>`:o.pet?Pets.shade(o.pet):'';
const raw=o=>o.sk?skinG(o):o.pet?petG(o):person(o);
const tall=o=>{if(o.sk)return skP(o)?88:118;if(o.pet)return 88;const q=BD[o.b];return Math.round(Math.max(q.l+q.b+q.y*(q.one?1.9:2.6)+(q.one?2:6),q.l+q.b+q.y*((q.one?.1:.84)+({wizard:2.600,elf:2.280,beanie:1.980,santa:1.900}[o.t]||0))+4))};
// On the map the filtered finishes are rendered once to an image: walking then costs no battery
const memo=new Map;let n=0;
// src: the drawing; box: [x,y,w,h] around it; fb: what to show until the image is ready
function ras(src,box,fb){const k=src;let m=memo.get(k);const[X,Y,W,H]=box,tag=u=>`<image href="${u}" x="${X}" y="${Y}" width="${W}" height="${H}"/>`;
 if(!m){if(memo.size>300)memo.clear();m={i:'px'+n++,u:''};memo.set(k,m);const w=Math.round(W*4),h=Math.round(H*4),im=new Image;
  im.onload=()=>{try{const cv=document.createElement('canvas');cv.width=w;cv.height=h;cv.getContext('2d').drawImage(im,0,0,w,h);m.u=tag(cv.toDataURL());document.querySelectorAll('.'+m.i).forEach(e=>e.innerHTML=m.u)}catch{}};
  im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${w*4}" height="${h*4}" viewBox="${box.join(' ')}"><defs>${DEFS}${Object.values(GR).join('')}</defs>${src}</svg>`)}
 return`<g class="${m.i}">${m.u||fb}</g>`}

const boxOf=o=>{const t=tall(o)+4;return[-56,-t,112,t+12]};
const g=(o,map)=>map&&(['clay','sticker','hand'].includes(o.f)||(o.pet||o.sk)&&o.f=='ink')?ras(raw(o),boxOf(o),raw({...o,f:'flat'})):raw(o);
// The same finishes for other drawings (bosses): f is a key of FI
const finish=(src,f,box,map)=>map&&['clay','sticker','hand'].includes(f)?ras(fin(src,f),box,src):fin(src,f);
const svg=(o,wide)=>{if(o.pet||o.sk&&skP(o)){const b=wide=='fit'&&Pets.FB[o.sk||o.pet],[x,y,w,h]=b?[b[0]*1.250-4,b[1]*1.250-4,b[2]*1.250+8,b[3]*1.250+11]:wide?[-58,-112,120,121]:[-50,-91,110,100];return`<svg viewBox="${x} ${y} ${w} ${h}"${wide=='fit'?' overflow="visible"':''} aria-hidden="true">${g(o)}</svg>`}const f=wide=='fit'&&o.sk,t=f?Math.round(Skins.SK[o.sk].top*1.06)+4:tall(o),w=f?t+9:wide===true?106:92;return`<svg viewBox="${-w/2} ${-t} ${w} ${t+9}"${f?' overflow="visible"':''} aria-hidden="true">${g(o)}</svg>`};
const random=()=>{const r=t=>{const k=Object.keys(t);return k[Math.random()*k.length|0]};return{b:r(BD),e:r(EY),h:r(HS),hc:+r(HC),s:Math.random()<.7?Math.random()*5|0:+r(SK),w:r((({jumper,...w})=>w)(WE)),c:+r(CC),a:r(AC),g:'adult'}};
// Centre and radius of the head, to crop the face in avatars
const head=o=>{if(o.sk){const h=Skins.SK[o.sk].head,k=skP(o)?1.25:1.06;return{x:h[0]*k,y:h[1]*k,r:h[2]*k}}if(o.pet)return{x:-9,y:-41,r:19};const q=BD[o.b],t=-(q.l+q.b);return{x:0,y:t-q.y*(q.one?.1:.84),r:q.r}};
return{def,HT,finish,BD,FI,EY,HS,WE,AC,AG,SK,SN,HC,CC,FUR,PRE,ready,g,svg,shd,random,head,tall}})();
