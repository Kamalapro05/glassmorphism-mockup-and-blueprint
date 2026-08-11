import { useState } from "react";
import { ORBIT_SKILLS, SKILL_GROUPS, PROFILE } from "@/data/content";
import { GlassCard, Reveal, SectionHeading } from "./ui";
import { cn } from "@/utils/cn";

const RINGS = [
  { r: 0.2, dur: 34, dir: 1 },
  { r: 0.315, dur: 52, dir: -1 },
  { r: 0.43, dur: 74, dir: 1 },
];

export default function Skills() {
  const [hover, setHover] = useState<string | null>(null);
  const active = ORBIT_SKILLS.find((s) => s.name === hover);

  return (
    <section id="skills" className="relative z-10 px-4 py-28 sm:px-8 sm:py-36">
      <div className="mx-auto max-w-6xl">
        <SectionHeading index="02" sub="Skills Universe" title="A stack that orbits one thing —" accent="shipping." />

        <div className="mt-14 grid items-center gap-12 lg:grid-cols-2">
          {/* ---------- orbit system ---------- */}
          <Reveal className="flex justify-center" stagger={0}>
            <div
              className="relative aspect-square w-[min(88vw,560px)] select-none"
              style={{ ["--sz" as string]: "min(88vw, 560px)" }}
            >
              {/* core */}
              <div className="absolute left-1/2 top-1/2 grid h-24 w-24 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full">
                <div className="absolute inset-0 rounded-full bg-gradient-to-br from-fire via-solar to-ice opacity-30 blur-2xl" />
                <div className="glass edge-lit relative grid h-20 w-20 place-items-center rounded-full">
                  <span className="bg-gradient-to-br from-white to-white/60 bg-clip-text text-xl font-black text-transparent">
                    {PROFILE.initials}
                  </span>
                </div>
              </div>

              {/* rings */}
              {RINGS.map((ring, ri) => (
                <div
                  key={ri}
                  className="absolute left-1/2 top-1/2 rounded-full border border-white/[0.07]"
                  style={{
                    width: `calc(var(--sz) * ${ring.r * 2})`,
                    height: `calc(var(--sz) * ${ring.r * 2})`,
                    transform: "translate(-50%, -50%)",
                  }}
                />
              ))}

              {RINGS.map((ring, ri) => (
                <div
                  key={`o${ri}`}
                  className="absolute inset-0"
                  style={{
                    animation: `spin-slow ${ring.dur}s linear infinite ${ring.dir < 0 ? "reverse" : "normal"}`,
                    animationPlayState: hover ? "paused" : "running",
                  }}
                >
                  {ORBIT_SKILLS.filter((s) => s.ring === ri).map((s) => (
                    <div
                      key={s.name}
                      className="absolute left-1/2 top-1/2 h-0 w-0"
                      style={{
                        transform: `rotate(${s.angle}deg) translateX(calc(var(--sz) * ${ring.r})) rotate(${-s.angle}deg)`,
                      }}
                    >
                      {/* centering wrapper — keeps the counter-rotation transform clean */}
                      <div className="absolute -translate-x-1/2 -translate-y-1/2">
                        <button
                          onMouseEnter={() => setHover(s.name)}
                          onMouseLeave={() => setHover(null)}
                          className={cn(
                            "rounded-xl border px-2.5 py-1.5 font-mono text-[10px] tracking-wide whitespace-nowrap backdrop-blur-md transition-colors duration-300",
                            hover === s.name
                              ? "z-20 border-white/40 bg-white/15 text-white"
                              : "border-white/12 bg-void/50 text-white/70 hover:border-white/30",
                          )}
                          style={{
                            animation: `spin-slow ${ring.dur}s linear infinite ${ring.dir < 0 ? "normal" : "reverse"}`,
                            animationPlayState: hover ? "paused" : "running",
                            boxShadow: hover === s.name ? `0 0 28px -4px ${s.color}` : undefined,
                          }}
                        >
                          <span
                            className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full align-middle"
                            style={{ background: s.color }}
                          />
                          {s.name}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ))}

              {/* hover readout */}
              <div
                className={cn(
                  "glass edge-lit absolute bottom-0 left-1/2 w-[min(80%,320px)] -translate-x-1/2 rounded-2xl px-4 py-3 transition-all duration-400",
                  active ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0",
                )}
              >
                <div className="text-sm font-semibold text-white">{active?.name ?? "—"}</div>
                <div className="mt-0.5 font-mono text-[10px] tracking-wide text-white/55">{active?.note ?? ""}</div>
              </div>
            </div>
          </Reveal>

          {/* ---------- skill groups ---------- */}
          <Reveal className="grid gap-4 sm:grid-cols-2" stagger={0.09}>
            {SKILL_GROUPS.map((g) => (
              <GlassCard key={g.title} className="p-5" radius="rounded-2xl">
                <div className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-solar" />
                  <h3 className="font-mono text-[10px] tracking-[0.3em] text-white/60 uppercase">{g.title}</h3>
                </div>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {g.items.map((i) => (
                    <span
                      key={i}
                      className="rounded-lg border border-white/10 bg-white/[0.045] px-2.5 py-1.5 text-[12px] text-white/75 transition-colors duration-300 hover:border-ice/40 hover:text-white"
                    >
                      {i}
                    </span>
                  ))}
                </div>
              </GlassCard>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
