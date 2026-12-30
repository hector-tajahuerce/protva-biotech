/* =====================================================================
   Protva Biotech JSC — Story Page Scrollytelling Controller
   Pairs with native CSS scroll-driven animations in styles.css.
   ===================================================================== */
(function () {
  'use strict';

  const stageCard = document.getElementById('story-stage-card');
  const stageLayers = Array.from(document.querySelectorAll('.story-stage-layer'));
  const stageYear = document.getElementById('story-stage-year');
  const stageCap = document.getElementById('story-stage-cap');
  const stageIndex = document.getElementById('story-stage-index');
  const steps = Array.from(document.querySelectorAll('.scrolly-step'));
  const railButtons = Array.from(document.querySelectorAll('.story-rail-btn'));
  const progressBar = document.getElementById('story-progress');

  if (!stageCard || steps.length === 0) return;

  let activeIdx = 0;

  function pad2(n) {
    return String(n).padStart(2, '0');
  }

  function readStepMeta(idx) {
    const step = steps[idx];
    if (!step) return { year: '', cap: '' };
    const yearEl = step.querySelector('.scrolly-year');
    const capEl = step.querySelector('.scrolly-cap-source');
    return {
      year: yearEl ? yearEl.textContent.trim() : '',
      cap: capEl ? capEl.textContent.trim() : ''
    };
  }

  function setActive(idx) {
    if (idx < 0 || idx >= steps.length) return;
    activeIdx = idx;
    stageCard.dataset.activeIndex = String(idx);

    stageLayers.forEach((layer, i) => {
      layer.classList.toggle('is-active', i === idx);
    });
    steps.forEach((step, i) => {
      step.classList.toggle('is-active', i === idx);
    });
    railButtons.forEach((btn, i) => {
      const isCurrent = i === idx;
      btn.classList.toggle('is-active', isCurrent);
      btn.setAttribute('aria-current', isCurrent ? 'step' : 'false');
    });

    const meta = readStepMeta(idx);
    if (stageYear) stageYear.textContent = meta.year;
    if (stageCap) stageCap.textContent = meta.cap;
    if (stageIndex) stageIndex.textContent = `${pad2(idx + 1)} / ${pad2(steps.length)}`;
  }

  // Sync sticky stage when scrolling through chapters
  const observer = new IntersectionObserver(
    entries => {
      let best = null;
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        if (!best || entry.intersectionRatio > best.intersectionRatio) {
          best = entry;
        }
      }
      if (best) {
        const idx = steps.indexOf(best.target);
        if (idx !== -1 && idx !== activeIdx) setActive(idx);
      }
    },
    {
      rootMargin: '-32% 0px -32% 0px',
      threshold: [0.1, 0.35, 0.6, 0.85]
    }
  );

  steps.forEach(step => observer.observe(step));

  // Chapter jump rail
  railButtons.forEach((btn, idx) => {
    btn.addEventListener('click', () => {
      const target = steps[idx];
      if (!target) return;
      target.scrollIntoView({ behavior: 'smooth', block: 'center' });
      setActive(idx);
    });
  });

  // Re-sync caption text after EN / РУ language switches (app.js updates DOM text)
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      requestAnimationFrame(() => setActive(activeIdx));
    });
  });

  // Initial state
  setActive(0);

  // Scroll progress bar fallback only when native CSS scroll-timeline is unsupported
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (
    progressBar &&
    !prefersReduced &&
    !(window.CSS && CSS.supports('animation-timeline', 'scroll()'))
  ) {
    const updateProgress = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
      progressBar.style.transform = `scaleX(${ratio})`;
    };
    window.addEventListener('scroll', updateProgress, { passive: true });
    updateProgress();
  }
})();
