import { useRef, useState } from "react";
import { PROFILE } from "@/data/content";
import { gsap } from "@/lib/gsap";
import { GlassCard, GlobeIcon, MagneticButton, Reveal, SectionHeading } from "./ui";

const SOCIALS = [
  { label: "GitHub", href: PROFILE.github, angle: 0, color: "#ffffff" },
  { label: "LinkedIn", href: PROFILE.linkedin, angle: 72, color: "#38bdf8" },
  { label: "Email", href: `mailto:${PROFILE.email}`, angle: 144, color: "#ffd60a" },
  { label: "Résumé", href: "#", angle: 216, color: "#ff8a3d" },
  { label: "Projects", href: "#projects", angle: 288, color: "#a5f3fc" },
];

export default function Contact() {
  const [sent, setSent] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const globeRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  const burst = () => {
    const canvas = canvasRef.current;
    const section = sectionRef.current;
    const globe = globeRef.current;
    const form = formRef.current;
    if (!canvas || !section || !globe || !form) return;

    const sr = section.getBoundingClientRect();
    const gr = globe.getBoundingClientRect();
    const fr = form.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = sr.width * dpr;
    canvas.height = sr.height * dpr;

    const ctx = canvas.getContext("2d")!;
    const tx = (gr.left - sr.left + gr.width / 2) * dpr;
    const ty = (gr.top - sr.top + gr.height / 2) * dpr;

    const parts = Array.from({ length: 160 }, () => {
      const sx = (fr.left - sr.left + Math.random() * fr.width) * dpr;
      const sy = (fr.top - sr.top + fr.height * (0.6 + Math.random() * 0.4)) * dpr;
      return {
        sx,
        sy,
        cx: sx + (tx - sx) * (0.3 + Math.random() * 0.4),
        cy: sy - (150 + Math.random() * 320) * dpr,
        d: Math.random() * 0.35,
        r: (1 + Math.random() * 2.2) * dpr,
        warm: Math.random() > 0.45,
      };
    });

    const state = { t: 0 };
    let raf = 0;
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.globalCompositeOperation = "lighter";
      for (const p of parts) {
        const t = Math.min(Math.max((state.t - p.d) / (1 - p.d), 0), 1);
        if (t <= 0) continue;
        const inv = 1 - t;
        const x = inv * inv * p.sx + 2 * inv * t * p.cx + t * t * tx;
        const y = inv * inv * p.sy + 2 * inv * t * p.cy + t * t * ty;
        const a = t < 0.85 ? 1 : (1 - t) / 0.15;
        ctx.fillStyle = p.warm ? `rgba(255,150,60,${a})` : `rgba(125,211,252,${a})`;
        ctx.beginPath();
        ctx.arc(x, y, p.r * (1 - t * 0.4), 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalCompositeOperation = "source-over";
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);

    gsap.to(state, {
      t: 1,
      duration: 1.9,
      ease: "power2.inOut",
      onComplete: () => {
        cancelAnimationFrame(raf);
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      },
    });
    gsap.fromTo(globe, { scale: 1 }, { scale: 1.06, duration: 0.5, delay: 1.35, yoyo: true, repeat: 1, ease: "power2.out" });
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    burst();
    setSent(true);
  };

  return (
    <section ref={sectionRef} id="contact" className="relative z-10 overflow-hidden px-4 py-28 sm:px-8 sm:py-36">
      <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 h-full w-full" />

      <div className="mx-auto max-w-6xl">
        <SectionHeading index="07" sub="Contact" title="Let's build something" accent="extraordinary." />

        <div className="mt-16 grid items-center gap-14 lg:grid-cols-2">
          {/* ---------- orbiting earth ---------- */}
          <Reveal className="flex justify-center" stagger={0}>
            <div className="relative aspect-square w-[min(76vw,440px)]" style={{ ["--sz" as string]: "min(76vw,440px)" }}>
              {/* orbit path */}
              <div className="absolute inset-0 rounded-full border border-white/[0.08]" />
              <div className="absolute inset-[12%] rounded-full border border-white/[0.05]" />

              {/* atmosphere */}
              <div className="absolute inset-[20%] rounded-full bg-ice/25 blur-3xl" />

              {/* planet */}
              <div
                ref={globeRef}
                className="absolute inset-[22%] overflow-hidden rounded-full will-change-transform"
                style={{
                  background:
                    "radial-gradient(circle at 30% 26%, #2b6ea8 0%, #0f3355 42%, #050a14 78%), radial-gradient(circle at 78% 82%, rgba(255,92,32,.5), transparent 55%)",
                  boxShadow:
                    "inset -22px -18px 60px rgba(0,0,0,.85), inset 14px 12px 40px rgba(125,211,252,.28), 0 0 90px -14px rgba(56,189,248,.6)",
                }}
              >
                {/* meridians drifting across the surface */}
                <svg viewBox="0 0 100 100" className="spin-slow absolute inset-0 h-full w-full opacity-45">
                  {[14, 26, 38, 50].map((r, i) => (
                    <ellipse key={i} cx="50" cy="50" rx={r} ry="50" fill="none" stroke="#a5f3fc" strokeWidth="0.4" />
                  ))}
                  {[20, 35, 50, 65, 80].map((y, i) => (
                    <line key={i} x1="0" x2="100" y1={y} y2={y} stroke="#a5f3fc" strokeWidth="0.3" />
                  ))}
                </svg>
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_28%_24%,rgba(255,255,255,.35),transparent_38%)]" />
              </div>

              {/* orbiting socials */}
              <div className="absolute inset-0 spin-slow" style={{ animationDuration: "46s" }}>
                {SOCIALS.map((s) => (
                  <div
                    key={s.label}
                    className="absolute left-1/2 top-1/2 h-0 w-0"
                    style={{ transform: `rotate(${s.angle}deg) translateX(calc(var(--sz) * 0.47)) rotate(${-s.angle}deg)` }}
                  >
                    <div className="absolute -translate-x-1/2 -translate-y-1/2">
                      <a
                        href={s.href}
                        target={s.href.startsWith("http") ? "_blank" : undefined}
                        rel="noreferrer"
                        className="glass edge-lit block rounded-xl px-3 py-2 font-mono text-[10px] tracking-[0.16em] whitespace-nowrap text-white/80 uppercase transition-colors duration-300 hover:text-white"
                        style={{ animation: "spin-slow 46s linear infinite reverse" }}
                      >
                        <span className="flex items-center gap-1.5">
                          <span className="h-1.5 w-1.5 rounded-full" style={{ background: s.color }} />
                          {s.label}
                        </span>
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* ---------- form ---------- */}
          <Reveal stagger={0.12}>
            <GlassCard className="p-7 sm:p-9" tilt={false}>
              {!sent ? (
                <form ref={formRef} onSubmit={onSubmit} className="flex flex-col gap-4">
                  <div className="flex items-center gap-2.5">
                    <GlobeIcon className="h-5 w-5 text-white/70" />
                    <span className="font-mono text-[10px] tracking-[0.3em] text-white/45 uppercase">
                      Available worldwide · Remote
                    </span>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="flex flex-col gap-2">
                      <span className="font-mono text-[9.5px] tracking-[0.24em] text-white/40 uppercase">Name</span>
                      <input
                        required
                        className="rounded-xl border border-white/12 bg-white/[0.05] px-4 py-3 text-[14px] text-white placeholder-white/25 outline-none transition-colors duration-300 focus:border-ice/60"
                        placeholder="Your name"
                      />
                    </label>
                    <label className="flex flex-col gap-2">
                      <span className="font-mono text-[9.5px] tracking-[0.24em] text-white/40 uppercase">Email</span>
                      <input
                        required
                        type="email"
                        className="rounded-xl border border-white/12 bg-white/[0.05] px-4 py-3 text-[14px] text-white placeholder-white/25 outline-none transition-colors duration-300 focus:border-ice/60"
                        placeholder="you@company.com"
                      />
                    </label>
                  </div>

                  <label className="flex flex-col gap-2">
                    <span className="font-mono text-[9.5px] tracking-[0.24em] text-white/40 uppercase">Message</span>
                    <textarea
                      required
                      rows={4}
                      className="resize-none rounded-xl border border-white/12 bg-white/[0.05] px-4 py-3 text-[14px] text-white placeholder-white/25 outline-none transition-colors duration-300 focus:border-ice/60"
                      placeholder="Tell me about the product you want to build…"
                    />
                  </label>

                  <div className="mt-2 flex flex-wrap items-center gap-3">
                    <MagneticButton variant="solid" type="submit">
                      Send Message
                    </MagneticButton>
                    <MagneticButton variant="ghost" href={`mailto:${PROFILE.email}`}>
                      {PROFILE.email}
                    </MagneticButton>
                  </div>
                </form>
              ) : (
                <div className="flex min-h-[320px] flex-col items-center justify-center gap-4 text-center">
                  <div className="grid h-14 w-14 place-items-center rounded-full bg-gradient-to-br from-fire to-solar text-void">
                    <svg viewBox="0 0 20 20" className="h-6 w-6">
                      <path d="M4 10.5l4 4 8-9" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold text-white">Message launched</h3>
                  <p className="max-w-sm text-[14px] leading-relaxed text-white/60">
                    Thanks for reaching out — your message is on its way. I usually reply within a day.
                  </p>
                  <MagneticButton variant="outline" onClick={() => setSent(false)}>
                    Send another
                  </MagneticButton>
                </div>
              )}
            </GlassCard>
          </Reveal>
        </div>

        {/* ---------- finale ---------- */}
        <Reveal className="mt-28 flex flex-col items-center gap-6 text-center" stagger={0.14}>
          <span className="glass edge-lit grid h-16 w-16 place-items-center rounded-2xl text-xl font-black text-white">
            {PROFILE.initials}
          </span>
          <h3 className="max-w-3xl text-3xl leading-[1.05] font-extrabold tracking-[-0.03em] text-white sm:text-5xl">
            Let's Build Something <span className="text-fire-ice">Extraordinary</span>
          </h3>
          <p className="max-w-xl text-[14.5px] leading-relaxed text-white/50">
            Full Stack Developer · Enterprise SaaS Engineer · AI Enthusiast — open to internships, freelance builds and
            product engineering roles.
          </p>
          <div className="mt-2 flex flex-wrap justify-center gap-2.5">
            <MagneticButton variant="solid" href={PROFILE.github}>
              GitHub
            </MagneticButton>
            <MagneticButton variant="ghost" href={PROFILE.linkedin}>
              LinkedIn
            </MagneticButton>
            <MagneticButton variant="outline" href={`mailto:${PROFILE.email}`}>
              Download Résumé
            </MagneticButton>
          </div>
        </Reveal>

        <footer className="mt-24 flex flex-col items-center justify-between gap-4 border-t border-white/8 pt-8 sm:flex-row">
          <p className="font-mono text-[10px] tracking-[0.22em] text-white/30 uppercase">
            © {new Date().getFullYear()} {PROFILE.name}
          </p>
          <p className="font-mono text-[10px] tracking-[0.22em] text-white/30 uppercase">
            Built with React · GSAP · Lenis · Glassmorphism
          </p>
        </footer>
      </div>
    </section>
  );
}
