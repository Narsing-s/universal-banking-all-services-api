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
let activeOperation=0;
function renderTabs(){$("#tabs").innerHTML=modules.map(m=>'<button class="tab '+(m.id===active?'active':'')+'" data-tab="'+m.id+'">'+m.name+'</button>').join("");$("#tabs").querySelectorAll("button").forEach(b=>b.addEventListener("click",()=>{active=b.dataset.tab;activeOperation=0;render()}));}
function render(){renderTabs();const m=modules.find(x=>x.id===active);$("#section-eyebrow").textContent=m.name.toUpperCase();$("#section-title").textContent=m.title;$("#section-description").textContent=m.desc;$("#health-check").style.display=active==="dashboard"?"inline-block":"none";const grid=$("#operation-grid");if(active==="dashboard"){grid.innerHTML='<article class="op-card"><div class="op-head"><div><h3>API connectivity</h3><p>Test the MuleSoft health endpoint before using the operations.</p></div><span class="method">GET</span></div><p class="hint">The console sends GET /health through the same-origin /api proxy. The browser does not call the MuleSoft host directly.</p><div class="op-actions"><button class="primary" id="dash-health">Run health check</button></div><div class="result" id="dash-result"></div></article><article class="op-card"><div class="op-head"><div><h3>How to use this console</h3><p>Choose a module, then open one operation at a time.</p></div><span class="method">GUIDE</span></div><p class="hint">Each banking operation now has its own workspace and dedicated response viewer. Results show the original HTTP status and raw response body returned by MuleSoft.</p><p class="hint">All existing API routes, request methods, query parameters, JSON body fields, validations and confirmation prompts are preserved. No mock banking transactions are generated by this frontend.</p></article>';$("#dash-health").addEventListener("click",()=>health($("#dash-result")));return}if(activeOperation>=m.ops.length)activeOperation=0;grid.innerHTML='<nav class="operation-picker" aria-label="Choose an operation">'+m.ops.map((o,i)=>'<button type="button" class="operation-choice '+(i===activeOperation?"selected":"")+'" data-operation="'+i+'"><span class="operation-choice-method">'+esc(o.method)+'</span><strong>'+esc(o.title)+'</strong><small>'+esc(o.description)+'</small></button>').join("")+'</nav><section class="operation-stage" aria-live="polite">'+cardMarkup(m.ops[activeOperation],active+"-"+activeOperation)+'</section>';grid.querySelectorAll("[data-operation]").forEach(b=>b.addEventListener("click",()=>{activeOperation=Number(b.dataset.operation);render()}));bindCard(m.ops[activeOperation],active+"-"+activeOperation);}
function cardMarkup(o,id){const fields=o.fields.map(x=>fieldMarkup(x,id)).join("");return '<article class="op-card operation-form-card" id="card-'+id+'"><div class="op-head"><div><span class="eyebrow">SELECTED OPERATION</span><h3>'+esc(o.title)+'</h3><p>'+esc(o.description)+'</p></div><span class="method '+o.method.toLowerCase()+'">'+o.method+'</span></div><form class="op-form" data-id="'+id+'"><div class="fields">'+fields+'</div><div class="op-actions"><button class="primary" type="submit">Run operation</button><span class="hint">'+esc(o.method+" "+o.path)+'</span></div></form><section class="response-workspace" aria-label="Operation response"><div class="response-heading"><div><strong>Response</strong><span>Original MuleSoft HTTP status and response body</span></div><span class="response-live">LIVE OUTPUT</span></div><div class="result result-placeholder" id="result-'+id+'"><div class="result-placeholder-content">The response for this operation will appear here after you run it.</div></div></section></article>'}
function fieldMarkup(x,id){const req=x.required?'required':'';const reqText=x.required?'':' <span class="optional">(optional)</span>';let control='';const attrs=(x.min!==undefined?' minlength="'+x.min+'"':'')+(x.max!==undefined?' maxlength="'+x.max+'"':'')+(x.pattern?' pattern="'+esc(x.pattern)+'"':'')+(x.min!==undefined&&x.type==="number"?' min="'+x.min+'"':'')+(x.max!==undefined&&x.type==="number"?' max="'+x.max+'"':'');if(x.type==="select"){control='<select name="'+x.name+'" '+req+'><option value="">Choose…</option>'+x.options.map(v=>'<option value="'+esc(v)+'">'+esc(v)+'</option>').join("")+'</select>'}else if(x.type==="textarea"){control='<textarea name="'+x.name+'" rows="3" '+req+attrs+' placeholder="Enter '+esc(x.label.toLowerCase())+'"></textarea>'}else{control='<input name="'+x.name+'" type="'+x.type+'" '+req+attrs+' '+(x.type==="number"?'step="any"':'')+' autocomplete="off" placeholder="Enter '+esc(x.label.toLowerCase())+'">'}return '<div class="field '+(x.full?'full':'')+'"><label>'+esc(x.label)+reqText+'</label>'+control+'</div>'}
function bindCard(o,id){
 const form=document.querySelector('form[data-id="'+id+'"]');
 let pendingIdempotencyKey=null,pendingFingerprint=null;
 form.addEventListener("submit",async e=>{
  e.preventDefault();
  if(o.confirm&&!confirm(o.confirm))return;
  const btn=form.querySelector("button");btn.disabled=true;btn.textContent="Processing…";
  const data=new FormData(form);let path=o.path,body={},query={};
  for(const field of o.fields){
   const raw=data.get(field.name);if(raw===null||raw==="")continue;
   const value=field.type==="number"?Number(raw):raw;
   if(field.path)path=path.replace("{"+field.name+"}",encodeURIComponent(raw));
   else if(field.query)query[field.name]=raw;else body[field.name]=value;
  }
  const qs=new URLSearchParams(query).toString(),url=base()+path+(qs?"?"+qs:"");
  const isAccountCreate=o.method==="POST"&&o.path==="/accounts";
  const fingerprint=JSON.stringify({path,query,body});
  if(isAccountCreate&&(!pendingIdempotencyKey||pendingFingerprint!==fingerprint)){
   pendingIdempotencyKey=(globalThis.crypto&&typeof globalThis.crypto.randomUUID==="function")?globalThis.crypto.randomUUID():"acct-"+Date.now()+"-"+Math.random().toString(36).slice(2);
   pendingFingerprint=fingerprint;
  }
  const headers=apiHeaders(o.method==="GET"||o.method==="DELETE"?{"Accept":"application/json"}:{"Content-Type":"application/json","Accept":"application/json"});
  if(isAccountCreate)headers["Idempotency-Key"]=pendingIdempotencyKey;
  try{
   const response=await fetch(url,{method:o.method,headers,...(o.method==="GET"||o.method==="DELETE"?{}:{body:JSON.stringify(body)})});
   const raw=await response.text();showResult($("#result-"+id),response.status,response.statusText,raw);
   if(response.ok){$("#connection-label").textContent="API reachable";if(isAccountCreate){pendingIdempotencyKey=null;pendingFingerprint=null;}}
  }catch(err){
   showResult($("#result-"+id),"NETWORK","Request failed",{error:err.message,help:"Check the API base URL, that MuleSoft is running, and CORS configuration for this frontend origin."});
  }finally{btn.disabled=false;btn.textContent="Run operation";}
 });
}
function base(){return "/api"}
function responseLabel(key){
 const known={accountNumber:"Account number",accountNo:"Account number",account_number:"Account number",ifsc:"IFSC code",ifscCode:"IFSC code",ifsc_code:"IFSC code",branch:"Branch",branchName:"Branch name",branch_name:"Branch name",customerName:"Customer name",fullName:"Customer name",transactionId:"Transaction ID",transaction_id:"Transaction ID",referenceId:"Reference ID",reference_id:"Reference ID",utr:"UTR",applicationId:"Application ID",beneficiaryName:"Beneficiary name",beneficiaryAccount:"Beneficiary account",mobileNumber:"Mobile number",email:"Email address",createdAt:"Created at",updatedAt:"Updated at",status:"Status",message:"Message",description:"Description",amount:"Amount",balance:"Available balance",availableBalance:"Available balance",openingBalance:"Opening balance",closingBalance:"Closing balance",interestRate:"Interest rate",loanAmount:"Loan amount",monthlySalary:"Monthly salary",currency:"Currency",type:"Type",mode:"Transfer mode"};
 return known[key]||String(key).replace(/([a-z0-9])([A-Z])/g,"$1 $2").replace(/[_-]+/g," ").replace(/^./,s=>s.toUpperCase());
}
function responseValue(key,value){
 if(value===null||value===undefined||value==="")return "—";
 const k=String(key).toLowerCase();
 if(/account(number|no)?|card(number|no)?|aadhaar|mobile(number)?|phone(number)?/.test(k)){
  const s=String(value);return s.length>4?"•••• "+s.slice(-4):"••••";
 }
 if(typeof value==="boolean")return value?"Yes":"No";
 if(typeof value==="number"&&/(amount|balance|salary|deposit|withdraw|loan|interest|fee|charge)/i.test(key)){
  try{return new Intl.NumberFormat("en-IN",{style:"currency",currency:"INR",maximumFractionDigits:2}).format(value)}catch(_){}
 }
 if(typeof value==="string"&&/date|time|createdat|updatedat/i.test(key)){
  const d=new Date(value);if(!Number.isNaN(d.getTime()))return d.toLocaleString("en-IN",{dateStyle:"medium",timeStyle:"short"});
 }
 if(typeof value==="object")return Array.isArray(value)?value.length+" item(s)":"Details available";
 return String(value);
}
function responseFields(data){
 if(data===null||typeof data!=="object")return '<div class="bank-response-value">'+esc(String(data))+'</div>';
 if(Array.isArray(data))return responseArray(data);
 const entries=Object.entries(data).filter(([k])=>!/^stacktrace$/i.test(k));
 if(!entries.length)return '<p class="bank-response-empty">The API returned an empty object.</p>';
 return '<div class="bank-response-fields">'+entries.map(([key,value])=>{
  if(value&&typeof value==="object"&&!Array.isArray(value)){
   return '<section class="bank-response-group"><h4>'+esc(responseLabel(key))+'</h4>'+responseFields(value)+'</section>';
  }
  if(Array.isArray(value)){
   return '<section class="bank-response-group"><h4>'+esc(responseLabel(key))+'</h4>'+responseArray(value)+'</section>';
  }
  const raw=String(key).toLowerCase();
  const tone=/(status|result)/.test(raw)?(/success|approved|completed|active|posted/i.test(String(value))?"positive":/fail|reject|error|pending/i.test(String(value))?"caution":""):"";
  return '<div class="bank-response-field"><span>'+esc(responseLabel(key))+'</span><strong class="'+tone+'">'+esc(responseValue(key,value))+'</strong></div>';
 }).join("")+'</div>';
}
function responseArray(items){
 if(!items.length)return '<p class="bank-response-empty">No records were returned.</p>';
 if(items.every(x=>x&&typeof x==="object"&&!Array.isArray(x))){
  const keys=[...new Set(items.flatMap(x=>Object.keys(x)))].filter(k=>!/^stacktrace$/i.test(k)).slice(0,8);
  return '<div class="bank-response-table-wrap"><table class="bank-response-table"><thead><tr>'+keys.map(k=>'<th>'+esc(responseLabel(k))+'</th>').join("")+'</tr></thead><tbody>'+items.map(item=>'<tr>'+keys.map(k=>'<td>'+esc(responseValue(k,item[k]))+'</td>').join("")+'</tr>').join("")+'</tbody></table></div>';
 }
 return '<ol class="bank-response-list">'+items.map(x=>'<li>'+esc(typeof x==="object"?JSON.stringify(x):String(x))+'</li>').join("")+'</ol>';
}
function showResult(el,status,label,payload){
 const successful=typeof status==="number"&&status>=200&&status<300;
 const raw=typeof payload==="string"?payload:JSON.stringify(payload,null,2);
 let parsed=null,hasJson=false;
 if(typeof payload!=="string"){parsed=payload;hasJson=true}
 else if(payload.trim()){try{parsed=JSON.parse(payload);hasJson=true}catch(_){}}
 const statusText=String(status)+" "+label;
 let summary="The request was processed by the banking API.";
 if(!successful)summary="The API request needs attention. Review the message and technical response below.";
 if(parsed&&typeof parsed==="object"&&!Array.isArray(parsed)){
  const msg=parsed.message||parsed.error||parsed.description;
  if(msg)summary=String(msg);
 }else if(typeof parsed==="string"&&parsed)summary=parsed;
 const content=hasJson?responseFields(parsed):'<div class="bank-response-value">'+(raw.trim()?esc(raw):"The API returned no response body.")+'</div>';
 el.className="result "+(successful?"ok":"bad");
 el.innerHTML='<div class="result-bar"><strong>'+esc(statusText)+'</strong><span>'+(successful?"Banking response":"API response")+'</span></div><div class="bank-response"><div class="bank-response-summary"><span class="bank-response-icon">'+(successful?"✓":"!")+'</span><div><strong>'+(successful?"Request response":"Request not completed")+'</strong><p>'+esc(summary)+'</p></div></div><div class="bank-response-content">'+content+'</div><details class="bank-technical"><summary>Technical response (original API body)</summary><pre></pre></details></div>';
 el.querySelector(".bank-technical pre").textContent=raw;
 if(successful){$("#metric-status").textContent="Reachable";$("#connection-label").textContent="API reachable";$("#connection-label").previousElementSibling.style.background="#66d9d0"}else{$("#metric-status").textContent="Check required"}
}
async function health(target){const btn=$("#health-check");if(btn){btn.disabled=true;btn.textContent="Checking…"}try{const r=await fetch(base()+"/health",{headers:apiHeaders({Accept:"application/json"})});const raw=await r.text();showResult(target,r.status,r.statusText,raw)}catch(e){showResult(target,"NETWORK","Request failed",{error:e.message,help:"Confirm MuleSoft is running on the configured URL and that CORS allows this frontend origin."})}finally{if(btn){btn.disabled=false;btn.textContent="Check API health"}}}
$("#health-check").addEventListener("click",()=>health($("#dash-result")));
function esc(v){return String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
render();