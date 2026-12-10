/* ============ KASI SITES TEMPLATE v2 ============
   Edit ONLY this CONFIG block for each new client.
   ================================================ */
const CONFIG = {
  name: "Kea's Nail Bar",
  tagline: "December-ready nails that match your outfit. Book in seconds, skip the wait with a ticket.",
  town: "Bela Bela",
  logo: "",                                   // e.g. "images/logo.jpg"
  colors: { brand:"#c2185b", dark:"#880e4f", soft:"#fce4ec", gold:"#ffd166" },
  rating: "",                                 // e.g. "4.8 ★ from 56 Google reviews"
  whatsapp: "27661815621",                    // digits only
  phone: "+27 66 181 5621",
  special: "December Special: gel toes + gel hands combo, book before 24 Dec ✨",  // "" to hide
  demoBanner: false, // Kasi Sites demo banner on top
  kasiWhatsapp: "27664240595",
  ticketPrefix: "KEA",
  // SAMPLE services: swap in Kea's real prices. mins = how long it takes.
  services: [
    { name:"Gel overlay (hands)",  mins:60,  price:130 },
    { name:"Acrylic full set",     mins:90,  price:130 },
    { name:"Rubber base + colour", mins:60,  price:130 },
    { name:"Gel toes",             mins:45,  price:100 },
    { name:"Nail art",             mins:20,  price:130  },
    { name:"Buff & Shine",         mins:20,  price:100  },
    { name:"Soak-off / removal",   mins:30,  price:80  }
  ],
  gallery: ["images/kea-nails-5.jpg","images/kea-nails-7.jpg","images/kea-nails-11.jpg","images/kea-nails-2.jpg","images/kea-nails-1.jpg","images/kea-nails-4.jpg","images/kea-nails-9.jpg","images/kea-nails-6.jpg","images/kea-nails-3.jpg","images/kea-nails-8.jpg","images/kea-nails-10.jpg","images/kea-nails-12.jpg"],
  reviews: [
    { text:"My nails lasted three weeks and still looked fresh.", who:"Client, Bela Bela" },
    { text:"Booked on WhatsApp, walked in, no waiting. Love it!", who:"Client" }
  ],
  // 24h times. Leave a day out (or null) when closed.
  hours: { mon:["08:00","17:00"], tue:["08:00","17:00"], wed:["08:00","17:00"], thu:["08:00","17:00"],
           fri:["08:00","17:00"], sat:["08:00","14:00"], sun:null },
  address: "",
  mapQuery: "-24.889935290128726, 28.3186247957573",
  rules: ["Message us before you come so we can keep your slot", "Bring a photo of the look you want"],
  credit: "Site by Kasi Sites"
};
/* ================================================ */

const $ = s => document.querySelector(s);
const digits = s => String(s).replace(/\D/g,'');
const waLink = (msg, num=CONFIG.whatsapp) => `https://wa.me/${digits(num)}?text=${encodeURIComponent(msg)}`;
const waIcon = '<svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.1 5.1 0 0 0 1.1 2.7 11.6 11.6 0 0 0 4.5 4c1.7.7 2.3.8 3.1.7.5-.1 1.5-.6 1.7-1.2s.2-1.1.2-1.2-.2-.2-.4-.3z"/></svg>';
const R = n => 'R' + n;
const DAYS = ['sun','mon','tue','wed','thu','fri','sat'];
const DAYNAME = {sun:'Sunday',mon:'Monday',tue:'Tuesday',wed:'Wednesday',thu:'Thursday',fri:'Friday',sat:'Saturday'};

const root = document.documentElement.style;
root.setProperty('--brand',CONFIG.colors.brand); root.setProperty('--brand-dark',CONFIG.colors.dark);
root.setProperty('--soft',CONFIG.colors.soft); root.setProperty('--gold',CONFIG.colors.gold);
document.title = `${CONFIG.name} | ${CONFIG.town}`;
$('meta[name=description]').content = CONFIG.tagline;

/* ---------- open-now ---------- */
function openStatus(){
  const now = new Date(), d = DAYS[now.getDay()], h = CONFIG.hours[d];
  const mins = now.getHours()*60 + now.getMinutes();
  const toM = t => { const [a,b]=t.split(':'); return +a*60 + +b; };
  if (h && mins >= toM(h[0]) && mins < toM(h[1])) {
    const left = toM(h[1]) - mins;
    return { open:true, text: left <= 60 ? `Open now · closes in ${left} min` : `Open now · until ${h[1]}` };
  }
  for (let i=0;i<8;i++){
    const dd = DAYS[(now.getDay()+i)%7], hh = CONFIG.hours[dd];
    if (!hh) continue;
    if (i===0 && mins < toM(hh[0])) return { open:false, text:`Closed · opens today at ${hh[0]}` };
    if (i>0) return { open:false, text:`Closed · opens ${i===1?'tomorrow':DAYNAME[dd]} at ${hh[0]}` };
  }
  return { open:false, text:'Closed' };
}

/* ---------- ticket store ---------- */
const TKEY = 'kasi_ticket_' + digits(CONFIG.whatsapp);
const getTicket = () => { try { return JSON.parse(localStorage.getItem(TKEY)); } catch(e){ return null; } };
function makeTicketNo(){
  const n = new Date(), day = String(n.getDate()).padStart(2,'0');
  const rnd = Math.floor(100 + Math.random()*900);
  return `${CONFIG.ticketPrefix}-${day}${rnd}`;
}

/* ---------- render ---------- */
const st = openStatus();
const gallery = CONFIG.gallery.length
  ? CONFIG.gallery.map((s,i)=>`<button class="gimg" data-i="${i}"><img src="${s}" alt="${CONFIG.name} work ${i+1}" loading="lazy"></button>`).join('')
  : Array.from({length:6},(_,i)=>`<div class="ph">Photo ${i+1}</div>`).join('');
const mapQ = encodeURIComponent(CONFIG.mapQuery || CONFIG.address || CONFIG.town);
const today = DAYS[new Date().getDay()];
const hoursRows = ['mon','tue','wed','thu','fri','sat','sun'].map(d=>{
  const h = CONFIG.hours[d];
  return `<div class="${d===today?'today':''}"><span>${DAYNAME[d]}</span><span>${h ? h[0]+' – '+h[1] : 'Closed'}</span></div>`;
}).join('');
const svcOptions = CONFIG.services.map((s,i)=>`<option value="${i}">${s.name} · ${R(s.price)}</option>`).join('');

$('#app').innerHTML = `
${CONFIG.demoBanner ? `<div class="demo">✨ Demo site by <b>Kasi Sites</b> · Want one for your business? <a href="${waLink('Hi Kholofelo, I saw your demo site and I want one for my business.', CONFIG.kasiWhatsapp)}">WhatsApp me</a></div>` : ''}
${CONFIG.special ? `<div class="special"><div class="marquee"><span>${CONFIG.special}</span><span>${CONFIG.special}</span><span>${CONFIG.special}</span></div></div>` : ''}

<header class="hero">
  <div class="blob b1"></div><div class="blob b2"></div><div class="blob b3"></div>
  <div class="sparkles"></div>
  <div class="wrap">
    ${CONFIG.logo ? `<img class="logo" src="${CONFIG.logo}" alt="logo">` : ''}
    <div class="pill ${st.open?'on':'off'}"><i></i>${st.text}</div>
    <h1 class="shine">${CONFIG.name}</h1>
    ${CONFIG.rating ? `<div class="rating">${CONFIG.rating}</div>` : ''}
    <p>${CONFIG.tagline}</p>
    <div class="ctas">
      <a class="btn" href="#book">${waIcon} Book now</a>
      <a class="btn gold" href="#ticket">🎟️ Get a queue ticket</a>
    </div>
    <a class="scroll" href="#services" aria-label="Scroll down">⌄</a>
  </div>
</header>

<section id="services" class="reveal"><div class="wrap">
  <h2>Services</h2><p class="sub">Tap the ones you want. Your total adds up live.</p>
  <div class="services">${CONFIG.services.map((s,i)=>`
    <label class="svc"><input type="checkbox" data-i="${i}">
      <div><b>${s.name}</b><small>About ${s.mins} min</small></div>
      <span class="price">${R(s.price)}</span><span class="tick">✓</span>
    </label>`).join('')}</div>
</div></section>

<section id="book" class="reveal" style="background:#fff"><div class="wrap">
  <h2>Book your slot</h2><p class="sub">Pick a day and time. We'll confirm on WhatsApp.</p>
  <div class="builder card">
    <div class="row"><label>Your name<input id="bName" placeholder="e.g. Lerato"></label></div>
    <div class="row two">
      <label>Day<input id="bDate" type="date"></label>
      <label>Time<input id="bTime" type="time" step="900" value="10:00"></label>
    </div>
    <div class="summary">
      <div><span id="bCount">No services picked yet</span><small id="bMins"></small></div>
      <div class="total" id="bTotal">R0</div>
    </div>
    <button class="btn wide" id="bSend">${waIcon} Send booking on WhatsApp</button>
    <p class="hint" id="bHint"></p>
  </div>
</div></section>

<section id="ticket" class="reveal"><div class="wrap">
  <h2>Skip the line 🎟️</h2><p class="sub">Get a queue ticket from home. Show it when you arrive.</p>
  <div id="ticketArea"></div>
</div></section>

<section class="reveal" style="background:#fff"><div class="wrap">
  <h2>Our work</h2><p class="sub">Tap a photo to see it big, then book that look.</p>
  <div class="gallery">${gallery}</div>
</div></section>

${CONFIG.reviews.length ? `<section class="reveal"><div class="wrap">
  <h2>What clients say</h2><p class="sub">Real words from real clients.</p>
  <div class="reviews">${CONFIG.reviews.map(v=>`<div class="rev"><div class="stars">★★★★★</div><p>“${v.text}”</p><span>— ${v.who}</span></div>`).join('')}</div>
</div></section>` : ''}

<section class="reveal" style="background:#fff"><div class="wrap">
  <h2>Find us</h2><p class="sub">${CONFIG.address || CONFIG.town}</p>
  <div class="info">
    <div class="card hours"><b>Hours</b>${hoursRows}
      ${CONFIG.rules.length ? `<br><b>Good to know</b><ul class="rules">${CONFIG.rules.map(x=>`<li>${x}</li>`).join('')}</ul>` : ''}
    </div>
    <iframe class="map" loading="lazy" src="https://maps.google.com/maps?q=${mapQ}&output=embed"></iframe>
  </div>
  <p class="center"><a class="btn" href="https://www.google.com/maps/dir/?api=1&destination=${mapQ}" target="_blank" rel="noopener">📍 Get directions</a>
  ${CONFIG.phone ? `<a class="btn alt" href="tel:${CONFIG.phone.replace(/\s/g,'')}">📞 Call</a>` : ''}
  <button class="btn alt" id="share">🔗 Share</button></p>
</div></section>

<footer>© ${new Date().getFullYear()} ${CONFIG.name} · ${CONFIG.credit}</footer>

<nav class="bar">
  <a href="#book">📅<span>Book</span></a>
  <a href="#ticket">🎟️<span>Ticket</span></a>
  <a href="${waLink('Hi! I found you online.')}">${waIcon}<span>Chat</span></a>
</nav>

<div class="lightbox" id="lb"><button class="x" id="lbX">×</button><img id="lbImg" alt=""><a class="btn" id="lbBook" href="#book">Book this look</a></div>
<div class="toast" id="toast"></div>`;

/* ---------- booking builder ---------- */
const picked = new Set();
let lookPhoto = null;
const dateIn = $('#bDate');
dateIn.min = new Date().toISOString().slice(0,10);
dateIn.value = dateIn.min;

function updateTotal(){
  const list = [...picked].map(i=>CONFIG.services[i]);
  const total = list.reduce((a,s)=>a+s.price,0), mins = list.reduce((a,s)=>a+s.mins,0);
  $('#bCount').textContent = list.length ? `${list.length} service${list.length>1?'s':''}: ${list.map(s=>s.name).join(', ')}` : 'No services picked yet';
  $('#bMins').textContent = mins ? `About ${mins>=60?Math.floor(mins/60)+'h ':''}${mins%60?mins%60+' min':''}` : '';
  const el = $('#bTotal'), from = parseInt(el.textContent.slice(1))||0;
  countUp(el, from, total);
}
function countUp(el, a, b){
  const t0 = performance.now();
  const step = t => { const p = Math.min(1,(t-t0)/400); el.textContent = R(Math.round(a+(b-a)*p)); if(p<1) requestAnimationFrame(step); };
  requestAnimationFrame(step);
  el.classList.remove('pop'); void el.offsetWidth; el.classList.add('pop');
}
document.querySelectorAll('.svc input').forEach(cb=>cb.addEventListener('change',e=>{
  const i = +e.target.dataset.i; e.target.checked ? picked.add(i) : picked.delete(i); updateTotal();
}));
$('#bSend').addEventListener('click',()=>{
  if(!picked.size){ toast('Pick at least one service first 💅'); location.hash='services'; return; }
  const d = dateIn.value, day = d ? new Date(d+'T00:00').getDay() : null, h = day!==null ? CONFIG.hours[DAYS[day]] : null;
  if (d && !h){ $('#bHint').textContent = `We're closed on ${DAYNAME[DAYS[day]]}s. Please pick another day.`; return; }
  const t = $('#bTime').value;
  if (h && t && (t < h[0] || t >= h[1])){ $('#bHint').textContent = `That day we're open ${h[0]} – ${h[1]}.`; return; }
  $('#bHint').textContent = '';
  const list = [...picked].map(i=>CONFIG.services[i]);
  const total = list.reduce((a,s)=>a+s.price,0);
  const nice = d ? new Date(d+'T00:00').toLocaleDateString('en-ZA',{weekday:'long',day:'numeric',month:'long'}) : '';
  const msg = `Hi ${CONFIG.name}! I'd like to book:\n${list.map(s=>`• ${s.name} (${R(s.price)})`).join('\n')}\nTotal: ${R(total)}\nWhen: ${nice} at ${t}\nName: ${$('#bName').value || '-'}${lookPhoto?`\nLook I want: ${new URL(lookPhoto, location.href).href}`:''}`;
  window.open(waLink(msg),'_blank');
});

/* ---------- queue ticket ---------- */
function renderTicket(){
  const tk = getTicket(), area = $('#ticketArea');
  if (tk && tk.date === new Date().toDateString()){
    area.innerHTML = `
    <div class="ticket">
      <div class="tl">
        <small>${CONFIG.name}</small>
        <div class="tno">${tk.no}</div>
        <div class="tmeta"><b>${tk.name}</b> · ${tk.service}</div>
        <div class="tmeta">Taken at ${tk.time} · valid today only</div>
      </div>
      <div class="tr"><div class="qr">${qrish(tk.no)}</div><small>Show at the door</small></div>
    </div>
    <div class="center">
      <a class="btn" href="${waLink(`Hi ${CONFIG.name}! I took queue ticket ${tk.no}.\nName: ${tk.name}\nService: ${tk.service}\nTaken at: ${tk.time}\nPlease let me know when it's my turn 🙏`)}" target="_blank">${waIcon} Send ticket to ${CONFIG.name.split("'")[0]}</a>
      <button class="btn alt" id="tCancel">Cancel ticket</button>
    </div>`;
    $('#tCancel').onclick = ()=>{ localStorage.removeItem(TKEY); renderTicket(); toast('Ticket cancelled'); };
  } else {
    area.innerHTML = `
    <div class="builder card">
      <div class="row two">
        <label>Your name<input id="tName" placeholder="e.g. Thandi"></label>
        <label>Service<select id="tSvc">${svcOptions}</select></label>
      </div>
      <button class="btn gold wide" id="tGet">🎟️ Get my ticket</button>
    </div>`;
    $('#tGet').onclick = ()=>{
      const name = $('#tName').value.trim();
      if(!name){ toast('Add your name for the ticket'); $('#tName').focus(); return; }
      if(!openStatus().open && !confirm("We're closed right now. Take a ticket for when we open?")) return;
      const s = CONFIG.services[+$('#tSvc').value];
      const tk = { no:makeTicketNo(), name, service:s.name, time:new Date().toLocaleTimeString('en-ZA',{hour:'2-digit',minute:'2-digit'}), date:new Date().toDateString() };
      localStorage.setItem(TKEY, JSON.stringify(tk));
      renderTicket(); confetti(); toast(`You're in! Ticket ${tk.no}`);
    };
  }
}
// decorative code made from the ticket number (looks like a QR, unique per ticket)
function qrish(text){
  let h = 0; for (const c of text) h = (h*31 + c.charCodeAt(0)) >>> 0;
  let cells = '';
  for (let y=0;y<9;y++) for (let x=0;x<9;x++){
    const corner = (x<3&&y<3)||(x>5&&y<3)||(x<3&&y>5);
    h = (h*1103515245 + 12345) >>> 0;
    const on = corner ? !(x%3===1&&y%3===1) : (h>>16)&1;
    cells += `<i class="${on?'on':''}"></i>`;
  }
  return cells;
}
renderTicket();

/* ---------- lightbox ---------- */
document.querySelectorAll('.gimg').forEach(b=>b.addEventListener('click',()=>{
  const src = CONFIG.gallery[+b.dataset.i];
  $('#lbImg').src = src; $('#lb').classList.add('show');
  $('#lbBook').onclick = ()=>{ lookPhoto = src; $('#lb').classList.remove('show'); toast('Look added to your booking 💅'); };
}));
$('#lbX').onclick = ()=>$('#lb').classList.remove('show');
$('#lb').addEventListener('click',e=>{ if(e.target.id==='lb') $('#lb').classList.remove('show'); });

/* ---------- share, toast, confetti, reveal, sparkles ---------- */
$('#share').onclick = async ()=>{
  const data = { title:CONFIG.name, text:CONFIG.tagline, url:location.href };
  try { if(navigator.share) await navigator.share(data); else { await navigator.clipboard.writeText(location.href); toast('Link copied'); } } catch(e){}
};
function toast(t){ const el=$('#toast'); el.textContent=t; el.classList.add('show'); clearTimeout(el._t); el._t=setTimeout(()=>el.classList.remove('show'),2600); }
function confetti(){
  const colors=[CONFIG.colors.brand,CONFIG.colors.gold,'#fff','#f48fb1'];
  for(let i=0;i<60;i++){
    const c=document.createElement('i'); c.className='conf';
    c.style.left=Math.random()*100+'vw'; c.style.background=colors[i%colors.length];
    c.style.animationDuration=(1.6+Math.random()*1.4)+'s'; c.style.transform=`rotate(${Math.random()*360}deg)`;
    document.body.appendChild(c); setTimeout(()=>c.remove(),3200);
  }
}
const io = new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target);} }),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
const sp = $('.sparkles');
for(let i=0;i<18;i++){ const s=document.createElement('b'); s.style.left=Math.random()*100+'%'; s.style.top=Math.random()*100+'%'; s.style.animationDelay=(Math.random()*4)+'s'; sp.appendChild(s); }
