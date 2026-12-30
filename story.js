/* =====================================================================
   Protva Biotech JSC — Story Page Darkroom Scrollytelling
   Smooth scroll-progress choreography for the 1913 Neon Parabolas plate.
   ===================================================================== */
(function () {
  'use strict';

  const track = document.getElementById('story-dark-track');
  const plate = document.getElementById('story-plate-wrap');
  const acts = Array.from(document.querySelectorAll('.story-act'));
  const edgeFill = document.getElementById('story-edge-fill');
  const cue = document.getElementById('story-dark-cue');
  const progressBar = document.getElementById('story-progress');

  if (!track || !plate || acts.length === 0) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const isMobile = window.matchMedia('(max-width: 860px)');

  const caption = document.querySelector('.story-dark-caption');
  // Keyframes for the 1913 plate [progress, scale, xPercent, yPercent, opacity]
  const PLATE_KEYS = [
    [0.00, 0.92, 0,   0,  1.00],
    [0.25, 1.04, 2,   0,  1.00],
    [0.50, 1.14, 2,  -1,  0.96],
    [0.75, 1.08, 0,  -3,  0.95],
    [1.00, 0.92, 0,   0,  0.86]
  ];

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function clamp01(v) {
    return v < 0 ? 0 : v > 1 ? 1 : v;
  }

  function smoothstep(t) {
    return t * t * (3 - 2 * t);
  }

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
    const count = acts.length;
    const span = 1 / count;
    const centers = [0.06, 0.30, 0.52, 0.73, 0.91];

    acts.forEach((act, i) => {
      const center = centers[i] ?? (i + 0.5) * span;
      const half = 0.095;
      const dist = Math.abs(p - center);

      let opacity = 0;
      let y = 0;

      if (i === 0 && p <= center) {
        opacity = 1;
        y = 0;
      } else if (i === count - 1 && p >= center) {
        opacity = 1;
        y = 0;
      } else if (dist < half) {
        const norm = dist / half;
        // Hold crisp readability around each act's center, fade out cleanly before the next act enters
        const fade = norm < 0.32 ? 1 : smoothstep(1 - (norm - 0.32) / 0.68);
        opacity = fade;
        const signed = (p - center) / half;
        y = signed * -20;
      }

      act.style.opacity = opacity.toFixed(3);
      act.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0)`;
      act.classList.toggle('is-visible', opacity > 0.35);
    });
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
      plate.style.transform = '';
      plate.style.opacity = '';
      acts.forEach(a => {
        a.style.opacity = '';
        a.style.transform = '';
      });
      return;
    }

    const rect = track.getBoundingClientRect();
    const headerH = 64;
    const maxScroll = track.offsetHeight - (window.innerHeight - headerH);
    const scrolled = headerH - rect.top;
    const p = maxScroll > 0 ? clamp01(scrolled / maxScroll) : 0;

    const state = samplePlate(p);
    plate.style.transform = `translate3d(${state.x.toFixed(2)}%, ${state.y.toFixed(2)}%, 0) scale(${state.scale.toFixed(4)})`;
    plate.style.opacity = state.opacity.toFixed(3);

    updateActs(p);

    if (edgeFill) {
      edgeFill.style.transform = `scaleY(${p.toFixed(4)})`;
    }
    if (cue) {
      cue.classList.toggle('is-hidden', p > 0.08);
    }
    if (caption) {
      caption.style.opacity = p > 0.14 && p < 0.88 ? '0' : '1';
    }
  }

  function requestRender() {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(render);
    }
  }

  window.addEventListener('scroll', requestRender, { passive: true });
  window.addEventListener('resize', requestRender, { passive: true });
  if (prefersReduced.addEventListener) {
    prefersReduced.addEventListener('change', requestRender);
  }
  if (isMobile.addEventListener) {
    isMobile.addEventListener('change', requestRender);
  }

  render();
})();
