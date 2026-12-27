const modules = [
 {id:"dashboard",name:"Overview",title:"Dashboard",desc:"Check API connectivity and choose a banking operation.",ops:[]},
 {id:"accounts",name:"Accounts",title:"Customer accounts",desc:"Onboard customers, maintain account details and manage balances.",ops:[
  op("Create account","POST","/accounts","Create a customer account. Aadhaar and bank name are RAML query parameters.",[f("aadhaarNumber","Aadhaar number","text",true,{query:true,min:12,max:12}),f("bankName","Bank name","select",true,{query:true,options:["HDFC","SBI","APGVB","AXIS","ICICI","YES","KOTAK MAHINDRA","UNION BANK OF INDIA","BANK OF BARODA","PUNJAB NATIONAL","CANARA","INDIAN","UCO","CENTRAL BANK OF INDIA","IOB","FEDERAL","INDUSIND","APGB","SAPTAGIRI GRAMEENA","APCOB","DCCBS"]}),f("FullName","Full name","text",true),f("dateOfBirth","Date of birth","date",true),f("mobileNumber","Mobile number","tel",true),f("email","Email","email",true),f("address","Address","text",true)]),
  op("List accounts","GET","/accounts","Optionally filter by account status.",[f("status","Account status","select",false,{query:true,options:["ACTIVE","INACTIVE"]})]),
  op("Get account","GET","/accounts/{accountNumber}","Retrieve one account by account number.",[f("accountNumber","Account number","text",true,{path:true})]),
  op("Update account","PATCH","/accounts/{accountNumber}","Update customer contact details.",[f("accountNumber","Account number","text",true,{path:true}),f("FullName","Full name","text"),f("mobileNumber","Mobile number","tel",true),f("address","Address","text"),f("email","Email","email",true)]),
  op("Delete account","DELETE","/accounts/{accountNumber}","Permanently delete an account. Confirm before submitting.",[f("accountNumber","Account number","text",true,{path:true})],{confirm:"Delete this account? This action cannot be undone."}),
  op("Deposit money","POST","/accounts/{accountNumber}/deposit","Credit the account with a deposit amount.",[f("accountNumber","Account number","text",true,{path:true}),f("amount","Amount (INR)","number",true,{min:1})]),
  op("Withdraw money","POST","/accounts/{accountNumber}/withdraw","Withdraw from an account. Available-balance rules are enforced by the API.",[f("accountNumber","Account number","text",true,{path:true}),f("amount","Amount (INR)","number",true,{min:1})]),
  op("Transaction history","GET","/accounts/{accountNumber}/transactions","View transaction history for an account.",[f("accountNumber","Account number","text",true,{path:true})])
 ]},
 {id:"otp",name:"OTP",title:"OTP authentication",desc:"Generate and verify one-time passwords.",ops:[
  op("Generate OTP","POST","/auth/otp/generate","Send an OTP for a supported purpose.",[f("mobileNumber","10-digit mobile number","tel",true,{min:10,max:10}),f("purpose","Purpose","select",true,{options:["LOGIN","ACCOUNT_CREATION","PASSWORD_RESET","MONEY_TRANSFER"]})]),
  op("Verify OTP","POST","/auth/otp/verify","Verify the OTP received by the customer.",[f("mobileNumber","Mobile number","tel",true),f("otp","6-digit OTP","text",true,{min:6,max:6})])
 ]},
 {id:"payments",name:"Payments",title:"Payment channels",desc:"Submit UPI, IMPS, NEFT and RTGS payment requests through the existing API flows.",ops:[
  ...["imps","neft","rtgs"].map(x=>op(x.toUpperCase()+" transfer","POST","/payments/"+x,"Submit a "+x.toUpperCase()+" transfer request.",[f("fromAccount","Source account","text",true),f("beneficiaryAccount","Beneficiary account","text",true),f("beneficiaryName","Beneficiary name","text",true),f("ifscCode","IFSC code","text",true),f("amount","Amount (INR)","number",true,{min:1}),f("remarks","Remarks","text") ])),
  op("UPI transfer","POST","/payments/upi","Transfer using a UPI ID.",[f("fromAccount","Source account","text",true),f("upiId","Beneficiary UPI ID","text",true),f("amount","Amount (INR)","number",true,{min:1}),f("remarks","Remarks","text")])
 ]},
 {id:"cards",name:"Cards",title:"Card services",desc:"Apply for debit or credit cards and retrieve cards linked to an account.",ops:[
  op("Apply for card","POST","/cards","Create a card request.",[f("accountNumber","Account number","text",true),f("cardType","Card type","select",true,{options:["DEBIT","CREDIT"]}),f("network","Network","select",true,{options:["VISA","MASTERCARD","RUPAY"]})]),
  op("List cards","GET","/cards","Retrieve cards for an account.",[f("accountNumber","Account number","text",true,{query:true})])
 ]},
 {id:"loans",name:"Loans",title:"Loan services",desc:"Submit loan applications and retrieve application details.",ops:[
  op("Apply for loan","POST","/loans","Submit a loan application.",[f("accountNumber","Account number","text",true),f("loanType","Loan type","select",true,{options:["PERSONAL","HOME","VEHICLE","EDUCATION","GOLD","BUSINESS"]}),f("loanAmount","Loan amount (INR)","number",true,{min:1}),f("tenure","Tenure (months)","number",true,{min:1}),f("annualIncome","Annual income (INR)","number",true,{min:1})]),
  op("List account loans","GET","/loans","Retrieve loan applications for an account.",[f("accountNumber","Account number","text",true,{query:true})]),
  op("Get loan application","GET","/loans/{applicationId}","Retrieve one loan by application ID.",[f("applicationId","Application ID","text",true,{path:true})])
 ]},
 {id:"deposits",name:"Deposits",title:"Fixed and recurring deposits",desc:"Open and view fixed-deposit and recurring-deposit records.",ops:[
  op("Open fixed deposit","POST","/fixed-deposits","Create a fixed deposit.",[f("accountNumber","Account number","text",true),f("amount","Amount (INR)","number",true,{min:1000}),f("tenureMonths","Tenure (months)","number",true,{min:1}),f("interestPayout","Interest payout","select",true,{options:["MONTHLY","QUARTERLY","MATURITY"]})]),
  op("List fixed deposits","GET","/fixed-deposits","Retrieve fixed deposits for an account.",[f("accountNumber","Account number","text",true,{query:true})]),
  op("Open recurring deposit","POST","/recurring-deposits","Create a recurring deposit.",[f("accountNumber","Account number","text",true),f("monthlyAmount","Monthly amount (INR)","number",true,{min:1}),f("tenureMonths","Tenure (months)","number",true,{min:1})]),
  op("List recurring deposits","GET","/recurring-deposits","Retrieve recurring deposits for an account.",[f("accountNumber","Account number","text",true,{query:true})])
 ]},
 {id:"beneficiaries",name:"Beneficiaries",title:"Beneficiary management",desc:"Add, view and remove registered beneficiaries.",ops:[
  op("Add beneficiary","POST","/beneficiaries","Register a beneficiary for an owner account.",[f("accountNumber","Owner account number","text",true),f("beneficiaryName","Beneficiary name","text",true),f("beneficiaryAccount","Beneficiary account number","text",true),f("ifscCode","IFSC code","text",true,{pattern:"^[A-Z]{4}0[A-Z0-9]{6}$"}),f("bankName","Bank name","text",true),f("nickname","Nickname","text")]),
  op("List beneficiaries","GET","/beneficiaries","List beneficiaries registered to an account.",[f("accountNumber","Owner account number","text",true,{query:true})]),
  op("Get beneficiary","GET","/beneficiaries/{beneficiaryId}","Retrieve beneficiary details by ID.",[f("beneficiaryId","Beneficiary ID","text",true,{path:true})]),
  op("Delete beneficiary","DELETE","/beneficiaries/{beneficiaryId}","Remove a beneficiary. Confirm before submitting.",[f("beneficiaryId","Beneficiary ID","text",true,{path:true})],{confirm:"Delete this beneficiary?"})
 ]},
 {id:"transfers",name:"Transfers",title:"Money transfers",desc:"Transfer to a registered beneficiary and retrieve transfer history.",ops:[
  op("Create money transfer","POST","/money-transfer","Transfer funds using a registered beneficiary ID.",[f("fromAccount","Source account","text",true),f("beneficiaryId","Beneficiary ID","text",true),f("transferMode","Transfer mode","select",true,{options:["IMPS","NEFT","RTGS","UPI"]}),f("amount","Amount (INR)","number",true,{min:1}),f("remarks","Remarks","text")]),
  op("Transfer history","GET","/money-transfer","Retrieve money-transfer history for an account.",[f("accountNumber","Account number","text",true,{query:true})])
 ]},
 {id:"salary",name:"Salary",title:"Salary credits",desc:"Credit salary and retrieve salary records.",ops:[
  op("Credit salary","POST","/salary","Submit a salary-credit request.",[f("accountNumber","12-digit account number","text",true,{min:12,max:12}),f("employerName","Employer name","text",true,{min:2,max:100}),f("monthlySalary","Monthly salary (INR)","number",true,{min:1}),f("salaryDate","Salary date","date",true),f("remarks","Remarks","text")]),
  op("Salary history","GET","/salary","Retrieve salary history, optionally filtered by year and month.",[f("accountNumber","Account number","text",true,{query:true}),f("year","Year","number",false,{query:true,min:2000,max:2100}),f("month","Month (1-12)","number",false,{query:true,min:1,max:12})]),
  op("Get salary record","GET","/salary/{salaryId}","Retrieve a salary record by salary ID.",[f("salaryId","Salary ID","text",true,{path:true})])
 ]},
 {id:"whatsapp",name:"WhatsApp",title:"WhatsApp assistance",desc:"Send a customer-assistance message using the API's required UltraMsg token query parameter.",ops:[
  op("Send WhatsApp message","POST","/assistance/whatsapp","Send a message to a mobile number with country code. Token is sent as a query parameter and is not stored.",[f("token","UltraMsg API token","password",true,{query:true,secret:true}),f("mobileNumber","Mobile number with country code","tel",true,{min:10,max:15}),f("message","Message","textarea",true,{max:4096,full:true})])
 ]}
];
function f(name,label,type="text",required=false,extra={}){return {name,label,type,required,...extra}}
function op(title,method,path,description,fields=[],extra={}){return {title,method,path,description,fields,...extra}}
const $ = s => document.querySelector(s);
function apiHeaders(extra={}){return {...extra};}
let active="dashboard";
const navIcons={dashboard:"⌂",accounts:"▤",otp:"◈",payments:"↗",cards:"▭",loans:"⌂",deposits:"▥",beneficiaries:"♧",transfers:"⇄",salary:"▣",whatsapp:"◌"};
function renderTabs(){
  $("#tabs").innerHTML=modules.map(m=>'<button class="tab '+(m.id===active?'active':'')+'" data-tab="'+m.id+'"><span class="nav-icon">'+(navIcons[m.id]||"•")+'</span><span>'+esc(m.name)+'</span>'+(m.id==="dashboard"?'<span class="nav-chevron">›</span>':'')+'</button>').join("");
  $("#tabs").querySelectorAll("button").forEach(b=>b.addEventListener("click",()=>{active=b.dataset.tab;render();}));
}
function render(){
  renderTabs();
  const m=modules.find(x=>x.id===active);
  $("#section-eyebrow").textContent=active==="dashboard"?"YOUR FINANCIAL HOME":m.name.toUpperCase();
  $("#section-title").textContent=active==="dashboard"?"Banking, made personal.":m.title;
  $("#section-description").textContent=active==="dashboard"?"A clearer view of your banking services, all in one place.":m.desc;
  $("#crumb-current").textContent=m.name.toUpperCase();
  $("#workspace-title").textContent=active==="dashboard"?"Explore your banking":"Available "+m.name.toLowerCase()+" services";
  $("#health-check").style.display=active==="dashboard"?"inline-flex":"none";
  const grid=$("#operation-grid");
  if(active==="dashboard"){
    const tiles=modules.filter(x=>x.id!=="dashboard").map(m=>'<button class="service-tile" data-service="'+m.id+'"><span class="tile-icon">'+(navIcons[m.id]||"•")+'</span><span class="tile-copy"><strong>'+esc(m.name)+'</strong><small>'+esc(m.desc.split(".")[0])+'</small></span><span class="tile-arrow">↗</span></button>').join("");
    grid.innerHTML='<section class="dashboard-intro"><div class="intro-copy"><span class="intro-kicker">WELCOME TO UNIVERSAL</span><h3>Your money.<br><em>Your way.</em></h3><p>Manage everyday banking with a set of connected services designed around you.</p><button class="intro-action" id="explore-accounts">Explore accounts <span>→</span></button></div><div class="intro-art" aria-hidden="true"><div class="art-orbit orbit-one"></div><div class="art-orbit orbit-two"></div><div class="art-card"><div class="art-card-top"><span>UNIVERSAL</span><span>◈</span></div><div class="art-chip"></div><div class="art-card-bottom"><span>YOUR BANKING, SIMPLIFIED</span><b>••••  ••••  ••••  ••••</b></div></div><div class="art-glow"></div></div></section><div class="service-section-head"><div><p class="eyebrow">ALL IN ONE PLACE</p><h3>Explore services</h3></div><span>'+modules.length+' service areas</span></div><div class="service-grid">'+tiles+'</div><article class="op-card health-card"><div class="op-head"><div><h3>Banking service connection</h3><p>Check the availability of the connected banking API.</p></div><span class="method">GET · /health</span></div><p class="hint">Your requests are securely routed through this application's server-side gateway. Backend configuration is managed by the application owner.</p><div class="op-actions"><button class="primary" id="dash-health">Check connection</button></div><div class="result" id="dash-result"></div></article>';
    $("#dash-health").addEventListener("click",()=>health($("#dash-result")));
    $("#explore-accounts").addEventListener("click",()=>{active="accounts";render();});
    grid.querySelectorAll("[data-service]").forEach(b=>b.addEventListener("click",()=>{active=b.dataset.service;render();}));
    return;
  }
  grid.innerHTML=m.ops.map((o,i)=>cardMarkup(o,active+"-"+i)).join("");
  m.ops.forEach((o,i)=>bindCard(o,active+"-"+i));
}
function cardMarkup(o,id){
  const fields=o.fields.map(x=>fieldMarkup(x,id)).join("");
  return '<article class="op-card" id="card-'+id+'"><div class="op-head"><div><span class="op-kicker">BANKING SERVICE</span><h3>'+esc(o.title)+'</h3><p>'+esc(o.description)+'</p></div><span class="method '+o.method.toLowerCase()+'">'+o.method+'</span></div><form class="op-form" data-id="'+id+'"><div class="fields">'+fields+'</div><div class="op-actions"><button class="primary" type="submit">Continue <span>→</span></button><span class="hint">'+esc(o.method+" "+o.path)+'</span></div></form><div class="result" id="result-'+id+'"></div></article>';
}
function fieldMarkup(x,id){
  const req=x.required?'required':'';
  const reqText=x.required?'':' <span class="optional">(optional)</span>';
  let control='';
  const attrs=(x.min!==undefined?' minlength="'+x.min+'"':'')+(x.max!==undefined?' maxlength="'+x.max+'"':'')+(x.pattern?' pattern="'+esc(x.pattern)+'"':'')+(x.min!==undefined&&x.type==="number"?' min="'+x.min+'"':'')+(x.max!==undefined&&x.type==="number"?' max="'+x.max+'"':'');
  if(x.type==="select")control='<select name="'+x.name+'" '+req+'><option value="">Choose…</option>'+x.options.map(v=>'<option value="'+esc(v)+'">'+esc(v)+'</option>').join("")+'</select>';
  else if(x.type==="textarea")control='<textarea name="'+x.name+'" rows="3" '+req+attrs+' placeholder="Enter '+esc(x.label.toLowerCase())+'"></textarea>';
  else control='<input name="'+x.name+'" type="'+x.type+'" '+req+attrs+' '+(x.type==="number"?'step="any"':'')+' autocomplete="off" placeholder="Enter '+esc(x.label.toLowerCase())+'">';
  return '<div class="field '+(x.full?'full':'')+'"><label>'+esc(x.label)+reqText+'</label>'+control+'</div>';
}
function bindCard(o,id){
  const form=document.querySelector('form[data-id="'+id+'"]');
  form.addEventListener("submit",async e=>{
    e.preventDefault();
    if(o.confirm&&!confirm(o.confirm))return;
    const btn=form.querySelector("button");btn.disabled=true;btn.textContent="Processing…";
    const data=new FormData(form);let path=o.path,body={},query={};
    for(const field of o.fields){
      const raw=data.get(field.name);if(raw===null||raw==="")continue;
      const value=field.type==="number"?Number(raw):raw;
      if(field.path)path=path.replace("{"+field.name+"}",encodeURIComponent(raw));
      else if(field.query)query[field.name]=raw;
      else body[field.name]=value;
    }
    const qs=new URLSearchParams(query).toString();const url=base()+path+(qs?"?"+qs:"");
    try{
      const response=await fetch(url,{method:o.method,headers:apiHeaders(o.method==="GET"||o.method==="DELETE"?{"Accept":"application/json"}:{"Content-Type":"application/json","Accept":"application/json"}),...(o.method==="GET"||o.method==="DELETE"?{}:{body:JSON.stringify(body)})});
      const raw=await response.text();let payload;try{payload=raw?JSON.parse(raw):"(empty response)"}catch{payload=raw}
      showResult($("#result-"+id),response.status,response.statusText,payload);
      if(response.ok)$("#connection-label").textContent="Services available";
    }catch(err){showResult($("#result-"+id),"NETWORK","Request failed",{error:err.message,help:"Please try again. If the issue continues, contact your banking service administrator."});}
    finally{btn.disabled=false;btn.textContent="Continue →";}
  });
}
function base(){return "/api";}
function showResult(el,status,label,payload){
  el.className="result "+(typeof status==="number"&&status>=200&&status<300?"ok":"bad");
  el.innerHTML='<div class="result-bar"><strong>'+esc(String(status)+" "+label)+'</strong><span>Service response</span></div><pre></pre>';
  el.querySelector("pre").textContent=typeof payload==="string"?payload:JSON.stringify(payload,null,2);
  if(typeof status==="number"&&status>=200&&status<300){
    $("#metric-status").textContent="Available";$("#connection-label").textContent="Services available";
    $("#connection-label").previousElementSibling.style.background="#69d6b6";
  }else $("#metric-status").textContent="Unavailable";
}
async function health(target){
  const btn=$("#health-check");if(btn){btn.disabled=true;btn.textContent="Checking…";}
  try{
    const r=await fetch(base()+"/health",{headers:apiHeaders({Accept:"application/json"})});
    const t=await r.text();let p;try{p=t?JSON.parse(t):"(empty response)"}catch{p=t}
    showResult(target,r.status,r.statusText,p);
  }catch(e){showResult(target,"NETWORK","Request failed",{error:e.message,help:"Please try again or contact your banking service administrator."});}
  finally{if(btn){btn.disabled=false;btn.innerHTML="<span>↻</span> Check service";}}
}
$("#health-check").addEventListener("click",()=>health($("#dash-result")));
function esc(v){return String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
render();
