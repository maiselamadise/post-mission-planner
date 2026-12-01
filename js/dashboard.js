// Journey dashboard view
function dash(){
 const tp=TRACKS.map(t=>({...t,pct:trackPct(t)})),total=Math.round(tp.reduce((s,t)=>s+t.pct,0)/tp.length);
 const last=mine("bishop").map(x=>x.date).sort().pop(),days=last?Math.floor((Date.now()-new Date(last+"T00:00"))/864e5):null;
 const mins=mine("workout").filter(w=>w.date===today()).reduce((s,w)=>s+(+w.minutes||0),0);
 const bOk=days!==null&&days<14,wOk=mins>=30;
 const nx=PW.find(x=>left(x[1])>=0),nd=nx?left(nx[1]):null;
 const pw=nx&&nd<=30?`<div class="todo">BYU-Pathway ${nx[0]} application closes ${fmtD(nx[1])} (${nd===0?"today":nd+" day"+(nd===1?"":"s")+" left"}). <a href="https://apply.byupathway.edu" target="_blank" rel="noopener" style="color:inherit">Apply</a></div>`:"";
 return `<div class="verse"><q>${esc(verse[0])}</q><small>${esc(verse[1])}</small><br><button class="btn ghost sm" data-verse>Another verse</button></div>
 <div class="journey"><div class="card" style="width:100%"><div class="sum"><span class="big">${total}%</span><div><h2>${total===100?"Journey complete":"Your journey so far"}</h2><small style="color:var(--muted)">Spiritual and career growth move forward together.</small></div></div>
 ${tp.map(t=>`<div class="track" style="--c:var(--${t.k})"><b>${t.name}</b><div class="rail" role="img" aria-label="${t.name} ${t.pct}%"><i style="width:${t.pct}%"></i>${[25,50,75,100].map(m=>`<u class="${t.pct>=m?"on":""}" style="left:${m}%"></u>`).join("")}</div><span>${t.pct}%</span></div>`).join("")}
 <div class="areas">${TRACKS.flatMap(t=>t.areas.map(k=>`<div style="--c:var(--${t.k})"><div class="area"><span>${RES[k].label}</span><span>${Math.round(score(k)*100)}%</span></div><div class="mini"><i style="width:${score(k)*100}%"></i></div></div>`)).join("")}</div></div>
 <div><h3 style="margin-bottom:10px">Reminders</h3><div class="rem">
 <div class="${bOk?"":"todo"}">${bOk?`<span class="done-msg">Bishop meeting on track.</span> Last meeting ${days} day${days===1?"":"s"} ago.`:`Time to meet with your bishop. Meetings are every two weeks. ${last?`Last one was ${fmtD(last)}.`:"None recorded yet."}`}</div>
 <div class="${wOk?"":"todo"}">${wOk?`<span class="done-msg">Workout goal met today.</span> ${mins} minutes logged.`:`${mins} of 30 workout minutes logged today.`}</div>${pw}</div></div></div>`;
}

