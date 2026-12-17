// Photos and videos: always kept on this phone (IndexedDB), and copied to the player's Google Drive when they connect it.
// Drive uses the drive.file permission: Questby only sees the files it creates itself, inside a «Questby» folder.
// The game only keeps small references ({id, v, did}); the files never go into the saved game.
window.Media=(()=>{
const DB='questby-media',ST='m',TK='questby-drive',FK='questby-drive-folder';
const API='https://www.googleapis.com/drive/v3',UP='https://www.googleapis.com/upload/drive/v3';
let dbp=null,tok=null,tokAt=0,gsi=null;
const db=()=>dbp??=new Promise((ok,no)=>{const r=indexedDB.open(DB,1);r.onupgradeneeded=()=>r.result.createObjectStore(ST);r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});
const tx=async(mode,f)=>{const d=await db();return new Promise((ok,no)=>{const t=d.transaction(ST,mode),s=t.objectStore(ST),r=f(s);t.oncomplete=()=>ok(r?.result);t.onerror=()=>no(t.error)})};
const put=(id,v)=>tx('readwrite',s=>s.put(v,id)),get=id=>tx('readonly',s=>s.get(id)),del=id=>tx('readwrite',s=>s.delete(id)),
 keys=()=>tx('readonly',s=>s.getAllKeys());
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,8);
// Photos: at most 1280 px on the long side, JPEG, aiming at about 200 KB
async function shrink(file){const img=await createImageBitmap(file).catch(()=>null);if(!img)return file;
 const k=Math.min(1,1280/Math.max(img.width,img.height)),c=document.createElement('canvas');c.width=Math.round(img.width*k);c.height=Math.round(img.height*k);
 c.getContext('2d').drawImage(img,0,0,c.width,c.height);let q=.82,b;
 do{b=await new Promise(r=>c.toBlob(r,'image/jpeg',q));q-=.12}while(b&&b.size>230000&&q>.3);return b||file}
// Videos: up to 30 seconds and 40 MB
const vidLen=f=>new Promise(ok=>{const v=document.createElement('video');v.preload='metadata';v.onloadedmetadata=()=>{URL.revokeObjectURL(v.src);ok(v.duration)};v.onerror=()=>ok(0);v.src=URL.createObjectURL(f)});
async function add(file){const v=file.type.startsWith('video/');let blob=file;
 if(v){const d=await vidLen(file);if(d>31)throw Object.assign(new Error('long'),{code:'long'});if(file.size>40e6)throw Object.assign(new Error('big'),{code:'big'})}
 else blob=await shrink(file);
 const id=uid();await put(id,{b:blob,t:blob.type||file.type,at:Date.now()});return{id,v:v?1:0}}
// --- Google Drive ---
const on=()=>localStorage.getItem(TK)=='yes'&&!!window.GOOGLE_CLIENT_ID;
const loadGsi=()=>gsi??=new Promise((ok,no)=>{if(window.google?.accounts?.oauth2)return ok();const s=document.createElement('script');s.src='https://accounts.google.com/gsi/client';s.async=true;s.onload=ok;s.onerror=no;document.head.append(s)});
// The access token lasts about an hour. Asking again shows Google's window only the first time
async function token(ask){if(tok&&Date.now()-tokAt<50*60e3)return tok;if(!ask)return null;await loadGsi();
 tok=await new Promise((ok,no)=>google.accounts.oauth2.initTokenClient({client_id:window.GOOGLE_CLIENT_ID,scope:'https://www.googleapis.com/auth/drive.file',
  callback:r=>r.error?no(new Error(r.error)):ok(r.access_token),error_callback:e=>no(new Error(e.type))}).requestAccessToken({prompt:''}));tokAt=Date.now();return tok}
const hd=t=>({Authorization:'Bearer '+t});
async function folder(t){let f=localStorage.getItem(FK);if(f){const r=await fetch(`${API}/files/${f}?fields=id,trashed`,{headers:hd(t)});if(r.ok&&!(await r.json()).trashed)return f}
 const q=encodeURIComponent("name='Questby' and mimeType='application/vnd.google-apps.folder' and trashed=false");
 const l=await (await fetch(`${API}/files?q=${q}&fields=files(id)`,{headers:hd(t)})).json();f=l.files?.[0]?.id;
 if(!f){const r=await fetch(`${API}/files?fields=id`,{method:'POST',headers:{...hd(t),'Content-Type':'application/json'},body:JSON.stringify({name:'Questby',mimeType:'application/vnd.google-apps.folder'})});if(!r.ok)throw new Error('folder');f=(await r.json()).id}
 localStorage.setItem(FK,f);return f}
async function connect(){const t=await token(true);await folder(t);localStorage.setItem(TK,'yes');return true}
const disconnect=()=>{localStorage.setItem(TK,'no');tok=null};
// Uploads one file; returns its Drive id
async function upload(id,name){const t=await token(false);if(!t)return null;const x=await get(id);if(!x)return null;const f=await folder(t);
 const meta={name:name||id,parents:[f]},fd=new FormData();fd.append('metadata',new Blob([JSON.stringify(meta)],{type:'application/json'}));fd.append('file',x.b);
 const r=await fetch(`${UP}/files?uploadType=multipart&fields=id`,{method:'POST',headers:hd(t),body:fd});if(r.status==403)throw Object.assign(new Error('full'),{code:'full'});if(!r.ok)return null;return (await r.json()).id}
// A URL to show it: from this phone, or downloaded from Drive (and kept on the phone)
const urls={};
async function url(m){if(urls[m.id])return urls[m.id];let x=await get(m.id);
 if(!x&&m.did){const t=await token(false);if(t){const r=await fetch(`${API}/files/${m.did}?alt=media`,{headers:hd(t)});if(r.ok){const b=await r.blob();x={b,t:b.type,at:Date.now()};await put(m.id,x)}}}
 return x?urls[m.id]=URL.createObjectURL(x.b):null}
async function size(){let n=0,p=0,v=0;for(const k of await keys()){const x=await get(k);if(!x)continue;n+=x.b.size;x.t?.startsWith('video')?v++:p++}return{n,p,v}}
async function remove(m){await del(m.id).catch(()=>{});const t=await token(false);if(t&&m.did)await fetch(`${API}/files/${m.did}`,{method:'DELETE',headers:hd(t)}).catch(()=>{})}
// A plain .zip (stored, no compression: photos and videos are already compressed)
const CRC=(()=>{const t=new Uint32Array(256);for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;t[n]=c>>>0}return t})();
const crc=b=>{let c=~0;for(let i=0;i<b.length;i++)c=CRC[(c^b[i])&255]^(c>>>8);return~c>>>0};
async function zip(files){const enc=new TextEncoder(),parts=[],cen=[];let off=0;const d=new Date(),dt=((d.getHours()<<11)|(d.getMinutes()<<5)|(d.getSeconds()>>1)),dd=(((d.getFullYear()-1980)<<9)|((d.getMonth()+1)<<5)|d.getDate());
 for(const[name,blob]of files){const n=enc.encode(name),b=new Uint8Array(await blob.arrayBuffer()),c=crc(b),h=new DataView(new ArrayBuffer(30));
  h.setUint32(0,0x04034b50,1);h.setUint16(4,20,1);h.setUint16(6,0x800,1);h.setUint16(8,0,1);h.setUint16(10,dt,1);h.setUint16(12,dd,1);h.setUint32(14,c,1);h.setUint32(18,b.length,1);h.setUint32(22,b.length,1);h.setUint16(26,n.length,1);h.setUint16(28,0,1);
  parts.push(h.buffer,n,b);const e=new DataView(new ArrayBuffer(46));e.setUint32(0,0x02014b50,1);e.setUint16(4,20,1);e.setUint16(6,20,1);e.setUint16(8,0x800,1);e.setUint16(10,0,1);e.setUint16(12,dt,1);e.setUint16(14,dd,1);e.setUint32(16,c,1);e.setUint32(20,b.length,1);e.setUint32(24,b.length,1);e.setUint16(28,n.length,1);e.setUint32(42,off,1);
  cen.push(e.buffer,n);off+=30+n.length+b.length}
 const cs=cen.reduce((a,x)=>a+(x.byteLength??x.length),0),end=new DataView(new ArrayBuffer(22));end.setUint32(0,0x06054b50,1);end.setUint16(8,files.length,1);end.setUint16(10,files.length,1);end.setUint32(12,cs,1);end.setUint32(16,off,1);
 return new Blob([...parts,...cen,end.buffer],{type:'application/zip'})}
return{zip,add,url,on,connect,disconnect,upload,token,size,remove,get,folderUrl:()=>localStorage.getItem(FK)?'https://drive.google.com/drive/folders/'+localStorage.getItem(FK):''}})();
