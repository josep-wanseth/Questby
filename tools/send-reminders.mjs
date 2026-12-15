// Sends the reminders that are due to every device of every player.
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
let n=0;
for(const doc of (await db.collection('users').get()).docs){
  const u=doc.data(),tokens=Object.keys(u.tok||{}),sent=u.sent||now,bad=new Set();
  // Only what fell due since the last run, and not reminders more than an hour old
  const due=(u.al||[]).filter(a=>a.at>sent&&a.at<=now&&now-a.at<LATE);
  for(const a of tokens.length?due:[]){
    const r=await fcm.sendEachForMulticast({tokens,data:{title:String(a.t),body:String(a.b),tag:String(a.k)},webpush:{headers:{Urgency:'high',TTL:'3600'}}});
    r.responses.forEach((x,i)=>{if(x.success)n++;else if(GONE.includes(x.error?.code))bad.add(tokens[i])});
  }
  // Devices that no longer exist are forgotten
  await doc.ref.update('sent',now,...[...bad].flatMap(t=>[new FieldPath('tok',t),FieldValue.delete()]));
}
console.log(`Sent ${n} reminders.`);
