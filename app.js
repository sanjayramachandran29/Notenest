const $ = id => document.getElementById(id);
const seed = [
 {id:1,title:"Programming in C — Unit 1",subject:"Programming in C",institution:"KPRIET",department:"CSE",semester:"1",unit:"1",description:"Introduction, algorithms and basic C concepts.",file:null},
 {id:2,title:"Engineering Mathematics — Unit 2",subject:"Engineering Mathematics",institution:"KPRIET",department:"CSE",semester:"2",unit:"2",description:"Worked notes and key concepts for revision.",file:null},
 {id:3,title:"Digital Electronics — Unit 3",subject:"Digital Electronics",institution:"Independent",department:"ECE",semester:"3",unit:"3",description:"Number systems, logic gates and Boolean algebra.",file:null}
];
let notes = JSON.parse(localStorage.getItem("notenest-notes") || "null") || seed;
let requests = JSON.parse(localStorage.getItem("notenest-requests") || "[]");
let pendingNote = null;
function save(){localStorage.setItem("notenest-notes",JSON.stringify(notes));localStorage.setItem("notenest-requests",JSON.stringify(requests));}
function escapeHTML(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function render(){
 const q=$("search").value.toLowerCase(), inst=$("institution").value, dept=$("department").value, sem=$("semester").value, unit=$("unit").value;
 const filtered=notes.filter(n=>(`${n.title} ${n.subject} ${n.description}`.toLowerCase().includes(q))&&(!inst||n.institution===inst)&&(!dept||n.department===dept)&&(!sem||n.semester===sem)&&(!unit||n.unit===unit));
 $("notesGrid").innerHTML=filtered.map(n=>`<article class="note-card"><div class="note-top"><span class="tag">${escapeHTML(n.department)} · SEM ${escapeHTML(n.semester)}</span><span class="pdf-icon">▤</span></div><h3>${escapeHTML(n.title)}</h3><p>${escapeHTML(n.description||n.subject)}</p><div class="note-meta"><span>${escapeHTML(n.institution)}</span><span>Unit ${escapeHTML(n.unit)}</span><span>${escapeHTML(n.subject)}</span></div><div class="note-actions">${n.fileData?`<button class="small-btn" onclick="openPdf(${n.id})">Read PDF</button><button class="small-btn" onclick="downloadPdf(${n.id})">Download</button>`:`<span class="small-btn" title="Sample catalogue entry">Sample note</span>`}</div></article>`).join("");
 $("empty").classList.toggle("hidden",filtered.length>0);$("resultsCount").textContent=`${filtered.length} result${filtered.length===1?"":"s"}`;$("noteCount").textContent=notes.length;$("requestCount").textContent=requests.length;
 const current=$("institution").value;const institutions=[...new Set(notes.map(n=>n.institution))].sort();$("institution").innerHTML='<option value="">All institutions</option>'+institutions.map(i=>`<option>${escapeHTML(i)}</option>`).join("");$("institution").value=current;
 $("requestList").innerHTML=requests.map(r=>`<span class="request-chip">Requested: <b>${escapeHTML(r.subject)}</b> — ${escapeHTML(r.unit)}</span>`).join("");
}
["search","institution","department","semester","unit"].forEach(id=>$(id).addEventListener("input",render));
$("uploadForm").addEventListener("submit",e=>{
 e.preventDefault();const file=$("pdf").files[0];if(!file||file.type!=="application/pdf"){alert("Please choose a PDF file.");return;}
 if(file.size>4*1024*1024){alert("For this browser prototype, please use a PDF smaller than 4 MB.");return;}
 const reader=new FileReader();reader.onload=()=>{pendingNote={id:Date.now(),title:$("title").value.trim(),institution:$("college").value.trim(),department:$("upDept").value,semester:$("upSem").value,unit:$("upUnit").value,subject:$("subject").value.trim(),description:"Uploaded by a contributor. AI review is a demonstration only.",fileData:reader.result};$("reviewDialog").showModal();};reader.readAsDataURL(file);
});
$("closeDialog").onclick=()=>$("reviewDialog").close();
$("confirmPublish").onclick=()=>{if(pendingNote){notes.unshift(pendingNote);save();render();pendingNote=null;$("uploadForm").reset();$("reviewDialog").close();alert("Note added to this prototype. It is stored only in this browser.");}};
function openPdf(id){const n=notes.find(x=>x.id===id);if(n?.fileData){const w=window.open();if(w)w.document.write(`<iframe src="${n.fileData}" style="border:0;width:100%;height:100vh"></iframe>`);}}
function downloadPdf(id){const n=notes.find(x=>x.id===id);if(!n?.fileData)return;const a=document.createElement("a");a.href=n.fileData;a.download=(n.title.replace(/[^a-z0-9-_ ]/gi,"")||"notenest-note")+".pdf";a.click();}
$("requestForm").addEventListener("submit",e=>{e.preventDefault();requests.unshift({subject:$("reqSubject").value.trim(),unit:$("reqUnit").value.trim()});save();$("requestForm").reset();render();});
render();
