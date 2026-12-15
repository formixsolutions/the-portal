
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const role=document.body.dataset.role||"admin", page=document.body.dataset.page||"dashboard";
const roleNames={owner:"Owner",admin:"Admin",pms:"PMS User",seller:"Seller"};
const storeKey="portal_demo_v1";
function getData(){try{return JSON.parse(localStorage.getItem(storeKey))||{orders:[],products:[],reviews:[],refunds:[],commissions:[],sellers:[],pmsUsers:[],messages:[],notifications:[]}}catch(e){return {}}}
function saveData(d){localStorage.setItem(storeKey,JSON.stringify(d))}
function toast(msg){let t=$("#toast");if(!t)return;t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2600)}
function go(path){location.href=path}
function initShell(){
  const side=$("#sidebar"), toggle=$("#mobiletoggle"); if(toggle)toggle.onclick=()=>side.classList.toggle("open");
  const logout=$("#logout");if(logout)logout.onclick=()=>{sessionStorage.removeItem("portal_demo_role");go("../../login.html")};
  const search=$("#globalSearch");if(search)search.addEventListener("keydown",e=>{if(e.key==="Enter")toast("Search UI ready — connect the backend search endpoint.")});
  $$(".nav a").forEach(a=>{if(a.dataset.page===page)a.classList.add("active")});
}
function seed(){
 let d=getData();
 if(!d.seeded){
 d.orders=[{ref:"ORD-1001",customer:"Ali Raza",product:"Wireless Headphones",seller:"Tech Store",pms:"Sara Khan",date:"2026-12-12",amount:12500,status:"completed"},{ref:"ORD-1002",customer:"Ayesha Malik",product:"Smart Watch",seller:"Gadget Hub",pms:"Ahmed Shah",date:"2026-12-13",amount:18500,status:"processing"},{ref:"ORD-1003",customer:"Usman Tariq",product:"Bluetooth Speaker",seller:"Tech Store",pms:"Sara Khan",date:"2026-12-14",amount:7800,status:"pending"}];
 d.products=[{name:"Wireless Headphones",sku:"WH-001",price:12500,seller:"Tech Store",status:"active"},{name:"Smart Watch",sku:"SW-002",price:18500,seller:"Gadget Hub",status:"active"},{name:"Bluetooth Speaker",sku:"BS-003",price:7800,seller:"Tech Store",status:"active"}];
 d.sellers=[{name:"Tech Store",email:"tech@example.com",phone:"0300-0000000",status:"active"},{name:"Gadget Hub",email:"gadget@example.com",phone:"0301-0000000",status:"active"}];
 d.pmsUsers=[{name:"Sara Khan",email:"sara@example.com",status:"active"},{name:"Ahmed Shah",email:"ahmed@example.com",status:"active"}];
 d.reviews=[{ref:"REV-001",order:"ORD-1001",product:"Wireless Headphones",user:"Sara Khan",rating:5,status:"pending",text:"Great product quality."}];
 d.refunds=[{ref:"RFD-001",order:"ORD-1002",recipient:"Ahmed Shah",file:"refund-slip-demo.pdf",status:"available"}];
 d.commissions=[{ref:"COM-001",recipient:"Sara Khan",order:"ORD-1001",amount:1250,status:"pending"},{ref:"COM-002",recipient:"Tech Store",order:"ORD-1002",amount:1850,status:"approved"}];
 d.messages=[{from:"Admin",to:"Sara Khan",subject:"Welcome",body:"Welcome to the portal.",date:"2026-12-14",read:false}];
 d.notifications=[{title:"Welcome to the portal",body:"Your demo workspace is ready.",date:"Just now",read:false}];
 d.seeded=true;saveData(d);
 }
}
function statCard(label,value,icon,sub="Updated just now"){return `<div class="stat"><div class="stat-top"><span>${label}</span><span class="stat-icon">${icon}</span></div><strong>${value}</strong><small>${sub}</small></div>`}
function dashboard(){
 let d=getData(), isAdmin=["owner","admin"].includes(role);
 let stats= role==="owner"?[["Admins","3","♙"],["PMS Users",d.pmsUsers.length,"♟"],["Sellers",d.sellers.length,"▣"],["Total Orders",d.orders.length,"▤"]]:
 role==="admin"?[["PMS Users",d.pmsUsers.length,"♟"],["Total Orders",d.orders.length,"▤"],["Reviews",d.reviews.length,"★"],["Sellers",d.sellers.length,"▣"]]:
 role==="pms"?[["My Orders",d.orders.filter(x=>x.pms==="Sara Khan").length,"▤"],["Reviews Submitted",d.reviews.length,"★"],["Refund Slips",d.refunds.length,"▧"],["My Commission","PKR 1,250","▣"]]:
 [["My Products",d.products.length,"▧"],["My Orders",d.orders.length,"▤"],["Product Reviews",d.reviews.length,"★"],["My Commission","PKR 1,850","▣"]];
 let links= role==="admin"?[["Orders","orders","▣"],["Review Queue","reviews","★"],["Upload Refund Slip","refunds","▤"],["Manage Sellers","sellers","▣"],["Manage Products","products","▧"],["PMS Users","pms-users","♙"]]:
 role==="pms"?[["Submit Review","submit-review","★"],["My Orders","orders","▤"],["Refund Slips","refunds","▧"],["My Commissions","commissions","▣"]]:
 role==="seller"?[["My Products","products","▧"],["My Orders","orders","▤"],["Product Reviews","reviews","★"],["My Commissions","commissions","▣"]]:
 [["Admin Accounts","admins","♙"],["Reports","reports","▥"],["Activity Logs","activity-logs","◷"],["System Settings","settings","⚙"]];
 let rows=d.orders.slice(0,5).map(o=>`<tr><td><b>${o.ref}</b></td><td>${o.customer}</td><td>${o.product}</td><td>${o.date}</td><td><span class="status ${o.status}">${o.status}</span></td></tr>`).join("");
 $("#content").innerHTML=`<div class="stats">${stats.map(s=>statCard(...s)).join("")}</div><div class="grid2"><section class="panel"><div class="panelhead"><h2>Recent Orders</h2><a href="${role}/orders.html">View all →</a></div><div class="tablewrap"><table><thead><tr><th>Order ID</th><th>Customer</th><th>Product</th><th>Date</th><th>Status</th></tr></thead><tbody>${rows||"<tr><td colspan='5'>No orders yet</td></tr>"}</tbody></table></div></section><section class="panel"><div class="panelhead"><h2>Recent Activity</h2><a href="${role}/notifications.html">View all →</a></div><div class="activity"><div class="activityitem"><span class="activityicon">★</span><div><b>Review submitted</b><small>New review is waiting for moderation · 2 min ago</small></div></div><div class="activityitem"><span class="activityicon">▤</span><div><b>Refund slip available</b><small>A refund slip was added · 1 hour ago</small></div></div><div class="activityitem"><span class="activityicon">▣</span><div><b>Commission updated</b><small>Commission record changed · Yesterday</small></div></div></div></section></div><div class="grid2"><section class="panel"><div class="panelhead"><h2>Notifications</h2><a href="${role}/notifications.html">View all →</a></div><div class="activity"><div class="activityitem"><span class="activityicon">♢</span><div><b>Welcome to your workspace</b><small>Your portal workspace is ready to use.</small></div></div><div class="activityitem"><span class="activityicon">⚙</span><div><b>Backend connection pending</b><small>Demo data is stored in this browser only.</small></div></div></div></section><section class="panel"><div class="panelhead"><h2>Quick Access</h2></div><div class="quick">${links.map(x=>`<a href="${role}/${x[1]}.html"><span>${x[2]}</span>${x[0]}</a>`).join("")}</div></section></div>`;
}
const config={
"orders":{title:"Orders",desc:"Search and manage order records.",fields:[["ref","Order reference"],["customer","Customer name"],["product","Product"],["seller","Seller"],["pms","PMS user"],["date","Order date"],["amount","Order amount"],["status","Status"]],data:"orders",headers:["Order ID","Customer","Product","Seller","PMS User","Date","Amount","Status"]},
"products":{title:"Products",desc:"Manage products and assignments.",fields:[["name","Product name"],["sku","SKU"],["price","Price (PKR)"],["seller","Seller"],["status","Status"]],data:"products",headers:["Product","SKU","Price","Seller","Status"]},
"sellers":{title:"Sellers Management",desc:"Create seller records and assign products.",fields:[["name","Seller / store name"],["email","Email"],["phone","Phone"],["status","Status"]],data:"sellers",headers:["Seller","Email","Phone","Status"]},
"pms-users":{title:"PMS Users",desc:"Manage PMS accounts and their assignments.",fields:[["name","Full name"],["email","Email"],["status","Status"]],data:"pmsUsers",headers:["Name","Email","Status"]},
"reviews":{title:"Review Submissions",desc:"Moderate submitted reviews and inspect linked orders.",fields:[["ref","Review ID"],["order","Order reference"],["product","Product"],["user","PMS User"],["rating","Rating"],["status","Status"],["text","Review text"]],data:"reviews",headers:["Review ID","Order","Product","PMS User","Rating","Status","Review"]},
"my-reviews":{title:"My Reviews & Pictures",desc:"Track the status of your submitted reviews.",data:"reviews",headers:["Review ID","Order","Product","PMS User","Rating","Status","Review"]},
"refunds":{title:"Refund Slips",desc:"Manage private refund slip records linked to orders.",fields:[["ref","Slip ID"],["order","Order reference"],["recipient","Recipient"],["file","File name"],["status","Status"]],data:"refunds",headers:["Slip ID","Order","Recipient","File","Status"]},
"commissions":{title:"Commission Management",desc:"Track commission amounts, approvals and payments.",fields:[["ref","Commission ID"],["recipient","Recipient"],["order","Order reference"],["amount","Amount (PKR)"],["status","Status"]],data:"commissions",headers:["ID","Recipient","Order","Amount","Status"]},
"messages":{title:"Messages",desc:"Send and receive portal messages.",fields:[["to","Recipient"],["subject","Subject"],["body","Message"]],data:"messages",headers:["From","To","Subject","Message","Date"]},
"notifications":{title:"Notifications",desc:"Review updates and mark them as read.",data:"notifications",headers:["Title","Message","Date","Status"]},
"reports":{title:"Reports",desc:"Review portal activity and export summary data.",data:"orders",headers:["Order ID","Customer","Product","Seller","PMS User","Date","Amount","Status"]},
"activity-logs":{title:"Activity Logs",desc:"Audit important actions performed in the portal.",data:"notifications",headers:["Event","Details","Date","Status"]},
"admins":{title:"Admin Management",desc:"Manage administrator accounts (owner access only).",fields:[["name","Full name"],["email","Email"],["status","Status"]],data:"admins",headers:["Name","Email","Status"]},
"commission-rules":{title:"Commission Rules",desc:"Configure fixed or percentage commission rules.",fields:[["name","Rule name"],["type","Calculation type"],["amount","Rate / amount"],["recipient","Recipient role"],["status","Status"]],data:"rules",headers:["Rule","Type","Rate / Amount","Recipient","Status"]},
"review-pictures":{title:"Review & Pictures",desc:"Inspect images attached to submitted reviews.",data:"reviews",headers:["Review ID","Order","Product","PMS User","Rating","Status","Review"]},
"submit-review":{title:"Submit Review",desc:"Submit a review against an eligible order.",fields:[["product","Product"],["order","Exact order reference"],["rating","Rating (1–5)"],["text","Review text"],["images","Review pictures"]],data:"reviews",headers:[]},
"profile":{title:"Profile",desc:"Update your personal account information.",fields:[["name","Full name"],["email","Email"],["phone","Phone number"]],data:"profile",headers:["Field","Value"]},
"settings":{title:"Settings",desc:"Manage your account and portal preferences.",fields:[["timezone","Timezone"],["date_format","Date format"],["notifications","Email notifications"]],data:"settings",headers:["Setting","Value"]},
"help":{title:"Help Centre",desc:"Guidance for using the portal.",data:"help",headers:[]}
};
function tableFor(key,headers,rows){
 if(!rows.length)return `<div class="empty"><b>No records found</b>New records will appear here when they are added.</div>`;
 return `<div class="tablewrap"><table><thead><tr>${headers.map(h=>`<th>${h}</th>`).join("")}<th>Actions</th></tr></thead><tbody>${rows.map((r,i)=>`<tr>${Object.values(r).map(v=>`<td>${String(v??"").replaceAll("<","&lt;")}</td>`).join("")}<td><button class="secondary small row-action" data-index="${i}">View</button></td></tr>`).join("")}</tbody></table></div>`;
}
function renderModule(){
 let c=config[page]||config.help,d=getData(),rows=d[c.data]||[];
 if(role==="pms"&&["orders"].includes(page))rows=rows.filter(x=>x.pms==="Sara Khan");
 if(role==="seller"&&["orders"].includes(page))rows=rows.filter(x=>x.seller==="Tech Store");
 if(role==="pms"&&["refunds","commissions"].includes(page))rows=rows.filter(x=>(x.recipient||"Sara Khan")==="Sara Khan");
 if(page==="notifications")rows=rows.map(x=>({title:x.title,body:x.body||x.message,date:x.date,status:x.read?"Read":"Unread"}));
 if(page==="reports")rows=rows.map(x=>({...x,amount:"PKR "+x.amount}));
 let canAdd=!!c.fields && ["admin","owner"].includes(role) && !["submit-review","profile","settings"].includes(page);
 if(page==="submit-review")canAdd=true;
 let form=c.fields?`<form id="recordForm" class="formgrid">${c.fields.map(([k,label])=>`<div class="field ${["body","text","images"].includes(k)?"full":""}"><label>${label}</label>${k==="status"?`<select name="${k}"><option>pending</option><option>active</option><option>approved</option><option>paid</option><option>completed</option><option>rejected</option><option>inactive</option></select>`:k==="type"?`<select name="${k}"><option>fixed</option><option>percentage</option></select>`:k==="images"?`<input name="${k}" type="file" accept="image/*" multiple>`:k==="body"||k==="text"?`<textarea name="${k}" required></textarea>`:`<input name="${k}" ${k==="amount"||k==="price"||k==="rating"?"type='number'":"type='text'"} ${k==="rating"?"min='1' max='5'":""} ${k==="images"?"":"required"}>`}</div>`).join("")}<div class="field full"><button type="submit">${page==="submit-review"?"Submit Review":"Save Record"}</button></div></form>`:"";
 let addBtn=canAdd?`<button id="addBtn">＋ ${page==="submit-review"?"New Review":"Add New"}</button>`:"";
 $("#content").innerHTML=`<section class="panel"><div class="toolbar"><input id="tableSearch" placeholder="Search records..."><select id="statusFilter"><option value="">All statuses</option><option>pending</option><option>approved</option><option>rejected</option><option>paid</option><option>active</option><option>completed</option></select><div style="flex:1"></div>${addBtn}<button class="secondary" id="exportBtn">Export CSV</button></div><div id="tableArea">${tableFor(page,c.headers,rows)}</div><div class="pagination"><span>Showing ${rows.length} record(s) · Demo workspace</span><span>Page 1 of 1</span></div></section>${c.fields?`<section class="panel hide" id="formPanel"><div class="panelhead"><h2>${page==="submit-review"?"Review Details":"Record Details"}</h2><button class="ghost" id="closeForm">✕</button></div>${form}</section>`:""}<div class="notice">Demo mode: changes are saved in this browser only. Connect the Laravel/MySQL backend before using real customer or financial data.</div>`;
 if($("#addBtn"))$("#addBtn").onclick=()=>$("#formPanel").classList.remove("hide");
 if($("#closeForm"))$("#closeForm").onclick=()=>$("#formPanel").classList.add("hide");
 if($("#recordForm"))$("#recordForm").onsubmit=e=>{e.preventDefault();let fd=new FormData(e.target),obj={};for(let [k,v] of fd.entries())if(!(v instanceof File))obj[k]=v;let d=getData();if(page==="submit-review"){obj.ref="REV-"+String((d.reviews||[]).length+1).padStart(3,"0");obj.user="Demo PMS User";obj.status="pending"}if(page==="messages"){obj.from=roleNames[role];obj.date=new Date().toISOString().slice(0,10)}if(!d[c.data])d[c.data]=[];d[c.data].unshift(obj);saveData(d);toast("Saved in demo browser storage.");renderModule()};
 if($("#tableSearch"))$("#tableSearch").oninput=()=>{let q=$("#tableSearch").value.toLowerCase();let filtered=rows.filter(x=>Object.values(x).join(" ").toLowerCase().includes(q));$("#tableArea").innerHTML=tableFor(page,c.headers,filtered)};
 if($("#statusFilter"))$("#statusFilter").onchange=()=>{let q=$("#statusFilter").value;let filtered=rows.filter(x=>!q||String(x.status||"").toLowerCase()===q.toLowerCase());$("#tableArea").innerHTML=tableFor(page,c.headers,filtered)};
 if($("#exportBtn"))$("#exportBtn").onclick=()=>{let csv=[c.headers.join(","),...rows.map(r=>c.headers.map(h=>JSON.stringify(Object.values(r)[c.headers.indexOf(h)]??"")).join(","))].join("\n");let blob=new Blob([csv],{type:"text/csv"}),a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=page+".csv";a.click();URL.revokeObjectURL(a.href)};
}
seed();initShell();
if(page==="dashboard")dashboard();else renderModule();
