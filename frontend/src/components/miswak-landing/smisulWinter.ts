/**
 * Quiet snowfall + a light frost tint along the viewport edges, drawn to a
 * single canvas. Ported 1:1 (same math, same tuning constants) from the
 * approved winter-effect.mjs reference — this file only adds minimal TS
 * typing around that same logic, nothing behavioral changed. `stage` is the
 * fixed, full-viewport host SmisulWinterEffect.tsx portals to <body>; `action`
 * is the optional demo play/pause button (unused on the live site, where
 * snowfall just runs — pass undefined).
 *
 * The frost tint is pre-rendered once per resize onto its own offscreen
 * canvas (`ice`) and blitted back in every frame instead of redrawn each
 * frame, since it never changes between resizes — only the snowflakes
 * animate. Motionless and reduced to the frost-only frame (no flakes) under
 * prefers-reduced-motion, and paused while the tab is hidden.
 */
export function mountSmisulWinter(stage: HTMLElement, action?: HTMLElement | null): () => void {
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d') as CanvasRenderingContext2D;
  canvas.className = 'smisul-winter-overlay';
  canvas.setAttribute('aria-hidden', 'true');
  stage.append(canvas);

  const ice = document.createElement('canvas');
  const iceCtx = ice.getContext('2d') as CanvasRenderingContext2D;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');

  interface Flake {
    x: number;
    y: number;
    r: number;
    v: number;
    p: number;
  }

  let w = 0;
  let h = 0;
  let flakes: Flake[] = [];
  let paused = reduced.matches;
  let last = 0;
  let frame = 0;

  function crystal(context: CanvasRenderingContext2D, x: number, y: number, r: number, angle: number, alpha: number) {
    context.save();
    context.translate(x, y);
    context.rotate(angle);
    context.strokeStyle = 'rgba(250,253,255,' + alpha + ')';
    context.lineWidth = Math.max(0.65, r * 0.065);
    context.beginPath();
    for (let i = 0; i < 6; i++) {
      context.moveTo(0, 0);
      context.lineTo(0, -r);
      for (const t of [0.45, 0.7]) {
        context.moveTo(-r * 0.21, -r * (t + 0.2));
        context.lineTo(0, -r * t);
        context.lineTo(r * 0.21, -r * (t + 0.2));
      }
      context.rotate(Math.PI / 3);
    }
    context.stroke();
    context.restore();
  }

  function snowfall() {
    const count = Math.min(75, Math.max(25, Math.round(w / 19)));
    flakes = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 1 + Math.random() * 4.6,
      v: 18 + Math.random() * 40,
      p: Math.random() * 6.28,
    }));
  }

  function frost(context: CanvasRenderingContext2D) {
    context.clearRect(0, 0, w, h);
    const edge = Math.min(49, w * 0.091);
    for (const side of [0, 1, 2, 3]) {
      const vertical = side % 2 === 1;
      const far = side >= 2;
      const span = vertical ? h : w;
      const cross = vertical ? w : h;
      const gradient = vertical
        ? context.createLinearGradient(far ? w : 0, 0, far ? w - edge : edge, 0)
        : context.createLinearGradient(0, far ? h : 0, 0, far ? h - edge : edge);
      gradient.addColorStop(0, 'rgba(221,239,250,.38)');
      gradient.addColorStop(0.35, 'rgba(230,245,255,.17)');
      gradient.addColorStop(1, 'rgba(230,245,255,0)');
      context.fillStyle = gradient;
      if (vertical) {
        context.fillRect(far ? w - edge : 0, 0, edge, h);
      } else {
        context.fillRect(0, far ? h - edge : 0, w, edge);
      }
      for (let i = 0; i < span / 8.5; i++) {
        const a = Math.random() * span;
        const b = Math.pow(Math.random(), 2) * edge;
        const c = far ? cross - b : b;
        crystal(context, vertical ? c : a, vertical ? a : c, 2 + Math.random() * 8, Math.random() * 7, 0.17 + 0.37 * (1 - b / edge));
      }
    }
  }

  function paint(dt: number) {
    ctx.clearRect(0, 0, w, h);
    ctx.drawImage(ice, 0, 0, w, h);
    for (const f of flakes) {
      f.y += f.v * dt;
      f.x += Math.sin(f.p + f.y * 0.016) * 12 * dt;
      if (f.y > h + 8) {
        f.y = -8;
        f.x = Math.random() * w;
      }
      const alpha = 0.35 + f.r * 0.07;
      ctx.shadowColor = '#395667';
      ctx.shadowBlur = 2;
      if (f.r > 3) {
        crystal(ctx, f.x, f.y, f.r, f.p + f.y * 0.005, alpha);
      } else {
        ctx.fillStyle = 'rgba(252,253,255,' + alpha + ')';
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r * 0.55, 0, 2 * Math.PI);
        ctx.fill();
      }
      ctx.shadowBlur = 0;
    }
  }

  function resize() {
    const box = stage.getBoundingClientRect();
    w = box.width;
    h = box.height;
    if (w < 1 || h < 1) {
      return;
    }
    const d = Math.min(devicePixelRatio || 1, 2);
    canvas.width = ice.width = Math.round(w * d);
    canvas.height = ice.height = Math.round(h * d);
    for (const context of [ctx, iceCtx]) {
      context.setTransform(canvas.width / w, 0, 0, canvas.height / h, 0, 0);
    }
    snowfall();
    frost(iceCtx);
    paint(0);
  }

  function tick(t: number) {
    const dt = last ? Math.min(0.04, (t - last) / 1000) : 0;
    last = t;
    if (w > 0 && h > 0) {
      paint(dt);
    }
    frame = requestAnimationFrame(tick);
  }

  function update() {
    cancelAnimationFrame(frame);
    last = 0;
    if (action) {
      action.textContent = paused ? 'Пусни снега' : 'Спри снега';
    }
    if (!paused && !document.hidden) {
      frame = requestAnimationFrame(tick);
    }
  }

  function toggle() {
    paused = !paused;
    update();
  }

  function motionChange() {
    paused = reduced.matches;
    update();
  }

  const observer = new ResizeObserver(resize);
  observer.observe(stage);
  action?.addEventListener('click', toggle);
  reduced.addEventListener('change', motionChange);
  document.addEventListener('visibilitychange', update);
  resize();
  update();

  return () => {
    cancelAnimationFrame(frame);
    observer.disconnect();
    canvas.remove();
    action?.removeEventListener('click', toggle);
    reduced.removeEventListener('change', motionChange);
    document.removeEventListener('visibilitychange', update);
  };
}
