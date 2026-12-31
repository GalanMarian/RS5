/* =========================================================================
   Audi RS5 Sportback 2018 — interacțiuni
   Vanilla JS, fără dependențe.
   ========================================================================= */
(function () {
  'use strict';

  var $  = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------------------------------------------------------- an */
  var an = $('#an');
  if (an) an.textContent = new Date().getFullYear();

  /* --------------------------------------------------------- preloader */
  var pre = $('#preloader');
  if (pre) {
    var hidePre = function () { pre.classList.add('is-done'); };
    if (document.readyState === 'complete') hidePre();
    else window.addEventListener('load', hidePre, { once: true });
  }

  /* ---------------- scroll: progres, nav, sticky CTA, parallax hero
     Totul într-un singur rAF, ca să nu existe layout thrashing. */
  var nav      = $('#nav');
  var progress = $('#progress');
  var sticky   = $('#stickycta');
  var heroImg  = $('#heroimg');
  var hero     = $('#hero');
  var heroCta  = $('.hero-cta');
  var ticking  = false;
  /* Parallax doar pe desktop. Pe telefon fotografia stă în flux, deasupra
     textului, iar o translatare ar lăsa o dungă goală sub bara de navigare. */
  var wide     = window.matchMedia('(min-width: 761px)');

  function onScroll() {
    var y   = window.scrollY || window.pageYOffset;
    var max = document.documentElement.scrollHeight - window.innerHeight;

    if (progress) progress.style.setProperty('--p', max > 0 ? (y / max).toFixed(4) : 0);
    if (nav) nav.classList.toggle('is-stuck', y > 24);
    /* pe telefon butoanele stau în banda de sub hero — bara fixă apare abia
       după ce aceasta a ieșit din ecran, ca să nu existe două rânduri de CTA */
    if (sticky && hero) {
      var trigger = hero.offsetHeight * 0.7;
      if (heroCta && heroCta.offsetParent !== null) {
        trigger = hero.offsetHeight + heroCta.offsetHeight * 0.6;
      }
      sticky.classList.toggle('is-visible', y > trigger);
    }

    if (heroImg && !reduced && hero && wide.matches && y < hero.offsetHeight) {
      heroImg.style.transform = 'scale(1.06) translate3d(0,' + (y * 0.16).toFixed(1) + 'px,0)';
    } else if (heroImg && !wide.matches && heroImg.style.transform) {
      heroImg.style.transform = '';
    }
    ticking = false;
  }

  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; window.requestAnimationFrame(onScroll); }
  }, { passive: true });
  onScroll();

  /* -------------------------------------------------------- meniu mobil */
  var toggle = $('#navtoggle');
  var links  = $('#navlinks');
  if (toggle && links) {
    toggle.addEventListener('click', function () {
      var open = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!open));
      toggle.setAttribute('aria-label', open ? 'Deschide meniul' : 'Închide meniul');
      links.classList.toggle('is-open', !open);
    });
    links.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        links.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* --------------------------------------------- reveal la scroll (IO) */
  var revealables = $$('.reveal, .perf');
  if ('IntersectionObserver' in window && !reduced) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-inview'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    revealables.forEach(function (el) { io.observe(el); });
  } else {
    revealables.forEach(function (el) { el.classList.add('is-inview'); });
  }

  /* ------------------------------------------------------ countere */
  function formatNum(v, dec, sep) {
    var s = dec ? v.toFixed(dec).replace('.', ',') : String(Math.round(v));
    if (sep && !dec) s = s.replace(/\B(?=(\d{3})+(?!\d))/g, sep);
    return s;
  }

  function runCounter(el) {
    var target = parseFloat(el.getAttribute('data-count'));
    var dec    = parseInt(el.getAttribute('data-dec') || '0', 10);
    var sep    = el.getAttribute('data-sep') || '';
    if (isNaN(target)) return;
    if (reduced) { el.textContent = formatNum(target, dec, sep); return; }

    var dur = 1500, t0 = null;
    function step(ts) {
      if (t0 === null) t0 = ts;
      var p = Math.min((ts - t0) / dur, 1);
      el.textContent = formatNum(target * (1 - Math.pow(1 - p, 4)), dec, sep);
      if (p < 1) window.requestAnimationFrame(step);
      else el.textContent = formatNum(target, dec, sep);
    }
    window.requestAnimationFrame(step);
  }

  var counters = $$('[data-count]');
  if ('IntersectionObserver' in window) {
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { runCounter(en.target); cio.unobserve(en.target); }
      });
    }, { threshold: 0.5 });
    counters.forEach(function (el) { cio.observe(el); });
  } else {
    counters.forEach(runCounter);
  }

  /* --------------------------------------------------------- scrollspy */
  var navAnchors = $$('#navlinks a[href^="#"]');
  var sections = navAnchors
    .map(function (a) { return document.getElementById(a.getAttribute('href').slice(1)); })
    .filter(Boolean);

  if (sections.length && 'IntersectionObserver' in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        navAnchors.forEach(function (a) {
          a.toggleAttribute('aria-current', a.getAttribute('href') === '#' + en.target.id);
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(function (s) { spy.observe(s); });
  }

  /* --------------------------------------------------- filtre galerie */
  var gallery = $('#gallery');
  if (!gallery) return;

  var shots = $$('.shot', gallery);
  var count = $('#galcount');

  function visibleShots() {
    return shots.filter(function (s) { return !s.classList.contains('is-hidden'); });
  }

  $$('.filter').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var cat = btn.getAttribute('data-filter');
      $$('.filter').forEach(function (b) { b.setAttribute('aria-pressed', String(b === btn)); });

      var n = 0;
      shots.forEach(function (s) {
        var show = cat === 'all' || s.getAttribute('data-cat') === cat;
        s.classList.toggle('is-hidden', !show);
        if (show) n++;
      });
      if (count) count.textContent = n + (n === 1 ? ' fotografie' : ' fotografii');
      layoutMasonry();
      buildStrip();
    });
  });

  /* --------------------------------------------------------- masonry
     Grila are rânduri de 2px; fiecare placă ocupă atâtea rânduri câte
     îi trebuie. Astfel fotografiile rămân în raportul lor natural, dar
     ordinea vizuală rămâne stânga→dreapta, ca în DOM. */
  function layoutMasonry() {
    var styles = window.getComputedStyle(gallery);
    var row = parseFloat(styles.gridAutoRows) || 2;
    /* column-gap e deja calculat în px; `--gap` ar întoarce tokenul clamp() brut */
    var gap = parseFloat(styles.columnGap) || 0;

    visibleShots().forEach(function (shot) {
      var card = $('.shot__btn', shot);
      var h = card ? card.getBoundingClientRect().height : 0;
      if (!h) { shot.style.removeProperty('grid-row-end'); return; }
      shot.style.gridRowEnd = 'span ' + Math.ceil((h + gap) / row);
    });
  }

  gallery.classList.add('is-masonry');
  layoutMasonry();

  /* recalculează când intră imaginile (lazy) și la redimensionare */
  $$('.shot__btn img', gallery).forEach(function (img) {
    if (img.complete) return;
    img.addEventListener('load', layoutMasonry, { once: true });
  });
  window.addEventListener('load', layoutMasonry);

  var rt;
  window.addEventListener('resize', function () {
    window.clearTimeout(rt);
    rt = window.setTimeout(layoutMasonry, 120);
  }, { passive: true });
  window.addEventListener('orientationchange', layoutMasonry);
  /* dacă tabul a fost redimensionat cât timp era ascuns, ResizeObserver nu a
     rulat (nu există randare) — recalculăm la revenire */
  document.addEventListener('visibilitychange', function () {
    if (!document.hidden) layoutMasonry();
  });

  /* Observăm doar lățimea: layoutMasonry schimbă înălțimea grilei, iar
     reacția la înălțime ar reintra la nesfârșit. */
  if ('ResizeObserver' in window) {
    var lastW = gallery.clientWidth;
    new ResizeObserver(function () {
      if (gallery.clientWidth === lastW) return;
      lastW = gallery.clientWidth;
      layoutMasonry();
    }).observe(gallery);
  }

  /* ------------------------------------------------------------ lightbox */
  var lb    = $('#lightbox');
  var lbImg = $('#lbimg');
  var lbCap = $('#lbcap');
  var lbIdx = $('#lbidx');
  var strip = $('#lbstrip');
  var lastFocus = null;
  var current = 0;

  function dataOf(shot) {
    var btn = $('.shot__btn', shot);
    var img = $('img', shot);
    return {
      full:  btn.getAttribute('data-full'),
      cap:   btn.getAttribute('data-cap') || '',
      alt:   img ? img.alt : '',
      thumb: img ? img.getAttribute('src') : ''
    };
  }

  function buildStrip() {
    if (!strip) return;
    strip.textContent = '';
    visibleShots().forEach(function (shot, i) {
      var d = dataOf(shot);
      var t = document.createElement('img');
      t.src = d.thumb;
      t.alt = '';
      t.loading = 'lazy';
      t.decoding = 'async';
      t.width = 74;
      t.height = 56;
      t.setAttribute('role', 'button');
      t.setAttribute('aria-label', 'Vezi fotografia ' + (i + 1));
      t.addEventListener('click', function () { render(i); });
      strip.appendChild(t);
    });
  }

  function render(i) {
    var list = visibleShots();
    if (!list.length) return;
    current = (i + list.length) % list.length;

    var d = dataOf(list[current]);

    lbImg.classList.remove('is-zoomed');
    lbImg.style.opacity = '0';
    var next = new Image();
    next.decoding = 'async';
    next.onload = function () {
      lbImg.src = next.src;
      lbImg.alt = d.alt;
      lbImg.style.opacity = '1';
    };
    next.src = d.full;

    lbCap.textContent = d.cap;
    lbIdx.textContent = (current + 1) + ' / ' + list.length;

    if (strip) {
      $$('img', strip).forEach(function (t, k) { t.classList.toggle('is-active', k === current); });
      var active = strip.children[current];
      if (active && active.scrollIntoView) {
        active.scrollIntoView({ block: 'nearest', inline: 'center', behavior: reduced ? 'auto' : 'smooth' });
      }
    }
  }

  function openLb(shot) {
    lastFocus = document.activeElement;
    buildStrip();
    render(visibleShots().indexOf(shot));
    lb.hidden = false;
    document.body.classList.add('is-locked');
    /* reflow forțat: pornește tranziția fără rAF, care nu rulează
       când tabul nu este randat (tab în fundal / fereastră minimizată) */
    void lb.offsetWidth;
    lb.classList.add('is-open');
    /* focus după ce visibility a devenit `visible`, altfel apelul e ignorat */
    window.setTimeout(function () { $('#lbclose').focus(); }, 60);
  }

  function closeLb() {
    lb.classList.remove('is-open');
    document.body.classList.remove('is-locked');
    window.setTimeout(function () { lb.hidden = true; lbImg.removeAttribute('src'); }, 350);
    if (lastFocus) lastFocus.focus();
  }

  if (lb && lbImg) {
    $$('.shot__btn').forEach(function (b) {
      b.addEventListener('click', function () { openLb(b.closest('.shot')); });
    });

    $('#lbclose').addEventListener('click', closeLb);
    $('#lbprev').addEventListener('click', function () { render(current - 1); });
    $('#lbnext').addEventListener('click', function () { render(current + 1); });

    lb.addEventListener('click', function (e) {
      if (e.target === lb || e.target.classList.contains('lightbox__frame')) closeLb();
    });

    /* zoom la click, cu originea în punctul apăsat */
    lbImg.addEventListener('click', function (e) {
      var r = lbImg.getBoundingClientRect();
      lbImg.style.setProperty('--ox', (((e.clientX - r.left) / r.width) * 100).toFixed(1) + '%');
      lbImg.style.setProperty('--oy', (((e.clientY - r.top) / r.height) * 100).toFixed(1) + '%');
      lbImg.classList.toggle('is-zoomed');
    });

    document.addEventListener('keydown', function (e) {
      if (lb.hidden) return;
      if (e.key === 'Escape') closeLb();
      if (e.key === 'ArrowLeft') render(current - 1);
      if (e.key === 'ArrowRight') render(current + 1);
      if (e.key === 'Tab') {
        var f = $$('button', lb);
        var first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });

    /* swipe pe mobil */
    var x0 = null;
    lb.addEventListener('touchstart', function (e) { x0 = e.changedTouches[0].clientX; }, { passive: true });
    lb.addEventListener('touchend', function (e) {
      if (x0 === null) return;
      var dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 50) render(dx < 0 ? current + 1 : current - 1);
      x0 = null;
    }, { passive: true });
  }

  /* ------------------------------------------ formular -> WhatsApp */
  var form = $('#waform');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var nume = form.nume.value.trim();
      var tel  = form.telefon.value.trim();
      var msg  = form.mesaj.value.trim();
      if (!nume) { form.nume.focus(); return; }

      var text = 'Buna ziua! Sunt ' + nume + '.';
      text += ' ' + (msg || 'As dori sa programez o vizionare pentru Audi RS5 Sportback 2018 (450 CP, 45.000 km).');
      if (tel) text += ' Ma puteti contacta la ' + tel + '.';

      window.open('https://wa.me/40754577636?text=' + encodeURIComponent(text), '_blank', 'noopener');
    });
  }
})();
