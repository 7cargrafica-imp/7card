/* ============================================================
   7CARD Imprenta — Animación de copos de nieve navideños
   ============================================================ */
(() => {
  'use strict';
  const canvas = document.getElementById('snowCanvas');
  if (!canvas || !canvas.getContext) return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const ctx = canvas.getContext('2d');
  let w = 0, h = 0, flakes = [], raf = 0, last = 0;

  const rand = (min, max) => min + Math.random() * (max - min);

  function makeFlake(randomY) {
    const isCrystal = Math.random() < 0.28;
    return {
      x: rand(0, w),
      y: randomY ? rand(0, h) : rand(-40, -5),
      r: isCrystal ? rand(4.5, 7.5) : rand(1.6, 4.2),
      vy: rand(24, 58),
      vx: rand(-12, 14),
      swayAmp: rand(8, 22),
      swayFreq: rand(0.6, 1.5),
      phase: rand(0, Math.PI * 2),
      rot: rand(0, Math.PI * 2),
      vrot: rand(-0.6, 0.6),
      alpha: isCrystal ? rand(0.45, 0.78) : rand(0.35, 0.8),
      crystal: isCrystal
    };
  }

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const targetCount = w < 640 ? 42 : 76;
    while (flakes.length < targetCount) flakes.push(makeFlake(true));
    if (flakes.length > targetCount) flakes.length = targetCount;
  }

  function drawCrystal(x, y, r, rot, alpha) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.strokeStyle = `rgba(255,255,255,${alpha})`;
    ctx.lineWidth = 1.25;
    ctx.lineCap = 'round';
    for (let i = 0; i < 3; i++) {
      ctx.rotate(Math.PI / 3);
      ctx.beginPath();
      ctx.moveTo(-r, 0);
      ctx.lineTo(r, 0);
      ctx.stroke();
    }
    ctx.restore();
  }

  function step(ts) {
    if (!last) last = ts;
    const dt = Math.min((ts - last) / 1000, 0.05);
    last = ts;
    const t = ts / 1000;

    ctx.clearRect(0, 0, w, h);

    for (let i = 0; i < flakes.length; i++) {
      const f = flakes[i];
      f.y += f.vy * dt;
      f.x += (f.vx + Math.sin(t * f.swayFreq + f.phase) * f.swayAmp) * dt;
      f.rot += f.vrot * dt;

      if (f.y > h + 16) {
        flakes[i] = makeFlake(false);
        continue;
      }
      if (f.x < -20) f.x = w + 16;
      else if (f.x > w + 20) f.x = -16;

      if (f.crystal) {
        drawCrystal(f.x, f.y, f.r, f.rot, f.alpha);
      } else {
        ctx.fillStyle = `rgba(255,255,255,${f.alpha})`;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    raf = requestAnimationFrame(step);
  }

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      cancelAnimationFrame(raf);
      raf = 0;
    } else if (!raf) {
      last = 0;
      raf = requestAnimationFrame(step);
    }
  });

  window.addEventListener('resize', resize, { passive: true });
  resize();
  raf = requestAnimationFrame(step);
})();
