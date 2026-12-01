// Local storage, shared state and small helpers
const KEY="pmp-v1";
let db={users:[],data:{},session:null};
try{db=JSON.parse(localStorage.getItem(KEY))||db}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(db))}catch(e){}};
const $=s=>document.querySelector(s);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const today=()=>new Date().toISOString().slice(0,10);
const fmtD=d=>d?new Date(d+"T00:00").toLocaleDateString(undefined,{day:"numeric",month:"short",year:"numeric"}):"";
async function hash(pw,salt){try{const b=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(salt+":"+pw));return[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,"0")).join("")}catch(e){let h1=0xdeadbeef,h2=0x41c6ce57,x=salt+":"+pw;for(let i=0;i<x.length;i++){const c=x.charCodeAt(i);h1=Math.imul(h1^c,2654435761);h2=Math.imul(h2^c,1597334677)}h1=Math.imul(h1^(h1>>>16),2246822507)^Math.imul(h2^(h2>>>13),3266489909);h2=Math.imul(h2^(h2>>>16),2246822507)^Math.imul(h1^(h1>>>13),3266489909);return(4294967296*(2097151&h2)+(h1>>>0)).toString(16)}}
let view="dash",filter="All",mode="login",verse=VERSES[0],editId=null,msg="";
const me=()=>db.users.find(u=>u.id===db.session);
const mine=k=>((db.data[db.session]||{})[k])||[];
const setMine=(k,v)=>{(db.data[db.session]=db.data[db.session]||{})[k]=v;save()};
const rv=()=>VERSES[Math.floor(Math.random()*VERSES.length)];

const left=d=>Math.ceil((Date.parse(d+"T23:59:00Z")-Date.now())/864e5);
