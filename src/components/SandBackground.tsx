import { useEffect, useRef } from "react";

/**
 * Drifting "sand" behind the homepage plus a soft light that follows the mouse.
 * One canvas, capped frame rate and pixel ratio, paused when the tab is hidden,
 * a single still frame for people who prefer reduced motion, and no cursor light on touch screens.
 */
export default function SandBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const lightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    let width = 0;
    let height = 0;
    type Grain = { x: number; y: number; r: number; a: number; hue: number; speed: number };
    let grains: Grain[] = [];
    const mouse = { x: -9999, y: -9999, active: false };
    // Dec 31: no gold sparkle. Soft dusty plum grains that match the app.
    const colors = ["150,120,150", "120,94,124", "176,156,172", "98,74,102"];

    const seed = () => {
      const count = Math.round(Math.min(1100, (width * height) / 1500));
      grains = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.1 + 0.35,
        a: Math.random() * 0.45 + 0.12,
        hue: Math.random() < 0.08 ? 3 : Math.floor(Math.random() * 3),
        speed: Math.random() * 0.35 + 0.15,
      }));
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seed();
    };

    const draw = (t: number) => {
      ctx.clearRect(0, 0, width, height);
      for (const g of grains) {
        if (!reduceMotion) {
          // Smooth flow: slow waves that drift the sand left to right like wind over dunes.
          const angle =
            Math.sin(g.y * 0.004 + t * 0.00018) * 0.9 + Math.cos(g.x * 0.003 - t * 0.00013) * 0.6;
          g.x += Math.cos(angle) * g.speed + 0.12;
          g.y += Math.sin(angle) * g.speed * 0.6;
          if (mouse.active) {
            const dx = g.x - mouse.x;
            const dy = g.y - mouse.y;
            const d2 = dx * dx + dy * dy;
            if (d2 < 16000) {
              const push = (1 - d2 / 16000) * 1.4;
              const d = Math.sqrt(d2) || 1;
              g.x += (dx / d) * push;
              g.y += (dy / d) * push;
            }
          }
          if (g.x > width + 4) g.x = -4;
          if (g.x < -4) g.x = width + 4;
          if (g.y > height + 4) g.y = -4;
          if (g.y < -4) g.y = height + 4;
        }
        const twinkle = 0.7;
        ctx.fillStyle = `rgba(${colors[g.hue]},${(g.a * twinkle).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(g.x, g.y, g.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    resize();
    window.addEventListener("resize", resize);

    let raf = 0;
    let last = 0;
    const frame = (t: number) => {
      raf = requestAnimationFrame(frame);
      if (t - last < 33) return; // about 30 frames a second is plenty for drifting sand
      last = t;
      draw(t);
    };

    const onVisibility = () => {
      cancelAnimationFrame(raf);
      if (!document.hidden && !reduceMotion) raf = requestAnimationFrame(frame);
    };

    if (reduceMotion) draw(0);
    else raf = requestAnimationFrame(frame);
    document.addEventListener("visibilitychange", onVisibility);

    const light = lightRef.current;
    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      mouse.x = event.clientX;
      mouse.y = event.clientY;
      mouse.active = true;
      if (light) {
        light.style.opacity = "1";
        light.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`;
      }
    };
    const onLeave = () => {
      mouse.active = false;
      if (light) light.style.opacity = "0";
    };
    if (finePointer) {
      window.addEventListener("pointermove", onMove, { passive: true });
      document.documentElement.addEventListener("pointerleave", onLeave);
    }

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <>
      <canvas ref={canvasRef} className="v3-sand" aria-hidden />
      <div ref={lightRef} className="v3-cursor-light" aria-hidden />
    </>
  );
}
