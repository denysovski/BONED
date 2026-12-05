// Runs in the head before anything paints. Marks that JS and motion are on (CSS hides what will animate in),
// and fades every image in once it has really loaded. If the main script never arrives, everything shows anyway.
(() => {
  const h = document.documentElement;
  h.classList.add('js');
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) h.classList.add('motion');
  const done = (e) => { const t = e.target; if (t && t.tagName === 'IMG') t.classList.add('is-in'); };
  document.addEventListener('load', done, true);
  document.addEventListener('error', done, true);
  setTimeout(() => { if (!h.classList.contains('is-ready')) h.classList.add('no-intro'); }, 4000);
})();
