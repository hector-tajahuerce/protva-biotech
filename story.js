/* =====================================================================
   Protva Biotech JSC — Story Page Full-Dark Scrollytelling
   Alternating sticky prologue + scroll-driven parallax essay chapters.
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

  // Keyframes for the 1913 plate [progress, scale, xPercent, yPercent, opacity]
  // Alternates gently from RIGHT (+26%) to LEFT (-26%) to frame left/right acts!
  const PLATE_KEYS = [
    [0.00, 0.94,  24,  0, 1.00],
    [0.14, 0.98,  24,  0, 1.00],
    [0.29, 1.00, -24, -1, 0.98],
    [0.41, 1.02, -24, -1, 0.98],
    [0.52, 1.06,  24, -2, 0.96],
    [0.64, 1.04,  24, -2, 0.96],
    [0.74, 1.00, -24, -1, 0.95],
    [0.83, 0.98, -24, -1, 0.95],
    [0.94, 0.94,  22,  0, 0.90],
    [1.00, 0.92,  22,  0, 0.84]
  ];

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
          y: lerp(a[3], b[3], t),
          opacity: lerp(a[4], b[4], t)
        };
      }
    }
    const last = PLATE_KEYS[PLATE_KEYS.length - 1];
    return { scale: last[1], x: last[2], y: last[3], opacity: last[4] };
  }

  function updateActs(p) {
    const centers = [0.06, 0.31, 0.54, 0.75, 0.93];
    const half = 0.095;

    acts.forEach((act, i) => {
      const center = centers[i] ?? (i + 0.5) / acts.length;
      const dist = Math.abs(p - center);
      let opacity = 0;
      let y = 0;

      if (i === 0 && p <= center) {
        opacity = 1;
      } else if (i === acts.length - 1 && p >= center) {
        opacity = 1;
      } else if (dist < half) {
        const norm = dist / half;
        opacity = norm < 0.35 ? 1 : smoothstep(1 - (norm - 0.35) / 0.65);
        y = ((p - center) / half) * -22;
      }

      act.style.opacity = opacity.toFixed(3);
      act.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0)`;
      act.classList.toggle('is-visible', opacity > 0.35);
    });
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

  let ticking = false;

  function render() {
    ticking = false;

    const scrollableDoc = document.documentElement.scrollHeight - window.innerHeight;
    const docRatio = scrollableDoc > 0 ? clamp01(window.scrollY / scrollableDoc) : 0;
    if (progressBar && !prefersReduced.matches) {
      progressBar.style.transform = `scaleX(${docRatio.toFixed(4)})`;
    }

    if (prefersReduced.matches || isMobile.matches) {
      if (plate) { plate.style.transform = ''; plate.style.opacity = ''; }
      acts.forEach((a) => { a.style.opacity = ''; a.style.transform = ''; });
      parallaxEls.forEach((el) => { el.style.transform = ''; });
      return;
    }

    // 1. Sticky prologue choreography
    if (track && plate && acts.length) {
      const rect = track.getBoundingClientRect();
      const headerH = 64;
      const maxScroll = track.offsetHeight - (window.innerHeight - headerH);
      const scrolled = headerH - rect.top;
      const p = maxScroll > 0 ? clamp01(scrolled / maxScroll) : 0;

      const s = samplePlate(p);
      plate.style.transform = `translate3d(${s.x.toFixed(2)}vw, ${s.y.toFixed(2)}%, 0) scale(${s.scale.toFixed(4)})`;
      plate.style.opacity = s.opacity.toFixed(3);

      updateActs(p);

      // Continuous scroll-driven optical crossfade (opacity + gentle blur + zoom)
      // across all 5 distinct scientific/origin plates matching each act center
      if (plateImgs.length >= 5) {
        const centers = [0.06, 0.31, 0.54, 0.75, 0.93];
        const halfWindow = 0.17;
        let bestIdx = 0;
        let bestOpacity = -1;

        plateImgs.forEach((img, idx) => {
          const c = centers[idx];
          const signed = (p - c) / halfWindow;
          const dist = Math.abs(signed);

          let op = 0;
          if (idx === 0 && p <= c) {
            op = 1;
          } else if (idx === plateImgs.length - 1 && p >= c) {
            op = 1;
          } else if (dist < 1) {
            // Hold crisp at center, dissolve smoothly through overlapping tails
            const fade = dist < 0.32 ? 1 : smoothstep(1 - (dist - 0.32) / 0.68);
            op = fade;
          }

          const blurPx = (1 - op) * 5.8;
          const animScale = 1 + (1 - op) * (signed < 0 ? 0.06 : -0.04);
          img.style.opacity = op.toFixed(3);
          img.style.setProperty('--plate-anim-scale', animScale.toFixed(4));
          const contrastPrefix = idx === 2 ? 'contrast(1.06) ' : '';
          img.style.filter = blurPx > 0.25 ? `${contrastPrefix}blur(${blurPx.toFixed(1)}px)` : (contrastPrefix.trim() || '');
          img.classList.toggle('is-active', op > 0.05);

          if (op > bestOpacity) { bestOpacity = op; bestIdx = idx; }
        });

        if (caption) {
          const isRu = document.documentElement.lang === 'ru';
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
          caption.textContent = (isRu ? CAPS_RU : CAPS_EN)[bestIdx];
        }
      }

      if (edgeFill) edgeFill.style.transform = `scaleY(${p.toFixed(4)})`;
      if (cue) cue.style.opacity = p < 0.06 ? '1' : '0';
      if (caption) caption.style.opacity = p > 0.94 ? '0.2' : '';
    }

    // 2. Scroll-driven vertical parallax on alternating chapter media
    const vh = window.innerHeight || 900;
    parallaxEls.forEach((el) => {
      const amount = parseFloat(el.dataset.parallax || '18');
      const r = el.getBoundingClientRect();
      const centerRatio = clamp01((r.top + r.height * 0.5) / vh);
      const shift = (centerRatio - 0.5) * -amount * 1.6;
      el.style.transform = `translate3d(0, ${shift.toFixed(1)}px, 0)`;
    });

    // 3. Highlight active chronology milestone closest to viewport center
    if (chronoItems.length) {
      const targetY = vh * 0.52;
      let bestIdx = 0;
      let bestDist = Infinity;
      chronoItems.forEach((li, idx) => {
        const r = li.getBoundingClientRect();
        const mid = r.top + r.height * 0.5;
        const d = Math.abs(mid - targetY);
        if (d < bestDist) { bestDist = d; bestIdx = idx; }
      });
      chronoItems.forEach((li, idx) => li.classList.toggle('is-active', idx === bestIdx));
    }
  }

  function onScroll() {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(render);
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  render();

  // ==================== DISCRETE STEP-LOCK SCROLL FOR PROLOGUE ====================
  // One wheel gesture or arrow press glides smoothly straight to the next/previous act,
  // releasing naturally into the essay below after Act 5.
  if (track && acts.length >= 5) {
    const ACT_CENTERS = [0.06, 0.31, 0.54, 0.75, 0.93];
    let stepLocked = false;
    let currentActIdx = 0;

    function getTrackMetrics() {
      const headerH = 64;
      const topAbs = track.getBoundingClientRect().top + window.scrollY - headerH;
      const maxScroll = Math.max(1, track.offsetHeight - (window.innerHeight - headerH));
      return { topAbs, maxScroll };
    }

    function animateScrollTo(targetY, duration = 1320) {
      const startY = window.scrollY;
      const delta = targetY - startY;
      if (Math.abs(delta) < 2) { stepLocked = false; return; }
      const t0 = performance.now();
      function tick(now) {
        const t = Math.min(1, (now - t0) / duration);
        // Ultra-smooth sine ease for silky deceleration and launch
        const ease = 0.5 - Math.cos(t * Math.PI) * 0.5;
        window.scrollTo(0, startY + delta * ease);
        if (t < 1) {
          window.requestAnimationFrame(tick);
        } else {
          setTimeout(() => { stepLocked = false; }, 220);
        }
      }
      window.requestAnimationFrame(tick);
    }

    function stepPrologue(dir) {
      const { topAbs, maxScroll } = getTrackMetrics();
      const y = window.scrollY;
      // Only intercept when clearly inside the sticky prologue track
      if (y < topAbs - 24 || y > topAbs + maxScroll + 12) return false;

      const p = clamp01((y - topAbs) / maxScroll);
      let nearest = 0;
      let best = Infinity;
      ACT_CENTERS.forEach((c, i) => {
        const d = Math.abs(p - c);
        if (d < best) { best = d; nearest = i; }
      });
      currentActIdx = nearest;

      const nextIdx = currentActIdx + dir;
      // Let scroll leave the prologue naturally at either end
      if (nextIdx < 0 || nextIdx >= ACT_CENTERS.length) return false;

      stepLocked = true;
      currentActIdx = nextIdx;
      animateScrollTo(topAbs + ACT_CENTERS[nextIdx] * maxScroll);
      return true;
    }

    window.addEventListener('wheel', (e) => {
      if (prefersReduced.matches || isMobile.matches) return;
      if (Math.abs(e.deltaY) < 12) return;
      const { topAbs, maxScroll } = getTrackMetrics();
      const y = window.scrollY;
      if (y < topAbs - 24 || y > topAbs + maxScroll + 12) return;

      if (stepLocked) {
        e.preventDefault();
        return;
      }
      const dir = e.deltaY > 0 ? 1 : -1;
      if (stepPrologue(dir)) {
        e.preventDefault();
      }
    }, { passive: false });

    window.addEventListener('keydown', (e) => {
      if (prefersReduced.matches || isMobile.matches) return;
      if (e.target && /^(INPUT|TEXTAREA|SELECT)$/i.test(e.target.tagName)) return;
      let dir = 0;
      if (e.key === 'ArrowDown' || e.key === 'PageDown') dir = 1;
      else if (e.key === 'ArrowUp' || e.key === 'PageUp') dir = -1;
      if (!dir) return;
      if (stepLocked) { e.preventDefault(); return; }
      if (stepPrologue(dir)) { e.preventDefault(); }
    });
  }
})();
