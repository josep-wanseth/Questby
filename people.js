// SideQuest people: draws people and pets from pieces that can be combined.
// A saved look is{b,e,h,hc,s,w,c,a,g} or {pet,s,c}; colours are indices or a #hex.
window.People=(()=>{
const INK='#2c1f3d',DEFS=`<filter id="peg" color-interpolation-filters="sRGB" x="-20%" y="-20%" width="140%" height="140%"><feMorphology in="SourceAlpha" operator="dilate" radius="3" result="d"/><feFlood flood-color="#fff"/><feComposite in2="d" operator="in" result="w"/><feOffset in="d" dx="2" dy="3" result="s"/><feFlood flood-color="#1d1a38" flood-opacity=".28"/><feComposite in2="s" operator="in" result="sh"/><feMerge><feMergeNode in="sh"/><feMergeNode in="w"/><feMergeNode in="SourceGraphic"/></feMerge></filter><filter id="pla" color-interpolation-filters="sRGB" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur in="SourceAlpha" stdDeviation="2.2" result="b"/><feOffset in="b" dx="-2.6" dy="-3.4" result="o1"/><feComposite in="SourceAlpha" in2="o1" operator="out" result="e1"/><feFlood flood-color="#2a1250" flood-opacity=".42"/><feComposite in2="e1" operator="in" result="dk"/><feOffset in="b" dx="2" dy="2.600" result="o2"/><feComposite in="SourceAlpha" in2="o2" operator="out" result="e2"/><feFlood flood-color="#fff" flood-opacity=".42"/><feComposite in2="e2" operator="in" result="lt"/><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="dk"/><feMergeNode in="lt"/></feMerge></filter><filter id="tin" x="-20%" y="-20%" width="140%" height="140%"><feMorphology in="SourceAlpha" operator="dilate" radius="1.9" result="d"/><feFlood flood-color="#2c1f3d"/><feComposite in2="d" operator="in" result="w"/><feMerge><feMergeNode in="w"/><feMergeNode in="SourceGraphic"/></feMerge></filter>`;
document.body.insertAdjacentHTML('afterbegin',`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${DEFS}</defs></svg>`);
const hx=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)),mx=(a,b,t)=>{const x=hx(a),y=hx(b);return'#'+x.map((v,i)=>Math.round(v+(y[i]-v)*t).toString(16).padStart(2,'0')).join('')};
const dk=(c,t=.2)=>mx(c,'#1a1040',t),lt=(c,t=.4)=>mx(c,'#ffffff',t);
const D=(d,f,e='')=>`<path d="${d}" fill="${f}" ${e}/>`,O=(x,y,r,f,ry=r,e='')=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${ry}" fill="${f}" ${e}/>`;
// The first 5 are natural and the rest are fantasy. Always add at the end: they are saved by position
const SK=['#ffdcc2','#f0bd92','#cf9060','#99613a','#63402c','#86c96b','#4fc0ad','#6db1ee','#a98ae0','#f08fb6','#f0954a','#ffd75e','#e2604f','#a7acba'],SN=['Very light','Light','Medium','Tan','Dark','Green','Turquoise','Blue','Purple','Pink','Orange','Yellow','Red','Grey'],HC=['#2b1d1a','#6b3f25','#c0642a','#f2c14b','#e8e6f0','#e2497a','#2fa6a0'],CC=['#e8482f','#f39b1d','#2fa866','#1c7ed6','#7a55d6','#e2497a','#27304f'];

// Sizes: head (width, height, squareness), shoulders, torso, legs
const BD={
 bighead:{n:'Big head',d:'The head is over half the body. Expressions read even when tiny, but clothes show less.',r:29,y:27,k:.6,s:14,b:22,l:10},
 compact:{n:'Compact',d:'Short and sturdy, with an almost square head. Easy to read, and clothes stand out.',r:20,y:20,k:.76,s:18,b:30,l:15},
 balanced:{n:'Balanced',d:'Classic cartoon proportions. Allows more poses; the face is a bit small.',r:17,y:18,k:.56,s:15,b:33,l:27},
 lanky:{n:'Lanky',d:'Long legs and a small head. Elegant, though expressions get lost on the map.',r:13.5,y:15,k:.56,s:11.5,b:37,l:40},
 bean:{n:'Jelly',d:'Head and body in one piece. The simplest to animate and the least human.',r:23,y:23,k:.6,s:23,b:34,l:9,one:1}};
const FI={flat:['Plain','Flat colours with no outline. Clean and modern, like Duolingo.'],ink:['Outlined','A dark line around it. Stands out on any background and looks like a comic.'],clay:['Clay','Soft light and shade, with volume. The showiest; a bit heavier on phones.'],sticker:['Sticker','White border and shadow. Stands apart from the map very well.'],pixel:['Pixel','Classic console. Lots of personality, but fine details get lost.']};
const EY={shiny:['Shiny oval','Simple and lively. Works at any size.'],dot:['Dot','The bare minimum. Calm and sweet.'],white:['Bulging','With white around them: you can see where they look.'],sparkle:['Sparkling','Big and colourful. Very expressive, anime style.'],smile:['Smiling','Always happy. Leaves less room to look sad or angry.']};
const HS={short:'Short',long:'Long',curls:'Curls',bun:'Bun',fringe:'Fringe',pigtails:'Pigtails',braids:'Braids',mohawk:'Mohawk',headscarf:'Headscarf',bald:'Bald'};
const WE={tshirt:['T-shirt','Everyday wear. The basis for everyone.'],hoodie:['Hoodie','Hood, strings and pocket.'],dress:['Dress','Flared skirt and belt.'],coat:['Coat','Long, with buttons and a scarf.'],adventure:['Adventure','Tunic, belt and cape. Fits the quests.']};
const AC={none:'None',glasses:'Glasses',beard:'Beard',headphones:'Headphones'};

const cap=(c,e)=>D('M-1.070 0Q-1.160-1.200 0-1.200T1.070 0Q.78-.72 0-.72T-1.070 0z',c,e);
const back=(h,c,e)=>({long:()=>D('M-1.200-.1Q-1.220-1.250 0-1.250T1.200-.1V1.050Q.7 1.350 0 1.300T-1.200 1.050z',c,e),curls:()=>[...Array(9)].map((_,i)=>{const a=Math.PI*(.88+i*.155);return O((Math.cos(a)*1.02).toFixed(2),(Math.sin(a)*1.02).toFixed(2),.42,c,.42,e)}).join(''),bun:()=>O(0,-1.35,.46,c,.46,e),fringe:()=>D('M-1.180-.1Q-1.200-1.230 0-1.230T1.180-.1L1.220.75Q.7.95 0 .95T-1.220.75z',c,e),pigtails:()=>[-1,1].map(s=>D(`M${s*.85}-.55Q${s*1.500}-1 ${s*1.480}-.1Q${s*1.500}.5 ${s*1.150}.65Q${s*1.200} 0 ${s*.85}-.2z`,c,e)+O(s*.98,-.42,.14,'#ff6f83',.14)).join(''),braids:()=>[-1,1].map(s=>[.35,.68,.98,1.240].map((y,i)=>O(s*(1.020+i*.04),y,.25-i*.02,c,.23,e)).join('')+O(s*1.160,1.440,.11,'#ffd34d',.11)).join(''),headscarf:()=>D('M-1.150-.1Q-1.250 1-1.250 1.350Q0 1.750 1.250 1.350Q1.250 1 1.150-.1z',c,e)}[h]||(()=>''))();
const front=(h,c,e)=>({short:()=>D('M-1.080.02Q-1.280-1.250-.05-1.250Q1.250-1.300 1.080.02Q.95-.45.55-.62Q-.1-.35-.62-.6Q-.95-.4-1.080.02z',c,e),long:()=>D('M-1.100.2Q-1.200-1.220 0-1.220T1.100.2Q.9-.35.25-.8Q-.5-.4-1.100.2z',c,e),curls:()=>[-.62,-.2,.22,.64].map((x,i)=>O(x,-.8+(i%3?-.08:.1),.31,c,.31)).join(''),bun:()=>cap(c,e),pigtails:()=>D('M-1.070 0Q-1.160-1.200 0-1.200T1.070 0Q.75-.45 0-.85Q-.75-.45-1.070 0z',c,e),braids:()=>D('M-1.090.3Q-1.180-1.200 0-1.200T1.090.3Q.85-.4 0-.88Q-.85-.4-1.090.3z',c,e),fringe:()=>D('M-1.120.25Q-1.200-1.220 0-1.220T1.120.25L.95-.33Q0-.22-.95-.33z',c,e),mohawk:()=>D('M-1.020-.1Q-1.050-1.080 0-1.080T1.020-.1Q.8-.72 0-.78T-1.020-.1z',c,'opacity=".35"')+D('M-.34-.72Q-.75-1.350-.3-1.750L-.08-1.450.12-1.850.28-1.480.6-1.650Q.6-1.100.36-.72Q0-.86-.34-.72z',c,e),headscarf:()=>D('M-1.180 0A1.180 1.200 0 1 1 1.180 0Q1.150 1.200 0 1.200T-1.180 0zM-.84.05Q-.82.86 0 .86T.84.05Q.82-.7 0-.7T-.84.05z',c,'fill-rule="evenodd" '+e)}[h]||(()=>''))();

function person(o){
 const q=BD[o.b];let{r,y:ry,k,s:sw,b:bh,l:leg,one}=q,hair=o.hc;const kid=o.g=='child',old=o.g=='elder';
 if(kid){bh*=.68;leg*=.6;sw*=.82;r*=.9;ry*=.9}if(old)hair='#dfdce8';
 const ink=o.f=='ink',cl=x=>o.f=='clay'&&x?`<g filter="url(#pla)">${x}</g>`:x;
 const e=ink?`stroke="${INK}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"`:'',eu=ink?`stroke="${INK}" stroke-width="${(2.4/r).toFixed(3)}" stroke-linejoin="round"`:'';
 const limb=(d,w,c)=>(ink?D(d,'none',`stroke="${INK}" stroke-width="${w+4.6}" stroke-linecap="round" stroke-linejoin="round"`):'')+D(d,'none',`stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`);
 const W=o.w,c=o.c,sk=o.s,hip=-leg,sh=-(leg+bh),cy=one?sh-ry*.1:sh-ry*.84,u=x=>x?`<g transform="translate(0 ${cy})scale(${r} ${ry})">${x}</g>`:'';
 const fl={tshirt:[.96,0],hoodie:[1.080,.05],dress:[1.600,.45],coat:[1.320,.5],adventure:[1.180,.25]}[W],wb=(one?sw*(1+(fl[0]-1)*.35):sw*fl[0]),bot=hip+leg*fl[1],p=o.p||'still',walk=p=='walk';
 // legs
 const lc=W=='dress'?sk:'#33406b',lx=sw*.46,lw=Math.max(5.5,sw*.48),shoe=(x,y)=>D(`M${x-lw*.6} ${y}q0-5.500 ${lw*.6}-5.500 ${lw*.95} .5 ${lw*1.050} 5.500z`,W=='adventure'?'#8a4f2c':'#fff',e);
 let g=cl(limb(`M${-lx} ${hip-3}L${-lx-(walk?5:0)} -4`,lw,lc)+limb(`M${lx} ${hip-3}L${lx+(walk?5:0)} ${walk?-7:-4}`,lw,dk(lc,.12))+shoe(-lx-(walk?5:0),0)+shoe(lx+(walk?5:0),walk?-3:0));
 // cape and back hair
 const cape=W=='adventure'?D(`M${-sw*.8} ${sh+2}Q${-sw*1.900} ${hip-4} ${-sw*1.700} ${hip+leg*.4}Q0 ${hip+leg*.6} ${sw*1.700} ${hip+leg*.4}Q${sw*1.900} ${hip-4} ${sw*.8} ${sh+2}z`,c=='#f39b1d'?'#1c7ed6':'#f7b928',e):'';
 g=cl(cape)+cl(u(back(o.h,hair,eu)))+g;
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
 if(W=='adventure')dt=D(`M${-sw*.6} ${ny-1}L0 ${ny+11}L${sw*.6} ${ny-1}L0 ${ny+4}z`,'#fff')+D(`M${-sw*1.040} ${m+2}Q0 ${m+6} ${sw*1.040} ${m+2}v5Q0 ${m+12} ${-sw*1.040} ${m+7}z`,'#7a4526',e)+D(`M-3.500 ${m+3}h7v7h-7z`,'#ffd34d',e);
 const neck=one?'':D(`M${-r*.3} ${sh-6}h${r*.6}v8h${-r*.6}z`,dk(sk,.12));
 g+=cl(neck+D(body,c,e))+dt;
 // head
 const K=(a)=>a*k,hp=`M0 ${cy-ry}C${K(r)} ${cy-ry} ${r} ${cy-K(ry)} ${r} ${cy}S${K(r)} ${cy+ry} 0 ${cy+ry}S${-r} ${cy+K(ry)} ${-r} ${cy}S${-K(r)} ${cy-ry} 0 ${cy-ry}z`;
 g+=cl((o.h=='headscarf'?'':O(-r,cy+ry*.12,r*.17,dk(sk,.06),r*.2,e)+O(r,cy+ry*.12,r*.17,dk(sk,.06),r*.2,e))+D(hp,sk,e));
 if(o.a=='beard')g+=cl(u(D('M-1.010.1Q-1 1.180 0 1.180T1.010.1Q.8.45.42.42Q0 .3-.42.42Q-.8.45-1.010.1z',old?hair:mx(hair,'#2b1d1a',.12),eu)));
 // face
 const z=r/20,X=r*.4,Y=cy+ry*.1,mo=o.m||'normal',arc=(x,up)=>line(`M${x-4.500*z} ${Y+(up?1.5:-1)*z}Q${x} ${Y+(up?-5.5:5)*z} ${x+4.500*z} ${Y+(up?1.5:-1)*z}`,INK,2.500*z),big=mo=='surprised'?1.180:1;
 g+=[-1,1].map(i=>{const x=X*i;if(mo=='happy'||(o.e=='smile'&&!['asleep','surprised'].includes(mo)))return arc(x,1);if(mo=='asleep')return arc(x,0);
  return({dot:()=>O(x,Y,2.500*z*big,INK,3*z*big),smile:()=>O(x,Y,2.500*z*big,INK,3*z*big),shiny:()=>O(x,Y,3.800*z*big,INK,5.600*z*big)+O(x+1.300*z,Y-2.200*z,1.300*z,'#fff',1.600*z),white:()=>O(x,Y-z,6.600*z*big,'#fff',7.600*z*big,ink?e:'')+O(x+1.200*z,Y,3.200*z,INK,4*z)+O(x+2.200*z,Y-1.500*z,1.100*z,'#fff'),sparkle:()=>O(x,Y,5.400*z*big,INK,7.600*z*big)+O(x,Y+2.800*z,3.800*z,mx(c,'#4ab8ff',.45),3.900*z)+O(x+1.800*z,Y-3*z,1.900*z,'#fff',2.300*z)+O(x-2*z,Y+3*z,1*z,'#fff')+line(`M${x-5.500*z} ${Y-5*z}Q${x} ${Y-10*z} ${x+5.500*z} ${Y-5*z}`,INK,1.600*z)}[o.e])()}).join('');
 if(mo=='sad'||mo=='angry'){const t=mo=='sad'?-1:1;g+=[-1,1].map(i=>line(`M${i*(X-4.500*z)} ${Y-(10.500-3*t)*z}L${i*(X+4.500*z)} ${Y-(10.500+1.500*t)*z}`,INK,2.300*z)).join('')}
 const MY=cy+ry*.56,wc=o.a=='beard'?'#fff':'#7d2f45';
 g+=O(0,cy+ry*.32,2.200*z,dk(sk,.2),1.700*z)+(o.a=='beard'?'':[-1,1].map(i=>O(i*r*.66,cy+ry*.42,3.600*z,'#ff5f78',2.300*z,'opacity=".42"')).join(''));
 g+=mo=='happy'?D(`M${-5.500*z} ${MY-2*z}Q0 ${MY-.5*z} ${5.500*z} ${MY-2*z}Q${5*z} ${MY+6*z} 0 ${MY+6*z}T${-5.500*z} ${MY-2*z}z`,'#7d2f45')+O(0,MY+3.800*z,2.800*z,'#ff8a97',1.700*z):mo=='surprised'?O(0,MY+1.500*z,2.600*z,wc,3.500*z):mo=='asleep'?O(0,MY+z,1.700*z,wc,1.500*z):line(mo=='sad'?`M${-4*z} ${MY+3*z}Q0 ${MY-2*z} ${4*z} ${MY+3*z}`:mo=='angry'?`M${-3.500*z} ${MY+z}H${3.500*z}`:`M${-4*z} ${MY-z}Q0 ${MY+4*z} ${4*z} ${MY-z}`,wc,2*z);
 g+=cl(u(front(o.h,hair,eu)));
 if(o.a=='glasses'||old)g+=`<g fill="#ffffff40" stroke="${INK}" stroke-width="${1.900*z}"><circle cx="${-X*1.040}" cy="${Y}" r="${7.300*z}"/><circle cx="${X*1.040}" cy="${Y}" r="${7.300*z}"/><path d="M${-X*1.040+7.300*z} ${Y-z}H${X*1.040-7.300*z}"/></g>`;
 if(o.a=='headphones')g+=cl(line(`M${-r*1.080} ${cy}C${-r*1.100} ${cy-ry*1.680} ${r*1.100} ${cy-ry*1.680} ${r*1.080} ${cy}`,INK,3.200*z)+[-1,1].map(i=>O(i*r*1.080,cy+ry*.1,4.500*z,'#ff5f78',6.500*z,e)).join(''));
 if(old)g+=line(`M${sw+7} ${hip-5}V0M${sw+3} ${hip-5}q5-5 8 1`,'#8a4f2c',3);
 if(mo=='asleep')g+=`<text x="${r*.92}" y="${cy-ry*.95}" font-family="Figtree,sans-serif" font-weight="800" font-size="13" fill="${INK}">z</text>`;
 return(o.f=='pixel'||o.f=='sticker'?'':O(0,1,sw+9,'#1d1a3826',4))+(o.f=='sticker'?`<g filter="url(#peg)">${g}</g>`:g)}


const AG={adult:'Adult',child:'Child',elder:'Elderly'},FUR=['#f6d2b3','#e0a878','#a86b42','#6b4028','#8d8a99','#f7f3ea',...SK.slice(5)];
// The 8 ready-made characters: body, eyes, hair, hair colour, skin, clothes, colour, accessory
const PRE=[['bighead','shiny','short',1,1,'adventure',0,'none'],['compact','white','bald',0,4,'hoodie',1,'beard'],['balanced','shiny','mohawk',5,0,'coat',2,'glasses'],['lanky','shiny','short',0,3,'tshirt',3,'headphones'],
['bighead','sparkle','long',2,0,'adventure',4,'none'],['balanced','shiny','headscarf',6,2,'coat',5,'none'],['compact','white','braids',0,3,'dress',1,'none'],['bean','shiny','bun',3,1,'tshirt',2,'glasses']].map(x=>({o:{b:x[0],e:x[1],h:x[2],hc:x[3],s:x[4],w:x[5],c:x[6],a:x[7],g:'adult'}}));
const pick=(t,k,d)=>Object.hasOwn(t,k)?k:d,col=(l,v)=>/^#[0-9a-f]{6}$/i.test(v)?v:l[v]||l[0];
// Saved look -> data ready to draw
const ready=(l,f,x={})=>l.pet?{pet:l.pet=='cat'?'cat':'dog',s:col(FUR,l.s),c:col(CC,l.c),f,...x}:{b:pick(BD,l.b,'compact'),e:pick(EY,l.e,'shiny'),h:pick(HS,l.h,'short'),w:pick(WE,l.w,'tshirt'),a:pick(AC,l.a,'none'),g:pick(AG,l.g,'adult'),hc:col(HC,l.hc),s:col(SK,l.s),c:col(CC,l.c),f,...x};
function petG({pet,s,c,f}){const d=pet=='dog',k=dk(s,.28),g=`<path d="M14-12q16-4 12-20" fill="none" stroke="${s}" stroke-width="6" stroke-linecap="round"/>`+D('M-12 2V-14q0-10 14-10t14 12V2H8V-6H-4V2z',s)+D('M-14-16h14v6h-14z',c)+O(-8,-28,13,s)+(d?D('M-20-36q-9 4-5 18 7-2 7-14zM3-38q9 4 5 18-7-2-7-14z',k):D('M-20-32l0-17 10 8zM4-32l0-17-10 8z',s)+D('M-18-36v-8l5 5zM2-36v-8l-5 5z','#ff9aa8'))+O(-13,-29,2.200,INK,2.800)+O(-3.500,-29,2.200,INK,2.800)+O(-12.300,-30,.8,'#fff')+O(-2.800,-30,.8,'#fff')+O(-8.300,-23.500,2.800,INK,2);
 const z=`<g transform="scale(1.25)">${g}</g>`,q={ink:'tin',sticker:'peg',clay:'pla'}[f];return(f=='pixel'||f=='sticker'?'':O(2,1,20,'#1d1a3826',4))+(q?`<g filter="url(#${q})">${z}</g>`:z)}
const raw=o=>o.pet?petG(o):person(o);
const tall=o=>{if(o.pet)return 66;const q=BD[o.b];return Math.round(q.l+q.b+q.y*(q.one?1.9:2.6)+(q.one?2:6))};
// Pixel, and on the map also the filtered finishes, are rendered once to an image: walking then costs no battery
const memo=new Map;let n=0;
function ras(o){const k=JSON.stringify(o);let m=memo.get(k);const t=tall(o)+4,W=112,H=t+12,box=[-56,-t,W,H];
 if(!m){if(memo.size>300)memo.clear();m={i:'px'+n++,u:''};memo.set(k,m);const px=o.f=='pixel',z=px?.5:4,w=W*z,h=Math.round(H*z),im=new Image;
  im.onload=()=>{try{const cv=document.createElement('canvas');cv.width=w;cv.height=h;const x=cv.getContext('2d');x.drawImage(im,0,0,w,h);
   if(px){const d=x.getImageData(0,0,w,h),a=d.data,on=[];for(let p=0;p<w*h;p++){const s=a[p*4+3]>120;on.push(s);a[p*4+3]=s?255:0;for(let q=0;q<3;q++)a[p*4+q]=Math.min(255,Math.round(a[p*4+q]/28)*28)}
    for(let p=0;p<w*h;p++)if(!on[p]&&(p%w&&on[p-1]||(p+1)%w&&on[p+1]||on[p-w]||on[p+w]))a.set([44,31,61,255],p*4);x.putImageData(d,0,0)}
   m.u=cv.toDataURL();document.querySelectorAll('.'+m.i).forEach(e=>e.innerHTML=tag(m.u))}catch{}};
  im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${w*(px?4:1)}" height="${h*(px?4:1)}" viewBox="${box.join(' ')}"><defs>${DEFS}</defs>${raw(o)}</svg>`)}
 const tag=u=>`<image href="${u}" x="-56" y="${-t}" width="${W}" height="${H}" ${o.f=='pixel'?'style="image-rendering:pixelated"':''}/>`;
 return`<g class="${m.i}">${m.u?tag(m.u):raw({...o,f:'flat'})}</g>`}
const g=(o,map)=>o.f=='pixel'||map&&(o.f=='clay'||o.f=='sticker'||o.pet&&o.f=='ink')?ras(o):raw(o);
const svg=(o,wide)=>{const t=tall(o)+(wide&&o.pet?30:0),w=wide?106:o.pet?80:92;return`<svg viewBox="${-w/2} ${-t} ${w} ${t+9}" aria-hidden="true">${g(o)}</svg>`};
const random=()=>{const r=t=>{const k=Object.keys(t);return k[Math.random()*k.length|0]};return{b:r(BD),e:r(EY),h:r(HS),hc:+r(HC),s:Math.random()<.7?Math.random()*5|0:+r(SK),w:r(WE),c:+r(CC),a:r(AC),g:'adult'}};
// Centre and radius of the head, to crop the face in avatars
const head=o=>{if(o.pet)return{x:-10,y:-36,r:17};const q=BD[o.b],t=-(q.l+q.b);return{x:0,y:t-q.y*(q.one?.1:.84),r:q.r}};
return{BD,FI,EY,HS,WE,AC,AG,SK,SN,HC,CC,FUR,PRE,ready,g,svg,random,head,tall}})();
