import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { PROJECTS, SIDE_PROJECTS, type Project } from "@/data/content";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { scrollToId } from "@/lib/useSmoothScroll";
import { Counter, GlassCard, MagneticButton, Reveal, SectionHeading, Tag } from "./ui";
import { cn } from "@/utils/cn";

const ACCENT: Record<string, { from: string; to: string; text: string; dot: string }> = {
  fire: { from: "#ff4d18", to: "#ffd60a", text: "text-ember", dot: "bg-fire" },
  solar: { from: "#ffd60a", to: "#ff8a3d", text: "text-solar", dot: "bg-solar" },
  ice: { from: "#38bdf8", to: "#a5f3fc", text: "text-frost", dot: "bg-ice" },
  violet: { from: "#a78bfa", to: "#22d3ee", text: "text-violet-300", dot: "bg-violet-400" },
};

/* --------------------------------------------------------------- Laptop */
function Laptop({ project }: { project: Project }) {
  const screen = useRef<HTMLDivElement>(null);
  const shell = useRef<HTMLDivElement>(null);
  const accent = ACCENT[project.accent] ?? ACCENT.ice;

  // pointer-eased rotation, Apple-style
  useEffect(() => {
    const el = shell.current;
    if (!el) return;
    const move = (e: PointerEvent) => {
      const px = e.clientX / window.innerWidth - 0.5;
      const py = e.clientY / window.innerHeight - 0.5;
      gsap.to(el, { rotateY: px * 12, rotateX: -6 - py * 6, duration: 1.4, ease: "power3.out" });
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, []);

  // wipe + rebuild the dashboard whenever the active project changes
  useEffect(() => {
    const el = screen.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      gsap
        .timeline()
        .fromTo(".scr-wipe", { xPercent: -110 }, { xPercent: 110, duration: 0.85, ease: "power3.inOut" }, 0)
        .fromTo(
          ".scr-line",
          { opacity: 0, x: 26, filter: "blur(6px)" },
          { opacity: 1, x: 0, filter: "blur(0px)", duration: 0.7, stagger: 0.09 },
          0.18,
        )
        .fromTo(".scr-bar > i", { scaleX: 0 }, { scaleX: 1, duration: 1.1, stagger: 0.09, ease: "power3.out" }, 0.24);
    }, el);
    return () => ctx.revert();
  }, [project.id]);

  return (
    <div className="relative" style={{ perspective: "1600px" }}>
      <div ref={shell} className="relative will-change-transform" style={{ transformStyle: "preserve-3d" }}>
        {/* lid */}
        <div className="glass edge-lit relative overflow-hidden rounded-[18px] p-2.5 shadow-[0_50px_120px_-40px_rgba(0,0,0,.95)]">
          <div
            ref={screen}
            className="relative aspect-[16/10] w-full overflow-hidden rounded-[11px] bg-[#05070d]"
            style={{ boxShadow: `inset 0 0 90px -20px ${accent.from}55` }}
          >
            {/* screen glow + wipe */}
            <div
              className="pointer-events-none absolute inset-0 opacity-70"
              style={{ background: `radial-gradient(90% 70% at 20% 0%, ${accent.from}22, transparent 60%)` }}
            />
            <span className="scr-wipe pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 skew-x-[-14deg] bg-white/10 blur-md" />

            {/* chrome bar */}
            <div className="flex items-center gap-1.5 border-b border-white/8 px-3.5 py-2.5">
              <span className="h-2 w-2 rounded-full bg-[#ff5f57]" />
              <span className="h-2 w-2 rounded-full bg-[#febc2e]" />
              <span className="h-2 w-2 rounded-full bg-[#28c840]" />
              <span className="ml-3 truncate font-mono text-[9px] tracking-[0.2em] text-white/40 uppercase">
                {project.title} — {project.screen.title}
              </span>
            </div>

            <div className="grid h-[calc(100%-37px)] grid-cols-[64px_1fr] gap-0">
              {/* sidebar */}
              <div className="flex flex-col items-center gap-2.5 border-r border-white/8 py-4">
                {[0, 1, 2, 3, 4].map((i) => (
                  <span
                    key={i}
                    className={cn("h-5 w-5 rounded-md", i === 1 ? "bg-white/25" : "bg-white/8")}
                    style={i === 1 ? { background: `linear-gradient(135deg, ${accent.from}, ${accent.to})` } : undefined}
                  />
                ))}
              </div>

              {/* body */}
              <div className="flex flex-col gap-3 p-4">
                <div className="scr-line flex items-end justify-between">
                  <div>
                    <div className="font-mono text-[8.5px] tracking-[0.28em] text-white/35 uppercase">Overview</div>
                    <div className="mt-1 text-[13px] font-semibold text-white sm:text-[15px]">
                      {project.screen.title}
                    </div>
                  </div>
                  <div className="rounded-md border border-white/12 bg-white/5 px-2 py-1 font-mono text-[8.5px] text-white/50">
                    LIVE
                  </div>
                </div>

                <div className="scr-line grid grid-cols-3 gap-2">
                  {project.metrics.map((m) => (
                    <div key={m.label} className="rounded-lg border border-white/8 bg-white/[0.04] p-2">
                      <div className="text-[13px] font-bold text-white sm:text-[15px]">
                        {m.prefix ?? ""}
                        {m.value}
                        {m.suffix ?? ""}
                      </div>
                      <div className="mt-0.5 truncate font-mono text-[7.5px] tracking-wider text-white/40 uppercase">
                        {m.label}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex flex-1 flex-col justify-center gap-2.5">
                  {project.screen.rows.map((r) => (
                    <div key={r.label} className="scr-line">
                      <div className="mb-1 flex items-center justify-between">
                        <span className="truncate font-mono text-[8.5px] tracking-wide text-white/45">{r.label}</span>
                        <span className="font-mono text-[9px] font-semibold text-white/80">{r.value}</span>
                      </div>
                      <div className="scr-bar h-1.5 overflow-hidden rounded-full bg-white/8">
                        <i
                          className="block h-full origin-left rounded-full"
                          style={{
                            width: `${r.bar}%`,
                            background: `linear-gradient(90deg, ${accent.from}, ${accent.to})`,
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                {/* sparkline */}
                <svg viewBox="0 0 200 34" className="scr-line h-8 w-full" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id={`sp-${project.id}`} x1="0" x2="1">
                      <stop offset="0%" stopColor={accent.from} />
                      <stop offset="100%" stopColor={accent.to} />
                    </linearGradient>
                  </defs>
                  <path
                    d="M0 28 L20 22 L40 25 L60 14 L80 18 L100 9 L120 13 L140 6 L160 11 L180 4 L200 8"
                    fill="none"
                    stroke={`url(#sp-${project.id})`}
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* base */}
        <div className="mx-auto h-2.5 w-[104%] -translate-x-[2%] rounded-b-[14px] bg-gradient-to-b from-white/25 to-white/5 backdrop-blur-md" />
        <div className="mx-auto h-1 w-[62%] rounded-b-full bg-white/10" />
      </div>

      <div
        className="pointer-events-none absolute -inset-x-10 -bottom-16 h-32 rounded-[50%] blur-3xl"
        style={{ background: `radial-gradient(closest-side, ${accent.from}40, transparent)` }}
      />
    </div>
  );
}

/** only mount the heavy mockups for the layout that is actually visible */
function useCompact() {
  const [compact, setCompact] = useState(() => window.matchMedia("(max-width: 1023px)").matches);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 1023px)");
    const on = () => setCompact(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return compact;
}

/* ------------------------------------------------------------- Section */
export default function Projects() {
  const [active, setActive] = useState(0);
  const compact = useCompact();
  const root = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      PROJECTS.forEach((p, i) => {
        const el = document.getElementById(`proj-${p.id}`);
        if (!el) return;
        ScrollTrigger.create({
          trigger: el,
          start: "top 62%",
          end: "bottom 62%",
          onToggle: (self) => self.isActive && setActive(i),
        });
        gsap.fromTo(
          el.querySelectorAll(".feat"),
          { opacity: 0, x: -18 },
          {
            opacity: 1,
            x: 0,
            duration: 0.7,
            stagger: 0.07,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 72%", once: true },
          },
        );
      });
    }, root);
    return () => ctx.revert();
  }, []);

  const project = PROJECTS[active];
  const accent = ACCENT[project.accent] ?? ACCENT.ice;

  return (
    <section ref={root} id="projects" className="relative z-10 px-4 py-28 sm:px-8 sm:py-36">
      <div className="mx-auto max-w-6xl">
        <SectionHeading index="03" sub="Selected Work" title="Enterprise platforms, built" accent="end to end." />

        <div className="mt-16 grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.95fr)] lg:gap-14">
          {/* sticky laptop */}
          <div className="relative hidden lg:block">
            <div className="sticky top-28">
              {!compact && <Laptop project={project} />}

              <div className="mt-10 flex items-center gap-3">
                <span className={cn("font-mono text-[11px] tracking-[0.3em] uppercase", accent.text)}>
                  {project.index} / {String(PROJECTS.length).padStart(2, "0")}
                </span>
                <div className="h-px flex-1 bg-white/10">
                  <div
                    className="h-full transition-all duration-700"
                    style={{
                      width: `${((active + 1) / PROJECTS.length) * 100}%`,
                      background: `linear-gradient(90deg, ${accent.from}, ${accent.to})`,
                    }}
                  />
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {project.stack.map((s) => (
                  <span
                    key={s}
                    className="rounded-md border border-white/10 bg-white/5 px-2 py-1 font-mono text-[9.5px] tracking-wider text-white/60 uppercase"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* project blocks */}
          <div className="flex flex-col gap-6">
            {PROJECTS.map((p, i) => {
              const a = ACCENT[p.accent] ?? ACCENT.ice;
              return (
                <div key={p.id} id={`proj-${p.id}`}>
                  <GlassCard
                    className={cn(
                      "p-7 transition-all duration-700 sm:p-9",
                      active === i ? "opacity-100" : "opacity-70 lg:opacity-45",
                    )}
                    tilt={false}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <div className="flex items-center gap-2.5">
                          <span className={cn("h-1.5 w-1.5 rounded-full", a.dot)} />
                          <span className="font-mono text-[10px] tracking-[0.3em] text-white/45 uppercase">
                            {p.kicker}
                          </span>
                        </div>
                        <h3 className="mt-3 text-3xl leading-tight font-extrabold tracking-tight text-white sm:text-4xl">
                          {p.title}
                        </h3>
                      </div>
                      <span
                        className="font-mono text-4xl font-black opacity-25 sm:text-5xl"
                        style={{ color: a.from }}
                      >
                        {p.index}
                      </span>
                    </div>

                    <p className="mt-4 text-[14.5px] leading-relaxed text-white/65">{p.summary}</p>

                    {/* mobile screen preview */}
                    {compact && (
                      <div className="mt-6 lg:hidden">
                        <Laptop project={p} />
                      </div>
                    )}

                    <div className="mt-7 grid gap-2.5 sm:grid-cols-2">
                      {p.features.map((f) => (
                        <div key={f} className="feat flex items-start gap-2.5">
                          <svg viewBox="0 0 16 16" className="mt-0.5 h-3.5 w-3.5 shrink-0" style={{ color: a.from }}>
                            <path
                              d="M3 8.5l3.2 3.2L13 5"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="1.8"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                          <span className="text-[13.5px] leading-snug text-white/70">{f}</span>
                        </div>
                      ))}
                    </div>

                    <div className="mt-7 grid grid-cols-3 gap-3">
                      {p.metrics.map((m) => (
                        <div key={m.label} className="rounded-xl border border-white/10 bg-white/[0.04] px-3 py-3">
                          <div className="text-xl font-bold text-white sm:text-2xl">
                            <Counter value={m.value} prefix={m.prefix} suffix={m.suffix} />
                          </div>
                          <div className="mt-1 font-mono text-[8.5px] tracking-[0.16em] text-white/40 uppercase">
                            {m.label}
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="mt-6 flex flex-wrap gap-1.5 lg:hidden">
                      {p.stack.map((s) => (
                        <Tag key={s}>{s}</Tag>
                      ))}
                    </div>

                    <div className="mt-7 flex flex-wrap gap-2.5">
                      <MagneticButton variant="ghost" href="https://github.com/Kamalapro05">
                        Source
                      </MagneticButton>
                      <MagneticButton variant="outline" onClick={() => scrollToId("contact")}>
                        Case Study
                      </MagneticButton>
                    </div>
                  </GlassCard>
                </div>
              );
            })}
          </div>
        </div>

        {/* side projects marquee */}
        <Reveal className="mt-16" stagger={0.08}>
          <div className="flex items-center gap-3">
            <span className="font-mono text-[10px] tracking-[0.35em] text-white/40 uppercase">Also built</span>
            <span className="h-px flex-1 hairline" />
          </div>
          <div className="mt-5 flex flex-wrap gap-2">
            {SIDE_PROJECTS.map((s) => (
              <span
                key={s}
                className="glass rounded-full px-4 py-2 text-[12.5px] text-white/70 transition-colors duration-300 hover:text-white"
              >
                {s}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
