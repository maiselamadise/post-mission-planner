// Time zone dialog
let tzTimer=null;
const myTz=()=>Intl.DateTimeFormat().resolvedOptions().timeZone;
const tzName=z=>z.replace(/_/g," ").replace("/",", ");
const tzTime=z=>new Date().toLocaleTimeString(undefined,{timeZone:z,hour:"numeric",minute:"2-digit",second:"2-digit"});
const tzDay=z=>new Date().toLocaleDateString(undefined,{timeZone:z,weekday:"short",day:"numeric",month:"short"});
function tzDiff(z){const d=new Date(),a=new Date(d.toLocaleString("en-US",{timeZone:z})),b=new Date(d.toLocaleString("en-US",{timeZone:myTz()})),h=Math.round((a-b)/18e5)/2;return h===0?"Same time as you":(h>0?"+":"")+h+" h from you"}
function tzRows(){
 const my=myTz();
 $("#tzrows").innerHTML=[my,...mine("tz").filter(z=>z!==my)].map((z,i)=>`<div class="tzr"><div><b>${esc(tzName(z))}</b><small>${i===0?"Your time zone":tzDiff(z)}</small></div><div style="display:flex;gap:10px;align-items:center"><div class="t"><span data-z="${esc(z)}">${tzTime(z)}</span><small data-d="${esc(z)}">${tzDay(z)}</small></div>${i?`<button class="btn ghost sm del" data-tzdel="${esc(z)}" aria-label="Remove ${esc(tzName(z))}">Remove</button>`:""}</div></div>`).join("");
}
function tickTz(){document.querySelectorAll("[data-z]").forEach(e=>e.textContent=tzTime(e.dataset.z));document.querySelectorAll("[data-d]").forEach(e=>e.textContent=tzDay(e.dataset.d))}
function openTz(){
 let zs=[];try{zs=Intl.supportedValuesOf("timeZone")}catch(e){}
 if(!zs.length)zs=["Africa/Johannesburg","Africa/Lagos","America/New_York","America/Denver","America/Los_Angeles","America/Sao_Paulo","Europe/London","Europe/Madrid","Asia/Manila","Asia/Tokyo","Australia/Sydney","Pacific/Auckland"];
 $("#tzsel").innerHTML=zs.map(z=>`<option value="${esc(z)}">${esc(tzName(z))}</option>`).join("");
 tzRows();$("#tdlg").showModal();clearInterval(tzTimer);tzTimer=setInterval(tickTz,1000);
}
$("#tdlg").addEventListener("close",()=>clearInterval(tzTimer));
