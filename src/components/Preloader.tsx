import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";
import { PROFILE } from "@/data/content";

type P = { sx: number; sy: number; tx: number; ty: number; ex: number; ey: number; r: number; hue: number; off: number };

/** Scene 01 — particles scatter, converge into "KR", then explode into the hero field. */
export default function Preloader({ onDone }: { onDone: () => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<SVGCircleElement>(null);
  const numRef = useRef<HTMLSpanElement>(null);
  const [count] = useState(() => (window.innerWidth < 768 ? 900 : 2000));

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = (canvas.width = window.innerWidth * dpr);
    let h = (canvas.height = window.innerHeight * dpr);
    canvas.style.width = "100%";
    canvas.style.height = "100%";

    /* ---- sample the letterforms "KR" into target points ---- */
    const sample = () => {
      const off = document.createElement("canvas");
      const size = Math.min(window.innerWidth, 900);
      off.width = size;
      off.height = Math.round(size * 0.45);
      const o = off.getContext("2d")!;
      o.fillStyle = "#fff";
      o.textAlign = "center";
      o.textBaseline = "middle";
      o.font = `900 ${Math.round(size * 0.34)}px Inter, system-ui, sans-serif`;
      o.fillText(PROFILE.initials, off.width / 2, off.height / 2);
      const data = o.getImageData(0, 0, off.width, off.height).data;
      const pts: { x: number; y: number }[] = [];
      const step = size < 520 ? 3 : 4;
      for (let y = 0; y < off.height; y += step)
        for (let x = 0; x < off.width; x += step)
          if (data[(y * off.width + x) * 4 + 3] > 128) pts.push({ x, y });
      return { pts, ow: off.width, oh: off.height };
    };

    const { pts, ow, oh } = sample();
    const cx = w / 2;
    const cy = h / 2;
    const scale = dpr;

    const parts: P[] = [];
    for (let i = 0; i < count; i++) {
      const p = pts[Math.floor(Math.random() * pts.length)] ?? { x: ow / 2, y: oh / 2 };
      const a = Math.random() * Math.PI * 2;
      const rad = (0.25 + Math.random() * 0.85) * Math.max(w, h) * 0.55;
      const tx = cx + (p.x - ow / 2) * scale;
      const ty = cy + (p.y - oh / 2) * scale;
      const ea = Math.atan2(ty - cy, tx - cx) + (Math.random() - 0.5) * 0.9;
      const edist = Math.max(w, h) * (0.6 + Math.random() * 0.8);
      parts.push({
        sx: cx + Math.cos(a) * rad,
        sy: cy + Math.sin(a) * rad * 0.7,
        tx,
        ty,
        ex: cx + Math.cos(ea) * edist,
        ey: cy + Math.sin(ea) * edist,
        r: (0.6 + Math.random() * 1.5) * dpr,
        hue: Math.random(),
        off: Math.random() * 0.35,
      });
    }

    const state = { form: 0, boom: 0, alpha: 1 };
    let raf = 0;

    const ease = (t: number) => 1 - Math.pow(1 - Math.min(Math.max(t, 0), 1), 3);

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";
      for (const p of parts) {
        const f = ease((state.form - p.off) / (1 - p.off));
        let x = p.sx + (p.tx - p.sx) * f;
        let y = p.sy + (p.ty - p.sy) * f;
        if (state.boom > 0) {
          const b = state.boom * state.boom;
          x += (p.ex - p.tx) * b;
          y += (p.ey - p.ty) * b;
        }
        // fire on the left / bottom, ice on the right
        const warm = p.hue > 0.42 ? x < w * 0.5 : false;
        const c = warm ? "255,130,60" : p.hue > 0.8 ? "255,214,10" : "120,210,255";
        ctx.fillStyle = `rgba(${c},${(0.35 + f * 0.65) * state.alpha * (1 - state.boom * 0.85)})`;
        ctx.beginPath();
        ctx.arc(x, y, p.r * (1 + state.boom * 1.4), 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalCompositeOperation = "source-over";
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);

    const onResize = () => {
      w = canvas.width = window.innerWidth * dpr;
      h = canvas.height = window.innerHeight * dpr;
    };
    window.addEventListener("resize", onResize);

    /* ---- master timeline ---- */
    const CIRC = 2 * Math.PI * 70;
    const progress = { v: 0 };
    const tl = gsap.timeline({
      onComplete: () => {
        cancelAnimationFrame(raf);
        onDone();
      },
    });

    tl.to(state, { form: 1, duration: 2.1, ease: "power2.inOut" }, 0)
      .to(
        progress,
        {
          v: 100,
          duration: 2.4,
          ease: "power1.inOut",
          onUpdate: () => {
            if (numRef.current) numRef.current.textContent = String(Math.round(progress.v)).padStart(3, "0");
            if (ringRef.current)
              ringRef.current.style.strokeDashoffset = String(CIRC - (CIRC * progress.v) / 100);
          },
        },
        0,
      )
      .to(".pl-fade", { opacity: 1, duration: 0.8, stagger: 0.1 }, 0.5)
      .to(".pl-fade", { opacity: 0, y: -12, duration: 0.5 }, 2.7)
      .to(state, { boom: 1, duration: 1.1, ease: "power2.in" }, 2.7)
      .to(state, { alpha: 0, duration: 0.7 }, 3.1)
      .to(rootRef.current, { opacity: 0, duration: 0.7, ease: "power2.inOut" }, 3.15);

    return () => {
      tl.kill();
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
    };
  }, [count, onDone]);

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 z-[999] flex items-center justify-center overflow-hidden bg-void"
    >
      <div className="pointer-events-none absolute inset-0 opacity-70">
        <div className="absolute -left-40 bottom-0 h-[60vh] w-[60vh] rounded-full bg-fire/25 blur-[140px]" />
        <div className="absolute -right-40 top-0 h-[55vh] w-[55vh] rounded-full bg-ice/20 blur-[140px]" />
      </div>

      <canvas ref={canvasRef} className="absolute inset-0" />

      <svg viewBox="0 0 160 160" className="pointer-events-none absolute h-[min(78vw,430px)] w-[min(78vw,430px)] -rotate-90">
        <circle cx="80" cy="80" r="70" fill="none" stroke="rgba(255,255,255,.08)" strokeWidth="0.8" />
        <circle
          ref={ringRef}
          cx="80"
          cy="80"
          r="70"
          fill="none"
          stroke="url(#plg)"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeDasharray={2 * Math.PI * 70}
          strokeDashoffset={2 * Math.PI * 70}
        />
        <defs>
          <linearGradient id="plg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ff4d18" />
            <stop offset="50%" stopColor="#ffd60a" />
            <stop offset="100%" stopColor="#38bdf8" />
          </linearGradient>
        </defs>
      </svg>

      <div className="absolute bottom-10 left-0 right-0 flex flex-col items-center gap-3 px-6">
        <div className="pl-fade flex items-baseline gap-2 opacity-0">
          <span ref={numRef} className="font-mono text-5xl font-bold tracking-tighter text-white">
            000
          </span>
          <span className="font-mono text-xs text-ice/70">%</span>
        </div>
        <p className="pl-fade font-mono text-[10px] uppercase tracking-[0.5em] text-white/40 opacity-0">
          Compiling the experience
        </p>
      </div>

      <p className="pl-fade absolute top-10 left-1/2 -translate-x-1/2 font-mono text-[10px] uppercase tracking-[0.45em] text-white/35 opacity-0">
        {PROFILE.name}
      </p>
    </div>
  );
}
