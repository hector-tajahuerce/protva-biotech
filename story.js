/* =====================================================================
   Protva Biotech JSC — Story Page Full-Dark Scrollytelling
   Silky GPU-only damped-lerp scroll choreography (zero wheel hijacking).
   ===================================================================== */
(function () {
  'use strict';

  const track = document.getElementById('story-dark-track');
  const plate = document.getElementById('story-plate-wrap');
  const plateImgs = Array.from(document.querySelectorAll('.story-plate-img'));
  const acts = Array.from(document.querySelectorAll('.story-act'));
  const edgeFill = document.getElementById('story-edge-fill');
  const cue = document.getElementById('story-dark-cue');
  const progressBar = document.getElementById('story-progress');
  const revealEls = Array.from(document.querySelectorAll('.story-scroll-reveal'));
  const parallaxEls = Array.from(document.querySelectorAll('[data-parallax]'));
  const chronoItems = Array.from(document.querySelectorAll('.story-chronology-dark li'));
  const caption = document.querySelector('.story-dark-caption');

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const isMobile = window.matchMedia('(max-width: 860px)');

  const CAPS_EN = [
    'J. J. Thomson · 4. The Parabolas of Neon · 1913',
    'Confocal Fluorescence Microscopy · Nuclear Imaging',
    'Wilson Cloud Chamber · Particle Tracks',
    'Sterile Filtration Membrane · GMP Quality Gate',
    'Protva River · Kaluga Region'
  ];
  const CAPS_RU = [
    'Дж. Дж. Томсон · 4. Параболы неона · 1913',
    'Конфокальная флуоресцентная микроскопия · Ядро клетки',
    'Камера Вильсона · Треки частиц',
    'Стерильная фильтрационная мембрана · Контроль GMP',
    'Река Протва · Калужская область'
  ];

  // Keyframes for the sticky plate wrapper [progress, scale, xVw, yPercent]
  const PLATE_KEYS = [
    [0.00, 0.94,  23,  0],
    [0.14, 0.98,  23,  0],
    [0.29, 1.00, -23,  0],
    [0.42, 1.01, -23,  0],
    [0.53, 1.04,  23, -1],
    [0.65, 1.03,  23, -1],
    [0.75, 1.00, -23,  0],
    [0.84, 0.99, -23,  0],
    [0.94, 0.96,  22,  0],
    [1.00, 0.94,  22,  0]
  ];

  const ACT_CENTERS = [0.06, 0.30, 0.53, 0.76, 0.94];

  function lerp(a, b, t) { return a + (b - a) * t; }
  function clamp01(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
  function smoothstep(t) { return t * t * (3 - 2 * t); }

  function samplePlate(p) {
    for (let i = 0; i < PLATE_KEYS.length - 1; i++) {
      const a = PLATE_KEYS[i];
      const b = PLATE_KEYS[i + 1];
      if (p >= a[0] && p <= b[0]) {
        const t = smoothstep((p - a[0]) / (b[0] - a[0]));
        return {
          scale: lerp(a[1], b[1], t),
          x: lerp(a[2], b[2], t),
          y: lerp(a[3], b[3], t)
        };
      }
    }
    const last = PLATE_KEYS[PLATE_KEYS.length - 1];
    return { scale: last[1], x: last[2], y: last[3] };
  }

  // Reveal alternating essay chapters smoothly on scroll
  if (revealEls.length && 'IntersectionObserver' in window && !prefersReduced.matches) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-revealed'));
  }

  // Smooth damped scroll progress (responds immediately, glides smoothly)
  let targetP = 0;
  let currentP = 0;
  let lastCaptionIdx = -1;
  let rafId = null;

  function computeTargetP() {
    if (!track) return 0;
    const headerH = 64;
    const rect = track.getBoundingClientRect();
    const maxScroll = Math.max(1, track.offsetHeight - (window.innerHeight - headerH));
    return clamp01((headerH - rect.top) / maxScroll);
  }

  function applyPrologue(p) {
    if (!plate || !acts.length) return;

    const s = samplePlate(p);
    plate.style.transform = `translate3d(${s.x.toFixed(2)}vw, ${s.y.toFixed(2)}%, 0) scale(${s.scale.toFixed(4)})`;

    // Acts crossfade smoothly (GPU-only opacity + gentle vertical drift)
    const actHalf = 0.135;
    acts.forEach((act, i) => {
      const c = ACT_CENTERS[i];
      const signed = (p - c) / actHalf;
      const dist = Math.abs(signed);
      let op = 0;
      let y = 0;

      if (i === 0 && p <= c) {
        op = 1;
      } else if (i === acts.length - 1 && p >= c) {
        op = 1;
      } else if (dist < 1) {
        op = dist < 0.25 ? 1 : smoothstep(1 - (dist - 0.25) / 0.75);
        y = signed * -18;
      }

      act.style.opacity = op.toFixed(3);
      act.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0)`;
      act.classList.toggle('is-visible', op > 0.35);
    });

    // Plates crossfade in tight sync with each act (stay fully solid through each act)
    if (plateImgs.length >= 5) {
      const plateHalf = 0.135;
      let bestIdx = 0;
      let bestOp = -1;

      plateImgs.forEach((img, idx) => {
        const c = ACT_CENTERS[idx];
        const signed = (p - c) / plateHalf;
        const dist = Math.abs(signed);
        let op = 0;

        if (idx === 0 && p <= c) {
          op = 1;
        } else if (idx === plateImgs.length - 1 && p >= c) {
          op = 1;
        } else if (dist < 1) {
          op = dist < 0.42 ? 1 : smoothstep(1 - (dist - 0.42) / 0.58);
        }

        const animScale = 1 + (1 - op) * (signed < 0 ? 0.04 : -0.03);
        img.style.opacity = op.toFixed(3);
        img.style.setProperty('--plate-anim-scale', animScale.toFixed(4));
        img.style.filter = idx === 2 ? 'contrast(1.06)' : '';
        img.classList.toggle('is-active', op > 0.02);

        if (op > bestOp) { bestOp = op; bestIdx = idx; }
      });

      if (caption && bestIdx !== lastCaptionIdx) {
        lastCaptionIdx = bestIdx;
        const isRu = document.documentElement.lang === 'ru';
        caption.textContent = (isRu ? CAPS_RU : CAPS_EN)[bestIdx];
      }
    }

    if (edgeFill) edgeFill.style.transform = `scaleY(${p.toFixed(4)})`;
    if (cue) cue.style.opacity = p < 0.05 ? '1' : '0';
  }

  function applyGlobalScroll() {
    const scrollableDoc = document.documentElement.scrollHeight - window.innerHeight;
    const docRatio = scrollableDoc > 0 ? clamp01(window.scrollY / scrollableDoc) : 0;
    if (progressBar && !prefersReduced.matches) {
      progressBar.style.transform = `scaleX(${docRatio.toFixed(4)})`;
    }

    const vh = window.innerHeight || 900;
    if (!prefersReduced.matches && !isMobile.matches) {
      parallaxEls.forEach((el) => {
        const amount = parseFloat(el.dataset.parallax || '18');
        const r = el.getBoundingClientRect();
        const centerRatio = clamp01((r.top + r.height * 0.5) / vh);
        const shift = (centerRatio - 0.5) * -amount * 1.5;
        el.style.transform = `translate3d(0, ${shift.toFixed(1)}px, 0)`;
      });
    }

    if (chronoItems.length) {
      const targetY = vh * 0.52;
      let bestIdx = 0;
      let bestDist = Infinity;
      chronoItems.forEach((li, idx) => {
        const r = li.getBoundingClientRect();
        const d = Math.abs(r.top + r.height * 0.5 - targetY);
        if (d < bestDist) { bestDist = d; bestIdx = idx; }
      });
      chronoItems.forEach((li, idx) => li.classList.toggle('is-active', idx === bestIdx));
    }
  }

  function tick() {
    if (prefersReduced.matches || isMobile.matches) {
      if (plate) { plate.style.transform = ''; plate.style.opacity = ''; }
      acts.forEach((a) => { a.style.opacity = ''; a.style.transform = ''; });
      plateImgs.forEach((img) => { img.style.opacity = ''; img.style.filter = ''; });
      rafId = null;
      return;
    }

    const diff = targetP - currentP;
    if (Math.abs(diff) < 0.0004) {
      currentP = targetP;
      applyPrologue(currentP);
      rafId = null;
      return;
    }

    // Silky damped interpolation — instant start, butter-smooth finish
    currentP += diff * 0.1;
    applyPrologue(currentP);
    rafId = window.requestAnimationFrame(tick);
  }

  function onScroll() {
    targetP = computeTargetP();
    applyGlobalScroll();
    if (!rafId) {
      rafId = window.requestAnimationFrame(tick);
    }
  }

  // Initial state
  targetP = computeTargetP();
  currentP = targetP;
  applyPrologue(currentP);
  applyGlobalScroll();

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
})();
