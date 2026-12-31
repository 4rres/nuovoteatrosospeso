// ===== PROJECTS DATA =====
const projects = [
  {
    title: 'Eduardo e Noi',
    subtitle: 'Progetto Arzano',
    date: '2026',
    venue: 'Arzano (NA)',
    regia: null,
    media: [],
    formato: "Saggio scenico per due interpreti. Alterniamo scene da Natale in Casa Cupiello e Napoli Milionaria! di Eduardo De Filippo a momenti di confronto aperto con il pubblico in sala.",
    spettacolo: "Mettiamo a confronto il teatro di Eduardo con quello che viviamo oggi: le illusioni dentro le famiglie napoletane, il ruolo delle donne, le disuguaglianze che cambiano faccia ma restano. Tra una scena e l'altra ci fermiamo, smontiamo il testo e apriamo la discussione con chi guarda.",
    idea: "Il progetto nasce per un pubblico di quartiere ad Arzano. Volevamo riprendere Eduardo per usarlo come lente sul presente, parlando di cose vicine alle persone in sala invece di chiuderlo in una teca."
  },
  {
    title: 'Tutte le Cose Più Belle',
    subtitle: 'Liberamente ispirato a Every Brilliant Thing di Duncan Macmillan',
    date: '2025',
    venue: 'Spazi non convenzionali (bar, spazi ibridi, piccoli teatri)',
    regia: null,
    media: [
      { type: 'image', src: 'assets/media/tutte-le-cose-piu-belle/1.jpg' },
      { type: 'video', src: 'assets/media/tutte-le-cose-piu-belle/2.mp4', thumb: 'assets/media/tutte-le-cose-piu-belle/2-thumb.jpg' },
      { type: 'image', src: 'assets/media/tutte-le-cose-piu-belle/3.jpg' },
      { type: 'video', src: 'assets/media/tutte-le-cose-piu-belle/4.mp4', thumb: 'assets/media/tutte-le-cose-piu-belle/4-thumb.jpg' },
      { type: 'image', src: 'assets/media/tutte-le-cose-piu-belle/5.jpg' }
    ],
    formato: "Teatro interattivo con il ritmo della stand-up. Due attori al centro, il pubblico seduto in cerchio intorno a loro. Chi è in sala legge i numeri della lista, entra in piccoli ruoli, risponde e guida il passo della serata. Funziona senza palco né impianto tecnico complesso.",
    spettacolo: "Un bambino comincia a scrivere una lista di tutte le cose belle del mondo per aiutare sua madre a ritrovare la voglia di vivere. La lista cresce con lui fino all'età adulta e diventa il modo in cui tiene insieme ironia e dolore, affrontando depressione e suicidio con sincerità e misura.",
    idea: "Parlare di salute mentale senza fare lezioni e senza piangersi addosso. Coinvolgere chi guarda serve a costruire insieme, durante la serata, una lista condivisa di cose che tengono a galla e a rompere il silenzio intorno al malessere."
  },
  {
    title: 'Leggende Napoletane',
    subtitle: 'Progetto su commissione',
    date: '2025',
    venue: 'Location variabile',
    regia: null,
    media: [],
    formato: "Performance itinerante pensata per feste ed eventi privati. Tre figure della tradizione napoletana (la Bella 'Mbriana, il Munaciello e Fabrizio Carafa) attraversano la serata tra monologhi, scene brevi e giochi collettivi come cacce agli indizi, lettere da completare, tombola e piccoli enigmi.",
    spettacolo: "Tre leggende napoletane rilette intorno al tema dell'amore: la Bella 'Mbriana come ossessione e perdita, il Munaciello come capriccio e imprevisto, Fabrizio Carafa come passione tragica del Cinquecento. Le tre voci si incrociano in una forma leggera e festosa.",
    idea: "Portare scrittura originale e lavoro attoriale vero dentro un evento privato, trasformando l'animazione in un'esperienza teatrale su misura capace anche di sostenere le altre produzioni del gruppo."
  },
  {
    title: "Frammenti d'Amore",
    subtitle: null,
    date: '2025',
    venue: 'Appartamento privato, Napoli',
    regia: null,
    media: [
      { type: 'video', src: 'assets/media/frammenti-damore/1.mp4', thumb: 'assets/media/frammenti-damore/1-thumb.jpg' },
      { type: 'image', src: 'assets/media/frammenti-damore/2.jpeg' },
      { type: 'video', src: 'assets/media/frammenti-damore/3.mp4', thumb: 'assets/media/frammenti-damore/3-thumb.jpg' },
      { type: 'image', src: 'assets/media/frammenti-damore/4.jpeg' },
      { type: 'image', src: 'assets/media/frammenti-damore/5.jpg' }
    ],
    formato: "Spettacolo in appartamento strutturato per stanze. Il pubblico segue i due interpreti da un ambiente all'altro, tra scene originali, monologhi, stacchi musicali e testi di Raymond Carver, Roland Barthes, Achille Campanile e Jón Kalman Stefánsson.",
    spettacolo: "Due attori, coppia nella vita e in scena, fanno i conti con una crisi silenziosa: le incomprensioni di ogni giorno, le aspettative mancate, la fatica di condividere lavoro e casa. L'amore appare a pezzi, tra momenti pieni e crepe, con gli spettatori a un metro di distanza.",
    idea: "Usare una casa vera elimina la quarta parete prima ancora che inizi lo spettacolo. Stare nella stessa stanza dei personaggi mette chi guarda dentro una storia in cui è facile riconoscersi."
  },
  {
    title: "Bella 'Mbriana",
    subtitle: null,
    date: '2024',
    venue: 'Casa Donelli, Napoli',
    regia: null,
    media: [
      { type: 'image', src: 'assets/media/bella-mbriana/1.jpg' },
      { type: 'video', src: 'assets/media/bella-mbriana/2.mp4', thumb: 'assets/media/bella-mbriana/2-thumb.jpg' },
      { type: 'image', src: 'assets/media/bella-mbriana/3.jpg' },
      { type: 'image', src: 'assets/media/bella-mbriana/4.jpeg' },
      { type: 'image', src: 'assets/media/bella-mbriana/5.jpeg' },
      { type: 'image', src: 'assets/media/bella-mbriana/6.jpg' }
    ],
    formato: "Percorso teatrale a stazioni dentro una casa. Un personaggio guida il pubblico stanza dopo stanza tra performance fisiche, monologhi, indovinelli e oggetti nascosti nello spazio.",
    spettacolo: "Al centro c'è la Bella 'Mbriana, interpretata da Francesca Morgante: spirito protettore della casa nella tradizione napoletana, secondo la leggenda una principessa impazzita per un amore respinto. Tra racconto, danza e gioco, la casa diventa il luogo in cui restano le tracce di chi l'ha abitata.",
    idea: "Riprendere una figura del folklore napoletano per farla vivere nello spazio reale. Il pubblico esplora la casa, raccoglie indizi e costruisce il percorso insieme agli interpreti."
  },
  {
    title: 'Amore e altri Racconti',
    subtitle: 'Da Carver a Camus, passando per Campanile e Barthes',
    date: '2024',
    venue: 'Villa Floridiana, Napoli',
    regia: null,
    media: [
      { type: 'video', src: 'assets/media/amore-e-altri-racconti/1.mp4', thumb: 'assets/media/amore-e-altri-racconti/1-thumb.jpg' },
      { type: 'image', src: 'assets/media/amore-e-altri-racconti/2.jpeg' },
      { type: 'image', src: 'assets/media/amore-e-altri-racconti/3.jpeg' },
      { type: 'video', src: 'assets/media/amore-e-altri-racconti/4.mp4', thumb: 'assets/media/amore-e-altri-racconti/4-thumb.jpg' },
      { type: 'image', src: 'assets/media/amore-e-altri-racconti/5.jpeg' }
    ],
    formato: "Lettura scenica all'aperto per quattro interpreti, con un lavoro di cucitura drammaturgica tra autori diversi.",
    spettacolo: "Quattro scrittori del Novecento messi a dialogo su una sola domanda: cosa intendiamo per amore? Dai dialoghi quotidiani di Raymond Carver alle lettere tra Albert Camus e Maria Casarès, dai frammenti di Roland Barthes all'umorismo assurdo di Achille Campanile, lo spettacolo cambia registro di continuo in mezzo al parco.",
    idea: "Portare la grande letteratura in un parco pubblico di Napoli, fuori dai circuiti chiusi, per incrociare anche chi a teatro di solito non ci va."
  },
  {
    title: 'Amore Molesto',
    subtitle: null,
    date: '2023',
    venue: 'Teatro Arcas, Via della Veterinaria 63, Napoli',
    regia: 'Michele Canciello e Sabrina Parrella',
    media: [
      { type: 'image', src: 'assets/media/amore-molesto/1.jpg' },
      { type: 'image', src: 'assets/media/amore-molesto/2.jpeg' },
      { type: 'video', src: 'assets/media/amore-molesto/3.mp4', thumb: 'assets/media/amore-molesto/3-thumb.jpg' },
      { type: 'image', src: 'assets/media/amore-molesto/4.jpeg' },
      { type: 'image', src: 'assets/media/amore-molesto/5.jpg' },
      { type: 'image', src: 'assets/media/amore-molesto/6.jpg' }
    ],
    formato: "Spettacolo di prosa con drammaturgia originale e sette interpreti in scena, allestito sia in versione teatrale classica sia in formato cena-spettacolo.",
    spettacolo: "Dopo la morte della madre, ritrovata annegata, Delia torna nella sua città per ricostruirne gli ultimi giorni. Cercando risposte fuori, si ritrova davanti ai segreti di famiglia, alla violenza subita in casa e alla fatica di costruire una propria identità. Il testo è originale; il titolo richiama l'universo di Elena Ferrante.",
    idea: "Guardare in faccia quello che nelle famiglie resta taciuto: gli abusi normalizzati, la memoria che cancella per difendersi, il nodo irrisolto tra madri e figlie."
  }
];

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// ===== THUMBNAIL STRIP =====
function buildThumbstrip(media) {
  if (!media || media.length === 0) return '';

  const thumbs = media.map((item, i) => {
    const videoClass = item.type === 'video' ? ' thumbstrip__item--video' : '';
    const imgSrc = item.type === 'video' && item.thumb ? item.thumb : item.src;
    const label = item.type === 'video' ? `Apri video ${i + 1}` : `Apri immagine ${i + 1}`;
    return `<button type="button" class="thumbstrip__item${videoClass}" data-index="${i}" aria-label="${label}">
      <img src="${imgSrc}" width="180" height="126" loading="lazy" decoding="async" alt="">
    </button>`;
  }).join('');

  return `<div class="thumbstrip">${thumbs}</div>`;
}

// ===== LIGHTBOX (native <dialog>) =====
let lightboxData = [];
let lightboxCurrent = 0;

function pauseLightboxVideo() {
  const lb = document.getElementById('lightbox');
  if (!lb) return;
  const vid = lb.querySelector('video');
  if (vid) vid.pause();
}

function preloadNextSlide() {
  if (lightboxData.length <= 1) return;
  const nextIndex = (lightboxCurrent + 1) % lightboxData.length;
  const nextItem = lightboxData[nextIndex];
  if (nextItem && nextItem.type === 'image') {
    const img = new Image();
    img.src = nextItem.src;
  }
}

function renderLightboxSlide() {
  const lb = document.getElementById('lightbox');
  const stage = lb.querySelector('.lightbox__stage');
  const counter = lb.querySelector('.lightbox__counter');
  const prevBtn = lb.querySelector('.lightbox__btn--prev');
  const nextBtn = lb.querySelector('.lightbox__btn--next');
  const item = lightboxData[lightboxCurrent];

  if (item.type === 'video') {
    stage.innerHTML = `<video class="lightbox__media" src="${item.src}" muted playsinline controls autoplay></video>`;
  } else {
    stage.innerHTML = `<img class="lightbox__media" src="${item.src}" decoding="async" alt="">`;
  }

  counter.textContent = `${lightboxCurrent + 1} / ${lightboxData.length}`;
  const showNav = lightboxData.length > 1;
  prevBtn.style.display = showNav ? '' : 'none';
  nextBtn.style.display = showNav ? '' : 'none';
  preloadNextSlide();
}

function lightboxNav(dir) {
  if (!lightboxData.length) return;
  pauseLightboxVideo();
  lightboxCurrent = (lightboxCurrent + dir + lightboxData.length) % lightboxData.length;
  renderLightboxSlide();
}

function initLightbox() {
  const lb = document.getElementById('lightbox');
  if (!lb) return;

  lb.querySelector('.lightbox__close').addEventListener('click', () => lb.close());
  lb.querySelector('.lightbox__btn--prev').addEventListener('click', () => lightboxNav(-1));
  lb.querySelector('.lightbox__btn--next').addEventListener('click', () => lightboxNav(1));

  lb.addEventListener('close', () => {
    pauseLightboxVideo();
    lb.querySelector('.lightbox__stage').innerHTML = '';
  });

  document.addEventListener('keydown', (e) => {
    if (!lb.open) return;
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      lightboxNav(-1);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      lightboxNav(1);
    }
  });

  // Fallback per browser senza closedBy="any" (es. Safari): chiudi se click su backdrop
  if (!('closedBy' in HTMLDialogElement.prototype)) {
    const isOutsideInteractive = (e) => {
      const stage = lb.querySelector('.lightbox__stage');
      const controls = lb.querySelectorAll('.lightbox__close, .lightbox__btn, .lightbox__counter');
      for (const el of [stage, ...controls]) {
        if (!el || el.style.display === 'none') continue;
        const r = el.getBoundingClientRect();
        if (e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom) {
          return false;
        }
      }
      return true;
    };

    let pressedOutside = false;
    lb.addEventListener('pointerdown', (e) => {
      pressedOutside = isOutsideInteractive(e);
    });
    lb.addEventListener('pointerup', (e) => {
      if (pressedOutside && isOutsideInteractive(e)) lb.close();
    });
  }
}

function openLightbox(media, startIndex) {
  const lb = document.getElementById('lightbox');
  if (!lb || !media || !media.length) return;
  lightboxData = media;
  lightboxCurrent = startIndex;
  renderLightboxSlide();
  lb.showModal();
}

// ===== RENDER PROJECT DETAIL =====
function renderDetail(index) {
  const p = projects[index];
  const detail = document.getElementById('progettiDetail');
  if (!p || !detail) return;

  const subtitleHTML = p.subtitle
    ? `<p class="progetti__detail-subtitle">${p.subtitle}</p>`
    : '';
  const regiaHTML = p.regia
    ? `<p class="progetti__detail-field"><span class="progetti__detail-label">Regia e drammaturgia</span>${p.regia}</p>`
    : '';
  const thumbstripHTML = buildThumbstrip(p.media);

  detail.innerHTML = `
    <div class="progetti__detail-inner">
      <div class="progetti__detail-top">
        <img class="progetti__detail-logo" src="assets/images/logo-nts-black.png" alt="NTS — Nuovo Teatro Sospeso" width="1020" height="501" decoding="async">
      </div>
      <h3 class="progetti__detail-title">${p.title}</h3>
      ${subtitleHTML}
      <div class="progetti__detail-meta">
        <span>${p.date}</span>
        <span class="progetti__detail-meta-right">${p.venue}</span>
      </div>
      ${thumbstripHTML}
      ${regiaHTML}
      <p class="progetti__detail-field"><span class="progetti__detail-label">Formato</span>${p.formato}</p>
      <p class="progetti__detail-field"><span class="progetti__detail-label">Lo spettacolo</span>${p.spettacolo}</p>
      <p class="progetti__detail-field"><span class="progetti__detail-label">L'idea</span>${p.idea}</p>
    </div>
  `;

  if (p.media && p.media.length > 0) {
    detail.querySelectorAll('.thumbstrip__item').forEach((thumb) => {
      thumb.addEventListener('click', () => {
        const idx = parseInt(thumb.dataset.index, 10);
        openLightbox(p.media, idx);
      });
    });
  }
}

// ===== PROJECT LIST =====
function initProjects() {
  const items = Array.from(document.querySelectorAll('.progetti__item'));
  if (!items.length) return;

  const activateItem = (item, scrollOnMobile) => {
    items.forEach((btn) => {
      const isSelected = btn === item;
      btn.classList.toggle('active', isSelected);
      btn.setAttribute('aria-selected', isSelected ? 'true' : 'false');
    });
    const idx = parseInt(item.dataset.index, 10);
    renderDetail(idx);

    if (scrollOnMobile && window.innerWidth <= 900) {
      const detail = document.getElementById('progettiDetail');
      if (detail) {
        detail.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
      }
    }
  };

  items.forEach((item, pos) => {
    item.addEventListener('click', () => activateItem(item, true));
    item.addEventListener('keydown', (e) => {
      let nextPos = null;
      if (e.key === 'ArrowDown') nextPos = (pos + 1) % items.length;
      else if (e.key === 'ArrowUp') nextPos = (pos - 1 + items.length) % items.length;
      else if (e.key === 'Home') nextPos = 0;
      else if (e.key === 'End') nextPos = items.length - 1;

      if (nextPos !== null) {
        e.preventDefault();
        items[nextPos].focus();
        activateItem(items[nextPos], false);
      }
    });
  });

  renderDetail(0);
}

// ===== NAVBAR & HAMBURGER =====
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  if (!navbar) return;

  let lastScrollY = window.scrollY;
  let isScrolled = false;
  let isHidden = false;
  let scrollTicking = false;

  const updateNavbar = () => {
    const scrollY = window.scrollY;
    const nextScrolled = scrollY > 50;
    if (nextScrolled !== isScrolled) {
      isScrolled = nextScrolled;
      navbar.classList.toggle('scrolled', isScrolled);
    }

    const menuOpen = navLinks && navLinks.classList.contains('open');
    let nextHidden = isHidden;
    if (window.innerWidth <= 900 && !menuOpen) {
      if (Math.abs(scrollY - lastScrollY) > 6) {
        nextHidden = scrollY > lastScrollY && scrollY > 90;
        lastScrollY = scrollY;
      }
    } else {
      nextHidden = false;
      lastScrollY = scrollY;
    }

    if (nextHidden !== isHidden) {
      isHidden = nextHidden;
      navbar.classList.toggle('hidden', isHidden);
    }
    scrollTicking = false;
  };

  window.addEventListener('scroll', () => {
    if (scrollTicking) return;
    scrollTicking = true;
    requestAnimationFrame(updateNavbar);
  }, { passive: true });

  if (!hamburger || !navLinks) return;

  const setMenuOpen = (open) => {
    hamburger.classList.toggle('active', open);
    navLinks.classList.toggle('open', open);
    hamburger.setAttribute('aria-expanded', open ? 'true' : 'false');
    hamburger.setAttribute('aria-label', open ? 'Chiudi menu di navigazione' : 'Apri menu di navigazione');
    if (open && isHidden) {
      isHidden = false;
      navbar.classList.remove('hidden');
    }
  };

  hamburger.addEventListener('click', () => {
    setMenuOpen(!navLinks.classList.contains('open'));
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setMenuOpen(false));
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navLinks.classList.contains('open')) {
      setMenuOpen(false);
      hamburger.focus();
    }
  });

  document.addEventListener('click', (e) => {
    if (
      navLinks.classList.contains('open') &&
      !navLinks.contains(e.target) &&
      !hamburger.contains(e.target)
    ) {
      setMenuOpen(false);
    }
  });
}

// ===== SCROLL REVEAL =====
function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal');
  if (!reveals.length) return;

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    reveals.forEach((el) => el.classList.add('visible'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.14 });

  reveals.forEach((el) => observer.observe(el));
}

// ===== WATERMARK PARALLAX FALLBACK (usato solo se CSS Scroll-Driven non è supportato) =====
function initParallax() {
  if (prefersReducedMotion || window.innerWidth <= 600) return;
  if (window.CSS && CSS.supports && CSS.supports('animation-timeline: scroll()')) return;

  const watermark = document.querySelector('.hero__watermark');
  const hero = document.querySelector('.hero');
  if (!watermark || !hero) return;

  let heroHeight = hero.offsetHeight;
  let ticking = false;

  window.addEventListener('resize', () => {
    heroHeight = hero.offsetHeight;
  }, { passive: true });

  window.addEventListener('scroll', () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const scrollY = window.scrollY;
      if (scrollY < heroHeight) {
        const offset = scrollY * 0.18;
        watermark.style.transform = `translate3d(-50%, ${-offset}px, 0)`;
      }
      ticking = false;
    });
  }, { passive: true });
}

// ===== SUBTLE MONOCHROME CURSOR LIGHT (rAF on-demand, desktop + motion allowed) =====
function initBlobCursor() {
  if (prefersReducedMotion) return;
  if ('ontouchstart' in window || navigator.maxTouchPoints > 0) return;

  const hero = document.querySelector('.hero');
  if (!hero) return;

  const blobEl = document.createElement('div');
  blobEl.className = 'hero__blob';
  blobEl.setAttribute('aria-hidden', 'true');
  hero.appendChild(blobEl);

  let mouseX = 0.5;
  let mouseY = 0.5;
  let blobX = 0.5;
  let blobY = 0.5;
  let rafId = null;
  let heroInView = true;

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      heroInView = entries[0].isIntersecting;
      if (!heroInView && rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    }, { threshold: 0.01 });
    io.observe(hero);
  }

  function animateBlob() {
    if (!heroInView) {
      rafId = null;
      return;
    }

    blobX += (mouseX - blobX) * 0.06;
    blobY += (mouseY - blobY) * 0.06;
    const tx = (blobX - 0.5) * 24;
    const ty = (blobY - 0.5) * 24;
    blobEl.style.transform = `translate3d(calc(-50% + ${tx}%), calc(-50% + ${ty}%), 0)`;

    if (Math.abs(mouseX - blobX) < 0.0008 && Math.abs(mouseY - blobY) < 0.0008) {
      rafId = null;
      return;
    }
    rafId = requestAnimationFrame(animateBlob);
  }

  function startLoop() {
    if (heroInView && rafId === null) {
      rafId = requestAnimationFrame(animateBlob);
    }
  }

  hero.addEventListener('pointermove', (e) => {
    const rect = hero.getBoundingClientRect();
    mouseX = (e.clientX - rect.left) / rect.width;
    mouseY = (e.clientY - rect.top) / rect.height;
    startLoop();
  }, { passive: true });

  hero.addEventListener('pointerleave', () => {
    mouseX = 0.5;
    mouseY = 0.5;
    startLoop();
  }, { passive: true });
}

// ===== ANIMATED YEAR COUNTER =====
function initYearCounters() {
  if (prefersReducedMotion) return;
  const list = document.querySelector('.progetti__list');
  const dates = document.querySelectorAll('.progetti__item-date');
  if (!list || !dates.length || !('IntersectionObserver' in window)) return;

  const animateCounters = () => {
    dates.forEach((el, i) => {
      const target = parseInt(el.textContent, 10);
      if (isNaN(target)) return;
      const start = target - 12;
      const duration = 700;
      const delay = i * 65;
      el.textContent = start;

      setTimeout(() => {
        const t0 = performance.now();
        function tick(now) {
          const progress = Math.min((now - t0) / duration, 1);
          const ease = 1 - Math.pow(1 - progress, 3);
          el.textContent = Math.round(start + (target - start) * ease);
          if (progress < 1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
      }, delay);
    });
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animateCounters();
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  observer.observe(list);
}

// ===== COPY EMAIL =====
function initCopyEmail() {
  const btn = document.getElementById('copyEmail');
  const feedback = document.getElementById('copyFeedback');
  if (!btn || !feedback) return;

  let resetTimer = null;
  const email = btn.dataset.email || 'teatro.nts@gmail.com';

  btn.addEventListener('click', async () => {
    let copied = false;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(email);
        copied = true;
      }
    } catch (_) {
      copied = false;
    }

    if (!copied) {
      const ta = document.createElement('textarea');
      ta.value = email;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        copied = document.execCommand('copy');
      } catch (_) {
        copied = false;
      }
      document.body.removeChild(ta);
    }

    feedback.textContent = copied ? 'Email copiata' : email;
    btn.classList.add('copied');

    clearTimeout(resetTimer);
    resetTimer = setTimeout(() => {
      feedback.textContent = '';
      btn.classList.remove('copied');
    }, 2200);
  });
}

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initProjects();
  initLightbox();
  initScrollReveal();
  initParallax();
  initBlobCursor();
  initYearCounters();
  initCopyEmail();
});
