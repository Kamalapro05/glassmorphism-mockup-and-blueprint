import { useEffect, useRef } from "react";
import crystal from "@/assets/crystal-fire-ice.jpg";
import { gsap, prefersReduced } from "@/lib/gsap";

/**
 * Persistent world behind every section:
 * fractured fire-and-ice crystal plate + drifting dust, parallaxed by scroll and pointer.
 */
export default function Backdrop() {
  const plateRef = useRef<HTMLDivElement>(null);
  const glowFire = useRef<HTMLDivElement>(null);
  const glowIce = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  /* scroll + pointer parallax on the crystal plate */
  useEffect(() => {
    if (prefersReduced) return;
    const ctx = gsap.context(() => {
      gsap.to(plateRef.current, {
        yPercent: 14,
        scale: 1.18,
        ease: "none",
        scrollTrigger: { trigger: document.body, start: "top top", end: "bottom bottom", scrub: 1.2 },
      });
      gsap.to(glowFire.current, {
        yPercent: -60,
        xPercent: 30,
        ease: "none",
        scrollTrigger: { trigger: document.body, start: "top top", end: "bottom bottom", scrub: 2 },
      });
      gsap.to(glowIce.current, {
        yPercent: 45,
        xPercent: -25,
        ease: "none",
        scrollTrigger: { trigger: document.body, start: "top top", end: "bottom bottom", scrub: 2.4 },
      });
    });

    const move = (e: PointerEvent) => {
      const px = e.clientX / window.innerWidth - 0.5;
      const py = e.clientY / window.innerHeight - 0.5;
      gsap.to(plateRef.current, { x: px * -34, y: py * -22, duration: 1.6, ease: "power3.out" });
    };
    window.addEventListener("pointermove", move);
    return () => {
      window.removeEventListener("pointermove", move);
      ctx.revert();
    };
  }, []);

  /* drifting dust motes */
  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.8);
    let w = (canvas.width = window.innerWidth * dpr);
    let h = (canvas.height = window.innerHeight * dpr);
    const N = window.innerWidth < 768 ? 45 : 110;

    const dots = Array.from({ length: N }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      z: 0.3 + Math.random() * 1,
      vx: (Math.random() - 0.5) * 0.16,
      vy: -(0.08 + Math.random() * 0.28),
      warm: Math.random() > 0.5,
    }));

    let mx = 0;
    let my = 0;
    const onMove = (e: PointerEvent) => {
      mx = (e.clientX / window.innerWidth - 0.5) * 40;
      my = (e.clientY / window.innerHeight - 0.5) * 26;
    };
    window.addEventListener("pointermove", onMove);

    let raf = 0;
    const loop = () => {
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";
      for (const d of dots) {
        d.x += d.vx * d.z;
        d.y += d.vy * d.z;
        if (d.y < -20) {
          d.y = h + 20;
          d.x = Math.random() * w;
        }
        if (d.x < -20) d.x = w + 20;
        if (d.x > w + 20) d.x = -20;
        const x = d.x + mx * d.z * dpr;
        const y = d.y + my * d.z * dpr;
        const r = d.z * 1.5 * dpr;
        const g = ctx.createRadialGradient(x, y, 0, x, y, r * 6);
        const c = d.warm ? "255,140,60" : "125,211,252";
        g.addColorStop(0, `rgba(${c},${0.5 * d.z})`);
        g.addColorStop(1, `rgba(${c},0)`);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(x, y, r * 6, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalCompositeOperation = "source-over";
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    const onResize = () => {
      w = canvas.width = window.innerWidth * dpr;
      h = canvas.height = window.innerHeight * dpr;
    };
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-void">
      <div
        ref={plateRef}
        className="absolute inset-[-12%] bg-cover bg-center opacity-[0.55] will-change-transform"
        style={{
          backgroundImage: `url(${crystal})`,
          filter: "saturate(115%) contrast(108%) brightness(0.82)",
        }}
      />
      {/* depth + legibility */}
      <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_40%,rgba(4,6,11,.28)_0%,rgba(4,6,11,.78)_55%,#04060b_100%)]" />
      <div className="absolute inset-0 bg-void/35" />

      <div
        ref={glowFire}
        className="absolute -left-[18vw] bottom-[-10vh] h-[70vh] w-[70vh] rounded-full bg-fire/25 blur-[160px] will-change-transform"
      />
      <div
        ref={glowIce}
        className="absolute -right-[16vw] top-[-12vh] h-[65vh] w-[65vh] rounded-full bg-ice/25 blur-[160px] will-change-transform"
      />

      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full opacity-80" />

      {/* film grain */}
      <div className="grain absolute inset-0 opacity-60" />
      {/* scan vignette */}
      <div className="absolute inset-0 shadow-[inset_0_0_240px_80px_rgba(0,0,0,.9)]" />
    </div>
  );
}
