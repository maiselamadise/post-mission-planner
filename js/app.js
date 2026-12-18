// App shell, navigation, event wiring and startup
function renderApp(){
 const u=me(),keys=Object.keys(RES);
 $("#root").innerHTML=`<header class="top"><h1>Post-Mission Planner</h1><div><span>${esc(u.name)}</span><button class="btn ghost sm" id="acct">Account</button> <button class="btn ghost sm" id="out">Log out</button><button class="burger" aria-label="Menu" aria-expanded="false"><span class="bars"></span></button></div></header>
 <nav aria-label="Sections"><button data-v="dash" ${view==="dash"?'aria-current="page"':""}>Journey</button>${keys.map(k=>`<button data-v="${k}" ${view===k?'aria-current="page"':""}>${RES[k].label}</button>`).join("")}<button class="tzbtn" data-tz>Time zones</button></nav>
 <main>${view==="dash"?dash():list(view)}</main>`;
}

function render(){db.session&&me()?renderApp():renderAuth()}
document.addEventListener("click",e=>{
 const t=e.target.closest("button");if(!t)return;
 if(t.dataset.show){const i=document.getElementById(t.dataset.show),h=i.type==="password";i.type=h?"text":"password";t.textContent=h?"Hide":"Show";t.setAttribute("aria-label",(h?"Hide ":"Show ")+t.getAttribute("aria-label").replace(/^(Show|Hide) /,""));return}
 if(t.id==="acgo")return saveAcct();
 if(t.id==="dsave"){if(saveForm()){$("#dlg").close();renderApp()}return}
 if(t.id==="acct")return openAcct();
 if(t.dataset.tz!==undefined)return openTz();
 if(t.id==="tclose")return $("#tdlg").close();
 if(t.id==="tadd"){const z=$("#tzsel").value,a=mine("tz");if(z&&!a.includes(z)&&z!==myTz()){a.push(z);setMine("tz",a)}return tzRows()}
 if(t.dataset.tzdel){setMine("tz",mine("tz").filter(z=>z!==t.dataset.tzdel));return tzRows()}
 if(t.id==="acancel")return $("#adlg").close();
 if(t.dataset.m){mode=t.dataset.m;msg="";return renderAuth()}
 if(t.id==="out"){db.session=null;save();mode="login";return render()}
 if(t.dataset.v){view=t.dataset.v;filter="All";return renderApp()}
 if(t.dataset.verse!==undefined){verse=rv();return renderApp()}
 if(t.dataset.f){filter=t.dataset.f;return renderApp()}
 if(t.dataset.add!==undefined)return openForm(null);
 if(t.dataset.edit)return openForm(t.dataset.edit);
 if(t.dataset.del){if(t.dataset.armed){setMine(view,mine(view).filter(x=>x.id!==t.dataset.del));renderApp()}else{t.dataset.armed="1";t.textContent="Confirm delete";setTimeout(()=>{if(t.isConnected){delete t.dataset.armed;t.textContent="Delete"}},4000)}return}
 if(t.id==="dcancel")$("#dlg").close();
});
document.addEventListener("submit",e=>{e.preventDefault();if(e.target.id==="af")submitAuth()});
document.addEventListener("keydown",e=>{
 if(e.key!=="Enter"||e.target.tagName!=="INPUT")return;
 const id={acf:"acgo",form:"dsave"}[e.target.closest("form")?.id];
 if(id){e.preventDefault();document.getElementById(id).click()}
});
render();