// GurhanGames stüdyo sayfaları — dil, arka plan şekilleri, kaydırınca belirme
(function () {
  // süzülen şekiller
  const sky = document.querySelector('.sky');
  if (sky) {
    const cols = ['#f43f5e', '#f59e0b', '#22d3ee', '#8b5cf6', '#16a34a', '#f472b6', '#3b82f6'];
    const radii = ['50%', '28%', '50% 50% 50% 0', '12px'];
    const n = innerWidth < 600 ? 8 : 14;
    for (let i = 0; i < n; i++) {
      const e = document.createElement('i');
      e.className = 'shape';
      const s = 24 + Math.random() * 70;
      e.style.cssText = `--s:${s}px;--c:${cols[i % cols.length]};--r:${radii[i % radii.length]};left:${Math.random() * 100}%;top:${Math.random() * 100}%;--x:${(Math.random() - 0.5) * 160}px;--y:${(Math.random() - 0.5) * 200}px;--d:${9 + Math.random() * 10}s;animation-delay:-${Math.random() * 12}s`;
      sky.appendChild(e);
    }
  }

  // dil
  function setLang(l) {
    document.documentElement.lang = l;
    document.querySelectorAll('[data-' + l + ']').forEach((e) => {
      const v = e.getAttribute('data-' + l);
      if (e.hasAttribute('data-html')) e.innerHTML = v;
      else e.textContent = v;
    });
    document.querySelectorAll('.lang button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.l === l));
    document.querySelectorAll('[data-src-en]').forEach((img) => (img.src = img.getAttribute('data-src-' + l)));
    try { localStorage.setItem('gg-lang', l); } catch (e) {}
  }
  document.querySelectorAll('.lang button').forEach((b) => (b.onclick = () => setLang(b.dataset.l)));
  let saved = null;
  try { saved = localStorage.getItem('gg-lang'); } catch (e) {}
  setLang(saved || ((navigator.language || '').startsWith('tr') ? 'tr' : 'en'));

  // kaydırınca belirme
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { threshold: 0.12 });
  document.querySelectorAll('.rv').forEach((el) => io.observe(el));

  // üst bar
  const hdr = document.querySelector('header');
  addEventListener('scroll', () => hdr && hdr.classList.toggle('scrolled', scrollY > 10), { passive: true });
})();
