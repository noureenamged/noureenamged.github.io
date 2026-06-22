// Embedded asset data (base64) for Gallery + Carousel images
  window.ASSETS = {"carousel1_slide1": "assets/images/carousel1_slide1.jpg", "carousel1_slide2": "assets/images/carousel1_slide2.jpg", "carousel1_slide3": "assets/images/carousel1_slide3.jpg", "carousel1_slide4": "assets/images/carousel1_slide4.jpg", "carousel1_slide5": "assets/images/carousel1_slide5.jpg", "carousel1_slide6": "assets/images/carousel1_slide6.jpg", "carousel2_slide1": "assets/images/carousel2_slide1.jpg", "carousel2_slide2": "assets/images/carousel2_slide2.jpg", "carousel2_slide3": "assets/images/carousel2_slide3.jpg", "carousel2_slide4": "assets/images/carousel2_slide4.jpg", "carousel2_slide5": "assets/images/carousel2_slide5.jpg", "carousel2_slide6": "assets/images/carousel2_slide6.jpg", "carousel2_slide7": "assets/images/carousel2_slide7.jpg", "carousel2_slide8": "assets/images/carousel2_slide8.jpg", "gallery_espressolab": "assets/images/gallery_espressolab.jpg", "gallery_holmes_delicious": "assets/images/gallery_holmes_delicious.jpg", "gallery_holmes_yummy": "assets/images/gallery_holmes_yummy.jpg", "gallery_pepper_banana": "assets/images/gallery_pepper_banana.jpg", "gallery_pinkpanther": "assets/images/gallery_pinkpanther.jpg", "gallery_pretty_cosmetics": "assets/images/gallery_pretty_cosmetics.jpg", "gallery_reach_illustration": "assets/images/gallery_reach_illustration.jpg", "gallery_upcoming_events": "assets/images/gallery_upcoming_events.jpg", "oldbrands_slide1": "assets/images/oldbrands_slide1.jpg", "oldbrands_slide2": "assets/images/oldbrands_slide2.jpg", "oldbrands_slide3": "assets/images/oldbrands_slide3.jpg", "oldbrands_slide4": "assets/images/oldbrands_slide4.jpg", "oldbrands_slide5": "assets/images/oldbrands_slide5.jpg", "oldbrands_slide6": "assets/images/oldbrands_slide6.jpg", "povgame_slide1": "assets/images/povgame_slide1.jpg", "povgame_slide2": "assets/images/povgame_slide2.jpg", "povgame_slide3": "assets/images/povgame_slide3.jpg", "povgame_slide4": "assets/images/povgame_slide4.jpg", "povgame_slide5": "assets/images/povgame_slide5.jpg", "povgame_slide6": "assets/images/povgame_slide6.jpg", "ctaofferhook_slide1": "assets/images/ctaofferhook_slide1.webp", "ctaofferhook_slide2": "assets/images/ctaofferhook_slide2.webp", "ctaofferhook_slide3": "assets/images/ctaofferhook_slide3.webp", "ctaofferhook_slide4": "assets/images/ctaofferhook_slide4.webp", "ctaofferhook_slide5": "assets/images/ctaofferhook_slide5.webp", "designhub_slide1": "assets/images/designhub_slide1.jpg", "designhub_slide2": "assets/images/designhub_slide2.jpg", "designhub_slide3": "assets/images/designhub_slide3.jpg", "designhub_slide4": "assets/images/designhub_slide4.jpg", "designhub_slide5": "assets/images/designhub_slide5.jpg", "designhub_slide6": "assets/images/designhub_slide6.jpg", "designhub_slide7": "assets/images/designhub_slide7.jpg"};

// ── Nav scroll ──
  const nav = document.getElementById('main-nav');
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 40);
  }, { passive: true });

  // ── Mobile nav toggle ──
  const navToggle = document.getElementById('nav-toggle');
  const navLinks = document.getElementById('nav-links');
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      const open = navLinks.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    navLinks.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        navLinks.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // ── Scroll reveal ──
  const reveals = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.1 });
  reveals.forEach(el => io.observe(el));

  // ── PDF file map ──
  // These paths work when all files are in the same directory as this HTML.
  const PDF_FILES = {
    vira: 'assets/docs/vira_pdf.pdf',
    infinity: 'assets/docs/infinity_pdf.pdf',
  };

  // ── Viewer ──
  const overlay   = document.getElementById('viewer-overlay');
  const iframe    = document.getElementById('viewer-iframe');
  const loading   = document.getElementById('viewer-loading');
  const fallback  = document.getElementById('viewer-fallback');
  const eyebrow   = document.getElementById('viewer-eyebrow-text');
  const title     = document.getElementById('viewer-title-text');
  const openLink  = document.getElementById('viewer-open-link');
  const fbLink    = document.getElementById('viewer-fallback-link');

  let pdfRenderTask = null;
  let currentPdfDoc = null;
  let currentPage = 1;
  let totalPages = 0;

  function openViewer(projectName, category, fileKey) {
    const pdfPath = PDF_FILES[fileKey];
    if (pdfPath.startsWith('data:')) {
      // Open PDF directly in new tab via blob URL
      const byteStr = atob(pdfPath.split(',')[1]);
      const arr = new Uint8Array(byteStr.length);
      for (let i = 0; i < byteStr.length; i++) arr[i] = byteStr.charCodeAt(i);
      const blob = new Blob([arr], { type: 'application/pdf' });
      const url = URL.createObjectURL(blob);
      window.open(url, '_blank');
      return;
    }
    // fallback for non-data-url paths
    window.open(pdfPath, '_blank');
  }

  function loadPdfJs(pdfPath) {
    const container = document.getElementById('pdf-canvas-container');
    if (!container) {
      // Create canvas container if not exists
      const wrap = document.getElementById('viewer-frame-wrap');
      const div = document.createElement('div');
      div.id = 'pdf-canvas-container';
      div.style.cssText = 'width:100%;height:100%;overflow-y:auto;background:#1a1a1a;display:flex;flex-direction:column;align-items:center;padding:20px;gap:12px;';
      wrap.appendChild(div);
    }

    if (typeof pdfjsLib === 'undefined') {
      // Load PDF.js dynamically
      const script = document.createElement('script');
      script.src = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js';
      script.onload = () => {
        pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
        renderPdf(pdfPath);
      };
      document.head.appendChild(script);
    } else {
      renderPdf(pdfPath);
    }
  }

  async function renderPdf(pdfPath) {
    try {
      const container = document.getElementById('pdf-canvas-container');
      container.innerHTML = '';
      container.style.display = 'flex';

      loading.style.display = 'flex';

      const loadingTask = pdfjsLib.getDocument(pdfPath);
      currentPdfDoc = await loadingTask.promise;
      totalPages = currentPdfDoc.numPages;

      loading.style.display = 'none';

      // Update header with page count
      const existingInfo = document.getElementById('pdf-page-info');
      if (!existingInfo) {
        const info = document.createElement('span');
        info.id = 'pdf-page-info';
        info.style.cssText = 'font-size:0.75rem;color:rgba(240,237,232,0.5);margin-left:1rem;';
        info.textContent = totalPages + ' pages';
        document.querySelector('.viewer-title-block').appendChild(info);
      } else {
        existingInfo.textContent = totalPages + ' pages';
      }

      // Render all pages
      for (let pageNum = 1; pageNum <= totalPages; pageNum++) {
        const page = await currentPdfDoc.getPage(pageNum);
        const viewport = page.getViewport({ scale: 1.5 });

        const canvas = document.createElement('canvas');
        canvas.width = viewport.width;
        canvas.height = viewport.height;
        canvas.style.cssText = 'max-width:100%;box-shadow:0 4px 24px rgba(0,0,0,0.5);border-radius:2px;';

        container.appendChild(canvas);

        const ctx = canvas.getContext('2d');
        await page.render({ canvasContext: ctx, viewport }).promise;
      }
    } catch(err) {
      console.error('PDF render error:', err);
      loading.style.display = 'none';
      fallback.classList.add('show');
    }
  }

  function showFallback() {
    loading.style.display = 'none';
    fallback.classList.add('show');
  }

  function closeViewer() {
    overlay.classList.remove('active');
    document.body.style.overflow = '';
    setTimeout(() => {
      iframe.style.display = 'none';
      fallback.classList.remove('show');
      const container = document.getElementById('pdf-canvas-container');
      if (container) container.innerHTML = '';
      const info = document.getElementById('pdf-page-info');
      if (info) info.remove();
      currentPdfDoc = null;
    }, 300);
  }

  // Close on backdrop click
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closeViewer();
  });

  // Close on Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && overlay.classList.contains('active')) closeViewer();
  });

  // ══════════════════════════════════════════
  // IMAGE GALLERY DATA + LOGIC
  // ══════════════════════════════════════════
  const GALLERY_ITEMS = [
    { key: 'gallery_pepper_banana',   title: 'Not Everything That Looks Good Actually Works', client: 'Brands Craft — Marketing Agency', tags: ['Static Ad','Concept','Social Media'] },
    { key: 'gallery_pinkpanther',     title: 'Brands Craft Giveaway Promo',                   client: 'Brands Craft — Marketing Agency', tags: ['Engagement','Illustration','Giveaway'] },
    { key: 'gallery_reach_illustration', title: 'Low Reach, Minimal Sales',                   client: 'Brands Craft — Marketing Agency', tags: ['Illustration','Social Commentary','Arabic Copy'] },
    { key: 'gallery_espressolab',     title: 'EspressoLab Branch Promo',                      client: 'EspressoLab — F&B', tags: ['F&B','Branch Promo','Photography'] },
    { key: 'gallery_upcoming_events', title: 'World Nubian Day — Upcoming Events',             client: 'Janouba Dates — Lifestyle', tags: ['Event Promo','F&B','Product Photography'] },
    { key: 'gallery_pretty_cosmetics', title: 'Pretty Cosmetics Product Lineup',               client: 'Pretty — Cosmetics', tags: ['Product Shot','Beauty','Flat Lay'] },
    { key: 'gallery_holmes_delicious', title: 'Delicious Burger Promo',                        client: 'Holmes Burgers — F&B', tags: ['F&B','Illustration','Order Promo'] },
    { key: 'gallery_holmes_yummy',    title: 'Yummy Burger — 50% Off Promo',                   client: 'Holmes Burgers — F&B', tags: ['F&B','Discount Promo','Product Photography'] },
  ];

  function renderGallery() {
    const grid = document.getElementById('gallery-grid');
    if (!grid) return;
    grid.innerHTML = GALLERY_ITEMS.map((item, i) => `
      <button class="gallery-item" data-index="${i}" aria-label="Open ${item.title}">
        <img src="${window.ASSETS[item.key]}" alt="${item.title}" loading="lazy" />
        <span class="gallery-item-expand">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M5 1H1V5M9 1H13V5M5 13H1V9M9 13H13V9" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </span>
        <span class="gallery-item-overlay">
          <span class="gallery-item-client">${item.client}</span>
          <span class="gallery-item-title">${item.title}</span>
        </span>
      </button>
    `).join('');
    grid.querySelectorAll('.gallery-item').forEach(btn => {
      btn.addEventListener('click', () => openLightbox(parseInt(btn.dataset.index, 10)));
    });
  }

  // ── Lightbox ──
  let lightboxIndex = 0;
  function buildLightbox() {
    const div = document.createElement('div');
    div.className = 'lightbox-overlay';
    div.id = 'lightbox-overlay';
    div.innerHTML = `
      <div class="lightbox-content">
        <span class="lightbox-counter" id="lightbox-counter"></span>
        <button class="lightbox-close" id="lightbox-close" aria-label="Close">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M2 2L12 12M12 2L2 12" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>
        </button>
        <button class="lightbox-nav lightbox-nav-prev" id="lightbox-prev" aria-label="Previous image">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M10 3L5 8L10 13" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </button>
        <button class="lightbox-nav lightbox-nav-next" id="lightbox-next" aria-label="Next image">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M6 3L11 8L6 13" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </button>
        <img id="lightbox-img" src="" alt="" />
        <div class="lightbox-caption">
          <div class="lightbox-caption-client" id="lightbox-client"></div>
          <div class="lightbox-caption-title" id="lightbox-title"></div>
          <div class="lightbox-caption-tags" id="lightbox-tags"></div>
        </div>
      </div>
    `;
    document.body.appendChild(div);
    div.querySelector('#lightbox-close').addEventListener('click', closeLightbox);
    div.querySelector('#lightbox-prev').addEventListener('click', () => stepLightbox(-1));
    div.querySelector('#lightbox-next').addEventListener('click', () => stepLightbox(1));
    div.addEventListener('click', (e) => { if (e.target === div) closeLightbox(); });
    return div;
  }

  function openLightbox(index) {
    let overlay = document.getElementById('lightbox-overlay');
    if (!overlay) overlay = buildLightbox();
    lightboxIndex = index;
    updateLightbox();
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function updateLightbox() {
    const item = GALLERY_ITEMS[lightboxIndex];
    document.getElementById('lightbox-img').src = window.ASSETS[item.key];
    document.getElementById('lightbox-img').alt = item.title;
    document.getElementById('lightbox-client').textContent = item.client;
    document.getElementById('lightbox-title').textContent = item.title;
    document.getElementById('lightbox-tags').innerHTML = item.tags.map(t => `<span class="industry-chip" style="font-size:0.62rem;">${t}</span>`).join('');
    document.getElementById('lightbox-counter').textContent = `${lightboxIndex + 1} / ${GALLERY_ITEMS.length}`;
  }

  function stepLightbox(dir) {
    lightboxIndex = (lightboxIndex + dir + GALLERY_ITEMS.length) % GALLERY_ITEMS.length;
    updateLightbox();
  }

  function closeLightbox() {
    const overlay = document.getElementById('lightbox-overlay');
    if (overlay) overlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  document.addEventListener('keydown', (e) => {
    const overlay = document.getElementById('lightbox-overlay');
    if (overlay && overlay.classList.contains('active')) {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') stepLightbox(-1);
      if (e.key === 'ArrowRight') stepLightbox(1);
    }
  });

  // ══════════════════════════════════════════
  // CAROUSEL PROJECTS DATA + LOGIC
  // ══════════════════════════════════════════
  const CAROUSEL1_VIDEOS = {
    1: { src: 'assets/videos/carousel1video_1_src.mp4', thumb: 'assets/images/carousel1video_1_thumb.jpg' },
    2: { src: 'assets/videos/carousel1video_2_src.mp4', thumb: 'assets/images/carousel1video_2_thumb.jpg' },
    3: { src: 'assets/videos/carousel1video_3_src.mp4', thumb: 'assets/images/carousel1video_3_thumb.jpg' },
    4: { src: 'assets/videos/carousel1video_4_src.mp4', thumb: 'assets/images/carousel1video_4_thumb.jpg' },
    5: { src: 'assets/videos/carousel1video_5_src.mp4', thumb: 'assets/images/carousel1video_5_thumb.jpg' },
    6: { src: null, thumb: 'assets/images/carousel1video_6_thumb.png' },
  };

  const CAROUSEL2_VIDEOS = {
    1: { src: 'assets/videos/carousel2video_1_src.mp4', thumb: 'assets/images/carousel2video_1_thumb.jpg' },
    2: { src: 'assets/videos/carousel2video_2_src.mp4', thumb: 'assets/images/carousel2video_2_thumb.jpg' },
    3: { src: 'assets/videos/carousel2video_3_src.mp4', thumb: 'assets/images/carousel2video_3_thumb.jpg' },
    4: { src: 'assets/videos/carousel2video_4_src.mp4', thumb: 'assets/images/carousel2video_4_thumb.jpg' },
    5: { src: 'assets/videos/carousel2video_5_src.mp4', thumb: 'assets/images/carousel2video_5_thumb.jpg' },
    6: { src: 'assets/videos/carousel2video_6_src.mp4', thumb: 'assets/images/carousel2video_6_thumb.jpg' },
    7: { src: 'assets/videos/carousel2video_7_src.mp4', thumb: 'assets/images/carousel2video_7_thumb.jpg' },
    8: { src: null, thumb: 'assets/images/carousel2video_8_thumb.png' },
  };

  const CAROUSEL_PROJECTS = [
    {
      id: 'carousel2', title: '8 Types of Ads, Explained', client: 'Brands Craft — Marketing Agency',
      accent: '#C9A96E',
      desc: 'A full guide breaking down every paid social objective — Traffic, Lead Gen, Retargeting, Conversion, Engagement, and Awareness — paired with relatable visuals.',
      tags: ['Arabic Copy','Paid Media','Educational'], slides: 8, prefix: 'carousel2_slide',
      isVideo: true
    },
    {
      id: 'ctaofferhook', title: 'CTA vs Offer vs Hook', client: 'Marketing Guide',
      accent: '#7FD858',
      desc: 'A bilingual marketing-education carousel breaking three core copywriting concepts — Hook, Offer, and CTA — into a clear, save-worthy framework for founders and marketers.',
      tags: ['Educational','Bilingual','Marketing Guide'], slides: 5, prefix: 'ctaofferhook_slide'
    },
    {
      id: 'designhub', title: 'Why Your Brand Might Look Cheap', client: 'GG Design Hub — Branding Studio',
      accent: '#C0392B',
      desc: 'A 7-slide branding-fundamentals carousel for GG Design Hub, breaking down how color, typography, consistency, and photography shape first impressions — with bilingual English/Arabic captions throughout.',
      tags: ['Branding','Educational','Arabic Copy'], slides: 7, prefix: 'designhub_slide'
    },
    {
      id: 'povgame', title: 'POV: If Social Media Was a Game', client: 'Personal Project — Social Media Strategy',
      accent: '#8B5CF6',
      desc: 'A 6-slide gamified concept mapping social media growth to game levels — from creating a page at Level 1 to mastering ads and analytics by Level 50, ending with the real “win condition” at Level 100.',
      tags: ['Concept','Educational','Growth'], slides: 6, prefix: 'povgame_slide'
    },
    {
      id: 'oldbrands', title: 'If Old Brands Were Born in 2026', client: 'Brands Craft — Marketing Agency',
      accent: '#3FA9C9',
      desc: 'A 6-slide brand-positioning carousel for Brands Craft, arguing that design alone isn\u2019t branding anymore — built around a retro-tech mascot character and a clear strategy framework (Research, Plan, Create, Grow).',
      tags: ['Branding','Strategy','Concept'], slides: 6, prefix: 'oldbrands_slide'
    },
    {
      id: 'carousel1', title: 'Types of Clients We Meet', client: 'Brands Craft — Marketing Agency',
      accent: '#2E5C8A',
      desc: 'A short-video series for Brands Craft poking fun at the different types of clients agencies deal with when discussing reports and results — built for Instagram Reels and TikTok.',
      tags: ['Video','Comedy','Client-Facing'], slides: 6, prefix: 'carousel1_slide',
      isVideo: true, videoKey: 'carousel1'
    },
  ];

  function slideKey(project, n) { return `${project.prefix}${n}`; }

  function renderCarousels() {
    const grid = document.getElementById('carousels-grid');
    if (!grid) return;
    grid.innerHTML = CAROUSEL_PROJECTS.map((p, i) => `
      <button class="carousel-card" style="--card-accent:${p.accent};${CAROUSEL_PROJECTS.length === 1 ? ' grid-column: 1 / -1; max-width: 420px; margin: 0 auto;' : ''}" data-index="${i}" aria-label="Open carousel: ${p.title}">
        <div class="carousel-card-stack">
          <img src="${window.ASSETS[slideKey(p, 1)]}" alt="${p.title} — slide 1" loading="lazy" />
          <span class="carousel-card-count">
            <svg width="11" height="11" viewBox="0 0 11 11" fill="none"><rect x="0.5" y="0.5" width="7" height="7" rx="1" stroke="currentColor"/><rect x="3.5" y="3.5" width="7" height="7" rx="1" fill="currentColor" fill-opacity="0.15" stroke="currentColor"/></svg>
            ${p.slides} slides
          </span>
          <span class="carousel-card-peek">${Array.from({length: Math.min(p.slides,6)}).map(()=>'<span></span>').join('')}</span>
        </div>
        <div class="carousel-card-body">
          <span class="carousel-card-cat">Carousel Project</span>
          <h3 class="carousel-card-title">${p.title}</h3>
          <p class="carousel-card-client">${p.client}</p>
          <p style="font-size:0.85rem; color:var(--mid); line-height:1.6; margin-bottom:1rem;">${p.desc}</p>
          <div class="carousel-card-tags">${p.tags.map(t=>`<span>${t}</span>`).join('')}</div>
        </div>
      </button>
    `).join('');
    grid.querySelectorAll('.carousel-card').forEach(btn => {
      btn.addEventListener('click', () => openCarouselViewer(parseInt(btn.dataset.index, 10)));
    });
  }

  // ── Carousel Viewer ──
  let cvProjectIndex = 0;
  let cvSlideIndex = 0;

  function buildCarouselViewer() {
    const div = document.createElement('div');
    div.className = 'carousel-viewer-overlay';
    div.id = 'carousel-viewer-overlay';
    div.innerHTML = `
      <div class="cv-header">
        <div class="cv-title-block">
          <p class="cv-eyebrow" id="cv-eyebrow">Carousel Project</p>
          <h2 class="cv-title" id="cv-title">Project</h2>
        </div>
        <button class="cv-close" id="cv-close">
          <svg width="13" height="13" viewBox="0 0 13 13" fill="none"><path d="M2 2L11 11M11 2L2 11" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>
          Close
        </button>
      </div>
      <div class="cv-stage">
        <button class="cv-arrow cv-arrow-prev" id="cv-prev" aria-label="Previous slide">
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M11 3L6 9L11 15" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </button>
        <div class="cv-stage-img-wrap">
          <img id="cv-img" src="" alt="" />
        </div>
        <button class="cv-arrow cv-arrow-next" id="cv-next" aria-label="Next slide">
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M7 3L12 9L7 15" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </button>
      </div>
      <div class="cv-footer">
        <div class="cv-dots" id="cv-dots"></div>
        <div class="cv-counter" id="cv-counter"></div>
        <div class="cv-thumbs" id="cv-thumbs"></div>
      </div>
    `;
    document.body.appendChild(div);
    div.querySelector('#cv-close').addEventListener('click', closeCarouselViewer);
    div.querySelector('#cv-prev').addEventListener('click', () => stepCarousel(-1));
    div.querySelector('#cv-next').addEventListener('click', () => stepCarousel(1));
    div.addEventListener('click', (e) => { if (e.target === div) closeCarouselViewer(); });

    // Touch swipe support
    let touchStartX = 0;
    const stage = div.querySelector('.cv-stage');
    stage.addEventListener('touchstart', (e) => { touchStartX = e.changedTouches[0].screenX; }, { passive: true });
    stage.addEventListener('touchend', (e) => {
      const dx = e.changedTouches[0].screenX - touchStartX;
      if (Math.abs(dx) > 40) stepCarousel(dx < 0 ? 1 : -1);
    }, { passive: true });

    return div;
  }

  function openCarouselViewer(index) {
    let overlay = document.getElementById('carousel-viewer-overlay');
    if (!overlay) overlay = buildCarouselViewer();
    cvProjectIndex = index;
    cvSlideIndex = 0;
    document.documentElement.style.setProperty('--card-accent', CAROUSEL_PROJECTS[index].accent);
    renderCarouselViewer();
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function renderCarouselViewer() {
    const project = CAROUSEL_PROJECTS[cvProjectIndex];
    document.getElementById('cv-eyebrow').textContent = project.client;
    document.getElementById('cv-title').textContent = project.title;
    document.getElementById('cv-counter').textContent = `Slide ${cvSlideIndex + 1} of ${project.slides}`;
    document.getElementById('cv-prev').disabled = false;
    document.getElementById('cv-next').disabled = false;

    const imgWrap = document.querySelector('.cv-stage-img-wrap');
    if (project.isVideo) {
      const videoMap = project.videoKey === 'carousel1' ? CAROUSEL1_VIDEOS : CAROUSEL2_VIDEOS;
      const slideData = videoMap[cvSlideIndex + 1];
      let existing = document.getElementById('cv-video');
      if (!existing) {
        imgWrap.innerHTML = '<video id="cv-video" controls playsinline style="max-width:100%;max-height:100%;border-radius:3px;box-shadow:0 30px 80px rgba(0,0,0,0.55);background:#000;display:block;"></video>';
      }
      const vid = document.getElementById('cv-video');
      if (slideData.src) {
        vid.style.display = 'block';
        if (vid.src !== slideData.src) { vid.src = slideData.src; vid.load(); }
        vid.play().catch(()=>{});
      } else {
        // slide 8 is an image
        vid.style.display = 'none';
        imgWrap.innerHTML = `<img id="cv-img" src="${slideData.thumb}" alt="${project.title} slide ${cvSlideIndex+1}" style="max-width:100%;max-height:100%;object-fit:contain;border-radius:3px;box-shadow:0 30px 80px rgba(0,0,0,0.55);" />`;
      }
    } else {
      let existing = document.getElementById('cv-video');
      if (existing) existing.remove();
      let img = document.getElementById('cv-img');
      if (!img) { imgWrap.innerHTML = '<img id="cv-img" src="" alt="" style="max-width:100%;max-height:100%;object-fit:contain;border-radius:3px;box-shadow:0 30px 80px rgba(0,0,0,0.55);" />'; img = document.getElementById('cv-img'); }
      img.src = window.ASSETS[slideKey(project, cvSlideIndex + 1)];
      img.alt = `${project.title} — slide ${cvSlideIndex + 1}`;
    }

    const dots = document.getElementById('cv-dots');
    dots.innerHTML = Array.from({length: project.slides}).map((_, i) =>
      `<button class="cv-dot ${i === cvSlideIndex ? 'active' : ''}" data-slide="${i}" aria-label="Go to slide ${i+1}"></button>`
    ).join('');
    dots.querySelectorAll('.cv-dot').forEach(dot => {
      dot.addEventListener('click', () => { cvSlideIndex = parseInt(dot.dataset.slide, 10); renderCarouselViewer(); });
    });

    const thumbs = document.getElementById('cv-thumbs');
    thumbs.innerHTML = Array.from({length: project.slides}).map((_, i) => {
      const videoMap = project.isVideo ? (project.videoKey === 'carousel1' ? CAROUSEL1_VIDEOS : CAROUSEL2_VIDEOS) : null;
      const thumbSrc = project.isVideo
        ? videoMap[i + 1].thumb
        : window.ASSETS[slideKey(project, i + 1)];
      return `<button class="cv-thumb ${i === cvSlideIndex ? 'active' : ''}" data-slide="${i}" aria-label="Slide ${i+1} thumbnail">
        <img src="${thumbSrc}" alt="" loading="lazy" />
      </button>`;
    }).join('');
    thumbs.querySelectorAll('.cv-thumb').forEach(thumb => {
      thumb.addEventListener('click', () => { cvSlideIndex = parseInt(thumb.dataset.slide, 10); renderCarouselViewer(); });
    });
    const activeThumb = thumbs.querySelector('.cv-thumb.active');
    if (activeThumb) activeThumb.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
  }

  function stepCarousel(dir) {
    const project = CAROUSEL_PROJECTS[cvProjectIndex];
    const vid = document.getElementById('cv-video');
    if (vid) { vid.pause(); }
    cvSlideIndex = (cvSlideIndex + dir + project.slides) % project.slides;
    renderCarouselViewer();
  }

  function closeCarouselViewer() {
    const overlay = document.getElementById('carousel-viewer-overlay');
    if (overlay) overlay.classList.remove('active');
    const vid = document.getElementById('cv-video');
    if (vid) { vid.pause(); vid.src = ''; }
    document.body.style.overflow = '';
  }

  document.addEventListener('keydown', (e) => {
    const overlay = document.getElementById('carousel-viewer-overlay');
    if (overlay && overlay.classList.contains('active')) {
      if (e.key === 'Escape') closeCarouselViewer();
      if (e.key === 'ArrowLeft') stepCarousel(-1);
      if (e.key === 'ArrowRight') stepCarousel(1);
    }
  });

  // ══════════════════════════════════════════
  // UGC VIDEOS DATA + LOGIC
  // ══════════════════════════════════════════
  const CONTENT_VIDEOS = [
    {
      title: 'Content Video',
      client: 'Noureen Amged',
      category: 'Content / Video',
      duration: '',
      accent: '#D4748C',
      thumbnail: 'assets/images/contentvideo1_thumb.jpg',
      localFile: 'assets/videos/contentvideo1_video.mp4',
    },
      {
      title: 'Content Video 2',
      client: 'Noureen Amged',
      category: 'Content / Video',
      duration: '',
      accent: '#8FAF8F',
      thumbnail: 'assets/images/contentvideo2_thumb.jpg',
      localFile: 'assets/videos/contentvideo2_video.mp4',
    },
      {
      title: 'Content Video 3',
      client: 'Noureen Amged',
      category: 'Content / Video',
      duration: '',
      accent: '#C9A96E',
      thumbnail: 'assets/images/contentvideo3_thumb.jpg',
      localFile: 'assets/videos/contentvideo3_video.mp4',
    },
  ];

  function renderContentVideos() {
    const grid = document.getElementById('content-videos-grid');
    if (!grid) return;
    if (CONTENT_VIDEOS.length === 0) {
      grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:4rem 2rem;opacity:0.4;font-family:'DM Sans',sans-serif;color:var(--ink);">Videos coming soon…</div>`;
      return;
    }
    grid.innerHTML = CONTENT_VIDEOS.map((v) => {
      const thumbContent = v.thumbnail
        ? `<img src="${v.thumbnail}" alt="${v.title}" loading="lazy" />`
        : `<div style="width:100%;height:100%;background:linear-gradient(135deg,#1a0a0e 0%,#2d1018 100%);display:flex;align-items:center;justify-content:center;">
             <svg width="48" height="48" viewBox="0 0 48 48" fill="none" style="opacity:0.3"><circle cx="24" cy="24" r="22" stroke="#D4748C" stroke-width="1.5"/><path d="M19 15L34 24L19 33V15Z" fill="#D4748C"/></svg>
           </div>`;
      return `
      <button class="youtube-card" style="--card-accent:${v.accent}; border:none; cursor:pointer; text-align:left;" onclick="openVideoModal('${v.localFile}', '${v.title}', '${v.client}')" aria-label="Play video: ${v.title}">
        <div class="youtube-card-thumb">
          ${thumbContent}
          <span class="youtube-card-play">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M4 2.5L13 8L4 13.5V2.5Z" fill="currentColor" stroke="currentColor" stroke-width="1" stroke-linejoin="round"/></svg>
          </span>
        </div>
        <div class="youtube-card-body">
          <span class="youtube-card-cat">${v.category}</span>
          <h3 class="youtube-card-title">${v.title}</h3>
          <p class="youtube-card-client">${v.client}</p>
          <span class="youtube-card-watch">
            Watch Video
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M4 2L10 7L4 12" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </span>
        </div>
      </button>`;
    }).join('');
  }

  const UGC_VIDEOS = [
    {
      title: 'UGC Video',
      client: 'Noureen Amged',
      category: 'UGC / Reel',
      duration: '',
      accent: '#D4748C',
      thumbnail: 'assets/images/ugcvideo1_thumb.jpg',
      localFile: 'assets/videos/ugcvideo1_video.mp4'
    },
    {
      title: 'UGC Video 2',
      client: 'Noureen Amged',
      category: 'UGC / Reel',
      duration: '',
      accent: '#8FAF8F',
      thumbnail: 'assets/images/ugcvideo2_thumb.jpg',
      localFile: 'assets/videos/ugcvideo2_video.mp4'
    },
    {
      title: 'UGC Video 3',
      client: 'Noureen Amged',
      category: 'UGC / Reel',
      duration: '',
      accent: '#C9A96E',
      thumbnail: 'assets/images/ugcvideo3_thumb.jpg',
      localFile: 'assets/videos/ugcvideo3_video.mp4'
    },
  ];

  function renderUgc() {
    const grid = document.getElementById('youtube-grid');
    if (!grid) return;
    grid.innerHTML = UGC_VIDEOS.map((v, i) => {
      const isLocal = !!v.localFile;
      const thumbContent = v.thumbnail
        ? `<img src="${v.thumbnail}" alt="${v.title} — video thumbnail" loading="lazy" />`
        : `<div style="width:100%;height:100%;background:linear-gradient(135deg,#1a0a0e 0%,#2d1018 100%);display:flex;align-items:center;justify-content:center;">
             <svg width="48" height="48" viewBox="0 0 48 48" fill="none" style="opacity:0.3"><circle cx="24" cy="24" r="22" stroke="#D4748C" stroke-width="1.5"/><path d="M19 15L34 24L19 33V15Z" fill="#D4748C"/></svg>
           </div>`;

      if (isLocal) {
        return `
        <button class="youtube-card" style="--card-accent:${v.accent}; border:none; cursor:pointer; text-align:left;" onclick="openVideoModal('${v.localFile}', '${v.title}', '${v.client}')" aria-label="Play video: ${v.title}">
          <div class="youtube-card-thumb">
            ${thumbContent}
            <span class="youtube-card-play">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M4 2.5L13 8L4 13.5V2.5Z" fill="currentColor" stroke="currentColor" stroke-width="1" stroke-linejoin="round"/></svg>
            </span>
            ${v.duration ? `<span class="youtube-card-duration">${v.duration}</span>` : ''}
          </div>
          <div class="youtube-card-body">
            <span class="youtube-card-cat">${v.category}</span>
            <h3 class="youtube-card-title">${v.title}</h3>
            <p class="youtube-card-client">${v.client}</p>
            <span class="youtube-card-watch">
              Watch Video
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M4 2L10 7L4 12" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
            </span>
          </div>
        </button>`;
      } else {
        return `
        <a class="youtube-card" style="--card-accent:${v.accent};" href="${v.url}" target="_blank" rel="noopener" aria-label="Watch on YouTube: ${v.title}">
          <div class="youtube-card-thumb">
            ${thumbContent}
            <span class="youtube-card-play">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M4 2.5L13 8L4 13.5V2.5Z" fill="currentColor" stroke="currentColor" stroke-width="1" stroke-linejoin="round"/></svg>
            </span>
            ${v.duration ? `<span class="youtube-card-duration">${v.duration}</span>` : ''}
          </div>
          <div class="youtube-card-body">
            <span class="youtube-card-cat">${v.category}</span>
            <h3 class="youtube-card-title">${v.title}</h3>
            <p class="youtube-card-client">${v.client}</p>
            <span class="youtube-card-watch">
              Watch on YouTube
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M2 7H12M8 3L12 7L8 11" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
            </span>
          </div>
        </a>`;
      }
    }).join('');
  }

  // ── Video Modal ──
  function buildVideoModal() {
    const div = document.createElement('div');
    div.id = 'video-modal-overlay';
    div.style.cssText = `
      display:none; position:fixed; inset:0; z-index:2000;
      background:rgba(8,8,8,0.97); backdrop-filter:blur(10px);
      align-items:center; justify-content:center; flex-direction:column;
      padding:2rem;
    `;
    div.innerHTML = `
      <div style="width:100%;max-width:900px;position:relative;">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:1rem;">
          <div>
            <p id="vmodal-eyebrow" style="font-size:0.65rem;letter-spacing:0.2em;text-transform:uppercase;color:#C9A96E;margin-bottom:0.3rem;font-family:'DM Sans',sans-serif;"></p>
            <h2 id="vmodal-title" style="font-family:'Playfair Display',serif;font-size:1.3rem;font-weight:700;color:#F0EDE8;"></h2>
          </div>
          <button id="vmodal-close" onclick="closeVideoModal()" style="background:rgba(240,237,232,0.1);color:#F0EDE8;border:none;border-radius:2px;padding:0.7rem 1.2rem;font-size:0.75rem;font-weight:600;letter-spacing:0.1em;text-transform:uppercase;cursor:pointer;display:inline-flex;align-items:center;gap:0.45rem;font-family:'DM Sans',sans-serif;transition:background 0.2s;" onmouseover="this.style.background='rgba(240,237,232,0.2)'" onmouseout="this.style.background='rgba(240,237,232,0.1)'">
            <svg width="13" height="13" viewBox="0 0 13 13" fill="none"><path d="M2 2L11 11M11 2L2 11" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>
            Close
          </button>
        </div>
        <video id="vmodal-video" controls playsinline style="width:100%;border-radius:4px;box-shadow:0 30px 80px rgba(0,0,0,0.6);background:#000;max-height:75vh;display:block;">
          Your browser does not support the video tag.
        </video>
      </div>
    `;
    document.body.appendChild(div);
    div.addEventListener('click', (e) => { if (e.target === div) closeVideoModal(); });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && document.getElementById('video-modal-overlay').style.display !== 'none') closeVideoModal();
    });
    return div;
  }

  function openVideoModal(file, title, client) {
    let modal = document.getElementById('video-modal-overlay');
    if (!modal) modal = buildVideoModal();
    document.getElementById('vmodal-eyebrow').textContent = client;
    document.getElementById('vmodal-title').textContent = title;
    const video = document.getElementById('vmodal-video');
    video.src = file;
    video.load();
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
    setTimeout(() => video.play().catch(() => {}), 100);
  }

  function closeVideoModal() {
    const modal = document.getElementById('video-modal-overlay');
    if (!modal) return;
    const video = document.getElementById('vmodal-video');
    video.pause();
    video.src = '';
    modal.style.display = 'none';
    document.body.style.overflow = '';
  }

  // Init
  renderGallery();
  renderCarousels();
  renderUgc();
  renderContentVideos();
