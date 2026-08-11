import { useEffect, useRef, useState } from "react";
import { PROFILE, SECTIONS } from "@/data/content";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { scrollToId } from "@/lib/useSmoothScroll";
import { cn } from "@/utils/cn";

export default function Nav() {
  const [active, setActive] = useState("hero");
  const barRef = useRef<HTMLDivElement>(null);
  const shellRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(barRef.current, {
        scaleX: 1,
        ease: "none",
        scrollTrigger: { trigger: document.body, start: "top top", end: "bottom bottom", scrub: 0.4 },
      });

      SECTIONS.forEach((s) => {
        const el = document.getElementById(s.id);
        if (!el) return;
        ScrollTrigger.create({
          trigger: el,
          start: "top 45%",
          end: "bottom 45%",
          onToggle: (self) => self.isActive && setActive(s.id),
        });
      });

      gsap.fromTo(
        shellRef.current,
        { y: -80, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.2, delay: 0.3, ease: "power3.out" },
      );
    });
    return () => ctx.revert();
  }, []);

  return (
    <>
      {/* scroll progress */}
      <div className="fixed inset-x-0 top-0 z-[80] h-[2px] bg-white/5">
        <div
          ref={barRef}
          className="h-full origin-left scale-x-0 bg-gradient-to-r from-fire via-solar to-ice"
        />
      </div>

      <header
        ref={shellRef}
        className="fixed inset-x-0 top-0 z-[70] flex justify-center px-4 pt-4 sm:px-8 sm:pt-6"
      >
        <nav className="glass edge-lit flex w-full max-w-6xl items-center justify-between gap-4 rounded-full px-3 py-2 pl-5">
          <button
            onClick={() => scrollToId("hero")}
            className="group flex items-center gap-3 text-left"
            aria-label="Back to top"
          >
            <span className="relative grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-fire to-ice text-[12px] font-black text-void">
              {PROFILE.initials}
              <span className="absolute inset-0 rounded-lg ring-1 ring-white/40" />
            </span>
            <span className="hidden text-[13px] font-semibold tracking-tight text-white/90 sm:block">
              {PROFILE.name}
            </span>
          </button>

          <ul className="hidden items-center gap-1 lg:flex">
            {SECTIONS.map((s) => (
              <li key={s.id}>
                <button
                  onClick={() => scrollToId(s.id)}
                  className={cn(
                    "relative rounded-full px-3.5 py-2 font-mono text-[10.5px] uppercase tracking-[0.2em] transition-colors duration-300",
                    active === s.id ? "text-void" : "text-white/55 hover:text-white",
                  )}
                >
                  {active === s.id && (
                    <span className="absolute inset-0 rounded-full bg-gradient-to-r from-solar to-ember" />
                  )}
                  <span className="relative">{s.label}</span>
                </button>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <span className="hidden items-center gap-2 rounded-full border border-white/12 bg-white/5 px-3 py-1.5 font-mono text-[10px] tracking-[0.18em] text-white/60 uppercase sm:flex">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 [animation:pulse-ring_2s_ease-out_infinite]" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
              </span>
              Open to work
            </span>
            <button
              onClick={() => scrollToId("contact")}
              className="rounded-full bg-white px-4 py-2 font-mono text-[10.5px] font-bold uppercase tracking-[0.18em] text-void transition-transform duration-300 hover:scale-[1.04]"
            >
              Hire me
            </button>
          </div>
        </nav>
      </header>

      {/* right-hand scene rail */}
      <div className="fixed right-5 top-1/2 z-[60] hidden -translate-y-1/2 flex-col items-end gap-3 xl:flex">
        {SECTIONS.map((s) => (
          <button
            key={s.id}
            onClick={() => scrollToId(s.id)}
            className="group flex items-center gap-3"
            aria-label={s.label}
          >
            <span
              className={cn(
                "font-mono text-[9.5px] uppercase tracking-[0.25em] transition-all duration-300",
                active === s.id ? "text-white/80" : "text-white/0 group-hover:text-white/40",
              )}
            >
              {s.label}
            </span>
            <span
              className={cn(
                "h-px transition-all duration-500",
                active === s.id ? "w-10 bg-solar" : "w-4 bg-white/25 group-hover:w-7",
              )}
            />
          </button>
        ))}
      </div>
    </>
  );
}
