// Interface look: font, colour, buttons, markers and icons. Saved as{t,c,b,p,i}.
window.Theme=(()=>{
const FU={ // name, title, weight, text, description
 sign:[_t('Sign'),"'Lilita One'",400,"Figtree",_t('Thick and compact, like a video game.')],
 round:[_t('Round'),"Nunito",900,"Nunito",_t('Friendly and very clear, along the lines of Duolingo.')],
 bubble:[_t('Bubble'),"Fredoka",700,"Fredoka",_t('Soft and round, like a toy.')],
 shopfront:[_t('Shopfront'),"Bungee",400,"Figtree",_t('Capitals from a shop sign.')],
 block:[_t('Block'),"Rubik",900,"Rubik",_t('Straight and solid, with soft corners.')],
 notebook:[_t('Notebook'),"Grandstander",800,"Grandstander",_t('Handwritten and casual.')],
 storybook:[_t('Storybook'),"Caprasimo",400,"Figtree",_t('From a children’s book cover.')],
 arcade:[_t('Arcade'),"'Pixelify Sans'",700,"Figtree",_t('Retro in titles, clean in text.')],
 easy:[_t('Easy reading'),"Lexend",800,"Lexend",_t('Wide, spaced letters designed to be read with less effort.')]};
const CO={ // name, dark, button, button shadow, button text, accent in light, accent in dark
 tomato:[_t('Tomato'),'#211c44','#d93a1e','#98230f','#ffffff','#d93a1e','#ff8a70'],
 ocean:[_t('Ocean'),'#0d3048','#0f6c9a','#094767','#ffffff','#0f6c9a','#6cc4ee'],
 forest:[_t('Forest'),'#15362a','#23744a','#134a2c','#ffffff','#23744a','#76d29d'],
 grape:[_t('Grape'),'#2b1b4c','#6a41c0','#442685','#ffffff','#6a41c0','#bda2ff'],
 honey:[_t('Honey'),'#33260f','#ffc22e','#c18506','#33260f','#8a5a00','#ffcf5c'],
 charcoal:[_t('Charcoal'),'#23262d','#23262d','#000000','#ffffff','#23262d','#f1f2f5']};
const BO={block:[_t('Raised'),_t('They sink when pressed.')],plain:[_t('Flat'),_t('No shadow, more serious.')],pill:[_t('Pill'),_t('Fully rounded.')],comic:[_t('Comic'),_t('Black border and hard shadow.')]};
const PI={drop:[_t('Drop'),_t('The one used on maps.')],token:[_t('Token'),_t('A simple circle.')],sign:[_t('Sign'),_t('A box with a pointer.')],flag:[_t('Flag'),_t('Planted on the spot.')]};
const IC={line:[_t('Line'),_t('Thin and light.')],bold:[_t('Bold'),_t('More presence.')],duotone:[_t('Two-tone'),_t('With a tinted inside.')]};
const ok=(t,k,d)=>Object.hasOwn(t,k)?k:d,norm=o=>({t:ok(FU,o?.t,'round'),c:ok(CO,o?.c,'tomato'),b:ok(BO,o?.b,'block'),p:ok(PI,o?.p,'drop'),i:ok(IC,o?.i,'line')});
const m=(a,p,b)=>`color-mix(in srgb,${a} ${p}%,${b})`,ld=(a,b)=>`light-dark(${a},${b})`;
// Day: a pale wash of the theme colour. Night: the theme colour, darkened. Cards sit on top in --sur.
const OK=typeof CSS!='undefined'&&CSS.supports('color','oklch(from red l c h)'),wash=(n,l,ch,p)=>OK?`oklch(from ${n} ${l} min(c,${ch}) h)`:m(n,p,'#fff');
function vars(o){const{t,c}=norm(o),[,ft,fw,fb]=FU[t],[,n,b,d,bt,al,ad]=CO[c],sur=ld('#fff',m(n,92,'#fff'));
 return{'--ft':ft+',system-ui,sans-serif','--fw':fw,'--fb':fb+',system-ui,sans-serif','--nav':n,'--nav2':m(n,80,'#fff'),'--ink':ld(n,'#f5f4fb'),'--soft':ld(m(n,70,'#fff'),m(n,30,'#fff')),
 '--bg':ld(wash(n,.955,.02,7),m(n,62,'#000')),'--bar':ld('#fff',m(n,52,'#000')),'--sur':sur,'--tint':sur,'--line':ld(wash(n,.905,.035,13),m(n,78,'#fff')),
 '--btn':ld(b,ad),'--btnd':ld(d,m(ad,55,'#000')),'--btnt':ld(bt,m(n,90,'#000')),'--acc':ld(al,ad),
 '--daily':c=='honey'?ld('#0a7a5c','#62d8b0'):ld('#7a5600','#ffd34d')}}
const css=o=>Object.entries(vars(o)).map(([k,v])=>k+':'+v).join(';'),attrs=o=>{const n=norm(o);return`data-b="${n.b}" data-p="${n.p}" data-i="${n.i}"`};
const put=(el,o)=>{for(const[k,v]of Object.entries(vars(o)))el.style.setProperty(k,v)};
return{FU,CO,BO,PI,IC,norm,vars,css,attrs,put}})();
