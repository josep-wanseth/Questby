// Final bosses. A boss is saved as{s shape, th theme, c colour ('' uses the colour of the theme)}.
// Its size comes from the number of steps: 1-3 small, 4-7 medium, 8 or more big.
// Every drawing stands on the ground at y=0 and fits the viewBox "-92 -190 184 206".
window.Bosses=(()=>{
const hx=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)),mx=(a,b,t)=>{const x=hx(a),y=hx(b);return'#'+x.map((n,i)=>Math.round(n+(y[i]-n)*t).toString(16).padStart(2,'0')).join('')},dk=(c,t=.2)=>mx(c,'#1a1040',t),lt=(c,t=.4)=>mx(c,'#ffffff',t);
// PL: plain faces for the Ink style, with no shine in the eyes and no cheeks
let PL=0;const PUP='#2c1f3d',LINE='#c9c3dc',VB='-92 -190 184 206';
const THEMES=['std','sport','music','clean','shop','study','work','paper','home','cook','health','garden','travel','money','pet'];
const COL={std:'#3f8fd8',sport:'#e2476f',music:'#8a5cd6',clean:'#4fb8e0',shop:'#c99a5a',study:'#2f6fd0',work:'#5b7fa6',paper:'#e89a1c',home:'#efd9b4',cook:'#f08a5d',health:'#e9edf5',garden:'#c9653a',travel:'#2fb3b0',money:'#3fae7e',pet:'#b07a58'};
const SHAPES=['drop','chibi','soft','cube','tower'];
const PALETTE=['#e2476f','#d8452b','#f08a5d','#e89a1c','#3fae7e','#2fb3b0','#3f8fd8','#8a5cd6','#b07a58','#5d5a73'];
const tierOf=n=>n<=3?0:n<=7?1:2;

// face parts, in the style of the town people
const eye=(x,y,s=1,dead)=>dead?`<path d="M${x-5*s} ${y-5*s}l${10*s} ${10*s}M${x+5*s} ${y-5*s}l${-10*s} ${10*s}" stroke="${PUP}" stroke-width="${3.4*s}" stroke-linecap="round"/>`:`<ellipse cx="${x}" cy="${y}" rx="${7*s}" ry="${8.2*s}" fill="#fff"/><ellipse cx="${x+1.3*s}" cy="${y+1.2*s}" rx="${3.7*s}" ry="${4.7*s}" fill="${PUP}"/>${PL?'':`<circle cx="${x+2.4*s}" cy="${y-s}" r="${1.4*s}" fill="#fff"/>`}`;
const blush=(x,y,s=1)=>PL?'':`<ellipse cx="${x}" cy="${y}" rx="${4.6*s}" ry="${2.7*s}" fill="#ff5f78" opacity=".45"/>`;
const brows=(x1,x2,y,s=1)=>`<path d="M${x1-7*s} ${y-3*s}l${10*s} ${4*s}M${x2+7*s} ${y-3*s}l${-10*s} ${4*s}" stroke="${PUP}" stroke-width="${3.6*s}" stroke-linecap="round"/>`;
const mouth=(x,y,s,dead)=>dead?`<path d="M${x-10*s} ${y}q${5*s} ${-4*s} ${10*s} 0t${10*s} 0" fill="none" stroke="${PUP}" stroke-width="${3.2*s}" stroke-linecap="round"/><path d="M${x+2*s} ${y+1}q${2*s} ${8*s} ${7*s} 0z" fill="#ff7a8a"/>`:`<path d="M${x-10*s} ${y+2*s}q${10*s} ${-8*s} ${20*s} 0" fill="none" stroke="${PUP}" stroke-width="${3.4*s}" stroke-linecap="round"/><path d="M${x+2*s} ${y-1.6*s}l${3*s} ${5.5*s} ${3.5*s} ${-6.5*s}z" fill="#fff"/>`;
// eyes, cheeks, brows and mouth. Small bosses look scared, big ones get two fangs.
function face(cx,ey,gap,s,tier,dead,th){const e=tier==0?1.15:1;let f=eye(cx-gap,ey,e*s,dead)+eye(cx+gap,ey,e*s,dead)+blush(cx-gap-5*s,ey+12*s,.85*s)+blush(cx+gap+5*s,ey+12*s,.85*s);
 if(dead)return f+mouth(cx,ey+18*s,.9*s,1);
 if(tier==0)f+=`<ellipse cx="${cx}" cy="${ey+17*s}" rx="${3.3*s}" ry="${3.9*s}" fill="${PUP}"/><path d="M${cx-gap-10*s} ${ey-14*s}q-4 6 0 9q4-3 0-9z" fill="#8fd3ff"/>`;
 else f+=brows(cx-gap,cx+gap,ey-12*s,(tier==2?1:.88)*s)+mouth(cx,ey+18*s,.9*s,0)+(tier==2?`<path d="M${cx-8*s} ${ey+18.4*s}l${3.5*s} ${6*s} ${3.5*s} ${-7*s}z" fill="#fff"/>`:'');
 if(th=='pet'&&tier>0)f+=`<path d="M${cx-2*s} ${ey+20*s}q${2*s} ${9*s} ${6*s} 0z" fill="#ff7a8a"/>`;
 if(th=='study')f+=`<circle cx="${cx-gap}" cy="${ey}" r="${10*s}" fill="none" stroke="${PUP}" stroke-width="${2.2*s}"/><circle cx="${cx+gap}" cy="${ey}" r="${10*s}" fill="none" stroke="${PUP}" stroke-width="${2.2*s}"/><path d="M${cx-gap+10*s} ${ey}H${cx+gap-10*s}" stroke="${PUP}" stroke-width="${2.2*s}"/>`;
 if(th=='health')f+=`<path d="M${cx-gap-10*s} ${ey-15*s}l${13*s} ${6*s}" stroke="#f2c59a" stroke-width="${7*s}" stroke-linecap="round"/>`;
 return f}

// things that sit beside the boss, on the ground. x is the side, +1 right or -1 left.
const side={
 sport:x=>`<g transform="translate(${x} -9)"><circle r="11" fill="#fff" stroke="${LINE}" stroke-width="1.5"/><path d="M0-4l4 3-1.6 4.6h-4.8L-4-1z" fill="${PUP}"/><path d="M0-4V-11M4-1l6-2M2.4 3.6l4 5.4M-2.4 3.6l-4 5.4M-4-1l-6-2" stroke="${PUP}" stroke-width="1.6"/></g>`,
 shop:x=>`<g transform="translate(${x} 0)"><path d="M-6-26l14-48" stroke="#e8b563" stroke-width="9" stroke-linecap="round"/><path d="M-2-46l5 2M1-55l5 2M4-64l5 2" stroke="#c98a3a" stroke-width="1.8" stroke-linecap="round"/><path d="M-6-24q-6-22 0-34" stroke="#5bbf6a" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M-14 0l-2-28h30l-2 28z" fill="#c99a5a"/><path d="M6 0l2-28h6l-2 28z" fill="#a8743c"/><path d="M-8-28q0-10 6-10t6 10" fill="none" stroke="#8a5a2c" stroke-width="2.5"/></g>`,
 work:x=>`<g transform="translate(${x} 0)"><path d="M-6-22q0-7 7-7t7 7" fill="none" stroke="#5a3a22" stroke-width="3"/><rect x="-14" y="-22" width="30" height="22" rx="3" fill="#8a5730"/><rect x="-14" y="-13" width="30" height="3" fill="#6e4520"/></g>`,
 paper:x=>`<g transform="translate(${x} -2)">${[0,1,2].map(i=>`<ellipse cx="0" cy="${-i*6}" rx="10" ry="4.6" fill="#e0a800"/><path d="M-10 ${-i*6}v-3a10 4.6 0 0 0 20 0v3" fill="#ffc629"/>`).join('')}<ellipse cx="0" cy="-21" rx="10" ry="4.6" fill="#ffd34d"/></g>`,
 cook:x=>`<g transform="translate(${x} -24) rotate(20)"><rect x="-2" y="0" width="4" height="26" rx="2" fill="#c98a4a"/><ellipse cx="0" cy="-4" rx="6" ry="8" fill="#c98a4a"/></g>`,
 health:x=>`<g transform="translate(${x} -12)"><rect x="-9" y="-8" width="18" height="22" rx="3" fill="#fff" stroke="${LINE}" stroke-width="1.5"/><path d="M-2-2h4v4h4v4h-4v4h-4v-4h-4v-4h4z" fill="#e2476f"/></g>`,
 travel:x=>`<g transform="translate(${x} 0)"><path d="M-6-34v-6q0-4 4-4h6q4 0 4 4v6" fill="none" stroke="#3a3466" stroke-width="3.5"/><rect x="-14" y="-34" width="30" height="34" rx="5" fill="#d98e3a"/><path d="M6-34h8q2 0 2 5v24q0 5-2 5h-8z" fill="#b06e22"/><circle cx="-5" cy="-22" r="5" fill="#ffc629"/><rect x="-10" y="-12" width="12" height="7" rx="2" fill="#ff8dc1"/></g>`,
 money:x=>`<g transform="translate(${x} -2)">${[0,1,2].map(i=>`<ellipse cx="0" cy="${-i*6}" rx="10" ry="4.6" fill="#e0a800"/><path d="M-10 ${-i*6}v-3a10 4.6 0 0 0 20 0v3" fill="#ffc629"/>`).join('')}<ellipse cx="0" cy="-21" rx="10" ry="4.6" fill="#ffd34d"/></g>`,
 pet:x=>`<g transform="translate(${x} -6) rotate(-15)"><rect x="-10" y="-2.6" width="20" height="5.2" fill="#fff" stroke="${LINE}" stroke-width="1.2"/>${[[-10,-3],[-10,3],[10,-3],[10,3]].map(([a,b])=>`<circle cx="${a}" cy="${b}" r="4" fill="#fff" stroke="${LINE}" stroke-width="1.2"/>`).join('')}<rect x="-9" y="-2" width="18" height="4" fill="#fff"/></g>`};
const SIDE={sport:1,shop:1,work:1,paper:-1,cook:1,health:-1,travel:1,money:-1,pet:-1};

// things on the head of round bosses (drop, chibi). top: top of the head, hw: half width.
function headTop(th,g){const{top,hw,c,dead}=g,d=dk(c,.3);
 switch(th){
 case'std':return`<path d="M${-hw*.55} ${top+10}Q${-hw*.9} ${top-14}${-hw*.6} ${top-34}Q${-hw*.35} ${top-14}${-hw*.2} ${top+4}z" fill="#fff3d6"/><path d="M${hw*.55} ${top+10}Q${hw*.9} ${top-14} ${hw*.6} ${top-34}Q${hw*.35} ${top-14} ${hw*.2} ${top+4}z" fill="#e6d6b4"/>`;
 case'sport':return`<path d="M${-hw+2} ${top+13}Q0 ${top+21} ${hw-2} ${top+13}" stroke="#fff" stroke-width="9" fill="none"/><path d="M${-hw+2} ${top+13}Q0 ${top+21} ${hw-2} ${top+13}" stroke="#ffc629" stroke-width="3" fill="none"/>`;
 case'music':return`<path d="M${-hw-2} ${top+26}Q${-hw-4} ${top-14} 0 ${top-16}Q${hw+4} ${top-14} ${hw+2} ${top+26}" fill="none" stroke="#5b4f9a" stroke-width="6" stroke-linecap="round"/><ellipse cx="${-hw-2}" cy="${top+28}" rx="8" ry="12" fill="#5b4f9a"/><ellipse cx="${hw+2}" cy="${top+28}" rx="8" ry="12" fill="#463c80"/><ellipse cx="${-hw-2}" cy="${top+28}" rx="4" ry="7" fill="#ff5d8f"/>${dead?'':`<path d="M${hw+10} ${top-14}v-16l10-3v14" fill="none" stroke="#5b4f9a" stroke-width="3"/><ellipse cx="${hw+7}" cy="${top-13}" rx="4.4" ry="3.4" fill="#5b4f9a"/><ellipse cx="${hw+17}" cy="${top-16}" rx="4.4" ry="3.4" fill="#5b4f9a"/>`}`;
 case'clean':return`<g stroke="#d6e9f5" stroke-width="1.5"><circle cx="-14" cy="${top+4}" r="11" fill="#fff"/><circle cx="16" cy="${top+5}" r="10" fill="#f4f9fd"/><circle cx="2" cy="${top-3}" r="13" fill="#fff"/></g>${dead?'':`<circle cx="${hw+8}" cy="${top-6}" r="6" fill="#ffffff66" stroke="#fff" stroke-width="1.6"/><circle cx="${hw+16}" cy="${top+12}" r="4" fill="#ffffff66" stroke="#fff" stroke-width="1.4"/><circle cx="${-hw-8}" cy="${top}" r="5" fill="#ffffff66" stroke="#fff" stroke-width="1.4"/>`}`;
 case'study':return`<path d="M-20 ${top+8}v-9h40v9q-20 6-40 0z" fill="#3a3070"/><path d="M0 ${top-14}L42 ${top-2}L0 ${top+8}L-42 ${top-2}z" fill="#4f4590"/><path d="M0 ${top-3}L30 ${top+4}v16" stroke="#ffc629" stroke-width="2.4" fill="none"/><circle cx="30" cy="${top+22}" r="3.6" fill="#ffc629"/>`;
 case'work':return`<path d="M${-hw*.7} ${top+8}q${hw*.5}-16 ${hw*1.4}-4q-${hw*.6}-6-${hw*1.4} 4z" fill="#3a3466"/>`;
 case'paper':return`${[0,1,2].map(i=>`<rect x="-22" y="${top-4-i*6}" width="44" height="6" rx="1.5" fill="${['#f4f1ea','#fff','#fffdf7'][i]}" stroke="#d9d2c2" stroke-width="1" transform="rotate(${[-3,4,-6][i]} 0 ${top-i*6})"/>`).join('')}`;
 case'home':return`<path d="M-38 ${top+12}L0 ${top-24}L38 ${top+12}z" fill="#d8452b"/><path d="M0 ${top-24}L38 ${top+12}H12z" fill="#ae3930"/><path d="M16 ${top-8}v-14h9v22z" fill="#fff4df"/><path d="M25 ${top-22}h4v22l-4 -8z" fill="#c8bdb9"/>`;
 case'cook':return`<g stroke="#d6d0e6" stroke-width="1.5"><path d="M-22 ${top+10}v-12h44v12z" fill="#fff"/><circle cx="-14" cy="${top-10}" r="12" fill="#fff"/><circle cx="14" cy="${top-11}" r="13" fill="#f4f1fa"/><circle cx="0" cy="${top-18}" r="14" fill="#fff"/></g>`;
 case'health':return'';
 case'garden':return`<path d="M0 ${top+4}v-22" stroke="#3a8a4a" stroke-width="4" stroke-linecap="round"/><path d="M0 ${top-8}q-20-6-24-22 18 2 24 22zM0 ${top-14}q20-8 22-24-18 4-22 24z" fill="#5bbf6a"/><circle cx="0" cy="${top-20}" r="7" fill="#ff8dc1"/><circle cx="0" cy="${top-20}" r="3" fill="#ffc629"/>`;
 case'travel':return`<ellipse cx="0" cy="${top+6}" rx="${hw+8}" ry="8" fill="#f2d27a"/><path d="M-22 ${top+6}q0-22 22-22t22 22z" fill="#f7de8f"/><path d="M-21 ${top}h42" stroke="#e2476f" stroke-width="4"/>`;
 case'money':return`<rect x="-13" y="${top+3}" width="26" height="6" rx="3" fill="${dk(c,.55)}"/>${dead?'':`<g transform="translate(0 ${top-12})"><ellipse rx="10" ry="11" fill="#ffc629"/><ellipse rx="6" ry="7" fill="none" stroke="#e0a800" stroke-width="2"/></g>`}`;
 case'pet':return`<path d="M${-hw*.6} ${top+4}q-26 0-24 40q14-4 20-30z" fill="${dk(c,.3)}"/><path d="M${hw*.6} ${top+4}q26 0 24 40q-14-4-20-30z" fill="${dk(c,.45)}"/>`;
 }return''}
// things on the body of round bosses: tie, tail
function bodyBits(th,g){const{tie,c,bx}=g;
 if(th=='work')return`<path d="M-7 ${tie}l7 4 7-4" fill="none" stroke="#fff" stroke-width="3"/><path d="M-3 ${tie+3}h6l1 4-4 14-4-14z" fill="#d8452b"/>`;
 if(th=='pet')return`<path d="M${bx} ${tie+10}q16-6 18-22" stroke="${dk(c,.35)}" stroke-width="6" fill="none" stroke-linecap="round"/>`;
 return''}

// round, seen from the front
function drop(th,c,tier,dead){const d=dk(c,.28),hw=44,h=[34,46,66][tier],top=-8-h-48,ey=top+32;
 const arms=tier==0?'':`<path d="M${-hw} ${-30-h/3}q-16 2-15 ${tier==2?22:16}" stroke="${c}" stroke-width="${tier==2?13:10}" fill="none" stroke-linecap="round"/><path d="M${hw} ${-30-h/3}q16 2 15 ${tier==2?22:16}" stroke="${d}" stroke-width="${tier==2?13:10}" fill="none" stroke-linecap="round"/>`;
 return{k:[.74,1,1.18][tier],top,hw,s:`<path d="M-28 0q0-10 9-10h6q5 0 5 10zM8 0q0-10 9-10h6q5 0 5 10z" fill="${d}"/>${bodyBits(th=='pet'?'pet':'',{tie:-40-h/3,c,bx:hw-4})}${arms}
 <path d="M${-hw} -14V${-8-h}Q${-hw} ${top} 0 ${top}Q${hw} ${top} ${hw} ${-8-h}V-14Q${hw} -4 0 -4Q${-hw} -4 ${-hw} -14z" fill="${c}"/><path d="M14 ${top+1}Q${hw} ${top+4} ${hw} ${-8-h}V-14Q${hw} -4 22 -4Q36 ${-30-h/2} 14 ${top+1}z" fill="${d}"/><ellipse cx="${-hw*.5}" cy="${top+18}" rx="9" ry="5" fill="#fff" opacity=".35" transform="rotate(-30 ${-hw*.5} ${top+18})"/>${tier==2?`<path d="M${-hw+6} -30Q0 -22 ${hw-6} -30" stroke="${d}" stroke-width="3" fill="none"/>`:''}
 ${face(0,ey,14,1.2,tier,dead,th)}${bodyBits(th=='work'?'work':'',{tie:ey+30,c})}`}}
// big head and small body, like the town people
function chibi(th,c,tier,dead){const d=dk(c,.28),l=lt(c,.35),hw=34,top=-118,cy=-82,bw=tier==2?26:20;
 const arms=tier==0?'':`<path d="M${-bw+2} -44Q${-bw-16} -36 ${-bw-12} -22" stroke="${c}" stroke-width="${tier==2?11:8}" fill="none" stroke-linecap="round"/><path d="M${bw-2} -44Q${bw+16} -36 ${bw+12} -22" stroke="${d}" stroke-width="${tier==2?11:8}" fill="none" stroke-linecap="round"/>`;
 return{k:[.78,1,1.2][tier],top:top+6,hw,s:`<path d="M-9 -12v6M9 -12v6" stroke="${d}" stroke-width="9" stroke-linecap="round"/><path d="M-17 0q0-6 6-6 9 .5 10 6zM3 0q0-6 6-6 9 .5 10 6z" fill="#fff"/>${bodyBits(th=='pet'?'pet':'',{tie:-40,c,bx:bw-2})}${arms}
 <path d="M${-bw} -10Q${-bw-6} -40 -12 -48H12Q${bw+6} -40 ${bw} -10z" fill="${d}"/><path d="M-12 -48Q${-bw-6} -40 ${-bw} -10H4Q0 -36 6 -48z" fill="${c}"/><ellipse cx="-3" cy="-26" rx="${bw*.55}" ry="11" fill="${l}"/>${bodyBits(th=='work'?'work':'',{tie:-50,c})}
 <path d="M0 ${top}C28 ${top} 36 ${top+8} 36 ${cy}S28 ${cy+36} 0 ${cy+36}S-36 ${cy+28}-36 ${cy}S-28 ${top} 0 ${top}z" fill="${c}"/><path d="M12 ${top+1}C30 ${top+4} 36 ${top+12} 36 ${cy}S30 ${cy+34} 8 ${cy+36}C26 ${cy+20} 26 ${top+14} 12 ${top+1}z" fill="${d}"/><ellipse cx="-20" cy="${top+12}" rx="7" ry="4" fill="#fff" opacity=".35" transform="rotate(-30 -20 ${top+12})"/>
 ${face(0,cy+2,14,1.2,tier,dead,th)}`}}

// iso blocks, built like the buildings. The face goes on the left side, like the doors.
function block(W,H,y,c,round){const dy=W*.577,L=c,R=dk(c,.3),T=lt(c,.32),r=round?`stroke-width="14" stroke-linejoin="round"`:'';return`<path d="M${-W} ${y-dy}L0 ${y}V${y-H}L${-W} ${y-dy-H}z" fill="${L}" ${r&&`stroke="${L}" ${r}`}/><path d="M${W} ${y-dy}L0 ${y}V${y-H}L${W} ${y-dy-H}z" fill="${R}" ${r&&`stroke="${R}" ${r}`}/><path d="M0 ${y-H}L${W} ${y-dy-H}L0 ${y-2*dy-H}L${-W} ${y-dy-H}z" fill="${T}" ${r&&`stroke="${T}" ${r}`}/>`}
const isoArms=(W,y,c,big)=>big?`<path d="M${-W} ${y}l-16-9v22l16 9z" fill="${dk(c,.12)}"/><path d="M${-W-16} ${y-9}l9-5 16 9-9 5z" fill="${lt(c,.32)}"/><path d="M${W} ${y}l16-9v22l-16 9z" fill="${dk(c,.42)}"/>`:`<path d="M${-W} ${y}l-12-7v16l12 7z" fill="${dk(c,.12)}"/><path d="M${-W-12} ${y-7}l7-4 12 7-7 4z" fill="${lt(c,.32)}"/><path d="M${W} ${y}l12-7v16l-12 7z" fill="${dk(c,.42)}"/>`;
// things on top of an iso block. ty: centre of the top face.
function isoTop(th,W,dy,ty,c,dead){
 switch(th){
 case'std':return`<path d="M-30 ${ty+2}Q-44 ${ty-20}-34 ${ty-36}Q-24 ${ty-20}-18 ${ty-4}z" fill="#fff3d6"/><path d="M30 ${ty+2}Q44 ${ty-20} 34 ${ty-36}Q24 ${ty-20} 18 ${ty-4}z" fill="#e6d6b4"/>`;
 case'sport':return'';
 case'music':return`<path d="M${-W-2} ${ty+18}Q${-W-6} ${ty-34} 0 ${ty-36}Q${W+6} ${ty-34} ${W+2} ${ty+18}" fill="none" stroke="#5b4f9a" stroke-width="6" stroke-linecap="round"/><ellipse cx="${-W-2}" cy="${ty+20}" rx="8" ry="12" fill="#5b4f9a"/><ellipse cx="${W+2}" cy="${ty+20}" rx="8" ry="12" fill="#463c80"/><ellipse cx="${-W-2}" cy="${ty+20}" rx="4" ry="7" fill="#ff5d8f"/>${dead?'':`<path d="M${W+10} ${ty-30}v-16l10-3v14" fill="none" stroke="#5b4f9a" stroke-width="3"/><ellipse cx="${W+7}" cy="${ty-29}" rx="4.4" ry="3.4" fill="#5b4f9a"/><ellipse cx="${W+17}" cy="${ty-32}" rx="4.4" ry="3.4" fill="#5b4f9a"/>`}`;
 case'clean':return`<g stroke="#d6e9f5" stroke-width="1.5"><circle cx="-14" cy="${ty-2}" r="11" fill="#fff"/><circle cx="18" cy="${ty+1}" r="9" fill="#f4f9fd"/><circle cx="4" cy="${ty-8}" r="13" fill="#fff"/></g>${dead?'':`<circle cx="${W+6}" cy="${ty-24}" r="6" fill="#ffffff66" stroke="#fff" stroke-width="1.6"/><circle cx="${W+16}" cy="${ty-8}" r="4" fill="#ffffff66" stroke="#fff" stroke-width="1.4"/><circle cx="${-W-8}" cy="${ty-16}" r="5" fill="#ffffff66" stroke="#fff" stroke-width="1.4"/>`}`;
 case'shop':return`<path d="M0 ${ty+dy}L${W} ${ty}L0 ${ty-dy}L${-W} ${ty}z" fill="#6e4a22"/><path d="M-6 ${ty+6}l22-40" stroke="#e8b563" stroke-width="10" stroke-linecap="round"/><path d="M-16 ${ty+8}q-6-28 4-38" stroke="#5bbf6a" stroke-width="6" stroke-linecap="round" fill="none"/><path d="M${-W+8} ${ty}Q${-W+10} ${ty-26}-12 ${ty-10}M${W-8} ${ty}Q${W-10} ${ty-26} 12 ${ty-10}" fill="none" stroke="#8a5a2c" stroke-width="3.5"/>`;
 case'study':return`<path d="M-20 ${ty+4}v-10l20 11 20-11v10l-20 11z" fill="#3a3070"/><path d="M0 ${ty+10}L44 ${ty-14}L0 ${ty-38}L-44 ${ty-14}z" fill="#4f4590"/><path d="M0 ${ty-14}L30 ${ty-6}v16" stroke="#ffc629" stroke-width="2.4" fill="none"/><circle cx="30" cy="${ty+12}" r="3.6" fill="#ffc629"/>`;
 case'work':return`<path d="M-30 ${ty-2}q20-14 52-2q-18-10-52 2z" fill="#3a3466"/>`;
 case'paper':return[0,1,2].map(i=>`<path d="M${-2+i*3} ${ty+8-i*7}L${32+i*3} ${ty-12-i*7}L${-2+i*3} ${ty-32-i*7}L${-36+i*3} ${ty-12-i*7}z" fill="${['#f4f1ea','#fff','#fffdf7'][i]}" stroke="#d9d2c2" stroke-width="1"/>`).join('')+`<path d="M-14 ${ty-24}l20-11M-8 ${ty-20}l20-11" stroke="#c9c2b0" stroke-width="1.6"/>`;
 case'home':return`<path d="M${-W-4} ${ty+2}L0 ${ty+dy+4}L0 ${ty-34}z" fill="#d8452b"/><path d="M${W+4} ${ty+2}L0 ${ty+dy+4}L0 ${ty-34}z" fill="#ae3930"/><path d="M14 ${ty-8}v-20l7 4v20z" fill="#fff4df"/><path d="M28 ${ty-8}v-20l-7 4v20z" fill="#c8bdb9"/>`;
 case'cook':return`<g stroke="#d6d0e6" stroke-width="1.5"><path d="M-22 ${ty+2}v-10q22 10 44 0v10q-22 10-44 0z" fill="#fff"/><circle cx="-14" cy="${ty-20}" r="13" fill="#fff"/><circle cx="12" cy="${ty-22}" r="14" fill="#f4f1fa"/><circle cx="0" cy="${ty-30}" r="15" fill="#fff"/></g>`;
 case'garden':return`<path d="M0 ${ty+dy}L${W} ${ty}L0 ${ty-dy}L${-W} ${ty}z" fill="#5a3a22"/><path d="M0 ${ty}v-20" stroke="#3a8a4a" stroke-width="4" stroke-linecap="round"/><path d="M0 ${ty-12}q-20-6-24-22 18 2 24 22zM0 ${ty-18}q20-8 22-24-18 4-22 24z" fill="#5bbf6a"/><circle cx="0" cy="${ty-24}" r="7" fill="#ff8dc1"/><circle cx="0" cy="${ty-24}" r="3" fill="#ffc629"/>`;
 case'travel':return`<path d="M-14 ${ty+8}v-18q0-6 6-6h16q6 0 6 6v18" fill="none" stroke="#3a3466" stroke-width="5" stroke-linecap="round"/>`;
 case'money':return`<path d="M-12 ${ty+1}L8 ${ty-10.5}L12 ${ty-8.2}L-8 ${ty+3.3}z" fill="${dk(c,.55)}"/>${dead?'':`<g transform="translate(2 ${ty-22})"><ellipse rx="10" ry="11" fill="#ffc629"/><ellipse rx="6" ry="7" fill="none" stroke="#e0a800" stroke-width="2"/></g>`}`;
 case'pet':return`<path d="M-30 ${ty-6}q-26 0-22 40q14-4 20-30z" fill="${dk(c,.3)}"/><path d="M30 ${ty-6}q26 0 22 40q-14-4-20-30z" fill="${dk(c,.45)}"/>`;
 }return''}
// decoration painted on the faces of an iso block (left face and right face, local coordinates)
function isoPaint(th,W,H,c){let l='',r='';
 if(th=='sport'){l=`<rect x="${-W}" y="${-H+2}" width="${W}" height="8" fill="#fff"/><rect x="${-W}" y="${-H+4.5}" width="${W}" height="3" fill="#ffc629"/>`;r=`<rect x="0" y="${-H+2}" width="${W}" height="8" fill="#e9e4f2"/><rect x="0" y="${-H+4.5}" width="${W}" height="3" fill="#e0a800"/>`}
 if(th=='work')l=`<path d="M${-W/2-2} ${-H+46}h4l1 4-3 10-3-10z" fill="#d8452b"/><path d="M${-W/2-8} ${-H+44}l8 3 8-3" fill="none" stroke="#fff" stroke-width="2.5"/>`;
 if(th=='health')r=`<path d="M${W/2-4} ${-H/2-6}h8v8h8v8h-8v8h-8v-8h-8v-8h8z" fill="#e2476f"/>`;
 if(th=='home')r=`<rect x="${W*.3}" y="-24" width="13" height="24" rx="2" fill="#d8452b"/><rect x="${W*.68}" y="${-H+12}" width="9" height="10" fill="#79d0f2"/>`;
 if(th=='travel')r=`<circle cx="${W*.3}" cy="${-H/2-4}" r="7" fill="#ffc629"/><rect x="${W*.5}" y="${-H/2+2}" width="13" height="10" rx="2" fill="#ff8dc1"/><path d="M0 ${-H+12}h${W}M0 -12h${W}" stroke="${dk(c,.5)}" stroke-width="3"/>`;
 if(th=='pet')r=`<circle cx="${W*.6}" cy="${-H/2}" r="7" fill="${dk(c,.35)}"/><circle cx="${W*.3}" cy="${-H/2+14}" r="4" fill="${dk(c,.35)}"/>`;
 return[l,r]}
function iso(th,c,tier,dead,round,stack){const W0=38,B0=-8;let s=`<ellipse cx="-17" cy="-4" rx="10" ry="5.5" fill="${dk(c,.5)}"/><ellipse cx="17" cy="-4" rx="10" ry="5.5" fill="${dk(c,.5)}"/>`,y=B0,W=W0,H=[46,54,70][tier],k=[.74,1,1.22][tier];
 if(stack){k=1;const lower=[[40,30],[44,28]].slice(0,tier).reverse(),cols=[dk(c,.14),dk(c,.24)];lower.forEach(([w,h],i)=>{s+=block(w,h,y,cols[i%2],1);if(i==lower.length-1)s+=isoArms(w,y-w*.577-h/2,c,0);y-=h+8});W=34;H=42}
 else if(tier>0)s+=isoArms(W,y-W*.577-(tier==2?30:24),c,tier==2);
 s+=block(W,H,y,c,round);
 const dy=W*.577,ty=y-dy-H,fy=-H+(stack?18:20),[pl,pr]=isoPaint(th,W,H,c);
 if(tier==2&&!stack)s+=`<path d="M${-W} ${y-dy-26}L0 ${y-26}" stroke="${dk(c,.18)}" stroke-width="2.5"/><path d="M${W} ${y-dy-26}L0 ${y-26}" stroke="${dk(c,.5)}" stroke-width="2.5"/>`;
 s+=`<g transform="translate(0 ${y}) skewY(30)">${pl}${face(-W/2,fy,W*.21,1,tier,dead,th)}</g><g transform="translate(0 ${y}) skewY(-30)">${pr}</g>`+isoTop(th,W,dy,ty,c,dead);
 return{k,s,W}}

// The boss without its <svg>, for the map. o:{s,th,c,tier,dead,f,map}; f is a style of People.FI
function g(o){const f=Object.hasOwn(People.FI,o.f)?o.f:'flat';PL=f=='hand'?1:0;try{return gs(o,f)}finally{PL=0}}
function gs(o,f){const th=THEMES.includes(o.th)?o.th:'std',shape=SHAPES.includes(o.s)?o.s:'drop',c=o.c||COL[th],tier=o.tier??1,dead=!!o.dead,round=shape=='drop'||shape=='chibi';
 let k,s,sx;
 if(round){const r=(shape=='drop'?drop:chibi)(th,c,tier,dead);k=r.k;s=r.s+headTop(th,{top:r.top,hw:r.hw,c,dead});sx=r.hw+14}
 else{const r=iso(th,c,tier,dead,shape!='cube',shape=='tower');k=r.k;s=r.s;sx=r.W+14}
 // on a block, the shop bag and the suitcase are the block itself
 if(side[th]&&(round||!['shop','travel'].includes(th)))s+=side[th](SIDE[th]*sx);
 const sh=`<ellipse cx="0" cy="1" rx="44" ry="7.5" fill="#1d1a3826"/>`,body=`<g transform="scale(${k})${dead?' rotate(-10)':''}">${s}</g>`,box=VB.split(' ').map(Number);
 return sh+People.finish(body,f,box,o.map)}
// fit:true crops the empty sky over small bosses, for small pictures
const FIT=['-66 -122 132 138','-78 -154 156 170',VB];
const svg=o=>`<svg viewBox="${o.fit?FIT[o.tier??1]:VB}" aria-hidden="true">${g(o)}</svg>`;
const NAME={std:_t('Standard|goal'),sport:_t('Sport|goal'),music:_t('Music|goal'),clean:_t('Hygiene|goal'),shop:_t('Shopping|goal'),study:_t('Studies|goal'),work:_t('Work|goal'),paper:_t('Paperwork|goal'),home:_t('Home|goal'),cook:_t('Cooking|goal'),health:_t('Health|goal'),garden:_t('Garden|goal'),travel:_t('Travel|goal'),money:_t('Money|goal'),pet:_t('Pet|goal')};
const SNAME={drop:_t('Jelly|goal'),chibi:_t('Character|goal'),soft:_t('Soft block|goal'),cube:_t('Cube|goal'),tower:_t('Tower|goal')};
// The theme a goal suggests, from words in English or Spanish. The first match wins, so music goes before studies ("learn the guitar")
const KW=[['music',/\b(music|musica|guitar|piano|cant(ar|o)\b|cancion|songs?\b|sing(ing)?\b|bateria|drums?\b|violin|ukelele|ukulele|concier|concert|band\b)/],
 ['sport',/\b(corr(er|o)\b|marat|gimnas|gym|deport|sport|futbol|football|soccer|balonces|basket|tenis|tennis|padel|nad(ar|o)\b|natacion|swim|bici|cycl|entren|train(ing)?\b|workout|dominada|pull-?ups?|flexion|push-?ups?|sentadilla|squat|pino\b|handstand|mortal\b|backflip|yoga|escala|climb|run(ning)?\b|abdominal|pesas|fitness|pilates|box(eo|ing)\b|patin|skat|surf|esqui|ski(ing)?\b)/],
 ['pet',/\b(perr[oa]s?\b|gat[oa]s?\b|mascota|veterinari|dogs?\b|cats?\b|pets?\b|vet\b|cachorr|pupp|kitten)/],
 ['cook',/\b(cocin|receta|cena(r)?\b|comida|hornea|pastel|tarta|paella|cook|recipe|dinner|bak(e|ing)\b|cakes?\b|meals?\b|lunch)/],
 ['garden',/\b(jardin|plantas?\b|huerto|regar|flor(es)?\b|semilla|garden|plants?\b|flowers?\b|seeds?\b|lawn|cesped)/],
 ['travel',/\b(viaj|vacacion|vuelo|maleta|hotel|travel|trip\b|holiday|vacation|flight|suitcase|excursion|camping|acampar)/],
 ['money',/\b(diner|ahorr|banco|presupuest|gast(o|os|ar)\b|inversion|invertir|deuda|hipoteca|money|sav(e|ing|ings)\b|bank|budget|debts?\b|invest|mortgage)/],
 ['health',/\b(salud|medic|doctor|dentist|farmacia|pharmac|dieta|diet\b|dormir|sleep|vacuna|vaccin|analisis|fisio|physio|health|hospital|terapia|therap)/],
 ['clean',/\b(limpi|orden(ar|a)\b|lav(ar|a|adora)\b|ducha|higiene|dientes|aspira|freg|colada|clean|tidy|wash|shower|teeth|vacuum|hoover|laundry|declutter)/],
 ['paper',/\b(papeleo|tramite|impuesto|declaracion|renta\b|hacienda|factura|formulario|dni\b|pasaporte|seguro\b|document|paperwork|tax(es)?\b|forms?\b|invoices?\b|bills?\b|passport|insurance)/],
 ['work',/\b(trabaj|oficina|reunion|informe|cliente|proyecto|curriculum|cv\b|entrevista|empleo|work|office|meeting|report|client|project|interview|job\b|career)/],
 ['home',/\b(casa\b|piso\b|mudanza|mueble|pint(ar|ura)\b|reforma|arregl|bricolaje|carpinter|madera|home\b|house\b|flat\b|furniture|paint(ing)?\b|repair|diy\b|carpentry|woodwork)/],
 ['shop',/\b(compra|supermercado|super\b|mercado|tienda|shop|grocer|buy\b|market)/],
 ['study',/\b(estudi|examen|aprend|idioma|ingles|frances|aleman|italiano|japones|curso|leer\b|libro|signos|oposicion|universidad|study|exam|learn|language|english|french|german|course|read(ing)?\b|books?\b|university|degree|school)/]];
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const theme=t=>(KW.find(([,r])=>r.test(norm(t||'')))||['std'])[0];
// Bosses saved before shapes and themes existed took their colour from the name
const OLD=['#e2476f','#f08a24','#4da3f0','#9a6be8','#45b98a'],oldColour=t=>OLD[[...t].reduce((a,c)=>(a*31+c.codePointAt(0))>>>0,7)%5];
return{g,svg,theme,oldColour,THEMES,SHAPES,COL,PALETTE,NAME,SNAME,tierOf}})();
