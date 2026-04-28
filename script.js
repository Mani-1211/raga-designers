/* ============================
   RAGA DESIGNERS - script.js
   ============================ */

// ── PORTFOLIO DATA (JSON) ──
const portfolioData = [
  { id: 1, name: "Aurum Café",          cat: "branding",  tags: ["Branding"],    image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=900&q=80", span: true },
  { id: 2, name: "Nexus Dashboard",     cat: "ui",        tags: ["UI/UX"],       image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=700&q=80" },
  { id: 3, name: "Verdelife Packaging", cat: "packaging", tags: ["Packaging"],   image: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=700&q=80" },
  { id: 4, name: "Solis Brand System",  cat: "branding",  tags: ["Branding"],    image: "https://images.unsplash.com/photo-1600077106724-946750eeaf3c?w=700&q=80" },
  { id: 5, name: "Lumio Web",           cat: "web",       tags: ["Web Design"],  image: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=700&q=80" },
  { id: 6, name: "Kova App UI",         cat: "ui",        tags: ["UI/UX"],       image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=700&q=80" },
  { id: 7, name: "Our Process",         cat: "web",       tags: ["Showreel"],    video: true },
];

// ── TESTIMONIALS DATA ──
const testiData = [
  {
    text: "Working with Raga Designers completely transformed our brand. The attention to detail and the clarity of their process was unlike anything we'd experienced before.",
    name: "Priya Subramaniam", role: "CEO, Lumio Foods", initials: "PS"
  },
  {
    text: "Our website went from generic to genuinely stunning. Leads have doubled since the redesign. Absolutely worth every rupee.",
    name: "Karthik Rajan", role: "Founder, Nexus Tech", initials: "KR"
  },
  {
    text: "The team understood our vision instantly and delivered a packaging design that stands out on every shelf. Professional, creative, and on time.",
    name: "Ananya Mehta", role: "Brand Manager, Verdelife", initials: "AM"
  },
  {
    text: "Raga gave us more than a logo — they gave us a full visual language. Every touchpoint now feels cohesive and premium.",
    name: "Suresh Venkat", role: "Director, Solis Studios", initials: "SV"
  },
  {
    text: "From strategy to final delivery, the process was smooth, collaborative, and the results spoke for themselves at our product launch.",
    name: "Divya Krishnan", role: "Co-founder, Aurum", initials: "DK"
  },
  {
    text: "Highly recommend for anyone serious about their brand. The Raga team brings both creative vision and strategic thinking to the table.",
    name: "Rohan Pillai", role: "CMO, Kova Retail", initials: "RP"
  },
];

// ── INTERSECTION OBSERVER (Scroll Reveal) ──
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      observer.unobserve(e.target);
    }
  });
}, { threshold: 0.1 });

function observeRevealElements() {
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

// ── RENDER PORTFOLIO ──
function renderPortfolio(filter) {
  const grid = document.getElementById('portfolioGrid');
  const items = filter === 'all'
    ? portfolioData
    : portfolioData.filter(p => p.cat === filter);

  grid.innerHTML = items.map((p, i) => {
    if (p.video) {
      return `
        <div class="portfolio-item portfolio-video-card reveal" style="transition-delay:${i * 0.08}s">
          <video class="portfolio-video" autoplay muted loop playsinline>
            <source src="https://www.w3schools.com/html/mov_bbb.mp4" type="video/mp4">
          </video>
          <div class="portfolio-overlay portfolio-overlay-video">
            <div class="portfolio-video-play">
              <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                <circle cx="24" cy="24" r="23" stroke="#C9A96E" stroke-width="1.5" fill="rgba(13,13,13,0.5)"/>
                <polygon points="19,15 37,24 19,33" fill="#C9A96E"/>
              </svg>
            </div>
            <div class="portfolio-cat">${p.tags.join(' · ')}</div>
            <div class="portfolio-name">${p.name}</div>
          </div>
        </div>`;
    }
    return `
      <div class="portfolio-item reveal" style="transition-delay:${i * 0.08}s">
        <div class="portfolio-bg" style="background-image:url('${p.image}');background-size:cover;background-position:center;"></div>
        <div class="portfolio-overlay">
          <div class="portfolio-cat">${p.tags.join(' · ')}</div>
          <div class="portfolio-name">${p.name}</div>
        </div>
      </div>`;
  }).join('');

  // Re-observe newly rendered cards
  grid.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

// ── PORTFOLIO FILTER BUTTONS ──
function initPortfolioFilter() {
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderPortfolio(btn.dataset.filter);
    });
  });
}

// ── RENDER TESTIMONIALS ──
function renderTestimonials() {
  const track = document.getElementById('testiTrack');
  const all = [...testiData, ...testiData]; // Duplicate for infinite scroll loop
  track.innerHTML = all.map(t => `
    <div class="testi-card">
      <div class="testi-stars">★★★★★</div>
      <p class="testi-text">"${t.text}"</p>
      <div class="testi-author">
        <div class="testi-avatar">${t.initials}</div>
        <div>
          <div class="testi-name">${t.name}</div>
          <div class="testi-role">${t.role}</div>
        </div>
      </div>
    </div>
  `).join('');
}

// ── NAVBAR SCROLL EFFECT ──
function initNavbar() {
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  }, { passive: true });
}

// ── HAMBURGER MOBILE MENU ──
function initHamburger() {
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');

  hamburger.addEventListener('click', () => {
    mobileMenu.classList.toggle('open');
  });
}

function closeMobile() {
  document.getElementById('mobileMenu').classList.remove('open');
}

// ── COUNTER ANIMATION ──
function initCounters() {
  const counters = [
    { id: 'counter-1', target: 320, suffix: '+' },
    { id: 'counter-2', target: 180, suffix: '+' },
    { id: 'counter-3', target: 24,  suffix: ''  },
    { id: 'counter-4', target: 10,  suffix: '+' },
  ];

  const statsBar = document.querySelector('.stats-bar');
  const statsObserver = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
      counters.forEach(c => {
        const el = document.getElementById(c.id);
        let current = 0;
        const step = Math.ceil(c.target / 60);
        const timer = setInterval(() => {
          current = Math.min(current + step, c.target);
          el.textContent = current + c.suffix;
          if (current >= c.target) clearInterval(timer);
        }, 25);
      });
      statsObserver.disconnect();
    }
  }, { threshold: 0.5 });

  statsObserver.observe(statsBar);
}

// ── CONTACT FORM SUBMIT ──
function handleSubmit(e) {
  e.preventDefault();
  const btn = e.target.querySelector('button[type=submit]');
  btn.textContent = 'Sending…';
  btn.disabled = true;

  setTimeout(() => {
    btn.textContent = '✓ Message Sent!';
    btn.style.background = '#3a6b3a';
    e.target.reset();

    setTimeout(() => {
      btn.textContent = 'Send Message →';
      btn.style.background = '';
      btn.disabled = false;
    }, 4000);
  }, 1200);
}

// ── INIT ALL ON DOM READY ──
document.addEventListener('DOMContentLoaded', () => {
  renderPortfolio('all');
  initPortfolioFilter();
  renderTestimonials();
  initNavbar();
  initHamburger();
  initCounters();
  observeRevealElements();
});