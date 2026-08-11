import { useLayoutEffect, useRef } from "react";
import { EXPERIENCE, TIMELINE } from "@/data/content";
import { gsap, ScrollTrigger, prefersReduced } from "@/lib/gsap";
import { GlassCard, Reveal, SectionHeading, Tag } from "./ui";

export default function Experience() {
  const root = useRef<HTMLElement>(null);
  const line = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const dotRef = useRef<SVGCircleElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      if (!prefersReduced) {
        gsap.fromTo(
          line.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: { trigger: ".exp-list", start: "top 72%", end: "bottom 78%", scrub: 0.6 },
          },
        );
      }

      gsap.utils.toArray<HTMLElement>(".exp-item").forEach((el, i) => {
        gsap.fromTo(
          el,
          { opacity: 0, x: 46, filter: "blur(10px)" },
          {
            opacity: 1,
            x: 0,
            filter: "blur(0px)",
            duration: 1,
            delay: i * 0.04,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 84%", once: true },
          },
        );
        gsap.fromTo(
          el.querySelector(".exp-node"),
          { scale: 0, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.8,
            ease: "back.out(2.4)",
            scrollTrigger: { trigger: el, start: "top 84%", once: true },
          },
        );
      });

      // learning path: draw the spline on scroll
      const path = pathRef.current;
      if (path) {
        const len = path.getTotalLength();
        gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
        gsap.to(path, {
          strokeDashoffset: 0,
          ease: "none",
          scrollTrigger: { trigger: ".tl-wrap", start: "top 80%", end: "bottom 70%", scrub: 0.8 },
        });
        if (dotRef.current) {
          ScrollTrigger.create({
            trigger: ".tl-wrap",
            start: "top 80%",
            end: "bottom 70%",
            scrub: 0.8,
            onUpdate: (self) => {
              const p = path.getPointAtLength(len * self.progress);
              dotRef.current?.setAttribute("cx", String(p.x));
              dotRef.current?.setAttribute("cy", String(p.y));
            },
          });
        }
        gsap.utils.toArray<HTMLElement>(".tl-node").forEach((el, i) => {
          gsap.fromTo(
            el,
            { opacity: 0, y: 22 },
            {
              opacity: 1,
              y: 0,
              duration: 0.7,
              delay: i * 0.05,
              scrollTrigger: { trigger: ".tl-wrap", start: "top 70%", once: true },
            },
          );
        });
      }
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} id="experience" className="relative z-10 px-4 py-28 sm:px-8 sm:py-36">
      <div className="mx-auto max-w-6xl">
        <SectionHeading index="04" sub="Experience" title="Five internships. Real teams," accent="real shipping." />

        <div className="exp-list relative mt-16 pl-8 sm:pl-14">
          {/* rail */}
          <div className="absolute left-[7px] top-2 bottom-2 w-px bg-white/8 sm:left-[15px]" />
          <div
            ref={line}
            className="absolute left-[7px] top-2 bottom-2 w-px origin-top bg-gradient-to-b from-fire via-solar to-ice sm:left-[15px]"
          />

          <div className="flex flex-col gap-5">
            {EXPERIENCE.map((e) => (
              <div key={e.org} className="exp-item relative">
                <span className="exp-node absolute -left-8 top-8 grid h-3.5 w-3.5 place-items-center rounded-full bg-void ring-1 ring-white/25 sm:-left-14">
                  <span className="h-1.5 w-1.5 rounded-full bg-solar shadow-[0_0_14px_2px_rgba(255,214,10,.7)]" />
                </span>

                <GlassCard className="p-6 sm:p-7" radius="rounded-2xl">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h3 className="text-lg font-bold tracking-tight text-white sm:text-xl">{e.role}</h3>
                      <p className="mt-1 text-[13px] font-medium text-ice/80">{e.org}</p>
                    </div>
                    <span className="rounded-full border border-white/12 bg-white/5 px-3 py-1 font-mono text-[9.5px] tracking-[0.2em] text-white/45 uppercase">
                      Internship
                    </span>
                  </div>
                  <p className="mt-3 text-[13.5px] leading-relaxed text-white/60">{e.focus}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {e.tags.map((t) => (
                      <Tag key={t} tone="ice">
                        {t}
                      </Tag>
                    ))}
                  </div>
                </GlassCard>
              </div>
            ))}
          </div>
        </div>

        {/* ---------- learning path spline ---------- */}
        <Reveal className="mt-20" stagger={0.1}>
          <div className="flex items-center gap-3">
            <span className="font-mono text-[10px] tracking-[0.35em] text-white/40 uppercase">
              Learning Path · 2023 → Present
            </span>
            <span className="h-px flex-1 hairline" />
          </div>
        </Reveal>

        <div className="tl-wrap relative mt-8 overflow-x-auto pb-2">
          <div className="relative min-w-[860px]">
            <svg viewBox="0 0 1000 120" className="h-28 w-full" preserveAspectRatio="none">
              <defs>
                <linearGradient id="tlg" x1="0" x2="1">
                  <stop offset="0%" stopColor="#ff4d18" />
                  <stop offset="45%" stopColor="#ffd60a" />
                  <stop offset="100%" stopColor="#38bdf8" />
                </linearGradient>
              </defs>
              <path
                d="M10 92 C 150 92, 150 34, 290 34 S 430 92, 570 92 S 710 30, 850 30 S 960 62, 990 62"
                fill="none"
                stroke="rgba(255,255,255,.08)"
                strokeWidth="2"
              />
              <path
                ref={pathRef}
                d="M10 92 C 150 92, 150 34, 290 34 S 430 92, 570 92 S 710 30, 850 30 S 960 62, 990 62"
                fill="none"
                stroke="url(#tlg)"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
              <circle ref={dotRef} cx="10" cy="92" r="4.5" fill="#fff" className="drop-shadow-[0_0_10px_#fff]" />
            </svg>

            <div className="mt-2 grid grid-cols-7 gap-3">
              {TIMELINE.map((t) => (
                <div key={t.label} className="tl-node">
                  <div className="font-mono text-[10px] tracking-[0.2em] text-solar uppercase">{t.year}</div>
                  <div className="mt-1 text-[13px] leading-tight font-semibold text-white">{t.label}</div>
                  <div className="mt-1 text-[11.5px] leading-snug text-white/45">{t.detail}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
