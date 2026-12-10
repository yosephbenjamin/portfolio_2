// Two small touches for the ghost layer:
// 1. slow parallax: ghost items drift a little slower than the page on scroll
// 2. hovering/focusing an element with data-ghost="key" brings its ghost forward
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

function initParallax() {
  const items = Array.from(document.querySelectorAll<HTMLElement>('[data-ghost-layer] .g'));
  if (!items.length) return;
  let ticking = false;
  const update = () => {
    ticking = false;
    if (reduce.matches) return;
    const y = window.scrollY;
    for (const el of items) {
      const k = Number(el.dataset.depth || 0);
      el.style.translate = `0 ${(y * k).toFixed(1)}px`;
    }
  };
  window.addEventListener('scroll', () => {
    if (!ticking) { ticking = true; requestAnimationFrame(update); }
  }, { passive: true });
  update();
}

function initBringForward() {
  document.querySelectorAll<HTMLElement>('[data-ghost]').forEach((el) => {
    const key = el.dataset.ghost;
    const target = document.querySelector<HTMLElement>(`[data-ghost-key="${key}"]`);
    if (!target) return;
    const on = () => target.classList.add('is-forward');
    const off = () => target.classList.remove('is-forward');
    el.addEventListener('mouseenter', on);
    el.addEventListener('mouseleave', off);
    el.addEventListener('focus', on);
    el.addEventListener('blur', off);
  });
}

initParallax();
initBringForward();
