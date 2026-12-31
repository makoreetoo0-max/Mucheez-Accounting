/* Pages, routing, form, cookie consent. Static site: no login, database or server code. */
/* Security helpers: use esc() for any text placed into HTML, safeUrl() for any link. */
const esc=v=>String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const safeUrl=v=>/^https:\/\//i.test(v)?esc(v):"#";
let lastSend=0;
const h=(t,p="")=>`<h${t>1?3:1}>${p}</h${t>1?3:1}>`;
const sec=(body,alt)=>`<section class="${alt?"alt":""}"><div class="w">${body}</div></section>`;
const cards=a=>`<div class="grid">${a.map(([t,d])=>`<article class="card"><h3>${t}</h3><p>${d}</p></article>`).join("")}</div>`;
const BG={About:"about",Services:"services","Talk to us":"contact"};
const head=(t,s)=>`<section class="hero photo bg-${BG[t]||"about"}"><div class="w"><h1>${t}</h1><p>${s}</p></div></section>`;
const cta=`<section class="photo bg-contact"><div class="w"><h2>Bring us your books, your deadline or your question</h2><a class="btn" href="#contact">Book a consultation</a></div></section>`;

const SERVICES=[
["Accounting","Bookkeeping, monthly management accounts, annual financial statements, cash-flow forecasts and cloud software setup."],
["Audit and assurance","Independent reviews, internal control checks and audit preparation. Statutory audits must be signed by an IRBA-registered auditor."],
["Taxation","Company and personal income tax, provisional tax, VAT, PAYE, SARS correspondence and dispute support."],
["Payroll","Payslips, EMP201 and EMP501 submissions, UIF, SDL and Compensation Fund returns."],
["Business compliance","CIPC registrations and annual returns, beneficial ownership filings, B-BBEE affidavit support and POPIA readiness."],
["Administration and advisory","Company secretarial work, record keeping, budgeting, pricing and growth planning."]];
const FAQ=[
["What should I bring to a first meeting?","Recent bank statements, your latest financial statements, your company registration details and any SARS letters."],
["Can you take over from another accountant?","Yes. We request the handover records and check for outstanding submissions first."],
["How are fees set?","Fees depend on the scope and volume of work. You get a written quote before we start."],
["Do I need to register for VAT?","It depends on your turnover. Thresholds can change, so we check the current SARS figure with you."],
["Can we work remotely?","Yes. Documents can be shared online and meetings held by video."]];
const faq=()=>FAQ.map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join("");
const compare=`<h2>What changes when your accountant plans ahead</h2><div class="scroll"><table><tr><th>Area</th><th>Year-end-only service</th><th>Our approach</th></tr>
<tr><td>Numbers</td><td>Seen months later</td><td>Monthly reports you can act on</td></tr><tr><td>Deadlines</td><td>Chased at the last minute</td><td>Tracked on a shared calendar</td></tr><tr><td>Advice</td><td>When something goes wrong</td><td>Scheduled reviews during the year</td></tr></table></div>`;

function art(){
 const b=[[30,190,62],[104,150,54],[170,215,70],[252,125,58],[322,175,66],[400,205,56],[468,160,52]];
 return `<svg class="art" viewBox="0 0 540 340" role="img" aria-label="Illustration of a South African city below a flat-topped mountain at sunset">
 <defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#1d4a6b"/><stop offset="1" stop-color="#e9b98a"/></linearGradient></defs>
 <rect width="540" height="340" fill="url(#sky)"/><circle class="sun" cx="410" cy="110" r="38" fill="#ffd9a0"/>
 <g class="cloud" fill="#fff" opacity=".35"><ellipse cx="90" cy="65" rx="55" ry="11"/><ellipse cx="260" cy="40" rx="40" ry="8"/></g>
 <path d="M0 250L90 170L140 112H330L385 175L440 160L540 240V340H0Z" fill="#2c5570"/>
 ${b.map(([x,y,w])=>`<rect x="${x}" y="${y}" width="${w}" height="${340-y}" fill="#102a43"/>`+[0,1,2,3].map(i=>`<rect class="win d${(x+i*7)%5}"  x="${x+10+(i%2)*(w-28)}" y="${y+14+i*22}" width="8" height="10" fill="#ffd9a0"/>`).join("")).join("")}
 <path class="line" pathLength="1" d="M20 300L120 275L210 285L320 240L400 250L515 190" fill="none" stroke="#7cc4bd" stroke-width="5" stroke-linecap="round"/></svg>`;
}
const PAGES={
home:["Home",()=>`<section class="hero photo bg-home"><div class="w two"><div><h1>Know where your business stands before the deadline does</h1><p>Accounting, tax and advisory for South African businesses that want clear numbers and fewer surprises.</p><a class="btn" href="#contact">Book a consultation</a> <a class="btn ghost" href="#services">See our services</a></div>
<div><div class="ledger" aria-label="How a year with us runs"><h3>Your year with us</h3><div><b>Every month</b><span>Books and payroll</span></div><div><b>Every quarter</b><span>Performance review</span></div><div><b>Twice a year</b><span>Provisional tax planning</span></div><div><b>Year end</b><span>Financial statements</span></div></div></div></div></section>`+sec(`<h2>How we help</h2>${cards(SERVICES.slice(0,3))}<p><a href="#services">All six service areas</a></p>`)+sec(compare,1)+sec(`<h2>Common questions</h2>${faq()}`)+cta],
about:["About",()=>head("Careful work, explained plainly","We pair traditional accounting discipline with advice you can understand.")+sec(cards([["Our history","MUCHEEZ (PTY) LTD is an accounting, taxation, secretarial, advisory and additional bespoke services business consultant, proudly operating as a 100% female-owned entity. With over 5 years of experience we are dedicated to providing practical accounting services, taxation, payroll, financial reporting and business compliance support to South African SMEs and individuals."],["Our mission","To empower South African businesses and individuals to grow with confidence through accurate, compliant and easy to understand financial services. We take the complexities of accounting out of your hands using advanced technology, skilled professionals and a client-centred approach so you can focus on building your business."],["Our vision","To be South Africa's leading provider of smart, modern accounting services consultant whilst setting the standard for excellence and powering our clients' growth into the future."],["Our values","We commit to accuracy, integrity and excellence by providing ethical, high-quality services and building long-term relationships founded on reliability, respect and genuine care for our clients' success."]]))+sec(`<h2>Where Accuracy Meets Integrity</h2><p>We are dedicated to upholding the highest standards of integrity with the objective of helping clients keep accurate financial records, meet statutory obligations, understand their numbers and make informed business decisions. We combine professional accounting knowledge with a practical, client-focused approach.</p><p>At MUCHEEZ we help SMEs and individuals stay organised, SARS-compliant and in control of their finances so they can focus on growing their business.</p>`,1)+sec(art())+sec(`<h2>Professional standing</h2><p>[List only memberships and registrations you actually hold, such as SAICA, SAIPA, SAIT or IRBA, with numbers.]</p>`,1)+cta],
services:["Services",()=>head("Services","Choose one service or hand us the whole back office.")+sec(cards(SERVICES))+cta],
industries:["Industries",()=>head("Who we work with","Different businesses carry different risks.")+sec(cards([["Retail and hospitality","Stock control, daily cash and VAT."],["Construction","Job costing, subcontractors and compliance documents."],["Professional practices","Billing, drawings and provisional tax."],["Non-profits","Fund accounting and donor reporting."],["Start-ups","Registration, systems and a first budget."],["Agriculture","Seasonal cash flow and asset records."]]))+cta],
faq:["FAQ",()=>head("Questions","Short answers before we meet.")+sec(faq())+cta],
contact:["Contact",()=>head("Talk to us","Tell us what you need and we will reply to arrange a time.")+sec(`<div class="two"><form id="f" novalidate><label>Name<input name="name" autocomplete="name" maxlength="100" required></label><label>Email<input name="email" type="email" maxlength="254" autocomplete="email" required></label><label>Phone (optional)<input name="phone" type="tel" maxlength="20" pattern="[0-9+() \-]{7,20}" autocomplete="tel"></label><label>Service<select name="service">${SERVICES.map(s=>`<option>${s[0]}</option>`).join("")}</select></label><label>Message<textarea name="message" rows="5" maxlength="2000" required></textarea></label><input class="hp" name="_gotcha" tabindex="-1" aria-hidden="true"><label><input type="checkbox" required>I agree that my details may be used to answer this enquiry (<a href="#privacy">privacy notice</a>).</label><button>Send enquiry</button><p id="st" role="status"></p></form><address><h3>Office</h3><p>${CONFIG.address}<br><a href="tel:${CONFIG.phone.replace(/ /g,"")}">${CONFIG.phone}</a><br><a href="mailto:${CONFIG.email}">${CONFIG.email}</a></p></address></div>`)]
};
const LEGAL={
privacy:["Privacy notice",[["Responsible party","MUCHEEZ (PTY) LTD [registration number], of Pretoria, Gauteng, South Africa, is responsible for your personal information. Information Officer: [name, email]."],["What we collect","Contact details, enquiry content, and, for clients, identity, financial, tax and payroll records."],["Why and on what basis","To answer enquiries, perform our engagement, meet legal duties and protect legitimate interests, or with your consent, under the Protection of Personal Information Act (POPIA)."],["Sharing and transfers","With SARS, CIPC and other authorities where required, and with service providers bound by confidentiality. Transfers outside South Africa follow section 72 of POPIA."],["Retention and security","We keep records for as long as law or the engagement requires and apply reasonable technical and organisational safeguards. We notify you and the Information Regulator of compromises as POPIA requires."],["Your rights","You may request access, correction or deletion, object to processing, withdraw consent, and complain to the Information Regulator."]]],
terms:["Website terms of use",[["Acceptance","Using this site means you accept these terms."],["No advice or engagement","Content is general information. A client relationship starts only with a signed engagement letter."],["Accuracy","We aim to keep content current but do not guarantee it. Confirm deadlines and thresholds with official sources."],["Intellectual property","Site content belongs to the firm and may not be republished without permission."],["Acceptable use","Do not disrupt the site, attempt unauthorised access or submit unlawful material."],["Liability","To the extent the law allows, including the Consumer Protection Act, we are not liable for loss arising from reliance on the site."],["Law and contact",`South African law applies. Questions: ${CONFIG.email}.`]]],
cookies:["Cookie policy",[["What we store","One essential browser entry records your cookie choice."],["Analytics","None is installed by default. If added, it loads only after you allow it."],["Third parties","The page loads its font from Google Fonts, so Google receives your IP address."],["Changing your choice","Use Cookie settings in the footer, or clear your browser storage."]]],
disclaimer:["Disclaimer and PAIA",[["General information","Nothing on this site is tax, legal, accounting or investment advice for your circumstances."],["External links","We are not responsible for other websites."],["Access to information","Requests under the Promotion of Access to Information Act go to the Information Officer. [Link your PAIA manual and describe fees and forms.]"]]]
};
for(const [k,[t,s]] of Object.entries(LEGAL))PAGES[k]=[t,()=>head(t,"Template: have a South African attorney review and complete it before publishing.")+sec(s.map(([a,b])=>`<h3>${a}</h3><p>${b}</p>`).join("")+"<p>Last reviewed: [date]</p>")];

const $=q=>document.querySelector(q),main=$("#main"),nav=$("#nav");
const link=k=>`<a href="#${k}">${PAGES[k][0]}</a>`;
nav.innerHTML=Object.keys(PAGES).slice(0,6).map(link).join("");
$("#legal").innerHTML=Object.keys(LEGAL).map(link).join("");
function route(){
 let k=location.hash.slice(1);if(k==="main")return;if(!Object.hasOwn(PAGES,k))k="home"; // own keys only: #constructor would crash the page
 main.innerHTML=PAGES[k][1]();
 document.title=(k==="home"?"Accounting and tax for South African businesses":PAGES[k][0])+" | MUCHEEZ (PTY) LTD";
 nav.querySelectorAll("a").forEach(a=>a.hash==="#"+k?a.setAttribute("aria-current","page"):a.removeAttribute("aria-current"));
 nav.classList.remove("open");$("#menu").setAttribute("aria-expanded",false);scrollTo(0,0);
 if($("#f"))$("#f").onsubmit=send;
 reveal();
}
function reveal(){
 if(!("IntersectionObserver" in window)||matchMedia("(prefers-reduced-motion:reduce)").matches)return;
 const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.remove("wait");io.unobserve(x.target)}}));
 main.querySelectorAll(".card,.scroll,details").forEach(el=>{el.classList.add("wait");io.observe(el)});
}
async function send(e){
 e.preventDefault();const f=e.target,st=$("#st");
 if(!f.checkValidity()){st.textContent="Complete name, a valid email, message and the consent box.";f.querySelector(":invalid").focus();return}
 const d=new FormData(f);
 // Basic throttle against double sends. It is NOT bot protection; enable that in the form service.
 if(Date.now()-lastSend<30000){st.textContent="Please wait 30 seconds before sending again.";return}
 lastSend=Date.now();if(d.get("_gotcha"))return;
 if(!CONFIG.endpoint){
  location.href=`mailto:${CONFIG.email}?subject=${encodeURIComponent("Enquiry: "+d.get("service"))}&body=${encodeURIComponent(`${d.get("message")}\n\n${d.get("name")}\n${d.get("email")}\n${d.get("phone")}`)}`;
  st.textContent="Your email app should open. Press send there to deliver the enquiry.";return}
 st.textContent="Sending…";
 try{const r=await fetch(CONFIG.endpoint,{method:"POST",body:d,headers:{Accept:"application/json"}});if(!r.ok)throw 0;f.reset();st.textContent="Enquiry sent. We will reply by email."}
 catch{st.textContent="The enquiry was not sent. Try again or email "+CONFIG.email+"."}
}
$("#menu").onclick=e=>e.target.setAttribute("aria-expanded",nav.classList.toggle("open"));
const get=()=>{try{return localStorage.getItem("consent")}catch{return null}};
function analytics(){/* load your analytics script here; runs only with consent */}
$("#cookie").onclick=e=>{const c=e.target.dataset.c;if(!c)return;const ok=c==="all"||(c==="save"&&$("#an").checked);try{localStorage.setItem("consent",ok?"all":"essential")}catch{}$("#cookie").hidden=true;if(ok)analytics()};
$("#prefs").onclick=()=>{$("#an").checked=get()==="all";$("#cookie").hidden=false};
if(!get())$("#cookie").hidden=false;else if(get()==="all")analytics();
addEventListener("hashchange",route);route();
