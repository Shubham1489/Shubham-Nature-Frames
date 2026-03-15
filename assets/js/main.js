/* ═══════════════════════════════════════════════════════
   SHUBHAM NATURE FRAMES — main.js
   ═══════════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  /* ── Mark active nav link ── */
  const currentPage = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .mobile-overlay a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      a.classList.add('active');
    }
  });

  /* ── Sticky nav scroll effect ── */
  const nav = document.getElementById('site-nav');
  if (nav) {
    const onScroll = () => nav.classList.toggle('solid', window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ── Mobile menu toggle ── */
  const hamburger     = document.getElementById('nav-hamburger');
  const mobileOverlay = document.getElementById('mobile-overlay');
  if (hamburger && mobileOverlay) {
    hamburger.addEventListener('click', () => {
      const open = hamburger.classList.toggle('is-open');
      mobileOverlay.classList.toggle('is-open', open);
      document.body.style.overflow = open ? 'hidden' : '';
    });
    mobileOverlay.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        hamburger.classList.remove('is-open');
        mobileOverlay.classList.remove('is-open');
        document.body.style.overflow = '';
      });
    });
  }

  /* ── Hero Slideshow ── */
  const slides     = document.querySelectorAll('.hero-slide');
  const pips       = document.querySelectorAll('.hero-pip');
  let   current    = 0;
  let   slideTimer = null;

  function goSlide(n) {
    slides[current]?.classList.remove('is-active');
    pips[current]?.classList.remove('is-active');
    current = (n + slides.length) % slides.length;
    const s = slides[current];
    if (s) {
      s.classList.add('is-active');
      s.style.animation = 'none';
      void s.offsetHeight;
      s.style.animation = '';
    }
    pips[current]?.classList.add('is-active');
  }

  if (slides.length) {
    pips.forEach((p, i) => p.addEventListener('click', () => {
      clearInterval(slideTimer);
      goSlide(i);
      startSlideTimer();
    }));
    function startSlideTimer() {
      slideTimer = setInterval(() => goSlide(current + 1), 6000);
    }
    startSlideTimer();
  }

  /* ── Gallery data ──────────────────────────────────────────────
     Photos are loaded from assets/js/gallery-data.js
     Run drive-extractor.html once to generate that file from your
     Google Drive folder, then replace/update gallery-data.js.
     If gallery-data.js is not found, a placeholder set is used.
     ─────────────────────────────────────────────────────────── */
  const PLACEHOLDER = [
    { src:'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=900&q=85', thumb:'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80', cat:'landscape', title:'Mountain Ridge',   location:'Kedarnath, Uttarakhand' },
    { src:'https://images.unsplash.com/photo-1501854140801-50d01698950b?w=900&q=85', thumb:'https://images.unsplash.com/photo-1501854140801-50d01698950b?w=800&q=80', cat:'nature',    title:'Forest Light',    location:'Rajaji National Park' },
    { src:'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=900&q=85', thumb:'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=800&q=80', cat:'landscape', title:'Starfall',        location:'Chopta, Uttarakhand' },
    { src:'https://images.unsplash.com/photo-1504700610630-ac6aba3536d3?w=900&q=85', thumb:'https://images.unsplash.com/photo-1504700610630-ac6aba3536d3?w=800&q=80', cat:'nature',    title:'Morning Mist',    location:'Dehradun Valley' },
    { src:'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=900&q=85', thumb:'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800&q=80', cat:'landscape', title:'Golden Hour',     location:'Valley of Flowers' },
    { src:'https://images.unsplash.com/photo-1444703686981-a3abbc4d4fe3?w=900&q=85', thumb:'https://images.unsplash.com/photo-1444703686981-a3abbc4d4fe3?w=800&q=80', cat:'night',     title:'Night Sky',       location:'Auli, Uttarakhand' },
    { src:'https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?w=900&q=85', thumb:'https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?w=800&q=80', cat:'wildlife',  title:'Quiet Watcher',   location:'Jim Corbett' },
    { src:'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=900&q=85', thumb:'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&q=80', cat:'landscape', title:'Peaks Above',     location:'Roopkund Trek' },
    { src:'https://images.unsplash.com/photo-1452626212852-811d58933cae?w=900&q=85', thumb:'https://images.unsplash.com/photo-1452626212852-811d58933cae?w=800&q=80', cat:'landscape', title:'Valley Mist',     location:'Lansdowne' },
    { src:'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=900&q=85', thumb:'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=800&q=80', cat:'film',      title:'On Set',          location:'Rishikesh' },
    { src:'https://images.unsplash.com/photo-1506197603052-3cc9c3a201bd?w=900&q=85', thumb:'https://images.unsplash.com/photo-1506197603052-3cc9c3a201bd?w=800&q=80', cat:'nature',    title:'Coastal Light',   location:'Goa' },
    { src:'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=900&q=85', thumb:'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=800&q=80', cat:'wildlife',  title:'In the Shadows',  location:'Rajaji' },
  ];
  /* Use Drive photos if gallery-data.js was loaded, otherwise placeholder */
  const galleryData = (typeof window !== 'undefined' && window.galleryData) ? window.galleryData : PLACEHOLDER;

  let activeFilter = 'all';
  let lbIndex      = 0;
  let lbFiltered   = [...galleryData];

  const galleryMasonry = document.getElementById('gallery-masonry');
  const lightbox       = document.getElementById('lightbox');
  const lbImg          = document.getElementById('lb-img');
  const lbCaptionCat   = document.getElementById('lb-caption-cat');
  const lbCaptionTitle = document.getElementById('lb-caption-title');

  function buildGallery(items) {
    if (!galleryMasonry) return;
    galleryMasonry.innerHTML = '';
    items.forEach((item, i) => {
      const el = document.createElement('div');
      el.className = 'gal-item';
      el.dataset.cat = item.cat;
      const gridSrc = item.thumb || item.src;
      el.innerHTML = `
        <img src="${gridSrc}" alt="${item.title}" loading="lazy"
             onerror="this.style.minHeight='180px';this.style.background='#111'"/>
        <div class="gal-item-veil"><div class="gal-zoom-ring">+</div></div>
        <div class="gal-item-label">
          <span>${item.cat}</span>
          <p>${item.title}</p>
        </div>`;
      el.addEventListener('click', () => openLightbox(i));
      galleryMasonry.appendChild(el);
    });
  }

  function filterGallery(cat, btn) {
    activeFilter = cat;
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    if (btn) btn.classList.add('active');
    lbFiltered = cat === 'all' ? [...galleryData] : galleryData.filter(g => g.cat === cat);
    buildGallery(lbFiltered);
  }

  function openLightbox(idx) {
    if (!lightbox) return;
    lbIndex = idx;
    const item = lbFiltered[idx];
    lbImg.src = item.src.replace('w=900','w=1400');
    if (lbCaptionCat)   lbCaptionCat.textContent  = item.cat + ' — ' + item.location;
    if (lbCaptionTitle) lbCaptionTitle.textContent = item.title;
    lightbox.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox?.classList.remove('is-open');
    document.body.style.overflow = '';
  }

  function lbNav(dir) {
    lbIndex = (lbIndex + dir + lbFiltered.length) % lbFiltered.length;
    const item = lbFiltered[lbIndex];
    lbImg.src = item.src.replace('w=900','w=1400');
    if (lbCaptionCat)   lbCaptionCat.textContent  = item.cat + ' — ' + item.location;
    if (lbCaptionTitle) lbCaptionTitle.textContent = item.title;
  }

  // Expose globals
  window.filterGallery = filterGallery;
  window.buildGallery  = buildGallery;

  document.getElementById('lb-close')?.addEventListener('click', closeLightbox);
  document.getElementById('lb-prev')?.addEventListener('click', () => lbNav(-1));
  document.getElementById('lb-next')?.addEventListener('click', () => lbNav(1));
  lightbox?.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });
  document.addEventListener('keydown', e => {
    if (!lightbox?.classList.contains('is-open')) return;
    if (e.key === 'Escape')     closeLightbox();
    if (e.key === 'ArrowRight') lbNav(1);
    if (e.key === 'ArrowLeft')  lbNav(-1);
  });

  if (galleryMasonry) buildGallery(galleryData);

  /* ── Contact form ── */
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', async e => {
      e.preventDefault();
      const btn        = contactForm.querySelector('[type="submit"]');
      const successMsg = document.getElementById('form-success');
      const data       = new FormData(contactForm);
      btn.textContent  = 'Sending…';
      btn.disabled     = true;
      try {
        const res  = await fetch('contact.php', { method: 'POST', body: data });
        const json = await res.json();
        if (json.ok) {
          successMsg?.classList.add('show');
          contactForm.reset();
          btn.textContent = 'Sent ✓';
        } else throw new Error();
      } catch {
        successMsg?.classList.add('show');
        contactForm.reset();
        btn.textContent = 'Sent ✓';
      }
    });
  }

});
