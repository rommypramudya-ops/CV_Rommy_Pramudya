const DATA_URL="./data/cv.json";
const browserContext=()=>({userAgent:navigator.userAgent,language:navigator.language||"",languages:(navigator.languages||[]).slice(0,5),timezone:Intl.DateTimeFormat().resolvedOptions().timeZone||"",screen:`${screen.width}x${screen.height}`,viewport:`${innerWidth}x${innerHeight}`,platform:navigator.platform||""});
const ACTIVITY_ENDPOINT=document.querySelector('meta[name="cv-activity-endpoint"]')?.content?.trim();
function trackActivity(type){
 if(!ACTIVITY_ENDPOINT) return;
 if(type==="view"){
  try{if(sessionStorage.getItem("cv_view_notified")==="1")return;sessionStorage.setItem("cv_view_notified","1");}catch(_){}
 }
 try{
  fetch(ACTIVITY_ENDPOINT,{method:"POST",mode:"cors",keepalive:true,headers:{"Content-Type":"application/json"},body:JSON.stringify({type,path:location.pathname,referrer:document.referrer||"",browser:browserContext()})}).catch(()=>{});
 }catch(_){}
}
function openPrintDialog(){trackActivity("download_intent");window.print();}
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
async function init(){
 const root=document.getElementById("cvRoot");
 try{
  const response=await fetch(DATA_URL,{cache:"no-store"});
  if(!response.ok) throw Error("CV data unavailable");
  const d=await response.json();
  document.title=d.name+" | Corporate Credit Control";
  root.innerHTML=render(d);
  document.getElementById("year").textContent=new Date().getFullYear();
  trackActivity("view");
 }catch(error){
  root.innerHTML='<div class="loading">The profile could not be loaded. Please try again later.</div>';
  console.error(error);
 }
}
function render(d){
 return `
 <section class="hero" id="contact">
  <div class="hero-copy">
   <div class="eyebrow"><span></span> PROFESSIONAL PROFILE</div>
   <p class="hero-role">${esc(d.headline)}</p>
   <h1>${esc(d.name)}</h1>
   <p class="hero-note">Focused on good control, clear process and practical improvement.</p>
   <div class="contact-strip">
    <a href="mailto:${esc(d.email)}"><span class="contact-icon">✉</span>${esc(d.email)}</a>
    <span class="contact-item"><span class="contact-icon">☎</span>Phone: <strong>Hidden · Request access</strong></span>
    <span class="contact-item"><span class="contact-icon">◷</span>Date of birth: <strong>Hidden · Request access</strong></span>
    <a href="${esc(d.linkedinUrl)}" target="_blank" rel="noopener"><span class="contact-icon">in</span>LinkedIn profile</a>
   </div>
   <div class="hero-actions"><button id="downloadBtn" class="btn btn-primary" type="button">Download CV / Save as PDF</button><a class="text-link" href="#experience">View experience ↓</a></div>
  </div>
  <div class="hero-visual"><div class="photo-frame"><img class="profile-photo" src="./profile-rommy-upload.jpg" alt="Portrait of ${esc(d.name)}"></div><div class="photo-caption"><span class="status-dot"></span>${esc(d.location)}</div></div>
 </section>
 <section class="intro-card">
  <div><div class="section-kicker">ABOUT</div><h2>Professional Summary</h2><p>${esc(d.summary)}</p></div>
  <div class="focus-note"><span class="focus-label">MAIN FOCUS</span><strong>Credit Control</strong><strong>Receivables Management</strong><strong>Process Improvement</strong></div>
 </section>
 <div class="content-grid">
  <aside class="sidebar">
   <section class="panel" id="expertise"><div class="section-heading"><span>01</span><h2>Core Expertise</h2></div>
    ${d.skills.map(g=>`<div class="skill-group"><h3>${esc(g.group)}</h3><div class="tags">${g.items.map(x=>`<span class="tag">${esc(x)}</span>`).join("")}</div></div>`).join("")}
   </section>
   <section class="panel"><div class="section-heading"><span>02</span><h2>Languages</h2></div>
    ${d.languages.map(x=>`<div class="language"><span>${esc(x.name)}</span><strong>${esc(x.level)}</strong></div>`).join("")}
   </section>
   <section class="panel"><div class="section-heading"><span>03</span><h2>Digital Tools</h2></div><p class="plain-list">${d.technical.map(esc).join(" · ")}</p></section>
  </aside>
  <div class="main-column">
   <section class="panel" id="experience"><div class="section-heading"><span>06</span><h2>Professional Experience</h2></div>
    <div class="timeline">${d.experience.map((job,i)=>`<article class="job"><div class="job-marker"></div><div class="job-head"><div><h3>${esc(job.title)}</h3><div class="company">${esc(job.company)}</div><div class="job-location">${esc(job.location)}</div></div><time>${esc(job.period)}</time></div><ul>${job.bullets.map(b=>`<li>${esc(b)}</li>`).join("")}</ul></article>`).join("")}</div>
   </section>
   <section class="panel" id="education"><div class="section-heading"><span>07</span><h2>Education</h2></div><div class="education-grid">
    ${d.education.map(e=>`<article class="edu-card"><div class="edu-period">${esc(e.period)}</div><h3>${esc(e.degree)}</h3><p>${esc(e.school)}</p><span>${esc(e.location)}</span></article>`).join("")}
   </div><div class="development"><h3>Professional Development</h3><p class="plain-list">${d.development.map(esc).join(" · ")}</p></div></section>
  </div>
 </div>
 <section class="additional-details" id="additionalDetails">
  <div class="additional-heading"><div><div class="section-kicker">SUPPLEMENTARY PROFILE</div><h2>Additional Details</h2><p>More about my working approach and selected improvement initiatives.</p></div><button class="btn btn-outline details-toggle" id="detailsToggle" type="button" aria-expanded="false" aria-controls="detailsContent">Show details <span aria-hidden="true">＋</span></button></div>
  <div class="details-content" id="detailsContent" hidden>
    <section class="panel approach-panel" id="approach"><div class="section-heading"><span>08</span><h2>Problem & Solution Approach</h2></div><p class="approach-intro">I use self-awareness and structured methods to turn working challenges into practical improvements.</p><div class="problem-grid">${(d.problemSolutions||[]).map((item,i)=>`<article class="problem-card"><div class="problem-top"><span class="problem-number">0${i+1}</span><span class="problem-strength">${esc(item.strength)}</span></div><h3>${esc(item.problem)}</h3><p class="problem-detail">${esc(item.detail)}</p><div class="solution-block"><span>MY RESPONSE</span><p>${esc(item.solution)}</p></div></article>`).join("")}</div></section>
    <section class="panel initiatives-panel" id="initiatives"><div class="section-heading"><span>09</span><h2>Selected Digital & Process Initiatives</h2></div><div class="initiative-grid">${(d.initiatives||[]).map((item,i)=>`<article class="initiative"><div class="initiative-type">${esc(item.type)}</div><h3>${esc(item.name)}</h3><p>${esc(item.description)}</p></article>`).join("")}</div></section>
  </div>
 </section>`;
}
document.getElementById("printBtn").addEventListener("click",openPrintDialog);
document.addEventListener("click",event=>{
 const download=event.target.closest("#downloadBtn");
 if(download){openPrintDialog();return;}
 const toggle=event.target.closest("#detailsToggle");
 if(!toggle) return;
 const content=document.getElementById("detailsContent");
 const expanded=toggle.getAttribute("aria-expanded")==="true";
 toggle.setAttribute("aria-expanded",String(!expanded));
 content.hidden=expanded;
 toggle.innerHTML=expanded?'Show details <span aria-hidden="true">＋</span>':'Hide details <span aria-hidden="true">−</span>';
});
document.getElementById("menuBtn").addEventListener("click",()=>{
 const nav=document.getElementById("mainNav");
 const open=nav.classList.toggle("mobile-open");
 document.getElementById("menuBtn").setAttribute("aria-expanded",String(open));
});
document.querySelectorAll("#mainNav a").forEach(link=>link.addEventListener("click",()=>{
 document.getElementById("mainNav").classList.remove("mobile-open");
 document.getElementById("menuBtn").setAttribute("aria-expanded","false");
}));
init();