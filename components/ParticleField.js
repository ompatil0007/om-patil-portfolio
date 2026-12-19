'use client';
import { useEffect, useRef } from 'react';

// Antigravity-inspired particle field: giant sparse sphere of glowing dashes behind the
// headline, slow auto-rotation, cursor-biased tilt, local cursor shimmer, and scroll
// morphs sphere -> orbit rings -> dot grid -> wave -> starfield. Canvas 2D with manual
// 3D projection (one canvas, no WebGL dependency, pauses when hidden).
const SPECTRUM = [
  [59, 91, 255], [139, 92, 246], [232, 67, 147], [234, 67, 53], [242, 153, 0], [251, 188, 4],
];
function spectrumColor(t, alpha) {
  const x = ((t % 1) + 1) % 1 * (SPECTRUM.length - 1);
  const i = Math.floor(x), f = x - i;
  const a = SPECTRUM[i], b = SPECTRUM[Math.min(i + 1, SPECTRUM.length - 1)];
  const r = Math.round(a[0] + (b[0] - a[0]) * f);
  const g = Math.round(a[1] + (b[1] - a[1]) * f);
  const bl = Math.round(a[2] + (b[2] - a[2]) * f);
  return `rgba(${r},${g},${bl},${alpha})`;
}

export default function ParticleField() {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext('2d');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let W = 0, H = 0, raf = 0, running = true;
    const mouse = { x: 0, y: 0, px: -9999, py: -9999 };
    let tiltX = 0, tiltY = 0, rot = 0, smoothProgress = 0, smoothPx = -9999, smoothPy = -9999;

    const count = window.innerWidth < 640 ? 300 : window.innerWidth < 1024 ? 550 : 950;
    const P = [];
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < count; i++) {
      const y = 1 - (i / (count - 1)) * 2;
      const r = Math.sqrt(Math.max(0, 1 - y * y));
      const th = golden * i;
      const sphere = [Math.cos(th) * r, y, Math.sin(th) * r];
      // orbit rings: 3 tilted rings
      const ring = i % 3, a = (i / count) * Math.PI * 2 * 3 + ring;
      const ringR = 0.55 + ring * 0.28;
      const rings = [Math.cos(a) * ringR, Math.sin(a) * ringR * 0.38 + (ring - 1) * 0.22, Math.sin(a) * ringR * 0.55];
      // dot grid
      const cols = Math.ceil(Math.sqrt(count * 1.8));
      const gx = (i % cols) / cols * 2.4 - 1.2, gy = Math.floor(i / cols) / (count / cols) * 1.5 - 0.75;
      const grid = [gx, gy, 0];
      // wave field
      const wave = [gx, Math.sin(gx * 2.4 + gy * 3.1) * 0.22 + gy * 0.55, Math.cos(gx * 1.8) * 0.3];
      // starfield scatter
      const star = [(Math.random() * 2 - 1) * 1.5, (Math.random() * 2 - 1) * 0.95, (Math.random() * 2 - 1) * 0.8];
      P.push({ states: [sphere, rings, grid, wave, star], hue: (Math.atan2(sphere[2], sphere[0]) / (Math.PI * 2)) + 0.5, seed: Math.random() });
    }

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      W = window.innerWidth; H = window.innerHeight;
      canvas.width = W * dpr; canvas.height = H * dpr;
      canvas.style.width = W + 'px'; canvas.style.height = H + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener('resize', resize);
    const onMouse = (e) => {
      mouse.x = (e.clientX / W) * 2 - 1; mouse.y = (e.clientY / H) * 2 - 1;
      mouse.px = e.clientX; mouse.py = e.clientY;
    };
    window.addEventListener('pointermove', onMouse, { passive: true });
    const onVis = () => { running = !document.hidden; if (running && !reduced) loop(); };
    document.addEventListener('visibilitychange', onVis);

    function frame() {
      const dark = document.documentElement.dataset.theme === 'dark';
      ctx.clearRect(0, 0, W, H);
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - H);
      const targetProgress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      smoothProgress += (targetProgress - smoothProgress) * 0.045; // buffered morph
      const progress = smoothProgress;
      if (smoothPx < -9000) { smoothPx = mouse.px; smoothPy = mouse.py; }
      smoothPx += (mouse.px - smoothPx) * 0.16;
      smoothPy += (mouse.py - smoothPy) * 0.16;
      // morph across 5 states by scroll progress (home) — gentle on short pages
      const seg = progress * 4;
      const s0 = Math.min(3, Math.floor(seg)), s1 = s0 + 1, mix = seg - s0;
      const ease = mix * mix * (3 - 2 * mix);
      rot += reduced ? 0 : 0.0016;
      tiltY += ((mouse.x * 0.38) - tiltY) * 0.028;
      tiltX += ((mouse.y * 0.22) - tiltX) * 0.028;
      const yaw = rot + tiltY, pitch = 0.32 + tiltX;
      const cy = Math.cos(yaw), sy = Math.sin(yaw), cx = Math.cos(pitch), sx = Math.sin(pitch);
      const R = Math.min(W, H) * (W < 640 ? 0.52 : 0.62);
      const cxp = W / 2, cyp = H * 0.44;
      const drawn = [];
      for (const p of P) {
        const A = p.states[s0], B = p.states[s1];
        let x = A[0] + (B[0] - A[0]) * ease;
        let y = A[1] + (B[1] - A[1]) * ease;
        let z = A[2] + (B[2] - A[2]) * ease;
        // rotate yaw then pitch
        let x1 = x * cy + z * sy, z1 = -x * sy + z * cy;
        let y1 = y * cx - z1 * sx, z2 = y * sx + z1 * cx;
        const scale = 1 / (1.9 - z2 * 0.55);
        let px = cxp + x1 * R * scale * 1.55;
        let py = cyp + y1 * R * scale * 1.55;
        // local cursor shimmer: brighten + gently part
        const dx = px - smoothPx, dy = py - smoothPy;
        const dist = Math.hypot(dx, dy);
        let boost = 0;
        if (dist < 150 && dist > 0.01) {
          boost = 1 - dist / 150;
          px += (dx / dist) * boost * 14; py += (dy / dist) * boost * 14;
        }
        drawn.push({ px, py, z: z2, hue: p.hue, seed: p.seed, boost, ang: Math.atan2(y1, x1) + Math.PI / 2 });
      }
      drawn.sort((a, b) => a.z - b.z);
      ctx.lineCap = 'round';
      for (const d of drawn) {
        const front = (d.z + 1) / 2; // 0 back, 1 front
        const len = (2 + front * 7) * (0.7 + d.seed * 0.6) * (1 + d.boost * 0.7);
        const alpha = (0.10 + front * 0.75) * (dark ? 1 : 0.92) + d.boost * 0.25;
        ctx.strokeStyle = spectrumColor(d.hue + rot * 0.02, Math.min(1, alpha));
        ctx.lineWidth = 1 + front * 1.8 + d.boost * 1.2;
        if (dark) { ctx.shadowColor = spectrumColor(d.hue, 0.9); ctx.shadowBlur = 6 + front * 10 + d.boost * 14; }
        else ctx.shadowBlur = 0;
        const hx = Math.cos(d.ang) * len / 2, hy = Math.sin(d.ang) * len / 2;
        ctx.beginPath(); ctx.moveTo(d.px - hx, d.py - hy); ctx.lineTo(d.px + hx, d.py + hy); ctx.stroke();
      }
      ctx.shadowBlur = 0;
    }
    function loop() { if (!running) return; frame(); raf = requestAnimationFrame(loop); }
    if (reduced) frame(); else loop();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMouse);
      document.removeEventListener('visibilitychange', onVis);
    };
  }, []);
  return <canvas ref={ref} className="particle-field" aria-hidden="true" />;
}
