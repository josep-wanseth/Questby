// Interface look: font, colour, buttons, markers and icons. Saved as{t,c,b,p,i}.
window.Theme=(()=>{
const FU={ // name, title, weight, text, description
 sign:['Sign',"'Lilita One'",400,"Figtree",'Thick and compact, like a video game.'],
 round:['Round',"Nunito",900,"Nunito",'Friendly and very clear, along the lines of Duolingo.'],
 bubble:['Bubble',"Fredoka",700,"Fredoka",'Soft and round, like a toy.'],
 shopfront:['Shopfront',"Bungee",400,"Figtree",'Capitals from a shop sign.'],
 block:['Block',"Rubik",900,"Rubik",'Straight and solid, with soft corners.'],
 notebook:['Notebook',"Grandstander",800,"Grandstander",'Handwritten and casual.'],
 storybook:['Storybook',"Caprasimo",400,"Figtree",'From a children’s book cover.'],
 arcade:['Arcade',"'Pixelify Sans'",700,"Figtree",'Retro in titles, clean in text.'],
 easy:['Easy reading',"Lexend",800,"Lexend",'Wide, spaced letters designed to be read with less effort.']};
const CO={ // name, dark, button, button shadow, button text, accent in light, accent in dark
 tomato:['Tomato','#211c44','#d93a1e','#98230f','#ffffff','#d93a1e','#ff8a70'],
 ocean:['Ocean','#0d3048','#0f6c9a','#094767','#ffffff','#0f6c9a','#6cc4ee'],
 forest:['Forest','#15362a','#23744a','#134a2c','#ffffff','#23744a','#76d29d'],
 grape:['Grape','#2b1b4c','#6a41c0','#442685','#ffffff','#6a41c0','#bda2ff'],
 honey:['Honey','#33260f','#ffc22e','#c18506','#33260f','#8a5a00','#ffcf5c'],
 charcoal:['Charcoal','#23262d','#23262d','#000000','#ffffff','#23262d','#f1f2f5']};
const BO={block:['Raised','They sink when pressed.'],plain:['Flat','No shadow, more serious.'],pill:['Pill','Fully rounded.'],comic:['Comic','Black border and hard shadow.']};
const PI={drop:['Drop','The one used on maps.'],token:['Token','A simple circle.'],sign:['Sign','A box with a pointer.'],flag:['Flag','Planted on the spot.']};
const IC={line:['Line','Thin and light.'],bold:['Bold','More presence.'],duotone:['Two-tone','With a tinted inside.']};
const ok=(t,k,d)=>Object.hasOwn(t,k)?k:d,norm=o=>({t:ok(FU,o?.t,'round'),c:ok(CO,o?.c,'tomato'),b:ok(BO,o?.b,'block'),p:ok(PI,o?.p,'drop'),i:ok(IC,o?.i,'line')});
const m=(a,p,b)=>`color-mix(in srgb,${a} ${p}%,${b})`,ld=(a,b)=>`light-dark(${a},${b})`;
function vars(o){const{t,c}=norm(o),[,ft,fw,fb]=FU[t],[,n,b,d,bt,al,ad]=CO[c],dk=c=='charcoal';
 return{'--ft':ft+',system-ui,sans-serif','--fw':fw,'--fb':fb+',system-ui,sans-serif','--nav':n,'--nav2':m(n,80,'#fff'),'--ink':ld(n,'#f5f4fb'),'--soft':ld(m(n,70,'#fff'),m(n,30,'#fff')),'--bg':ld('#fff',m(n,78,'#000')),'--tint':ld(m(n,6,'#fff'),m(n,90,'#fff')),'--line':ld(m(n,14,'#fff'),m(n,78,'#fff')),
 '--btn':dk?ld(b,'#f1f2f5'):b,'--btnd':dk?ld('#000','#a9adb8'):d,'--btnt':dk?ld('#fff',b):bt,'--acc':ld(al,ad)}}
const css=o=>Object.entries(vars(o)).map(([k,v])=>k+':'+v).join(';'),attrs=o=>{const n=norm(o);return`data-b="${n.b}" data-p="${n.p}" data-i="${n.i}"`};
const put=(el,o)=>{for(const[k,v]of Object.entries(vars(o)))el.style.setProperty(k,v)};
return{FU,CO,BO,PI,IC,norm,vars,css,attrs,put}})();
