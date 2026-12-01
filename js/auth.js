// Login, registration and account settings

// Remembered login: the email is kept for prefill, and the password goes to the
// browser's own credential store (never written as plain text by this app).
const rememberedEmail=()=>{try{return localStorage.getItem(EMAIL_KEY)||""}catch(_){return ""}};
async function savePassword(email,pw,name){
 try{if(window.PasswordCredential&&navigator.credentials&&navigator.credentials.store)
  await navigator.credentials.store(new PasswordCredential({id:email,password:pw,name:name||email}))}catch(_){}
}
function rememberLogin(email,pw,name,keep){
 try{keep?localStorage.setItem(EMAIL_KEY,email):localStorage.removeItem(EMAIL_KEY)}catch(_){}
 if(keep)savePassword(email,pw,name);
}
let triedFill=false;
async function fillSaved(){
 if(triedFill||mode!=="login"||!window.PasswordCredential||!navigator.credentials)return;
 triedFill=true;
 try{const c=await navigator.credentials.get({password:true,mediation:"optional"});
  if(c&&c.type==="password"&&mode==="login"&&$("#e")&&$("#p")){$("#e").value=c.id;$("#p").value=c.password}}catch(_){}
}
const pwField=(id,l,ac,ph)=>`<label for="${id}">${l}</label><div class="pw"><input id="${id}" name="${id==='p'?'password':id}" type="password" autocomplete="${ac}" placeholder="${ph}"><button type="button" class="eye" data-show="${id}" aria-label="Show ${l.toLowerCase()}">Show</button></div>`;
function renderAuth(){
 $("#root").innerHTML=`<div class="auth"><div class="card"><h1>Post-Mission Planner</h1><p class="lead">Plan your next chapter, spiritually and professionally, in one place.</p>
 <div class="tabs" role="tablist"><button class="tab" role="tab" data-m="login" aria-selected="${mode==="login"}">Log in</button><button class="tab" role="tab" data-m="register" aria-selected="${mode==="register"}">Create account</button></div>
 <form id="af" novalidate>${mode==="register"?`<label for="n">Name</label><input id="n" autocomplete="name">`:""}
 <label for="e">Email</label><input id="e" name="email" type="email" autocomplete="username" value="${esc(rememberedEmail())}">
 ${pwField("p","Password",mode==="login"?"current-password":"new-password","At least 8 characters")}${mode==="register"?pwField("c","Confirm password","new-password","Re-enter your password"):""}
 ${mode==="login"?`<label class="check"><input id="rm" type="checkbox" checked> Remember me on this device</label>`:""}
 <p class="err" role="alert">${esc(msg)}</p><button type="submit" id="authgo" class="btn" style="width:100%;margin-top:8px">${mode==="login"?"Log in":"Create account"}</button></form></div></div>`;
 if(mode==="login")fillSaved();
}
async function submitAuth(){
 const e=$("#e").value.trim().toLowerCase(),p=$("#p").value,n=mode==="register"?$("#n").value.trim():"";
 if(!/^\S+@\S+\.\S+$/.test(e))return fail("Enter a valid email address.");
 if(p.length<8)return fail("Password must be at least 8 characters.");
 if(mode==="register"&&p!==$("#c").value)return fail("Passwords don't match.");
 if(mode==="register"){
  if(!n)return fail("Enter your name.");
  if(db.users.some(u=>u.email===e))return fail("An account with this email already exists. Log in instead.");
  const u={id:"u"+Date.now(),name:n,email:e,hash:await hash(p,e)};db.users.push(u);db.session=u.id;
 }else{
  const u=db.users.find(x=>x.email===e);
  if(!u||u.hash!==await hash(p,e))return fail("Email or password is incorrect.");
  db.session=u.id;
 }
 rememberLogin(e,p,me().name,mode==="register"||($("#rm")?$("#rm").checked:true));
 msg="";view="dash";verse=rv();save();render();
}
function fail(m){msg=m;const el=document.querySelector(".err");if(el)el.textContent=m;}

function openAcct(){
 const u=me();$("#aerr").textContent="";
 $("#afields").innerHTML=`<label for="a-n">Name</label><input id="a-n" value="${esc(u.name)}" autocomplete="name"><label for="a-e">Email</label><input id="a-e" type="email" value="${esc(u.email)}" autocomplete="username"><p class="hint">To change your password, enter a new one. Leave it blank to keep the current one.</p>${pwField("a-np","New password","new-password","At least 8 characters")}${pwField("a-nc","Confirm new password","new-password","Re-enter new password")}${pwField("a-cp","Current password","current-password","Required to save changes")}`;
 $("#adlg").showModal();
}
async function saveAcct(){
 const u=me(),n=$("#a-n").value.trim(),e=$("#a-e").value.trim().toLowerCase(),np=$("#a-np").value,nc=$("#a-nc").value,cp=$("#a-cp").value,er=m=>{$("#aerr").textContent=m};
 if(!n)return er("Enter your name.");
 if(!/^\S+@\S+\.\S+$/.test(e))return er("Enter a valid email address.");
 if(db.users.some(x=>x.id!==u.id&&x.email===e))return er("Another account already uses this email.");
 if(np&&np.length<8)return er("New password must be at least 8 characters.");
 if(np!==nc)return er("New passwords don't match.");
 if(!cp)return er("Enter your current password to save changes.");
 if(await hash(cp,u.email)!==u.hash)return er("Current password is incorrect.");
 u.name=n;u.hash=await hash(np||cp,e);u.email=e;save();savePassword(e,np||cp,n);try{if(localStorage.getItem(EMAIL_KEY))localStorage.setItem(EMAIL_KEY,e)}catch(_){}$("#adlg").close();renderApp();
}
