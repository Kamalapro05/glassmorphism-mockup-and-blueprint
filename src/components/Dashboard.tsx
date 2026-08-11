import { useLayoutEffect, useMemo, useRef } from "react";
import { PROFILE, PROJECTS } from "@/data/content";
import { gsap } from "@/lib/gsap";
import { Counter, GlassCard, MagneticButton, Reveal, SectionHeading } from "./ui";

const WEEKS = 52;
const DAYS = 7;

/** deterministic pseudo-random so the grid is stable between renders */
function seeded(i: number) {
  const x = Math.sin(i * 12.9898) * 43758.5453;
  return x - Math.floor(x);
}

export default function Dashboard() {
  const ref = useRef<HTMLDivElement>(null);

  const cells = useMemo(
    () =>
      Array.from({ length: WEEKS * DAYS }, (_, i) => {
        const r = seeded(i);
        const wave = 0.35 + 0.65 * Math.sin((i / (WEEKS * DAYS)) * Math.PI);
        const v = r * wave;
        return v > 0.62 ? 4 : v > 0.45 ? 3 : v > 0.3 ? 2 : v > 0.16 ? 1 : 0;
      }),
    [],
  );

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".cell",
        { opacity: 0, scale: 0.4 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.5,
          ease: "power2.out",
          stagger: { each: 0.0016, from: "start" },
          scrollTrigger: { trigger: el, start: "top 78%", once: true },
        },
      );
      gsap.fromTo(
        ".repo-row",
        { opacity: 0, y: 22 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.08,
          scrollTrigger: { trigger: ".repo-list", start: "top 85%", once: true },
        },
      );
      gsap.fromTo(
        ".repo-bar > i",
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1.2,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: { trigger: ".repo-list", start: "top 85%", once: true },
        },
      );
    }, el);
    return () => ctx.revert();
  }, []);

  const levels = ["rgba(255,255,255,.055)", "rgba(56,189,248,.32)", "rgba(56,189,248,.55)", "rgba(255,214,10,.65)", "rgba(255,109,32,.9)"];

  return (
    <section id="dashboard" ref={ref} className="relative z-10 px-4 py-28 sm:px-8 sm:py-36">
      <div className="mx-auto max-w-6xl">
        <SectionHeading index="06" sub="Signals" title="Consistency, visualised as a" accent="heatmap." />

        <div className="mt-14 grid gap-5 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
          {/* contribution panel */}
          <GlassCard className="p-6 sm:p-8" tilt={false}>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="font-mono text-[10px] tracking-[0.3em] text-white/45 uppercase">Contribution graph</div>
                <div className="mt-1 text-lg font-bold text-white">@Kamalapro05</div>
              </div>
              <MagneticButton variant="outline" href={PROFILE.github}>
                Open GitHub
              </MagneticButton>
            </div>

            <div className="mt-7 overflow-x-auto pb-2">
              <div
                className="grid min-w-[720px] gap-[3px]"
                style={{ gridTemplateColumns: `repeat(${WEEKS}, minmax(0,1fr))`, gridAutoFlow: "column", gridTemplateRows: `repeat(${DAYS}, 1fr)` }}
              >
                {cells.map((lvl, i) => (
                  <span
                    key={i}
                    className="cell aspect-square rounded-[2.5px]"
                    style={{ background: levels[lvl], boxShadow: lvl >= 3 ? `0 0 8px ${levels[lvl]}` : undefined }}
                  />
                ))}
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between">
              <span className="font-mono text-[9.5px] tracking-[0.2em] text-white/35 uppercase">Last 12 months</span>
              <div className="flex items-center gap-1.5">
                <span className="font-mono text-[9.5px] text-white/35">less</span>
                {levels.map((l, i) => (
                  <span key={i} className="h-2.5 w-2.5 rounded-[2px]" style={{ background: l }} />
                ))}
                <span className="font-mono text-[9.5px] text-white/35">more</span>
              </div>
            </div>

            <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                { v: 1240, s: "+", l: "Contributions" },
                { v: 28, s: "", l: "Repositories" },
                { v: 9, s: "", l: "Shipped Apps" },
                { v: 64, s: "d", l: "Longest Streak" },
              ].map((s) => (
                <div key={s.l} className="rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3">
                  <div className="text-xl font-bold text-white sm:text-2xl">
                    <Counter value={s.v} suffix={s.s} />
                  </div>
                  <div className="mt-1 font-mono text-[9px] tracking-[0.18em] text-white/40 uppercase">{s.l}</div>
                </div>
              ))}
            </div>
          </GlassCard>

          {/* repo list */}
          <GlassCard className="repo-list p-6 sm:p-8" tilt={false}>
            <div className="font-mono text-[10px] tracking-[0.3em] text-white/45 uppercase">Pinned repositories</div>
            <div className="mt-6 flex flex-col gap-5">
              {PROJECTS.slice(0, 5).map((p, i) => (
                <div key={p.id} className="repo-row">
                  <div className="flex items-center justify-between gap-3">
                    <span className="truncate text-[14px] font-semibold text-white">{p.title}</span>
                    <span className="font-mono text-[9.5px] text-white/35">{p.stack[0]}</span>
                  </div>
                  <p className="mt-1 truncate text-[12px] text-white/45">{p.kicker}</p>
                  <div className="repo-bar mt-2 h-1 overflow-hidden rounded-full bg-white/8">
                    <i
                      className="block h-full origin-left rounded-full"
                      style={{
                        width: `${92 - i * 11}%`,
                        background: "linear-gradient(90deg,#ff4d18,#ffd60a,#38bdf8)",
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <Reveal className="mt-7 rounded-xl border border-white/10 bg-white/[0.04] p-4" stagger={0}>
              <p className="text-[12.5px] leading-relaxed text-white/55">
                Every platform above is built, deployed and maintained solo — from schema design to CI/CD and the
                interface you are looking at right now.
              </p>
            </Reveal>
          </GlassCard>
        </div>
      </div>
    </section>
  );
}
