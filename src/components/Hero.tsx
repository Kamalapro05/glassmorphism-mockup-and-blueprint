import { useLayoutEffect, useRef } from "react";
import { PROFILE, ABOUT } from "@/data/content";
import { gsap, prefersReduced } from "@/lib/gsap";
import { scrollToId } from "@/lib/useSmoothScroll";
import { Counter, GlobeIcon, MagneticButton, RotatingRoles } from "./ui";

const Chars = ({ text, className }: { text: string; className?: string }) => (
  <span className={className}>
    {text.split("").map((c, i) => (
      <span key={i} className="hero-char inline-block will-change-transform">
        {c === " " ? "\u00A0" : c}
      </span>
    ))}
  </span>
);

// Path to the résumé PDF served from /public.
// File lives at: public/Kamalakanta_Rout_05.pdf
const RESUME_PATH = "/Kamalakanta_Rout_05.pdf";
const RESUME_DOWNLOAD_NAME = "Kamalakanta_Rout_Resume.pdf";

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const card = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.15 });

      tl.fromTo(
        card.current,
        { opacity: 0, scale: 0.94, y: 60, rotateX: 10, filter: "blur(18px)" },
        { opacity: 1, scale: 1, y: 0, rotateX: 0, filter: "blur(0px)", duration: 1.6, ease: "power4.out" },
      )
        .fromTo(
          ".hero-char",
          { yPercent: 118, opacity: 0, rotateZ: 6 },
          { yPercent: 0, opacity: 1, rotateZ: 0, duration: 1.1, stagger: 0.028, ease: "power4.out" },
          "-=1.1",
        )
        .fromTo(
          ".hero-corner",
          { opacity: 0, y: 16, filter: "blur(8px)" },
          { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.9, stagger: 0.12 },
          "-=0.9",
        )
        .fromTo(
          ".hero-sheen",
          { xPercent: -140 },
          { xPercent: 160, duration: 1.8, ease: "power2.inOut" },
          "-=1.3",
        )
        .fromTo(
          ".hero-below > *",
          { opacity: 0, y: 28, filter: "blur(8px)" },
          { opacity: 1, y: 0, filter: "blur(0px)", duration: 1, stagger: 0.1 },
          "-=1.2",
        );

      if (!prefersReduced) {
        // camera flies past the card
        gsap.to(card.current, {
          yPercent: -8,
          scale: 1.12,
          rotateX: -9,
          opacity: 0.15,
          filter: "blur(9px)",
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: 1 },
        });
        gsap.to(".hero-below", {
          y: -60,
          opacity: 0,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "60% top", scrub: 1 },
        });
      }
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={root}
      id="hero"
      className="relative z-10 flex min-h-[100svh] flex-col items-center justify-center px-4 pt-28 pb-16 sm:px-8"
      style={{ perspective: "1400px" }}
    >
      {/* ---------------- the frosted glass mockup card ---------------- */}
      <div
        ref={card}
        className="glass glass-refract edge-lit grain relative w-full max-w-6xl overflow-hidden will-change-transform"
        style={{ borderRadius: 30, transformStyle: "preserve-3d" }}
      >
        <span className="hero-sheen sheen pointer-events-none absolute inset-y-0 -left-1/3 w-1/2 skew-x-[-12deg]" />

        {/* refracted light bleeding through the glass */}
        <div className="pointer-events-none absolute -left-24 -bottom-28 h-72 w-72 rounded-full bg-fire/40 blur-[90px]" />
        <div className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-cyan-glow/35 blur-[90px]" />

        <div className="relative flex min-h-[52vh] flex-col justify-between gap-12 p-7 sm:min-h-[58vh] sm:p-10 lg:p-14">
          {/* top row */}
          <div className="flex items-start justify-between gap-6">
            <h1 className="text-[clamp(1.95rem,8.2vw,7rem)] leading-[0.86] font-black tracking-[-0.045em] whitespace-nowrap">
              <span className="block overflow-hidden text-white">
                <Chars text={PROFILE.first} />
              </span>
              <span className="block overflow-hidden text-solar drop-shadow-[0_0_38px_rgba(255,214,10,.35)]">
                <Chars text={PROFILE.last} />
              </span>
            </h1>

            <div className="hero-corner flex shrink-0 items-center gap-2.5 pt-2 text-white">
              <GlobeIcon className="spin-slow h-6 w-6 opacity-90 sm:h-7 sm:w-7" />
              <span className="hidden text-sm font-medium tracking-[-0.01em] sm:inline sm:text-base">Portfolio</span>
            </div>
          </div>

          {/* bottom row */}
          <div className="flex flex-wrap items-end justify-between gap-5">
            <p className="hero-corner max-w-xl text-[13px] leading-relaxed text-white/85 sm:text-[15px]">
              <RotatingRoles roles={PROFILE.roles} className="inline-block font-semibold text-white" />
              <span className="mx-2 text-white/25">/</span>
              <span className="text-white/60">{PROFILE.location}</span>
            </p>

            <div className="hero-corner flex items-center gap-2 rounded-full border border-white/25 bg-white/15 px-3.5 py-1.5 backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
              <span className="font-mono text-[10px] tracking-[0.2em] text-white uppercase">B.Tech CSE · 2027</span>
            </div>
          </div>
        </div>
      </div>

      {/* ---------------- below the card ---------------- */}
      <div className="hero-below mt-10 flex w-full max-w-6xl flex-col gap-9">
        <p className="max-w-2xl text-[15px] leading-relaxed text-white/60 sm:text-base">{PROFILE.tagline}</p>

        <div className="flex flex-wrap items-center gap-3">
          <MagneticButton variant="solid" onClick={() => scrollToId("projects")}>
            Explore Projects
          </MagneticButton>
          <a
            href={RESUME_PATH}
            download={RESUME_DOWNLOAD_NAME}
            className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-medium text-white/90 backdrop-blur-md transition hover:border-white/30 hover:bg-white/10"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-solar" /> Download Résumé
          </a>
          <MagneticButton variant="ghost" href={PROFILE.github}>
            <span className="h-1.5 w-1.5 rounded-full bg-ice" /> GitHub
          </MagneticButton>
          <MagneticButton variant="outline" onClick={() => scrollToId("contact")}>
            Contact Me
          </MagneticButton>
        </div>

        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/5 sm:grid-cols-4">
          {ABOUT.stats.map((s) => (
            <div key={s.label} className="bg-void/40 px-5 py-5 backdrop-blur-sm">
              <div className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                <Counter value={s.value} suffix={s.suffix} />
              </div>
              <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.2em] text-white/45">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      <button
        onClick={() => scrollToId("about")}
        className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 sm:flex"
        aria-label="Scroll"
      >
        <span className="font-mono text-[9px] uppercase tracking-[0.4em] text-white/35">Scroll</span>
        <span className="relative block h-10 w-px overflow-hidden bg-white/15">
          <span className="absolute inset-x-0 top-0 h-4 animate-[floaty_2.4s_ease-in-out_infinite] bg-gradient-to-b from-solar to-transparent" />
        </span>
      </button>
    </section>
  );
}