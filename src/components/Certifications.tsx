import { useLayoutEffect, useMemo, useRef, useState } from "react";
import { CERTS, CERT_DOMAINS, type Cert } from "@/data/content";
import { gsap } from "@/lib/gsap";
import { MagneticButton, Reveal, SectionHeading } from "./ui";
import { cn } from "@/utils/cn";

const CAT_COLORS: Record<string, string> = {
  "Full Stack": "#38bdf8",
  AI: "#ffd60a",
  Cybersecurity: "#ff4d18",
  Design: "#a78bfa",
  Leadership: "#34d399",
  Simulation: "#22d3ee",
};

export default function Certifications() {
  const cats = useMemo(() => ["All", ...Array.from(new Set(CERTS.map((c) => c.category)))], []);
  const [filter, setFilter] = useState("All");
  const [open, setOpen] = useState<Cert | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const list = useMemo(() => (filter === "All" ? CERTS : CERTS.filter((c) => c.category === filter)), [filter]);

  useLayoutEffect(() => {
    const el = gridRef.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".cert-card",
        { opacity: 0, y: 28, scale: 0.96, filter: "blur(8px)" },
        { opacity: 1, y: 0, scale: 1, filter: "blur(0px)", duration: 0.8, stagger: 0.055, ease: "power3.out" },
      );
    }, el);
    return () => ctx.revert();
  }, [filter]);

  return (
    <section id="certifications" className="relative z-10 px-4 py-28 sm:px-8 sm:py-36">
      <div className="mx-auto max-w-6xl">
        <SectionHeading index="05" sub="Certifications" title="Credentialed across AI, security &" accent="full stack." />

        {/* filters */}
        <Reveal className="mt-10 flex flex-wrap gap-2" stagger={0.05}>
          {cats.map((c) => (
            <button
              key={c}
              onClick={() => setFilter(c)}
              className={cn(
                "rounded-full border px-4 py-2 font-mono text-[10.5px] tracking-[0.18em] uppercase transition-all duration-300",
                filter === c
                  ? "border-transparent bg-white text-void"
                  : "border-white/12 bg-white/5 text-white/55 hover:border-white/30 hover:text-white",
              )}
            >
              {c}
              <span className="ml-2 opacity-50">
                {c === "All" ? CERTS.length : CERTS.filter((x) => x.category === c).length}
              </span>
            </button>
          ))}
        </Reveal>

        {/* gallery */}
        <div ref={gridRef} className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((c) => {
            const color = CAT_COLORS[c.category] ?? "#38bdf8";
            return (
              <button
                key={c.title}
                onClick={() => setOpen(c)}
                className="cert-card group glass edge-lit grain relative overflow-hidden rounded-2xl p-6 text-left transition-transform duration-500 hover:-translate-y-1.5"
              >
                {/* diagonal light sweep */}
                <span className="sheen pointer-events-none absolute inset-y-0 -left-full w-2/3 skew-x-[-16deg] transition-transform duration-[900ms] ease-out group-hover:translate-x-[280%]" />
                <span
                  className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full opacity-40 blur-2xl transition-opacity duration-500 group-hover:opacity-80"
                  style={{ background: color }}
                />

                <div className="flex items-center justify-between">
                  <span
                    className="rounded-md px-2 py-1 font-mono text-[9px] tracking-[0.2em] uppercase"
                    style={{ color, background: `${color}1f`, border: `1px solid ${color}3d` }}
                  >
                    {c.category}
                  </span>
                  <span className="font-mono text-[10px] text-white/35">{c.year}</span>
                </div>

                <h3 className="mt-5 text-[15.5px] leading-snug font-semibold text-white">{c.title}</h3>
                <p className="mt-2 text-[12.5px] text-white/50">{c.issuer}</p>

                <div className="mt-6 flex items-center gap-2 font-mono text-[9.5px] tracking-[0.2em] text-white/40 uppercase transition-colors duration-300 group-hover:text-white/80">
                  View credential
                  <svg viewBox="0 0 16 16" className="h-3 w-3 transition-transform duration-300 group-hover:translate-x-1">
                    <path d="M2 8h11M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </button>
            );
          })}
        </div>

        {/* domain cloud */}
        <Reveal className="mt-14" stagger={0.06}>
          <div className="flex items-center gap-3">
            <span className="font-mono text-[10px] tracking-[0.35em] text-white/40 uppercase">Certified domains</span>
            <span className="h-px flex-1 hairline" />
          </div>
          <div className="mt-5 flex flex-wrap gap-2">
            {CERT_DOMAINS.map((d) => (
              <span
                key={d}
                className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[12.5px] text-white/60 transition-colors duration-300 hover:border-solar/40 hover:text-white"
              >
                {d}
              </span>
            ))}
          </div>
        </Reveal>
      </div>

      {/* preview modal */}
      {open && (
        <div
          className="fixed inset-0 z-[120] grid place-items-center bg-void/80 px-4 backdrop-blur-xl"
          onClick={() => setOpen(null)}
        >
          <div
            className="glass glass-refract edge-lit grain relative w-full max-w-lg overflow-hidden rounded-[26px] p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setOpen(null)}
              className="absolute right-5 top-5 grid h-8 w-8 place-items-center rounded-full border border-white/15 text-white/60 transition-colors hover:text-white"
              aria-label="Close"
            >
              ✕
            </button>
            <span
              className="rounded-md px-2 py-1 font-mono text-[9px] tracking-[0.2em] uppercase"
              style={{
                color: CAT_COLORS[open.category],
                background: `${CAT_COLORS[open.category]}1f`,
                border: `1px solid ${CAT_COLORS[open.category]}3d`,
              }}
            >
              {open.category}
            </span>
            <h3 className="mt-5 text-2xl leading-tight font-bold text-white">{open.title}</h3>
            <p className="mt-2 text-sm text-white/60">
              Issued by <span className="text-white/85">{open.issuer}</span> · {open.year}
            </p>

            <div className="mt-6 aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-white/10 to-white/[0.02] p-6">
              <div className="flex h-full flex-col justify-between">
                <div className="font-mono text-[9px] tracking-[0.3em] text-white/40 uppercase">
                  Certificate of Completion
                </div>
                <div>
                  <div className="text-lg font-bold text-white">Kamalakanta Rout</div>
                  <div className="mt-1 text-[12px] text-white/50">{open.title}</div>
                </div>
                <div className="flex items-end justify-between">
                  <div className="font-mono text-[9px] text-white/35">{open.issuer}</div>
                  <div className="h-8 w-20 rounded bg-gradient-to-r from-fire/60 to-ice/60 blur-[1px]" />
                </div>
              </div>
            </div>

            <div className="mt-6 flex gap-2.5">
              <MagneticButton variant="solid" onClick={() => setOpen(null)}>
                Verify
              </MagneticButton>
              <MagneticButton variant="outline" onClick={() => setOpen(null)}>
                Close
              </MagneticButton>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
