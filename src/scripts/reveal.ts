// Animaciones de entrada al hacer scroll (sutiles) y paralaje ligero.
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const io = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-in');
        io.unobserve(entry.target);
      }
    }
  },
  { rootMargin: '0px 0px -12% 0px', threshold: 0.05 },
);

document.querySelectorAll('[data-reveal]').forEach((el) => {
  if (reduced) el.classList.add('is-in');
  else io.observe(el);
});

// Paralaje: elementos con data-parallax="0.1" se desplazan suavemente.
const parallax = Array.from(document.querySelectorAll<HTMLElement>('[data-parallax]'));
if (!reduced && parallax.length) {
  let ticking = false;
  const update = () => {
    const vh = window.innerHeight;
    for (const el of parallax) {
      const rect = el.getBoundingClientRect();
      if (rect.bottom < 0 || rect.top > vh) continue;
      const speed = Number(el.dataset.parallax) || 0.08;
      const offset = (rect.top + rect.height / 2 - vh / 2) * -speed;
      el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
    }
    ticking = false;
  };
  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        requestAnimationFrame(update);
        ticking = true;
      }
    },
    { passive: true },
  );
  update();
}
