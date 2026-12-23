// Sends the reminders that are due, and what has arrived from friends, to every device of every player.
// GitHub runs it every 10 minutes (.github/workflows/reminders.yml) with the Firebase service account as a secret.
// Each player's document keeps the reminders of the next two weeks (al), the devices to send them to (tok),
// and when the last ones were sent (sent).
import {initializeApp,cert} from 'firebase-admin/app';
import {getFirestore,FieldPath,FieldValue} from 'firebase-admin/firestore';
import {getMessaging} from 'firebase-admin/messaging';

const key=process.env.FIREBASE_SERVICE_ACCOUNT;
if(!key){console.log('No service account: reminders are off.');process.exit(0)}
initializeApp({credential:cert(JSON.parse(key))});
const db=getFirestore(),fcm=getMessaging(),now=Date.now(),LATE=60*60e3;
const GONE=['messaging/registration-token-not-registered','messaging/invalid-registration-token','messaging/invalid-argument'];
let n=0,m=0;
// Presents, friend requests and cheers that arrived since the last run. Cheers go as soon as the app shows them, so only what
// has not been seen yet is sent. fn is the setting «Notices from friends». Invitations to share something stay until they are
// answered, so the ones already sent are remembered (shn)
const CHEER={five:'🙌',clap:'👏',go:'💪',well:'🎉',can:'⭐',beast:'🔥'},T={
  es:{gifts:n=>['🎁 '+n+' te ha enviado un regalo','Ábrelo en Amigos › Avisos'],req:n=>['👋 '+n+' quiere añadirte a sus amigos','Respóndele en Amigos › Avisos'],cheers:(n,k)=>[k+' '+n+' te manda ánimos','Míralo en Amigos › Avisos'],shared:(n,t)=>['🤝 '+n+' quiere compartir contigo «'+t+'»','Respóndele en Amigos › Avisos'],many:n=>['🔔 Tienes '+n+' avisos de tus amigos','Míralos en Amigos › Avisos']},
  en:{gifts:n=>['🎁 '+n+' has sent you a present','Open it in Friends › Notices'],req:n=>['👋 '+n+' wants to be your friend','Answer in Friends › Notices'],cheers:(n,k)=>[k+' '+n+' is cheering you on','See it in Friends › Notices'],shared:(n,t)=>['🤝 '+n+' wants to share «'+t+'» with you','Answer in Friends › Notices'],many:n=>['🔔 You have '+n+' notices from friends','See them in Friends › Notices']}};
async function fromFriends(uid,u,since,ref){
  if(u.fn===0)return[];const t=T[u.lang]||T.en,out=[];
  for(const k of ['gifts','req','cheers'])for(const d of (await db.collection(`${k}/${uid}/in`).where('at','>',since).where('at','<=',now).limit(10).get()).docs){
    const x=d.data(),name=String(x.n||'').slice(0,40)||'?';if(k!='cheers'||CHEER[x.k])out.push(t[k](name,CHEER[x.k]))}
  const inv=(await db.collection('shared').where('inv','array-contains',uid).limit(20).get()).docs,old=u.shn||[],ids=inv.map(d=>d.id);
  for(const d of inv)if(!old.includes(d.id)){const x=d.data();out.push(t.shared(String(x.names?.[x.owner]||'?').slice(0,40),String(x.f?.t||'').slice(0,80)))}
  if(ids.join()!=old.join())await ref.update({shn:ids});
  return out.length>3?[t.many(out.length)]:out}
for(const doc of (await db.collection('users').get()).docs){
  const u=doc.data(),tokens=Object.keys(u.tok||{}),sent=u.sent||now,bad=new Set();
  // Only what fell due since the last run, and not reminders more than an hour old
  const due=(u.al||[]).filter(a=>a.at>sent&&a.at<=now&&now-a.at<LATE);
  for(const a of tokens.length?due:[]){
    const r=await fcm.sendEachForMulticast({tokens,data:{title:String(a.t),body:String(a.b),tag:String(a.k)},webpush:{headers:{Urgency:'high',TTL:'3600'}}});
    r.responses.forEach((x,i)=>{if(x.success)n++;else if(GONE.includes(x.error?.code))bad.add(tokens[i])});
  }
  if(tokens.length)for(const [i,[title,body]] of (await fromFriends(doc.id,u,sent,doc.ref).catch(()=>[])).entries()){
    const r=await fcm.sendEachForMulticast({tokens,data:{title,body,go:'nt',tag:`fr-${now}-${i}`},webpush:{headers:{Urgency:'high',TTL:'86400'}}});
    r.responses.forEach((x,j)=>{if(x.success)m++;else if(GONE.includes(x.error?.code))bad.add(tokens[j])});
  }
  // Devices that no longer exist are forgotten
  await doc.ref.update('sent',now,...[...bad].flatMap(t=>[new FieldPath('tok',t),FieldValue.delete()]));
}
console.log(`Sent ${n} reminders and ${m} notices from friends.`);

// New suggestions go as a notice to the phone of whoever makes Questby (their user ID is the QB_ADMIN_UID secret).
// They stay in Firestore to read them whole in the console; each one is sent only once
const ADMIN=process.env.QB_ADMIN_UID,KIND={idea:'Idea',bug:'Something does not work',other:'Other'};
if(ADMIN){
  const tokens=Object.keys((await db.doc(`users/${ADMIN}`).get()).data()?.tok||{});
  const list=tokens.length?(await db.collection('sugg').where('pushed','==',false).limit(50).get()).docs:[];
  for(const d of list){const x=d.data();
    await fcm.sendEachForMulticast({tokens,data:{title:`💡 ${KIND[x.k]||'Suggestion'} · ${String(x.n||'').slice(0,40)}`,body:String(x.t||'').slice(0,180),tag:'sg-'+d.id},webpush:{headers:{Urgency:'normal',TTL:'86400'}}});
    await d.ref.update({pushed:true});
  }
  console.log(`Sent ${list.length} suggestions.`);
}
