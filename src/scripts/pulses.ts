/* =====================================================================
   Fondo vivo: pulsos de luz que viajan por la retícula de 72 px
   (la misma de .bg-grid), como datos recorriendo un sistema.
   Cubre toda la pantalla y se apaga suave solo en los bordes.
   Canvas 2D fijo, ~30 fps, se pausa cuando la pestaña no está visible.
   ===================================================================== */

const CELL = 72;

interface Pulse {
  horizontal: boolean;
  line: number; // índice de la línea de la retícula
  pos: number; // posición a lo largo de la línea (px)
  speed: number; // px por segundo
  len: number; // largo de la estela
  dir: 1 | -1;
}

export function mountPulses(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let w = 0;
  let h = 0;
  let dpr = 1;
  const resize = () => {
    dpr = Math.min(window.devicePixelRatio, 1.5);
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  resize();
  window.addEventListener("resize", resize);

  const spawn = (): Pulse => {
    const horizontal = Math.random() < 0.5;
    const lines = Math.floor((horizontal ? h : w) / CELL);
    const dir = Math.random() < 0.5 ? 1 : -1;
    const extent = horizontal ? w : h;
    return {
      horizontal,
      line: 1 + Math.floor(Math.random() * Math.max(1, lines - 1)),
      pos: dir === 1 ? -200 : extent + 200,
      speed: 140 + Math.random() * 260,
      len: 90 + Math.random() * 160,
      dir,
    };
  };

  const pulses: Pulse[] = Array.from({ length: w < 768 ? 6 : 13 }, () => {
    const p = spawn();
    p.pos = Math.random() * (p.horizontal ? w : h);
    return p;
  });

  let last = performance.now();
  let acc = 0;
  let running = true;

  const frame = (now: number) => {
    if (!running) return;
    requestAnimationFrame(frame);
    const dt = Math.min((now - last) / 1000, 0.1);
    last = now;
    acc += dt;
    if (acc < 1 / 30) return;
    const step = acc;
    acc = 0;

    ctx.clearRect(0, 0, w, h);
    ctx.lineWidth = 1;
    for (let i = 0; i < pulses.length; i++) {
      const p = pulses[i];
      p.pos += p.speed * step * p.dir;
      const extent = p.horizontal ? w : h;
      if (p.pos < -300 || p.pos > extent + 300) {
        pulses[i] = spawn();
        continue;
      }
      const head = p.pos;
      const tail = p.pos - p.len * p.dir;
      const fixed = p.line * CELL;
      // Viñeta elíptica, la misma máscara que .bg-grid: fuerte al centro, suave en los bordes.
      const hx = p.horizontal ? head : fixed;
      const hy = p.horizontal ? fixed : head;
      const dx = (hx - w / 2) / (w * 0.85);
      const dy = (hy - h / 2) / (h * 0.8);
      const r = Math.sqrt(dx * dx + dy * dy) * 2;
      const fade = r < 0.55 ? 1 : Math.max(0, 1 - (r - 0.55) / 0.45);
      const gradient = p.horizontal
        ? ctx.createLinearGradient(tail, fixed, head, fixed)
        : ctx.createLinearGradient(fixed, tail, fixed, head);
      gradient.addColorStop(0, "rgba(200,169,107,0)");
      gradient.addColorStop(1, `rgba(200,169,107,${0.55 * fade})`);
      ctx.strokeStyle = gradient;
      ctx.beginPath();
      if (p.horizontal) {
        ctx.moveTo(tail, fixed + 0.5);
        ctx.lineTo(head, fixed + 0.5);
      } else {
        ctx.moveTo(fixed + 0.5, tail);
        ctx.lineTo(fixed + 0.5, head);
      }
      ctx.stroke();
      // Cabeza luminosa
      ctx.fillStyle = `rgba(232,210,160,${0.8 * fade})`;
      ctx.beginPath();
      if (p.horizontal) ctx.arc(head, fixed + 0.5, 1.6, 0, Math.PI * 2);
      else ctx.arc(fixed + 0.5, head, 1.6, 0, Math.PI * 2);
      ctx.fill();
    }
  };
  requestAnimationFrame(frame);

  document.addEventListener("visibilitychange", () => {
    running = document.visibilityState === "visible";
    if (running) {
      last = performance.now();
      requestAnimationFrame(frame);
    }
  });
}
