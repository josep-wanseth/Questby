// SideQuest real weather. The weather of the city you write in Settings, from Open-Meteo (free, no account).
// Only the city name (to find it) and its coordinates (for the weather) are sent, nothing else from your game.
window.Weather=(()=>{
const GEO='https://geocoding-api.open-meteo.com/v1/search',API='https://api.open-meteo.com/v1/forecast',CK='sidequest-wx',AGE=30*6e4;
// Cities with that name: up to 5, to pick one
async function find(q,lang){const r=await fetch(`${GEO}?name=${encodeURIComponent(q)}&count=5&language=${lang}&format=json`);if(!r.ok)throw Error(r.status);const j=await r.json();
 return(j.results||[]).map(x=>({n:x.name,a:[x.admin1,x.country].filter(Boolean).join(', '),lat:+x.latitude.toFixed(3),lon:+x.longitude.toFixed(3)}))}
// Weather codes (WMO) grouped in the six kinds the map can show
const kind=c=>c>=95?'storm':c>=71&&c<=77||c==85||c==86?'snow':c>=51&&c<=67||c>=80&&c<=82?'rain':c==45||c==48?'fog':c>=2?'cloud':'clear';
// The weather now. Kept for 30 minutes on this device, apart from the game
async function now(lat,lon){const k=lat+','+lon;try{const c=JSON.parse(localStorage.getItem(CK));if(c?.k==k&&Date.now()-c.t<AGE)return c.w}catch{}
 const r=await fetch(`${API}?latitude=${lat}&longitude=${lon}&current=temperature_2m,weather_code,is_day&timezone=auto`);if(!r.ok)throw Error(r.status);
 const c=(await r.json()).current,w={c:Math.round(c.temperature_2m),k:kind(c.weather_code),d:c.is_day,code:c.weather_code,t:Date.now()};
 try{localStorage.setItem(CK,JSON.stringify({k,t:Date.now(),w}))}catch{}return w}
// The last weather saved, even if old: for when there is no connection
const last=()=>{try{return JSON.parse(localStorage.getItem(CK))?.w||null}catch{return null}};
// Seasons by month (winter is December to February); south of the equator they are the other way round
const season=(d,lat)=>{const n=['winter','winter','spring','spring','spring','summer','summer','summer','autumn','autumn','autumn','winter'][d.getMonth()];return lat<0?{winter:'summer',summer:'winter',spring:'autumn',autumn:'spring'}[n]:n};
const icon=w=>w.k=='clear'?(w.d?'☀️':'🌙'):w.k=='cloud'?(w.code==2&&w.d?'⛅':'☁️'):{fog:'🌫️',rain:'🌧️',snow:'❄️',storm:'⛈️'}[w.k];
const NAME={clear:_t('Clear|weather'),cloud:_t('Cloudy'),fog:_t('Fog'),rain:_t('Rain'),snow:_t('Snow'),storm:_t('Storm')};
// The layer over the map: falling drops or flakes, mist or cloud shadows. It never takes taps
const rnd=i=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)};
const many=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const drops=n=>many(n,i=>`<i class="wd" style="left:${(rnd(i)*110-5).toFixed(1)}%;animation-delay:${(-rnd(i+.5)*1.2).toFixed(2)}s;animation-duration:${(.7+rnd(i+.9)*.4).toFixed(2)}s;top:${(rnd(i+.2)*100).toFixed(1)}%"></i>`);
function layer(w){if(!w)return'';const k=w.k;
 if(k=='rain')return`<div class="wx wx-rain">${drops(90)}</div>`;
 if(k=='storm')return`<div class="wx wx-storm"><b class="wdim"></b>${drops(140)}<b class="wfl"></b></div>`;
 if(k=='snow')return`<div class="wx wx-snow">${many(70,i=>`<i class="ws" style="left:${(rnd(i)*100).toFixed(1)}%;width:${(3+rnd(i+.4)*4).toFixed(1)}px;animation-delay:${(-rnd(i+.7)*9).toFixed(2)}s;animation-duration:${(6+rnd(i+.3)*5).toFixed(1)}s;top:${(rnd(i+.2)*100).toFixed(1)}%"></i>`)}</div>`;
 if(k=='fog')return`<div class="wx wx-fog">${many(5,i=>`<i class="wf" style="top:${18+i*16}%;animation-delay:${-i*7}s"></i>`)}</div>`;
 if(k=='cloud')return`<div class="wx wx-cloud">${many(4,i=>`<i class="wc" style="top:${10+i*22}%;animation-delay:${-i*11}s"></i>`)}</div>`;
 return''}
return{find,now,last,season,icon,layer,NAME,kind}})();
