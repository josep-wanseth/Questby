// Questby accounts: sign in with Google or with email and password, and keep the game in the cloud (Firebase).
// The Firebase code is only downloaded when it is needed. Without firebase-config.js, accounts are off.
window.Cloud=(()=>{
// Local tests only: on this computer, with qb-emu set, it talks to the Firebase emulator instead of the real project
const EMU=['127.0.0.1','localhost'].includes(location.hostname)&&localStorage.getItem('qb-emu')=='1',
 CFG=EMU?{apiKey:'demo-key',authDomain:'demo-questby.firebaseapp.com',projectId:'demo-questby',appId:'demo'}:window.FIREBASE_CONFIG;
const V='10.12.2',U=m=>`https://www.gstatic.com/firebasejs/${V}/firebase-${m}.js`,ready=!!CFG?.apiKey;
let A,F,fb,auth,db,user=null,started=null;
// Google's own account picker: it works inside the installed app too, where the Firebase window cannot report back
const GID=!EMU&&window.GOOGLE_CLIENT_ID,gsi=GID&&new Promise((ok,no)=>{const s=document.createElement('script');s.src='https://accounts.google.com/gsi/client';s.async=true;s.onload=ok;s.onerror=no;document.head.append(s)});
if(gsi)gsi.catch(()=>{});
const gToken=()=>new Promise((ok,no)=>google.accounts.oauth2.initTokenClient({client_id:GID,scope:'openid email profile',
 callback:r=>r.error?no(Object.assign(new Error(r.error),{code:'auth/'+r.error})):ok(r.access_token),
 error_callback:e=>no(Object.assign(new Error(e.type),{code:e.type=='popup_closed'?'auth/popup-closed-by-user':e.type=='popup_failed_to_open'?'auth/popup-blocked':'auth/'+e.type}))}).requestAccessToken());
function init(){if(!ready)return Promise.reject(Object.assign(new Error('off'),{code:'off'}));
 return started??=(async()=>{const[app,a,f]=await Promise.all(['app','auth','firestore'].map(m=>import(U(m))));A=a;F=f;
  fb=app.initializeApp(CFG);auth=a.getAuth(fb);auth.languageCode=I18n.lang;db=f.getFirestore(fb);
  if(EMU){a.connectAuthEmulator(auth,'http://127.0.0.1:9099',{disableWarnings:true});f.connectFirestoreEmulator(db,'127.0.0.1',8080)}
  // Wait for the first answer: is someone signed in on this device?
  user=await new Promise(ok=>{const stop=a.onAuthStateChanged(auth,u=>{stop();ok(u)})});a.onAuthStateChanged(auth,u=>user=u);
  try{await a.getRedirectResult(auth)}catch{}return user})().catch(e=>{started=null;throw e})}
const go=async f=>{await init();return f()},ref=()=>F.doc(db,'users',user.uid),isG=u=>u.providerData.some(p=>p.providerId=='google.com');
const signed=r=>(user=r.user);
// Copies of the game inside the account, packed small, for when a device and its own copies are gone. Without CompressionStream (old browsers) there are none
const pack=async s=>{const a=new Uint8Array(await new Response(new Blob([s]).stream().pipeThrough(new CompressionStream('deflate-raw'))).arrayBuffer());let b='';for(let i=0;i<a.length;i+=8192)b+=String.fromCharCode(...a.subarray(i,i+8192));return btoa(b)},
 unpack=z=>new Response(new Blob([Uint8Array.from(atob(z),c=>c.charCodeAt(0))]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).text(),
 sameDay=(a,b)=>new Date(+a||0).toDateString()==new Date(+b||0).toDateString();
// o: what the account has, about to be replaced by d. The first save of each day keeps how it was (the last 5 days), and so does putting another game in place on purpose (w: the last 3).
// meta says what a game is: x its XP, g its id, n its name, r when it was put in place
async function copies(o,d,meta){try{const l=Array.isArray(o.cp)?o.cp:[],m=meta(o.save),w=meta(d.save).r>m.r?1:0;if(l.some(c=>w?c.w&&c.t==o.t:!c.w&&sameDay(c.at,d.t)))return null;
 const n=[0,0],r=[{t:+o.t||0,at:d.t,w,...m,z:await pack(o.save)},...l].filter(c=>++n[c.w?1:0]<=(c.w?3:5));
 // A document holds 1 MB at most: the oldest copies leave first
 while(r.length&&d.save.length*1.2+r.reduce((a,c)=>a+c.z.length,0)>7e5)r.pop();return r}catch{return null}}
return{ready,init,
 get user(){return user&&{uid:user.uid,email:user.email,google:isG(user)}},
 // Google opens a window; where windows are blocked, the whole page goes to Google and comes back
 google:()=>go(async()=>{const p=new A.GoogleAuthProvider();if(GID){await gsi;return signed(await A.signInWithCredential(auth,A.GoogleAuthProvider.credential(null,await gToken())))}try{return signed(await A.signInWithPopup(auth,p))}catch(e){if(e.code=='auth/popup-blocked'){await A.signInWithRedirect(auth,p);return null}throw e}}),
 signIn:(e,p)=>go(async()=>signed(await A.signInWithEmailAndPassword(auth,e,p))),
 signUp:(e,p)=>go(async()=>signed(await A.createUserWithEmailAndPassword(auth,e,p))),
 reset:e=>go(()=>A.sendPasswordResetEmail(auth,e)),
 out:()=>go(async()=>{await A.signOut(auth);user=null}),
 load:()=>go(async()=>{const s=await F.getDoc(ref());return s.exists()?s.data():null}),
 // Saves the game only over the one this device already knows (seen: its moment). If another device saved meanwhile, nothing is written and that game comes back.
 // hs: the moments of the last saves, each one made by someone who had seen the one before
 // ok looks at the game that is there: if this one must not take its place, it comes back too
 // If the copies were ever refused (too big, say), the game is saved anyway, without a new one
 swap:(d,seen,ok,meta)=>{const f=m=>go(()=>F.runTransaction(db,async t=>{const s=await t.get(ref()),o=s.exists()?s.data():null;if(o?.save&&((+o.t||0)!=seen||ok&&!ok(o.save)))return o;
  const cp=m&&o?.save?await copies(o,d,m):null;
  t.set(ref(),{...d,...(cp?{cp}:{}),hs:[d.t,...(o?.save?o.hs?.[0]===o.t?o.hs:[+o.t||0]:[])].slice(0,60)},{merge:true});return null}));
  return meta?f(meta).catch(e=>{if(['unavailable','cancelled','deadline-exceeded','permission-denied','unauthenticated'].includes(e?.code))throw e;return f()}):f()},
 unpack,
 // Friends and things done together use Firestore directly: its functions, the database and who you are
 fs:()=>go(()=>user?{F,db,uid:user.uid}:Promise.reject(Object.assign(new Error('out'),{code:'out'}))),
 // A suggestion: it can be sent signed in or not (then without who sent it)
 sugg:d=>go(()=>F.addDoc(F.collection(db,'sugg'),{...d,from:user?.uid||''})),
 // Push reminders: this device's address for Firebase Cloud Messaging, kept in the player's document
 token:(reg,vapidKey)=>go(async()=>{const m=await import(U('messaging'));const t=await m.getToken(m.getMessaging(fb),{vapidKey,serviceWorkerRegistration:reg});if(t)await F.setDoc(ref(),{tok:{[t]:Date.now()}},{merge:true});return t}),
 untoken:t=>go(()=>F.updateDoc(ref(),new F.FieldPath('tok',t),F.deleteField())),
 // Deleting asks who you are again first: Google in a window, email with the password. Then the game and the account go
 remove:(pw,pre)=>go(async()=>{const u=auth.currentUser;if(isG(u))await A.reauthenticateWithPopup(u,new A.GoogleAuthProvider());else await A.reauthenticateWithCredential(u,A.EmailAuthProvider.credential(u.email,pw));
  // Before the game: everything about friends (code, profile, lists, requests, groups), so nothing of the player is left
  if(pre)await pre({F,db,uid:u.uid});await F.deleteDoc(ref());await A.deleteUser(u);user=null})}})();
