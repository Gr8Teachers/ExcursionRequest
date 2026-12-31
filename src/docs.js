/* ---------- PDF documents laid out like the TAFE NSW Word templates ---------- */
const IMG=/*@@IMG@@*/{};
const PPE=['Eye protection','Safety footwear','Head protection','Hearing protection','Protective clothing','Respiratory protection','Apron','Gloves'];
const dmy=s=>{if(!s)return'';const m=String(s).match(/^(\d{4})-(\d{2})-(\d{2})$/);return m?`${m[3]}/${m[2]}/${m[1]}`:String(s)};
const todayDmy=()=>dmy(today());
const V=s=>{const t=esc(s??'');return t.includes('\n')?`<span style="white-space:pre-wrap">${t}</span>`:t};
const BX=on=>`<span class="d-bx">${on?'☒':'☐'}</span>`;
const SG=st=>Array.isArray(st)&&st.length?`<span class="d-sig">${sigSvg(st)}</span>`:'';
const DOC_CSS=`
#docOut{display:none}
.doc{font-family:Calibri,Carlito,"Segoe UI",Arial,sans-serif;color:#000;font-size:10.5pt;line-height:1.25;background:#fff}
.doc *{box-sizing:border-box}
.doc table{border-collapse:collapse;width:100%}
.doc td,.doc th{vertical-align:top;padding:3px 6px;text-align:left;font-weight:normal;overflow-wrap:anywhere}
.doc tr{break-inside:avoid}
.doc .d-wrap{width:100%}.doc .d-wrap>thead>tr>td,.doc .d-wrap>tbody>tr>td{padding:0;border:0}
.doc .d-hd{display:flex;align-items:center;justify-content:space-between;padding:0 0 14px}
.doc .d-hd img{height:11mm}
.doc .d-title{color:#4596CA;font-weight:700;font-size:16pt;text-transform:uppercase}
.doc .d-bx{font-family:"Segoe UI Symbol","DejaVu Sans",Arial,sans-serif;font-size:11pt;margin-right:5px}
.doc .d-sig{display:inline-block;height:11mm;width:40mm;vertical-align:middle}.doc .d-sig svg{width:100%;height:100%}
.doc h2{color:#4596CA;font-size:13pt;font-weight:700;margin:16px 0 6px}
.doc h3{font-size:10.5pt;font-weight:700;margin:14px 0 4px}
.doc p{margin:0 0 6px}
.doc .pb{break-before:page}
.doc .nb{break-inside:avoid}
/* proposal */
.dp td{border:1px solid #a6a6a6;height:6mm}
.dp .lab{width:27%}
.dp .xd th{border:1px solid #a6a6a6;font-weight:700;vertical-align:top}
.dp .xd thead th{border-bottom:2px solid #7f7f7f}
.dp .ea{border:1.5px solid #000;margin-top:10px}.dp .ea td{border:1px solid #bfbfbf}.dp .ea tr.h td{background:#F2F2F2;font-weight:700}
.dp .ea td:first-child{width:16%}
.dp .st{text-align:center}.dp .st span{display:inline-block;padding:1px 10px}.dp .st span.on{border:1.5px solid #000;border-radius:50%}
/* JSEA */
.dj{font-size:10pt}
.dj .d-title{font-size:18pt}
.dj .ln{display:flex;flex-wrap:wrap;gap:4px 16px;margin:0 0 7px;font-weight:700}
.dj .ln span{flex:1 1 auto;display:flex;gap:6px;min-width:0}.dj .ln u{flex:1;text-decoration:none;border-bottom:1px solid #000;font-weight:400;min-width:30mm;white-space:pre-wrap}
.dj .rs{display:grid;grid-template-rows:repeat(3,auto);grid-auto-flow:column;gap:2px 14px;margin:4px 0 8px}
.dj .bl td,.dj .bl th{border:1px solid #4596CA}
.dj .bar{background:#4596CA;color:#262626;font-weight:700;text-align:center}
.dj .hz .bar{background:#0E9BD8}
.dj .lines div{border-bottom:1px solid #000;min-height:5mm;padding-top:1px}
.dj .ppe{display:grid;grid-template-columns:repeat(4,auto);gap:6px 10px;justify-items:start;margin-top:4px}
.dj .ppe div{display:flex;align-items:flex-end;gap:2px}.dj .ppe img{width:13mm;height:13mm}
.dj .hz td{border:1px solid #4596CA;border-top:0;border-bottom:0;padding:2px 8px;height:7mm}.dj .hz tr.c td{font-weight:700;border-top:1px solid #4596CA}.dj .hz tr:last-child td{border-bottom:1px solid #4596CA}
.dj .mx td,.dj .mx th{border:1px solid #4596CA;text-align:center;vertical-align:middle;font-weight:700;padding:2px}
.dj .mx td span{display:block;font-weight:400}
.dj .vl{background:#C3E59A}.dj .lo{background:#92D050}.dj .me{background:#FFFF00}.dj .hi{background:#FFC000}.dj .cr{background:#FF0000;color:#fff}.dj .cr span{color:#fff;font-weight:700!important}
.dj .ds{display:grid;grid-template-columns:1fr 1fr;gap:18px;margin-top:16px}
.dj .ds td,.dj .ds th{border:1px solid #4596CA;vertical-align:middle;padding:4px 6px}
.dj .ct th{background:#4596CA;color:#fff;font-weight:700;border:1px solid #4596CA}.dj .ct td{border:1px solid #4596CA;height:24mm}
.dj .ak th{background:#4596CA;color:#fff;font-weight:700;padding:4px 20px}.dj .ak td{border:1px solid #4596CA;height:8mm;padding:3px 6px}
/* consent */
.dc{font-size:10pt}
.dc .pg{width:210mm;height:297mm;padding:12mm 15mm 0 15mm;position:relative;overflow:hidden;break-after:page}
.dc .pg:last-child{break-after:auto}
.dc .tb{background:#4596CA;color:#fff;font-size:17pt;padding:6px 12px;position:relative}
.dc .tb:after{content:"";position:absolute;right:-24px;bottom:-24px;width:22px;height:22px;background:#4596CA}
.dc table{margin-top:12px}
.dc td{border:1px solid #4596CA;vertical-align:middle;height:8.5mm}
.dc td.l{background:#DEEAF6;font-weight:700;width:20%}
.dc td.h{background:#4596CA;color:#fff;font-weight:700;height:auto;padding:6px 8px}
.dc .box{border:1px solid #000;min-height:9mm;width:87%;margin:4px 0 10px;padding:3px 6px;white-space:pre-wrap}
.dc .ft{position:absolute;left:15mm;right:15mm;bottom:10mm;display:grid;grid-template-columns:40mm 1fr 30mm;align-items:start;font-size:9pt}
.dc .ft img{height:7mm}
.dc ul{margin:0 0 4px;padding-left:22px}.dc li{margin:0}
@media print{
 body.print-doc>*:not(#docOut){display:none!important}
 body.print-doc #docOut{display:block!important}
 body.print-doc{background:#fff!important;margin:0;padding:0}
 .doc{-webkit-print-color-adjust:exact;print-color-adjust:exact}
}`;
(()=>{const s=document.createElement('style');s.textContent=DOC_CSS;document.head.appendChild(s);const d=document.createElement('div');d.id='docOut';document.body.appendChild(d)})();

function docHead(logo,title){return `<div class="d-hd"><img src="${IMG[logo]}" alt="NSW Government TAFE NSW"><div class="d-title">${title}</div></div>`}
function wrapPages(head,body){return `<table class="d-wrap"><thead><tr><td>${head}</td></tr></thead><tbody><tr><td>${body}</td></tr></tbody></table>`}
const pad=(a,n)=>{a=(a||[]).slice();while(a.length<n)a.push({});return a};

function docProposal(){const p=S.p1;const tot=(p.costs||[]).reduce((s,r)=>s+(+r.c||0),0);const money=x=>x===undefined||x===''?'':(+x).toFixed(2);
 const costs=pad((p.costs||[]).filter(r=>r.d||r.c),2);
 const body=`<div class="doc dp">
<p><strong>Proposed excursion, itinerary details and emergency contact details must be submitted for approval along with a completed WHS risk assessment form.</strong></p>
<p style="margin-top:12px"><strong>All elements in this form need to be completed by the Teacher, endorsed by the Head Teacher and approved by Head of Skills Team (Region)/Manager Education (TAFE Digital) or delegate.</strong></p>
<h2>Part A: Excursion / Industry Visit</h2>
<p>Approval is requested to conduct the following student excursion organised by: ${V(p.organiser)}</p>
<table><tr><td style="width:24%">Skills Team:</td><td style="width:22%">${V(p.team)}</td><td style="width:24%">Main Campus Location:</td><td>${V(p.campus)}</td></tr>
<tr><td>Departure Date:</td><td>${dmy(p.depDate)}</td><td>Return Date:</td><td>${dmy(p.retDate)}</td></tr>
<tr><td>Departure Time:</td><td>${V(p.depTime)}</td><td>Return Time:</td><td>${V(p.retTime)}</td></tr></table>
<h3 style="margin-top:20px">Excursion details</h3>
<table class="xd"><thead><tr><th>Destination:</th><th>Total time away from Campus:</th><th>Number of Students:</th><th>Number of Full Time Teachers:</th><th>Number of Part-Time Teachers:</th><th>Mode of Transport:</th></tr></thead>
<tbody><tr><td style="font-weight:700">${V(p.dest)}</td><td>${V(p.away)}</td><td>${V(p.nStu)}</td><td>${V(p.nFT)}</td><td>${V(p.nPT)}</td><td>${V(p.transport)}</td></tr><tr><td></td><td></td><td></td><td></td><td></td><td></td></tr><tr><td></td><td></td><td></td><td></td><td></td><td></td></tr><tr><td></td><td></td><td></td><td></td><td></td><td></td></tr></tbody></table>
<table style="margin-top:22px"><tr><td class="lab">Fund Source for costs:<br><span style="font-size:8pt">Include Fund Code, Cost Centre</span></td><td colspan="3">${V(p.fund)}</td></tr>
<tr><td class="lab" rowspan="${costs.length+1}">Itemise costs associated with Excursion:</td><td colspan="2">Description</td><td style="width:16%">Cost</td></tr>
${costs.map(r=>`<tr><td colspan="2">${V(r.d)}</td><td>$ ${money(r.c)}</td></tr>`).join('')}
<tr><td class="lab">Total Cost of Excursion:</td><td style="width:26%"></td><td colspan="2"><strong>$ ${tot.toFixed(2)}</strong></td></tr>
<tr><td class="lab">Total Charge per Student:</td><td></td><td colspan="2"><strong>$ ${money(p.perStu)}</strong></td></tr>
<tr><td class="lab" style="height:14mm">Comments:</td><td colspan="3">${V(p.costCmt)}</td></tr>
<tr><td class="lab">Relevance to Course requirements<p style="margin:6px 0 0"><em>How does this excursion link to course delivery and training package requirements?</em></p></td><td colspan="3">${V(p.relevance)}</td></tr>
<tr><td class="lab" style="height:12mm">Name of transport provider and contact details:</td><td colspan="3">${V(p.provider)}</td></tr>
<tr><td class="lab">Have you talked to students about accessibility or support requirements?<p style="margin:6px 0 0">If so, how have you addressed that?</p></td><td colspan="3">${V(p.access)}</td></tr>
<tr><td class="lab" style="height:20mm">Any other supporting information:</td><td colspan="3">${V(p.other)}</td></tr></table>
<div><h3 style="margin-top:24px;break-after:avoid">Endorsement and Approval</h3>
<table class="ea nb"><tr class="h"><td colspan="4">Teacher</td></tr><tr><td>Name</td><td colspan="3">${V(p.tName)}</td></tr><tr><td>Section &amp; Location</td><td colspan="3">${V(p.tSect)}</td></tr><tr><td>Signature</td><td style="width:45%">${SG(p.tSig)}</td><td style="width:7%">Date</td><td>${dmy(p.tDate)}</td></tr></table>
<table class="ea nb" style="margin-top:14px"><tr class="h"><td colspan="4">Head Teacher</td></tr><tr><td>Name</td><td colspan="3">${V(p.hName)}</td></tr><tr><td>Signature</td><td style="width:45%">${SG(p.hSig)}</td><td style="width:7%">Date</td><td>${dmy(p.hDate)}</td></tr></table>
<table class="ea nb" style="margin-top:14px"><tr class="h"><td colspan="4">Head of Skills Team (Region) / Manager Education (TAFE Digital) or delegate</td></tr><tr><td>Name</td><td colspan="3">${V(p.mName)}</td></tr><tr><td style="height:15mm">Signature</td><td style="width:45%">${SG(p.mSig)}</td><td style="width:7%">Date</td><td>${dmy(p.mDate)}</td></tr>
<tr><td>Status<br>(<em>Please circle</em>)</td><td class="st"><span class="${p.status==='Approved'?'on':''}">Approved</span></td><td class="st" colspan="2"><span class="${p.status==='Not approved'?'on':''}">Not Approved</span></td></tr>
<tr><td colspan="4" style="height:22mm">Comments${p.stCmt?'<br>'+V(p.stCmt):''}${(()=>{const v=p.sighted;return v&&v.n===(S.roster||[]).length?'<br><strong>Consent forms sighted by '+V(v.by||'the Head Teacher')+' on '+dmy(v.d)+'.</strong>':''})()}</td></tr></table></div>
<h2 class="pb" style="margin-top:0">Part B: Excursion Itinerary:</h2>
<table>${[['Date and Time:',p.iDate],['Location(s):',p.iLoc],['Course Group:',p.group],['Course Unit:',(p.unit||'').split('; ').join('\n')],['Purpose of the Excursion:',p.purpose],['Costs:',p.iCosts],['What to bring:',p.bring],['Important Information:',p.important],['Additional Information:',p.addl]].map(([a,b])=>`<tr><td class="lab">${a}</td><td>${V(b)}</td></tr>`).join('')}
<tr><td class="lab"><strong>Time</strong></td><td></td></tr>${pad((p.itin||[]).filter(r=>r.t||r.a),12).map(r=>`<tr><td>${V(r.t)}</td><td>${V(r.a)}</td></tr>`).join('')}</table>
<h2 class="pb" style="margin-top:0">Part C: Notifications</h2>
<p>Please provide appropriate contact person details prior to approval.</p>
<h3>Emergency Contact Details:</h3>
<table><tr><td style="width:27%">Contact person on excursion:</td><td style="width:37%">${V(p.cName)}</td><td style="width:10%">Phone</td><td>${V(p.cPhone)}</td></tr><tr><td>Teaching section contact:</td><td>${V(p.sName)}</td><td>Phone</td><td>${V(p.sPhone)}</td></tr><tr><td>Host contact name:</td><td>${V(p.hcName)}</td><td>Phone</td><td>${V(p.hcPhone)}</td></tr></table>
<p style="margin-top:16px">Post approval, please notify emergency contacts of staff and students who will be off campus for this excursion.</p>
<h3>Excursion Attendees</h3>
<table>${(()=>{const n=S.roster.map(r=>r.n+(r.sid?' ('+r.sid+')':''));const rows=Math.max(20,Math.ceil(n.length/2));let h='';for(let i=0;i<rows;i++)h+=`<tr><td style="width:50%">${V(n[i])}</td><td>${V(n[i+rows])}</td></tr>`;return h})()}</table>
</div>`;
 return {html:`<div class="doc dp">${wrapPages(docHead('logo1','Student Excursion Proposal Form'),body)}</div>`,size:'A4 portrait',margin:'10mm 18mm 24mm 18mm',
  foot:['Guideline name Excursion Proposal Form                              Version 1.1  |  Date: '+todayDmy(),'Disclaimer:  Printed copies of this document are regarded as uncontrolled.  Please check http://staff.tafensw.edu.au to ensure this is the latest version.','Not for disclosure – the disclosure of this document would prejudice or adversely affect TAFE NSW’s commercial, financial or business affairs.'],
  name:'Excursion proposal - '+(p.title||p.dest||'excursion')}}

function docJSEA(){const q=S.p2;const has=(a,x)=>(a||[]).includes(x);
 const HZD=[['Environment','Environment'],['Substances','Substances'],['Physical','Physical'],['Electrical','Electrical'],['Psychological and social','Psychological and Social'],['Biological','Biological'],['Mechanical','Mechanical'],['Environmental (release)','Environmental']];
 const hzRow=(keys)=>{const cols=keys.map(([k])=>HAZ[k].concat(['Other']));const n=Math.max(...cols.map(c=>c.length));let h=`<tr class="c">${keys.map(([,l])=>`<td>${l}</td>`).join('')}</tr>`;for(let i=0;i<n;i++)h+=`<tr>${cols.map(c=>`<td>${c[i]?BX(c[i]!=='Other'&&has(q.haz,c[i]))+V(c[i]):''}</td>`).join('')}</tr>`;return h};
 const rows=pad((q.rows||[]).filter(r=>r.a||r.h||r.r||r.c||r.n),5);
 const ack=pad((q.ack||[]).filter(a=>a.n||a.s||a.r||a.d),14);
 const LD=[['Almost certain','Expected to occur in most circumstances.'],['Likely','Can be expected to occur several times in the life of the particular work practice.'],['Possible','Might occur occasionally in the life of the particular work practice.'],['Unlikely','Not likely to occur but could happen at some time.'],['Rare','May happen but only in exceptional circumstances.']];
 const CD=[['Severe','Fatality and/or severe injury resulting in amputation or life support.'],['Major','Hospital admission, and/or extended periods off work and/or permanent impairment.'],['Moderate','Injury/illness requiring minor medical treatment, short duration lost time.'],['Minor','First Aid treatment only. No lost time.'],['Insignificant','Does not require first aid. Minor discomfort.']];
 const body=`<div class="ln"><span>Activity/Task:<u>${V(q.activity)}</u></span><span style="flex:0 1 45%">Location:<u>${V(q.location)}</u></span></div>
<div class="ln"><span>Conducted by:<u>${V(q.by)}</u></span><span>In Consultation with:<u>${V(q.consult)}</u></span><span style="flex:0 1 25%">Date conducted:<u>${dmy(q.date)}</u></span></div>
<div class="ln"><span>Reviewed by:<u>${V(q.rev)}</u></span><span>Comments:<u>${V(q.revCmt)}</u></span><span style="flex:0 1 25%">Date reviewed:<u>${dmy(q.revDate)}</u></span></div>
<p style="margin-top:8px"><strong>Reason for this risk assessment</strong> <em>– refer to the Procedure for WHS Risk Management</em></p>
<div class="rs">${RE_REASONS.map(r=>`<div>${BX(has(q.reasons,r))}${r==='Other'?'Other <em>(specify)</em> - '+V(q.reasonOther):V(r)}</div>`).join('')}</div>
<table class="bl"><tr><td colspan="4" class="bar">Risk Assessment Summary</td></tr>
<tr><td style="width:21%"><strong>Plant/vehicles/substances involved</strong><div class="lines" style="margin-top:8px">${(()=>{const l=(q.plant||'').split('\n');while(l.length<5)l.push('');return l.map(x=>`<div>${V(x)}</div>`).join('')})()}</div></td>
<td style="width:17%"><strong>Licences / Permits</strong><div style="margin-top:8px;display:grid;gap:4px">${LIC.map(x=>`<div>${BX(has(q.lic,x))}${x==='Other'?'Other -':V(x)}</div>`).join('')}</div></td>
<td style="width:31%"><strong>What are the top 5 risks for this activity/task?</strong><div class="lines" style="margin-top:8px">${[0,1,2,3,4].map(i=>`<div>${i+1}. ${V((q.risks||[])[i])}</div>`).join('')}</div></td>
<td><strong>What are the top 5 safety controls?</strong><div class="lines" style="margin-top:8px">${[0,1,2,3,4].map(i=>`<div>${i+1}. ${V((q.ctrls||[])[i])}</div>`).join('')}</div></td></tr>
<tr><td colspan="2"><strong>Required Protective Clothing and PPE</strong><div class="ppe">${PPE.map((n,i)=>`<div><img src="${IMG['ppe'+(i+1)]}" alt="${n}">${BX(has(q.ppeI,n))}</div>`).join('')}</div></td>
<td colspan="2" style="padding:0"><div style="padding:3px 6px;min-height:17mm;border-bottom:1px solid #4596CA"><strong>Other documents needed to manage the risks</strong><br><em>e.g. Procedure / SOP / work instruction, safety data sheet (SDS), inspection checklists, health declarations etc</em><br>${V(q.docs)}</div><div style="padding:3px 6px;min-height:14mm"><strong>Arrangements for First Aid and Emergencies</strong><br>${V(q.firstaid)}</div></td></tr>
<tr><td colspan="2">${BX(!!(q.ppe||'').trim())}<strong>Other</strong> (Specify) - ${V(q.ppe)}</td><td colspan="2"></td></tr></table>
<div class="nb"><h3 style="margin-top:16px">Step 1. Identify Hazards</h3><p>Identify all hazards associated with the activity or task that could potentially cause harm.</p>
<table class="hz"><tr><td colspan="4" class="bar" style="border:1px solid #4596CA">Hazard Checklist</td></tr>${hzRow(HZD.slice(0,4))}${hzRow(HZD.slice(4))}</table>${q.hazOther?`<p style="margin-top:6px"><strong>Other hazards:</strong> ${V(q.hazOther)}</p>`:''}</div>
<div class="pb"><h3 style="margin-top:0">Step 2. Assess the Risk</h3><p>Assess the risk based on the <strong>likelihood</strong> of harm occurring and the severity of the harm (<strong>consequence</strong>) that could result if left uncorrected or with no risk controls in place. We assess the risk before controls are in place (inherent risk) and then we assess again once our controls are implemented (residual risk) in Step 3.</p>
<table class="mx" style="margin-top:12px"><tr><th style="border:0;background:none"></th><th colspan="5" style="background:#7AB6DB;color:#262626">Consequence</th></tr><tr><th style="background:#D7E4BD;width:13%">Likelihood</th>${MX.C.map(c=>`<th style="background:#DBE5F1">${c}</th>`).join('')}</tr>
${MX.L.map((l,i)=>`<tr><th style="background:#EAF1DD;height:12mm">${l}</th>${MX.v[i].map((v,j)=>`<td class="${MX.lv[i][j]}">${v}<span>${LVN[MX.lv[i][j]]}</span></td>`).join('')}</tr>`).join('')}</table>
<div class="ds"><table><tr><th colspan="2" style="background:#D7E4BD;text-align:center;font-weight:700">Likelihood description</th></tr>${LD.map(([a,b])=>`<tr><td style="background:#EAF1DD;font-weight:700;width:25%">${a}</td><td>${b}</td></tr>`).join('')}</table>
<table><tr><th colspan="2" style="background:#7AB6DB;text-align:center;font-weight:700">Consequence description</th></tr>${CD.map(([a,b])=>`<tr><td style="background:#DBE5F1;font-weight:700;width:25%">${a}</td><td>${b}</td></tr>`).join('')}</table></div></div>
<div class="pb"><h3 style="margin-top:0">Step 3. Control the risk</h3><p>The most important step in managing risk is identifying a control that most effectively eliminates the risk, or where that is not reasonably practicable, use the highest level of controls to minimise the risk. Use the hierarchy of controls as a guide.</p>
<table class="ct"><thead><tr><th style="width:25%">Activity / Situation / Location</th><th style="width:26%">Hazards</th><th style="width:6.5%">Risk Score</th><th>Controls</th><th style="width:6.5%">New Score</th></tr></thead><tbody>${rows.map(r=>`<tr class="nb"><td>${V(r.a)}</td><td>${V(r.h)}</td><td style="font-size:8.5pt;text-align:center">${V(r.r)}</td><td>${V(r.c)}</td><td style="font-size:8.5pt">${V(r.n)}</td></tr>`).join('')}</tbody></table></div>
<div class="pb nb"><h3 style="margin-top:0">Acknowledgement by Teachers / Other Staff</h3><p>I have read and understood and/or been instructed in this risk management assessment and will implement all the requirements.</p>
<table class="ak" style="margin-top:10px"><tr><th style="width:26.5%">Name</th><th style="width:28.5%">Signature</th><th style="width:28.5%">Role</th><th>Date</th></tr>${ack.map(a=>`<tr><td>${V(a.n)}</td><td>${V(a.s)}</td><td>${V(a.r)}</td><td>${dmy(a.d)}</td></tr>`).join('')}</table>
<h3 style="margin-top:14px">Step 4 – Review control measures</h3><p style="margin-top:12px">Controlling health and safety risks is an ongoing process. Risk controls must be reviewed regularly to validate that they are still effective.</p></div>`;
 return {html:`<div class="doc dj">${wrapPages(docHead('logo2','Risk Assessment/JSEA'),body)}</div>`,size:'A4 landscape',margin:'8mm 10mm 16mm 10mm',
  foot:['WHS Risk Assessment / JSEA                                                                                    Version 2.0  |  Date: '+todayDmy(),'Not for disclosure – the disclosure of this document would prejudice or adversely affect TAFE NSW’s commercial, financial or business affairs.'],
  name:'Risk assessment JSEA - '+(q.activity||S.p1.title||'excursion')}}

function consentPages(r,t){const ft=n=>`<div class="ft"><img src="${IMG.badge}" alt="TAFENSW.EDU.AU"><div style="text-align:center">Student Excursion Consent Form Version 1.2<br>17/08/2021</div><div>Page ${n} of 2</div></div>`;
 const yn=(on,set)=>`<div>${BX(set&&on)}Yes</div><div>${BX(set&&!on)}No</div>`;
 return `<div class="pg"><div style="display:flex;justify-content:space-between;align-items:flex-start"><img src="${IMG.logo3}" alt="NSW Government TAFE NSW" style="height:13mm;margin-top:1mm"><div class="tb">STUDENT EXCURSION CONSENT FORM</div></div>
<p style="margin-top:12mm"><strong>Please complete this consent form if you wish to participate in any excursions / activities conducted by TAFE NSW in relation to your course of study or training.</strong></p>
<p style="margin-top:10px">Note:  All TAFE NSW excursions will be conducted in accordance with the NSW Public Health Orders (PHO) and all risk controls in place must be followed. Students who are unwell or experiencing any symptoms should not attend the excursion and to inform their Teacher.</p>
<table><tr><td colspan="4" class="h">STUDENT DETAILS</td></tr><tr><td class="l">Student name</td><td style="width:35%">${V(r.n)}</td><td class="l" style="width:19%">Student Contact Phone Number</td><td>${V(r.ph)}</td></tr><tr><td class="l">Course name</td><td>${V(r.c)}</td><td class="l">Student ID number</td><td>${V(r.sid)}</td></tr></table>
<table><tr><td colspan="4" class="h">EXCURSION / ACTIVITY DETAILS</td></tr><tr><td class="l">Name of Excursion / Activity</td><td colspan="3">${V(t.n)}</td></tr><tr><td class="l" style="height:15mm">Description of Excursion / Activity</td><td colspan="3" style="font-size:9pt">${V(t.d)}</td></tr>
<tr><td class="l">Location</td><td style="width:35%">${V(t.l)}</td><td class="l" style="width:19%">Date(s)</td><td>${V(t.w)}</td></tr><tr><td class="l"></td><td></td><td class="l"></td><td></td></tr></table>
<table><tr><td class="h">MEDICAL INFORMATION</td></tr><tr><td style="padding:8px">Do you have any medical conditions, allergies, or disabilities, which may affect your participation in the excursion / activity?<div style="margin:6px 0">${yn(r.m,r.m!==undefined)}</div>If Yes, please give details:<div class="box">${V(r.md)}</div></td></tr>
<tr><td style="padding:8px">Do you require any prescribed medication or special care to participate in the excursion / activity?<div style="margin:6px 0">${yn(r.rx,r.rx!==undefined)}</div>If Yes, please give details:<div class="box">${V(r.rxd)}</div></td></tr></table>
${ft(1)}</div>
<div class="pg"><table style="margin-top:0"><tr><td colspan="4" class="h">EMERGENCY CONTACT (who should we contact in case there is an emergency?)<br><br>**Mandatory for students under 18 years</td></tr><tr><td class="l" style="height:12mm">Contact name</td><td style="width:36%">${V(r.en)}</td><td class="l" style="width:19%">Contact number</td><td>${V(r.ep)}</td></tr></table>
<table><tr><td class="h" style="padding:3px 8px">STUDENT DECLARATION<br>(If you are under 18 years of age this declaration must also be signed by your parent / guardian)</td></tr>
<tr><td style="padding:30px 8px 26px">By signing this Consent Form, I acknowledge and agree to the following:<p style="margin:8px 0 0">All information provided with this consent form is true, correct, complete, and not misleading in any way.</p><ul>
<li>I understand that there may be inherent risks associated with participation in the excursion / activity, which may result in personal injury, death and/or loss and damage to property, and I participate at my own risk.</li>
<li>To the extent permitted by law, I release and indemnify TAFE NSW in respect of all claims, losses and damages arising from or in connection with my participation in the excursion / activity.</li>
<li>I accept that those in charge will take any appropriate action they consider necessary to ensure the safety, well-being and successful conduct of the students who participate in the excursion / activity.</li>
<li>In the event of an accident or medical emergency, I authorise those in charge to obtain such medical assistance as they may consider necessary in the circumstances. I understand that I will be responsible for any treatment costs.</li></ul>
<strong>Privacy Statement</strong><ul><li>I consent to TAFE NSW collecting, storing, using, and disclosing my personal information in accordance with TAFE NSW’s Privacy Statement, including disclosing my personal information to other Government departments and agencies or as permitted by law. A copy of TAFE NSW’s Privacy Statement is available at <u style="color:#0563C1">www.tafensw.edu.au/privacy</u> or on request.</li></ul></td></tr></table>
<table style="margin-top:0"><tr><td colspan="4" class="l" style="width:auto;height:14mm">STUDENT SIGNATURE</td></tr>
<tr><td class="l" style="width:30%;height:14mm">Signature of Student</td><td style="width:37%">${SG(r.sig)}</td><td class="l" style="width:9.5%">Date</td><td>${dmy(r.d)}</td></tr>
<tr><td colspan="4" class="l" style="width:auto;height:14mm">PARENT / GUARDIAN SIGNATURE<br><span style="font-weight:400">(You are the parent or guardian who is legally responsible for the student named above)</span></td></tr>
<tr><td class="l" style="height:14mm">Signature of Parent / Guardian</td><td>${r.u?SG(r.psig):''}</td><td class="l">Date</td><td>${r.u?dmy(r.pd):''}</td></tr>
<tr><td class="l" style="height:14mm">Name of Parent / Guardian</td><td colspan="3">${r.u?V(r.pn):''}</td></tr></table>
${ft(2)}</div>`}
function paperPage(list,t){const fs=[...new Set(list.map(r=>r.fn).filter(Boolean))];return `<div class="pg"><div style="display:flex;justify-content:space-between;align-items:flex-start"><img src="${IMG.logo3}" alt="NSW Government TAFE NSW" style="height:13mm;margin-top:1mm"><div class="tb">STUDENT EXCURSION CONSENT FORM</div></div>
<table style="margin-top:12mm"><tr><td colspan="2" class="h">PAPER CONSENT FORMS</td></tr><tr><td class="l">Excursion / Activity</td><td>${V(t.n)}</td></tr><tr><td class="l">Date(s)</td><td>${V(t.w)}</td></tr><tr><td class="l">Number of paper forms</td><td>${list.length}</td></tr></table>
<p style="margin-top:10px">These students completed and signed a paper consent form. The signed paper forms are held by the class teacher${fs.length?', and scans ('+fs.map(V).join(', ')+') were added to the Excursion Request app':''}.</p>${(()=>{const v=S.p1&&S.p1.sighted;return v&&v.n===(S.roster||[]).length?`<p style="margin-top:6px"><strong>Consent forms sighted by ${V(v.by||'the Head Teacher')} on ${dmy(v.d)}.</strong></p>`:''})()}
<ol style="columns:2;margin-top:8px">${list.map(r=>`<li>${V(r.n)}</li>`).join('')}</ol></div>`}
function docConsent(list,t,nm){return {html:`<div class="doc dc">${list.filter(r=>!r.paper).map(r=>consentPages(r,t)).join('')}${list.some(r=>r.paper)?paperPage(list.filter(r=>r.paper),t):''}</div>`,size:'A4 portrait',margin:'0',foot:null,
 name:nm||(list.length===1?'Consent form - '+(list[0].n||'student'):'Consent forms - '+(t.n||'excursion'))}}

function docAll(){const parts=[docProposal(),docJSEA()];if(S.roster.length)parts.push(docConsent(S.roster,trip()));const p=S.p1;
 return {parts,html:parts.map((x,i)=>`<div class="d-part" style="page:s${i}">${x.html}</div>`).join(''),
  name:'Excursion request - '+(p.title||p.dest||'excursion')+(p.status?' - '+p.status:'')}}
function printDoc(d){const out=$('#docOut');out.innerHTML=d.html;let st=$('#pageStyle');if(!st){st=document.createElement('style');st.id='pageStyle';document.head.appendChild(st)}
 const q=s=>'"'+s.replace(/\\/g,'\\\\').replace(/"/g,'\\"')+'"';
 const rule=(sel,d)=>`@page${sel}{size:${d.size};margin:${d.margin};${d.foot?`@bottom-left{content:${d.foot.map(q).join(' "\\A" ')};white-space:pre;font:7pt Calibri,Carlito,Arial,sans-serif;color:#000;vertical-align:top;padding-top:3mm;width:88%}@bottom-right{content:"Page " counter(page) " of " counter(pages);font:7pt Calibri,Carlito,Arial,sans-serif;vertical-align:top;padding-top:3mm;text-align:right;width:12%}`:''}}`;
 st.textContent=d.parts?d.parts.map((x,i)=>rule(' s'+i,x)).join('')+'.d-part+.d-part{break-before:page}':rule('',d);
 const t0=document.title;document.title=d.name.replace(/[\\/:*?"<>|]+/g,' ').trim();document.body.classList.add('print-doc');
 const done=()=>{document.body.classList.remove('print-doc');document.title=t0;out.innerHTML='';st.textContent='';removeEventListener('afterprint',done)};addEventListener('afterprint',done);
 setTimeout(()=>print(),50)}
window.__docs={docAll,docProposal,docJSEA,docConsent,consentPages};

/* ---------- build the whole-request PDF in the browser (for the approval email) ---------- */
const PDF_LIBS=[['html2canvas','lib/html2canvas.min.js','https://cdn.jsdelivr.net/npm/html2canvas@1.4.1/dist/html2canvas.min.js'],['jspdf','lib/jspdf.umd.min.js','https://cdn.jsdelivr.net/npm/jspdf@2.5.2/dist/jspdf.umd.min.js']];
function loadJs(srcs){return new Promise((ok,no)=>{const t=i=>{if(i>=srcs.length)return no(new Error('could not load the PDF tools'));const s=document.createElement('script');s.src=srcs[i];s.onload=ok;s.onerror=()=>{s.remove();t(i+1)};document.head.appendChild(s)};t(0)})}
async function pdfLibs(){for(const [g,a,b] of PDF_LIBS)if(!window[g])await loadJs([a,b])}
async function makePdf(d,onStep){await pdfLibs();const {jsPDF}=window.jspdf;const MM=96/25.4,SC=1.4,Q=0.62;
 const parts=d.parts||[d];let pdf=null;
 const host=document.createElement('div');host.style.cssText='position:fixed;left:-20000px;top:0;background:#fff;z-index:-1';document.body.appendChild(host);
 const shot=async el=>window.html2canvas(el,{scale:SC,backgroundColor:'#fff',logging:false,useCORS:true});
 const addPage=(orient,fmt)=>{if(!pdf)pdf=new jsPDF({orientation:orient,unit:'mm',format:fmt,compress:true});else pdf.addPage(fmt,orient)};
 try{for(let pi=0;pi<parts.length;pi++){const x=parts[pi];const land=/landscape/.test(x.size),orient=land?'landscape':'portrait',W=land?297:210,H=land?210:297;
  const m=String(x.margin||'0').split(/\s+/).map(v=>parseFloat(v)||0);const [mt,mr,mb,ml]=m.length===1?[m[0],m[0],m[0],m[0]]:m.length===2?[m[0],m[1],m[0],m[1]]:m.length===3?[m[0],m[1],m[2],m[1]]:m;
  host.innerHTML=x.html;const pgs=[...host.querySelectorAll('.pg')];
  if(pgs.length){host.style.width=W+'mm';for(let i=0;i<pgs.length;i++){onStep&&onStep();const c=await shot(pgs[i]);addPage(orient,'a4');pdf.addImage(c.toDataURL('image/jpeg',Q),'JPEG',0,0,W,H,undefined,'FAST')}continue}
  const cw=W-ml-mr,ch=H-mt-mb;host.style.width=cw+'mm';await new Promise(r=>setTimeout(r,30));
  const root=host.firstElementChild,hd=root.querySelector('.d-wrap>thead'),bd=root.querySelector('.d-wrap>tbody>tr>td')||root;
  const R=root.getBoundingClientRect(),top0=bd.getBoundingClientRect().top-R.top,bot0=bd.getBoundingClientRect().bottom-R.top,headH=hd?hd.getBoundingClientRect().height:0;
  const iv=[...bd.querySelectorAll('tr,p,li,h2,h3,h4,img,svg,.nb,.ln,.lines>div,.ppe,.rs,.ds,.d-hd,.box,u')].map(e=>{const r=e.getBoundingClientRect();return [r.top-R.top,r.bottom-R.top]}).filter(v=>v[1]>v[0]);
  const forced=[...bd.querySelectorAll('.pb')].map(e=>e.getBoundingClientRect().top-R.top).filter(y=>y>top0+1).sort((a,b)=>a-b);
  const ok=y=>!iv.some(([a,b])=>a<y-0.5&&b>y+0.5),cands=[...new Set(iv.flat().concat(forced,[bot0]))].sort((a,b)=>a-b);
  const avail=ch*MM-headH,cuts=[];let s=top0;
  while(s<bot0-1){let lim=s+avail;const f=forced.find(y=>y>s+1&&y<=lim);let e=f!==undefined?f:null;
   if(e===null){if(lim>=bot0)e=bot0;else{const c=cands.filter(y=>y>s+20&&y<=lim&&ok(y));e=c.length?c[c.length-1]:lim}}cuts.push([s,e]);s=e}
  onStep&&onStep();const full=await shot(root);const k=full.width/R.width;
  cuts.forEach(([a,b],i)=>{const hpx=Math.round(headH*k),bpx=Math.round((b-a)*k),cv=document.createElement('canvas');cv.width=full.width;cv.height=hpx+bpx;const g=cv.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,cv.width,cv.height);
   if(hpx)g.drawImage(full,0,0,full.width,hpx,0,0,full.width,hpx);g.drawImage(full,0,Math.round(a*k),full.width,bpx,0,hpx,full.width,bpx);
   addPage(orient,'a4');pdf.addImage(cv.toDataURL('image/jpeg',Q),'JPEG',ml,mt,cw,cv.height/k/MM,undefined,'FAST');
   if(x.foot){pdf.setFont('helvetica','normal');pdf.setFontSize(7);pdf.setTextColor(0);const y=H-mb+5;pdf.text(x.foot.map(t=>t.replace(/\s{3,}/g,'   ')),ml,y,{maxWidth:cw*0.86});pdf.text('Page '+(i+1)+' of '+cuts.length,W-mr,y,{align:'right'})}})}
  return pdf.output('blob')}
 finally{host.remove()}}
window.__docs.makePdf=makePdf;
