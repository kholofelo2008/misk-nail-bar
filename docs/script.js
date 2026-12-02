/* ============ KASI SITES TEMPLATE ============
   Edit ONLY this CONFIG block for each new client.
   ============================================ */
const CONFIG = {
  name: "Kea's Nail Bar",
  tagline: "Want nails that will complement your december outfit??? Come to Kea's nail bar.",
  town: "Bela Bela",
  logo: "",                    // e.g. "images/logo.jpg" (leave "" to hide)
  colors: { brand:"#c2185b", dark:"#880e4f", soft:"#fce4ec" },
  rating: "",                  // e.g. "4.8 ★ from 56 Google reviews"
  whatsapp: "+27661815621",     // international format, no + or spaces
  bookingMessage: "Hi! I found you online and I'd like to book.",
  phone: "+27661815621",                   // shown as Call button, e.g. "+27 81 000 0000"
  services: [
    { name:"Service one", note:"About 1 hour", price:"R200" }
  ],
  gallery: ["images/nails1.jpeg", "images/nail2.jpeg"],                 // ["images/1.jpg", ...]; empty shows placeholders
  reviews: [
    { text:"Amazing service!", who:"Happy client" }
  ],
  hours: [ ["Mon – Fri","08:00 – 17:00"], ["Saturday","08:00 – 14:00"], ["Sunday","Closed"] ],
  address: "",
  mapQuery: "-24.889935290128726, 28.3186247957573" ,
  rules: [],                   // ["R100 deposit secures your slot", ...]
  credit: "Site by Kasi Sites"
};
/* ============================================ */

const wa = `https://wa.me/${CONFIG.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(CONFIG.bookingMessage)}`;
const waIcon = '<svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.1 5.1 0 0 0 1.1 2.7 11.6 11.6 0 0 0 4.5 4c1.7.7 2.3.8 3.1.7.5-.1 1.5-.6 1.7-1.2s.2-1.1.2-1.2-.2-.2-.4-.3z"/></svg>';
const r = document.documentElement.style;
r.setProperty('--brand',CONFIG.colors.brand); r.setProperty('--brand-dark',CONFIG.colors.dark); r.setProperty('--soft',CONFIG.colors.soft);
document.title = `${CONFIG.name} | ${CONFIG.town}`;
document.querySelector('meta[name=description]').content = CONFIG.tagline;

const gallery = CONFIG.gallery.length
  ? CONFIG.gallery.map(s=>`<img src="${s}" alt="${CONFIG.name} work" loading="lazy">`).join('')
  : Array.from({length:6},(_,i)=>`<div class="ph">Photo ${i+1}</div>`).join('');
const mapQ = encodeURIComponent(CONFIG.mapQuery || CONFIG.address || CONFIG.town);

document.getElementById('app').innerHTML = `
<header class="hero"><div class="wrap">
  ${CONFIG.logo ? `<img class="logo" src="${CONFIG.logo}" alt="logo">` : ''}
  <h1>${CONFIG.name}</h1>
  ${CONFIG.rating ? `<div class="rating">${CONFIG.rating}</div>` : ''}
  <p>${CONFIG.tagline}</p>
  <a class="btn" href="${wa}">${waIcon} Book on WhatsApp</a>
  ${CONFIG.phone ? `<a class="btn alt" href="tel:${CONFIG.phone.replace(/\s/g,'')}">Call ${CONFIG.phone}</a>` : ''}
</div></header>

<section><div class="wrap">
  <h2>Services</h2><p class="sub">Prices may change. Message us to confirm.</p>
  <div class="services">${CONFIG.services.map(s=>`<div class="svc"><div><b>${s.name}</b><small>${s.note||''}</small></div><span class="price">${s.price||''}</span></div>`).join('')}</div>
</div></section>

<section style="background:#fff"><div class="wrap">
  <h2>Our work</h2><p class="sub">Point at the one you want when you book.</p>
  <div class="gallery">${gallery}</div>
</div></section>

${CONFIG.reviews.length ? `<section><div class="wrap">
  <h2>What clients say</h2><p class="sub">Real words from real clients.</p>
  <div class="reviews">${CONFIG.reviews.map(v=>`<div class="rev"><div class="stars">★★★★★</div><p>“${v.text}”</p><span>— ${v.who}</span></div>`).join('')}</div>
</div></section>` : ''}

<section style="background:#fff"><div class="wrap">
  <h2>Find us</h2><p class="sub">${CONFIG.address || CONFIG.town}</p>
  <div class="info">
    <div class="card hours"><b>Hours</b>${CONFIG.hours.map(h=>`<div><span>${h[0]}</span><span>${h[1]}</span></div>`).join('')}
      ${CONFIG.rules.length ? `<br><b>Good to know</b><ul class="rules">${CONFIG.rules.map(x=>`<li>${x}</li>`).join('')}</ul>` : ''}
    </div>
    <iframe class="map" loading="lazy" src="https://maps.google.com/maps?q=${mapQ}&output=embed"></iframe>
  </div>
  <p style="text-align:center;margin-top:28px"><a class="btn" href="${wa}">${waIcon} Book now</a></p>
</div></section>

<footer>© ${new Date().getFullYear()} ${CONFIG.name} · ${CONFIG.credit}</footer>
<a class="float" href="${wa}" aria-label="WhatsApp">${waIcon}</a>`;
