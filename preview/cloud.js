(function () {
  const root = document.documentElement;
  const save = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Layout switcher
  const lBtns = document.querySelectorAll('[data-set-layout]');
  function setLayout(n) {
    root.dataset.layout = n;
    lBtns.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.setLayout === n)));
    save('cloud-layout', n);
  }
  lBtns.forEach(b => b.addEventListener('click', () => setLayout(b.dataset.setLayout)));
  const q = new URLSearchParams(location.search).get('layout');
  setLayout(['float', 'horizon', 'board'].includes(q) ? q : (root.dataset.layout || 'float'));

  // Day / night
  const tBtn = document.querySelector('[data-toggle-theme]');
  const isDark = () => (root.dataset.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')) === 'dark';
  const syncIcon = () => { tBtn.textContent = isDark() ? '☀' : '☾'; };
  tBtn.addEventListener('click', () => { const n = isDark() ? 'light' : 'dark'; root.dataset.theme = n; save('cloud-theme', n); syncIcon(); });
  syncIcon();

  // Checkout demo
  const steps = [
    ['POST /api/cart {"sku":"SKY-01","qty":1}', '201 Created. Cart row saved in MariaDB.'],
    ['POST /api/pay  Authorization: Bearer <JWT>', 'Gateway approves. Payment status: paid.'],
    ['GET /api/orders/1042', '200 OK. Order 1042 saved, stock reduced by 1.'],
  ];
  const sBtns = [...document.querySelectorAll('[data-step]')];
  const req = document.getElementById('req'), res = document.getElementById('res');
  const kumo = document.getElementById('kumo');
  let timer;
  function go(i, focus) {
    sBtns.forEach((b, j) => b.setAttribute('aria-pressed', String(i === j)));
    if (focus) sBtns[i].focus();
    const [rq, rs] = steps[i];
    res.textContent = rs;
    kumo.classList.toggle('happy', i === 2);
    clearInterval(timer);
    if (reduce) { req.textContent = rq; return; }
    let k = 0; const per = Math.max(1, Math.ceil(rq.length / 20)); // ~20 ticks × 25ms = 500ms
    req.textContent = '';
    timer = setInterval(() => { k += per; req.textContent = rq.slice(0, k); if (k >= rq.length) clearInterval(timer); }, 25);
  }
  sBtns.forEach((b, i) => {
    b.addEventListener('click', () => go(i));
    b.addEventListener('keydown', e => {
      if (e.key === 'ArrowRight') { e.preventDefault(); go((i + 1) % 3, true); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); go((i + 2) % 3, true); }
    });
  });

  // Kumo's eyes follow the pointer a little
  if (!reduce && matchMedia('(pointer: fine)').matches) {
    const eyes = kumo.querySelector('.kumo-eyes');
    addEventListener('pointermove', e => {
      const r = kumo.getBoundingClientRect();
      const dx = Math.max(-1, Math.min(1, (e.clientX - (r.left + r.width / 2)) / 300));
      const dy = Math.max(-1, Math.min(1, (e.clientY - (r.top + r.height / 2)) / 300));
      eyes.style.transform = `translate(${dx * 3}px, ${dy * 2}px)`;
    });
  }
})();
