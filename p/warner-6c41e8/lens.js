(() => {
  const ZOOM = 3;
  const JOBS = {
    manifold: { alt: 'Three irrigation valves on a grey manifold, set over gravel in an open trench' },
    backflow: {
      alt: 'Brass backflow preventer with blue shutoff handles, joined to white pipe above river rock',
      stops: [
        [.855, .171, 'Brass backflow preventer', ''],
        [.57, .218, 'Two shutoffs you can reach', ''],
        [.497, .414, 'Hose tap off the same line', '']
      ]
    }
  };

  const root = document.querySelector('[data-inspect]');
  if (!root) return;
  const $ = s => root.querySelector(s);
  const stage = $('[data-stage]'), photo = $('[data-photo]'), lens = $('[data-lens]'),
        big = $('[data-lens-img]'), live = $('[data-live]');
  const stops = [...root.querySelectorAll('[data-stops] button')];
  const jobs = [...root.querySelectorAll('[data-jobs] button')];
  const still = matchMedia('(prefers-reduced-motion: reduce)');

  JOBS.manifold.stops = stops.map(b =>
    [+b.dataset.x, +b.dataset.y, b.children[0].textContent, '']);

  let W = 0, H = 0, R = 0, near = false, job = 'manifold', raf = 0, last = 0, drag = null, swap = 0;
  // positions are fractions of the photo, so a resize never moves the lens off its subject
  const pos = { x: .5, y: .5 }, vel = { x: 0, y: 0 }, goal = { x: .5, y: .5 };
  let stiff = 130, damp = 21, lift = 1, liftGoal = 1;

  const clamp = (v, r) => Math.min(1 - r, Math.max(r, v));
  const aim = (x, y, k, c) => {
    goal.x = clamp(x, R / ZOOM / W); goal.y = clamp(y, R / ZOOM / H);
    stiff = k; damp = c;
    if (still.matches) { pos.x = goal.x; pos.y = goal.y; vel.x = vel.y = 0; draw(); }
    else wake();
  };

  function draw() {
    lens.style.transform = `translate3d(${pos.x * W}px,${pos.y * H}px,0) scale(${lift})`;
    big.style.transform = `translate3d(${R - pos.x * W * ZOOM}px,${R - pos.y * H * ZOOM}px,0)`;
  }
  function wake() { if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick); } }
  function tick(now) {
    let left = Math.min(.05, (now - last) / 1000); last = now;
    while (left > 0) {
      const dt = Math.min(left, 1 / 240); left -= dt;
      for (const a of ['x', 'y']) {
        vel[a] += ((goal[a] - pos[a]) * stiff - vel[a] * damp) * dt;
        pos[a] += vel[a] * dt;
      }
      lift += (liftGoal - lift) * (1 - Math.exp(-18 * dt));
    }
    const rest = Math.hypot(goal.x - pos.x, goal.y - pos.y) < 2e-4 &&
                 Math.hypot(vel.x, vel.y) < 2e-3 && Math.abs(lift - liftGoal) < 1e-3;
    if (rest) { pos.x = goal.x; pos.y = goal.y; vel.x = vel.y = 0; lift = liftGoal; }
    draw();
    raf = rest ? 0 : requestAnimationFrame(tick);
  }

  function measure() {
    W = stage.clientWidth; H = stage.clientHeight; R = lens.offsetWidth / 2;
    big.style.width = W * ZOOM + 'px'; big.style.height = H * ZOOM + 'px';
    draw();
  }

  const mark = i => stops.forEach((b, n) => n === i ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current'));
  function visit(i, say) {
    const [x, y, title] = JOBS[job].stops[i];
    mark(i); aim(x, y, 130, 21);
    if (say) live.textContent = title;
  }

  async function sharpen() {
    const name = job, hi = new Image();
    hi.src = `img/${name}-lens.webp`;
    try { await hi.decode(); } catch { return; }
    if (name === job) big.src = hi.src;
  }

  async function show(name) {
    if (name === job && !swap) return;
    const turn = ++swap;
    const next = new Image(); next.src = `img/${name}.webp`;
    try { await next.decode(); } catch { return; }
    if (turn !== swap) return;
    swap = 0; job = name;
    photo.src = big.src = next.src; if (!still.matches) photo.animate([{ opacity: .25 }, { opacity: 1 }], { duration: 180, easing: 'cubic-bezier(.23,1,.32,1)' }); photo.alt = JOBS[name].alt;
    stops.forEach((b, i) => {
      b.children[0].textContent = JOBS[name].stops[i][2];
    });
    jobs.forEach(b => b.setAttribute('aria-pressed', b.dataset.job === name));
    visit(0); live.textContent = JOBS[name].alt;
    if (near) sharpen();
  }

  const at = e => { const r = stage.getBoundingClientRect(); return [(e.clientX - r.left) / W, (e.clientY - r.top) / H]; };

  stage.addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse' || drag) return;
    mark(-1); aim(...at(e), 700, 50);
  });
  // tap anywhere on the photo and the lens comes to you; the page still scrolls normally
  photo.addEventListener('click', e => { mark(-1); aim(...at(e), 220, 27); });

  lens.addEventListener('pointerdown', e => {
    if (e.pointerType === 'mouse') return;
    const [x, y] = at(e);
    drag = { id: e.pointerId, dx: pos.x - x, dy: pos.y - y, sx: e.clientX, sy: e.clientY, up: false };
    lens.setPointerCapture(e.pointerId);
    liftGoal = still.matches ? 1 : 1.05; mark(-1); wake();
  });
  lens.addEventListener('pointermove', e => {
    if (!drag || e.pointerId !== drag.id) return;
    if (!drag.up) {
      if (Math.hypot(e.clientX - drag.sx, e.clientY - drag.sy) < 4) return;
      drag.up = true;
      if (e.pointerType === 'touch') drag.dy = Math.min(drag.dy, -R * .8 / H); // keep the glass above the finger
    }
    const [x, y] = at(e);
    aim(x + drag.dx, y + drag.dy, 900, 56);
  });
  const drop = e => {
    if (!drag || e.pointerId !== drag.id) return;
    drag = null; liftGoal = 1;
    aim(goal.x + vel.x * .12, goal.y + vel.y * .12, 160, 22);
  };
  lens.addEventListener('touchmove', e => { if (e.cancelable) e.preventDefault(); }, { passive: false });
  lens.addEventListener('pointerup', drop);
  lens.addEventListener('pointercancel', drop);

  lens.addEventListener('keydown', e => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const step = (e.shiftKey ? 90 : 24) / W, up = step * W / H;
    const d = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -up], ArrowDown: [0, up] }[e.key];
    if (d) { e.preventDefault(); mark(-1); aim(goal.x + d[0], goal.y + d[1], 260, 30); }
    else if (stops[e.key - 1]) { e.preventDefault(); visit(e.key - 1, true); }
  });

  stops.forEach((b, i) => b.addEventListener('click', () => visit(i, true)));
  jobs.forEach(b => b.addEventListener('click', () => show(b.dataset.job)));

  big.src = photo.currentSrc || photo.src;
  lens.hidden = false;
  root.classList.add('is-live');
  measure();
  [pos.x, pos.y] = JOBS.manifold.stops[0]; goal.x = pos.x; goal.y = pos.y; mark(0); draw();
  new ResizeObserver(measure).observe(stage);
  new IntersectionObserver((en, io) => {
    if (en.some(x => x.isIntersecting)) { io.disconnect(); near = true; sharpen(); }
  }, { rootMargin: '400px' }).observe(stage);
})();
