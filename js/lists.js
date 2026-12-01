// List views, resource panels and add/edit form
function itemHtml(k,r){
 const R=RES[k];let t=r.title||"",sub="",extra="";
 if(k==="bishop")t="Meeting on "+fmtD(r.date);
 if(k==="workout"){t=`${r.title||"Workout"}, ${r.minutes||0} min`;sub=fmtD(r.date)}
 if(k==="dating")sub=fmtD(r.date);
 if(r.status)extra=`<span class="pill" style="--c:var(${SC[r.status]})">${r.status}</span>`;
 if(r.progress!==undefined)extra=`<div class="mini" style="--c:var(--ca)" role="img" aria-label="${r.progress}%"><i style="width:${+r.progress||0}%"></i></div><small style="color:var(--muted)">${+r.progress||0}% complete</small>`;
 return `<div class="item"><div><h3>${esc(t)}</h3>${sub?`<p>${esc(sub)}</p>`:""}${extra?`<div>${extra}</div>`:""}${r.notes?`<p>${esc(r.notes)}</p>`:""}</div><div class="acts"><button class="btn ghost sm" data-edit="${r.id}">Edit</button><button class="btn ghost sm del" data-del="${r.id}">Delete</button></div></div>`;
}
function linksPanel(k){
 const L={spiritual:[["My Institute","https://myinstitute.churchofjesuschrist.org","Find institute classes near you or online, and register."]],dating:[["Mutual dating app","https://mutual.app","Mutual is an independent app, not run by the Church. You must be 18 or older."]]}[k];
 if(!L)return"";
 return `<div class="card res" style="width:100%"><div class="links">${L.map(([n,u])=>`<a class="btn" href="${u}" target="_blank" rel="noopener">${n}</a>`).join("")}</div><small>${L[0][2]}</small></div>`;
}
function careerPanel(){
 return `<div class="card res" style="width:100%"><div class="links"><a class="btn" href="https://www.byupathway.edu" target="_blank" rel="noopener">BYU-Pathway</a><a class="btn" href="https://apply.byupathway.edu" target="_blank" rel="noopener">Apply to BYU-Pathway</a><a class="btn" href="https://pef.churchofjesuschrist.org" target="_blank" rel="noopener">PEF</a><a class="btn" href="https://www.linkedin.com" target="_blank" rel="noopener">LinkedIn</a></div>
 <h3 style="margin-bottom:6px">BYU-Pathway calendar deadlines</h3>
 ${PW.map(([b,a,s])=>{const d=left(a),cls=d<0?"past":d<=14?"soon":"";return `<div class="dl ${cls}"><span><b>${b}</b>: apply by ${fmtD(a)}<br><small>Courses start ${fmtD(s)}</small></span><span class="when">${d<0?"Closed":d===0?"Due today":d+" day"+(d===1?"":"s")+" left"}</span></div>`}).join("")}
 <small>Deadlines are 11:59 p.m. UTC. Later 2027 blocks aren't published yet. <a href="https://studentservices.byupathway.edu/studentservices/academic-calendar" target="_blank" rel="noopener" style="color:inherit">See the full academic calendar</a>.</small></div>`;
}
function list(k){
 const R=RES[k],hasSt=R.f.some(f=>f[0]==="status");let rows=[...mine(k)];
 if(hasSt&&filter!=="All")rows=rows.filter(r=>r.status===filter);
 rows.sort((a,b)=>(b.date||b.id).localeCompare(a.date||a.id));
 return `<div class="head"><h2>${R.label}</h2><button class="btn" data-add>Add ${R.one}</button></div>
 ${k==="career"?careerPanel():linksPanel(k)}
 ${hasSt?`<div class="chips" role="group" aria-label="Filter by status">${["All",...ST].map(s=>`<button class="chip" data-f="${s}" aria-pressed="${filter===s}">${s}</button>`).join("")}</div>`:""}
 ${rows.length?rows.map(r=>itemHtml(k,r)).join(""):`<div class="empty">${mine(k).length?"No records match this filter.":`No ${R.label.toLowerCase()} yet. Add your first ${R.one} to start tracking.`}</div>`}`;
}

function openForm(id){
 const R=RES[view],rec=id?mine(view).find(x=>x.id===id):{};editId=id;
 $("#dt").textContent=(id?"Edit ":"Add ")+R.one;$("#derr").textContent="";
 $("#fields").innerHTML=R.f.map(([n,l,t,o])=>{const v=rec[n]??(t==="date"?today():t==="select"?o[0]:t==="number"&&n==="progress"?0:"");
  const c=t==="textarea"?`<textarea id="f-${n}">${esc(v)}</textarea>`:t==="select"?`<select id="f-${n}">${o.map(x=>`<option ${x===v?"selected":""}>${esc(x)}</option>`).join("")}</select>`:`<input id="f-${n}" type="${t}" value="${esc(v)}" ${t==="number"?'min="0"'+(n==="progress"?' max="100"':""):""}>`;
  return `<label for="f-${n}">${l}</label>${c}`}).join("");
 $("#dlg").showModal();
}
function saveForm(){
 const R=RES[view],rec={};
 for(const [n,l,t] of R.f){let v=$("#f-"+n).value.trim();
  if(t==="number"){v=Number(v);if(isNaN(v)||v<0||(n==="progress"&&v>100)){$("#derr").textContent=`${l}: enter a number${n==="progress"?" from 0 to 100":""}.`;return false}}
  if((t==="text"||t==="date")&&!v){$("#derr").textContent=`${l} is required.`;return false}
  rec[n]=v}
 const a=mine(view);
 if(editId){const i=a.findIndex(x=>x.id===editId);a[i]={...a[i],...rec}}else a.push({id:"r"+Date.now(),...rec});
 setMine(view,a);return true;
}

