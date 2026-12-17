// Runs first: old saves move to the new key names, and the theme is set before the page draws
try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k.startsWith('sidequest')){const n='questby'+k.slice(9);if(localStorage.getItem(n)==null)localStorage.setItem(n,localStorage.getItem(k))}}}catch{}
{let a='dark';try{a=JSON.parse(localStorage.getItem('questby'))?.ap||a}catch{}if(a!='auto')document.documentElement.dataset.theme=a}
