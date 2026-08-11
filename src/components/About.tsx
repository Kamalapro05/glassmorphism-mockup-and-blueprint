import { ABOUT, ACHIEVEMENTS } from "@/data/content";
import { GlassCard, Reveal, SectionHeading, Tag } from "./ui";

export default function About() {
  return (
    <section id="about" className="relative z-10 px-4 py-28 sm:px-8 sm:py-36">
      <div className="mx-auto max-w-6xl">
        <SectionHeading index="01" sub="About" title="Engineering that turns business logic into" accent="product." />

        <div className="mt-16 grid gap-5 lg:grid-cols-12" style={{ perspective: "1400px" }}>
          {/* narrative */}
          <Reveal className="lg:col-span-7" stagger={0.14}>
            <GlassCard className="h-full p-8 sm:p-10">
              <div className="mb-6 flex items-center gap-3">
                <span className="h-8 w-1 rounded-full bg-gradient-to-b from-fire to-solar" />
                <span className="font-mono text-[10px] tracking-[0.35em] text-white/45 uppercase">Profile</span>
              </div>
              <div className="space-y-5">
                {ABOUT.paragraphs.map((p, i) => (
                  <p key={i} className="text-[15px] leading-[1.75] text-white/70 sm:text-base">
                    {p}
                  </p>
                ))}
              </div>
              <div className="mt-8 flex flex-wrap gap-2">H
                <Tag tone="fire">Enterprise SaaS</Tag>
                <Tag tone="ice">Full Stack</Tag>
                <Tag>AI & Automation</Tag>
                <Tag>Creative Frontend</Tag>
                <Tag>Cybersecurity</Tag>
              </div>
            </GlassCard>
          </Reveal>

          {/* education + objective */}
          <div className="flex flex-col gap-5 lg:col-span-5">
            <Reveal delay={0.12}>
              <GlassCard className="p-8">
                <span className="font-mono text-[10px] tracking-[0.35em] text-ice/70 uppercase">Education</span>
                <h3 className="mt-4 text-2xl leading-tight font-bold text-white">{ABOUT.education.degree}</h3>
                <p className="mt-1 text-sm text-white/60">{ABOUT.education.branch}</p>
                <div className="mt-6 h-px hairline" />
                <div className="mt-5 flex items-center justify-between gap-4">
                  <p className="text-sm text-white/70">{ABOUT.education.school}</p>
                  <span className="font-mono text-[10px] whitespace-nowrap text-solar">{ABOUT.education.grad}</span>
                </div>
              </GlassCard>
            </Reveal>

            <Reveal delay={0.2}>
              <GlassCard className="relative p-8">
                <span className="font-mono text-[10px] tracking-[0.35em] text-white/45 uppercase">
                  Career Objective
                </span>
                <p className="mt-4 text-[15px] leading-[1.7] text-white/75">{ABOUT.objective}</p>
                <div className="pointer-events-none absolute -right-10 -bottom-10 h-40 w-40 rounded-full bg-ice/20 blur-3xl" />
              </GlassCard>
            </Reveal>
          </div>
        </div>

        {/* achievements strip */}
        <Reveal className="mt-5 grid gap-5 md:grid-cols-2" stagger={0.1}>
          <GlassCard className="p-8">
            <span className="font-mono text-[10px] tracking-[0.35em] text-white/45 uppercase">Achievements</span>
            <ul className="mt-5 space-y-4">
              {ACHIEVEMENTS.map((a) => (
                <li key={a} className="flex gap-3 text-[14.5px] leading-relaxed text-white/70">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-fire to-solar" />
                  {a}
                </li>
              ))}
            </ul>
          </GlassCard>

          <GlassCard className="relative flex flex-col justify-between overflow-hidden p-8">
            <div>
              <span className="font-mono text-[10px] tracking-[0.35em] text-white/45 uppercase">Working Style</span>
              <p className="mt-4 text-[15px] leading-[1.75] text-white/70">
                Ship production-grade software: normalised data models, hardened auth, measurable performance budgets
                and interfaces that feel effortless. Every project below runs real workflows — not demos.
              </p>
            </div>
            <div className="mt-8 grid grid-cols-3 gap-4">
              {[
                { k: "Architecture", v: "Clean & modular" },
                { k: "Security", v: "RBAC + MFA" },
                { k: "Delivery", v: "CI/CD ready" },
              ].map((x) => (
                <div key={x.k} className="rounded-xl border border-white/10 bg-white/5 p-3">
                  <div className="font-mono text-[9px] tracking-[0.2em] text-white/40 uppercase">{x.k}</div>
                  <div className="mt-1 text-[12.5px] font-semibold text-white/85">{x.v}</div>
                </div>
              ))}
            </div>
            <div className="pointer-events-none absolute -left-16 -bottom-16 h-52 w-52 rounded-full bg-fire/20 blur-3xl" />
          </GlassCard>
        </Reveal>
      </div>
    </section>
  );
}
