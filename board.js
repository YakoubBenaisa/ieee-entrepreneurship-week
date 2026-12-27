/* The circuit board: traces fan out from a chip, 45 degree bends, vias and small parts.
   Board(el) gives {resize, build, place, tick}; the hub is the middle of the chip. */
window.Board = el => {
  const [c1, c2, c3] = el.querySelectorAll('canvas'), g = [c1, c2, c3].map(c => c.getContext('2d'));
  let W = 0, H = 0, D = 1, U = 1, hub = { x: 0, y: 0 }, traces = [], pulses = [], done = false;
  const phone = () => innerWidth < 801, art = document.getElementById('art');
  const LOOK = { dark: { line: '#5a2068', hot: '#a324c3', bg: '#080414', edge: '#782483', glow: '#e9772255', core: '#ffc62d' }, light: { line: '#d3b9db', hot: '#a324c3', bg: '#ffffff', edge: '#782483', glow: '#ffc62d88', core: '#e97722' } };
  const look = () => LOOK[document.documentElement.dataset.theme] || LOOK.dark;
  // same board every time
  let seed = 11; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const chip = () => 92 * U;

  function route() {
    seed = 11; traces = [];
    const n = 11, gap = 15.5 * U, far = Math.hypot(W, H);
    for (let side = 0; side < 4; side++) for (let i = 0; i < n; i++) {
      const k = i - (n - 1) / 2, o = k * gap, fan = o * (side % 2 ? 4.6 : 3.7) + (rnd() - .5) * 8 * U;
      const lead = chip() + 16 * U + (n / 2 - Math.abs(k)) * 13 * U, dg = Math.abs(fan - o);
      const p = [[chip(), o], [lead, o], [lead + dg, fan]];
      let x = lead + dg, y = fan; const ends = rnd() < .34, stop = ends ? x + (120 + rnd() * 420) * U : far;
      const part = rnd() < .3 ? x + (40 + rnd() * 60) * U : 0;
      x += (150 + rnd() * 90) * U + Math.abs(k) * 12 * U;
      if (x < stop) { const j = Math.sign(k || 1) * 34 * U; p.push([x, y], [x + 34 * U, y + j]); y += j; }
      p.push([Math.max(stop, x + 60 * U), y]);
      const turn = ([a, b]) => side === 0 ? [a, b] : side === 1 ? [-b, a] : side === 2 ? [-a, -b] : [b, -a];
      const q = p.map(turn); let len = 0; for (let m = 1; m < q.length; m++) len += Math.hypot(q[m][0] - q[m - 1][0], q[m][1] - q[m - 1][1]);
      traces.push({ q, len, via: ends, part: part && [turn([part, fan]), side % 2], thick: rnd() < .2, delay: rnd() * .3, hot: rnd() < .3 });
    }
  }
  const line = (c, t) => { c.beginPath(); t.q.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); };
  const begin = c => { c.setTransform(D, 0, 0, D, 0, 0); c.clearRect(0, 0, W, H); c.translate(hub.x, hub.y); c.lineJoin = 'round'; };

  // p from 0 to 1: the traces run in from the edges to the chip
  function paint(c, p, lit) {
    const k = look(); begin(c);
    for (const t of traces) {
      const f = Math.max(0, Math.min(1, (p - t.delay) / .7)); if (!f) continue;
      c.setLineDash(f < 1 ? [t.len * f, t.len * 2] : []); c.lineDashOffset = f < 1 ? -t.len * (1 - f) : 0;
      line(c, t); c.lineWidth = (t.thick ? 4.2 : 2) * U; c.strokeStyle = lit ? '#e97722' : t.hot ? k.hot : k.line; c.stroke(); c.setLineDash([]);
      if (t.via) { const [x, y] = t.q.at(-1); c.beginPath(); c.arc(x, y, 7 * U, 0, 7); c.fillStyle = k.bg; c.fill(); c.lineWidth = 3 * U; c.strokeStyle = lit ? '#ffc62d' : '#a324c3'; c.stroke(); }
      if (t.part && f === 1) { const [[x, y], v] = t.part; c.save(); c.translate(x, y); if (v) c.rotate(Math.PI / 2); c.fillStyle = k.bg; c.fillRect(-15 * U, -7 * U, 30 * U, 14 * U); c.fillStyle = lit ? '#ffc62d' : '#782483'; c.fillRect(-15 * U, -6 * U, 8 * U, 12 * U); c.fillRect(7 * U, -6 * U, 8 * U, 12 * U); c.strokeStyle = c.fillStyle; c.lineWidth = 1.5 * U; c.strokeRect(-7 * U, -6 * U, 14 * U, 12 * U); c.restore(); }
    }
    if (p > .55) socket(c, Math.min(1, (p - .55) / .35), lit);
  }
  function socket(c, a, lit) {
    const s = chip(), n = 11, gap = 15.5 * U; c.globalAlpha = a; c.fillStyle = lit ? '#ffc62d' : '#e97722';
    for (let r = 0; r < 4; r++) { c.save(); c.rotate(r * Math.PI / 2); for (let i = 0; i < n; i++) c.fillRect(s, (i - (n - 1) / 2) * gap - 3.5 * U, 13 * U, 7 * U); c.restore(); }
    c.beginPath(); c.roundRect(-s, -s, 2 * s, 2 * s, 14 * U); c.fillStyle = '#160a26'; c.fill(); c.lineWidth = 3 * U; c.strokeStyle = lit ? '#ffc62d' : '#782483'; c.stroke();
    c.beginPath(); c.arc(0, 0, s * .62, 0, 7); c.lineWidth = 2 * U; c.stroke(); c.beginPath(); c.arc(-s * .8, -s * .8, 5 * U, 0, 7); c.fillStyle = '#ffc62d'; c.fill(); c.globalAlpha = 1;
  }
  function size(x, y) {
    W = el.clientWidth; H = el.clientHeight; D = Math.min(devicePixelRatio || 1, phone() ? 2 : 1.5); U = phone() ? Math.max(.4, Math.min(.62, art.offsetHeight / 480)) : Math.max(.8, Math.min(1.25, W / 1440)); hub = { x, y };
    for (const c of [c1, c2, c3]) { c.width = W * D; c.height = H * D; c.style.width = W + 'px'; c.style.height = H + 'px'; }
    route();
  }
  // current of light; "inward" while the page starts, outward afterwards
  const shoot = (inward, t = traces[Math.floor(Math.random() * traces.length)]) => pulses.push({ t, at: 0, v: (620 + Math.random() * 380) * U, inward });
  return {
    get unit() { return U; }, get chip() { return chip(); },
    resize(x, y, p = 1) { size(x, y); paint(g[0], p); if (p === 1) { done = true; if (!phone()) paint(g[1], 1, true); } },
    move(x, y, p) { hub = { x, y }; paint(g[0], p); },
    finish() { done = true; paint(g[0], 1); if (!phone()) paint(g[1], 1, true); },
    burst(inward) { traces.forEach((t, i) => i % 2 || shoot(inward, t)); },
    tick(dt) {
      if (done && pulses.length < (phone() ? 4 : 9) && Math.random() < dt * 5) shoot(Math.random() < .5);
      const c = g[2], k = look(); begin(c); c.lineCap = 'round';
      pulses = pulses.filter(p => { const L = p.t.len, s = 74 * U; p.at += p.v * dt; if (p.at > L + s) return false;
        const pos = p.inward ? L - p.at : p.at - s; line(c, p.t); c.setLineDash([s, L * 3]); c.lineDashOffset = -pos;
        c.strokeStyle = k.glow; c.lineWidth = 9 * U; c.stroke(); c.strokeStyle = k.core; c.lineWidth = 2.6 * U; c.stroke(); c.setLineDash([]); return true; });
    },
  };
};
