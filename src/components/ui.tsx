import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { cn } from "@/utils/cn";
import { gsap, prefersReduced } from "@/lib/gsap";

/* ------------------------------------------------------------------ Reveal */
type RevealProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  stagger?: number;
  as?: "div" | "section" | "li" | "span" | "header";
};

export function Reveal({ children, className, delay = 0, y = 42, stagger = 0.09, as = "div" }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const targets = el.hasAttribute("data-reveal-self")
      ? [el]
      : Array.from(el.children).length
        ? Array.from(el.children)
        : [el];

    const ctx = gsap.context(() => {
      gsap.set(targets, { opacity: 0, y: prefersReduced ? 0 : y, filter: "blur(6px)" });
      gsap.to(targets, {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        duration: 1.1,
        delay,
        stagger,
        ease: "power3.out",
        scrollTrigger: { trigger: el, start: "top 88%", once: true },
      });
    }, el);
    return () => ctx.revert();
  }, [delay, y, stagger]);

  const Tag = as as React.ElementType;
  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}

/* --------------------------------------------------------- MagneticButton */
type MagProps = {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "solid" | "ghost" | "outline";
  className?: string;
  type?: "button" | "submit";
};

export function MagneticButton({ children, href, onClick, variant = "ghost", className, type = "button" }: MagProps) {
  const ref = useRef<HTMLAnchorElement & HTMLButtonElement>(null);
  const inner = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    const label = inner.current;
    if (!el || !label || prefersReduced) return;

    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const mx = e.clientX - (r.left + r.width / 2);
      const my = e.clientY - (r.top + r.height / 2);
      gsap.to(el, { x: mx * 0.28, y: my * 0.4, duration: 0.7, ease: "expo.out" });
      gsap.to(label, { x: mx * 0.12, y: my * 0.18, duration: 0.7, ease: "expo.out" });
    };
    const leave = () => {
      gsap.to([el, label], { x: 0, y: 0, duration: 1, ease: "elastic.out(1,0.5)" });
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, []);

  const ripple = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const dot = document.createElement("span");
    dot.style.cssText = `position:absolute;left:${e.clientX - r.left}px;top:${e.clientY - r.top}px;width:8px;height:8px;margin:-4px 0 0 -4px;border-radius:999px;background:rgba(255,255,255,.55);pointer-events:none;`;
    el.appendChild(dot);
    gsap.to(dot, { scale: 26, opacity: 0, duration: 0.9, ease: "power2.out", onComplete: () => dot.remove() });
    onClick?.();
  };

  const base =
    "group relative inline-flex items-center gap-2.5 overflow-hidden rounded-full px-6 py-3 text-[13px] font-semibold tracking-wide uppercase transition-colors duration-300 will-change-transform";
  const styles = {
    solid:
      "bg-gradient-to-r from-fire via-ember to-solar text-void shadow-[0_18px_50px_-14px_rgba(255,120,40,.85)] hover:brightness-110",
    ghost:
      "glass edge-lit text-white/90 hover:text-white",
    outline:
      "border border-white/20 text-white/80 hover:border-ice/70 hover:text-white",
  }[variant];

  const content = (
    <>
      <span ref={inner} className="relative z-10 inline-flex items-center gap-2.5">
        {children}
      </span>
      <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
    </>
  );

  if (href)
    return (
      <a
        ref={ref}
        href={href}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel="noreferrer"
        onClick={ripple}
        className={cn(base, styles, className)}
      >
        {content}
      </a>
    );

  return (
    <button ref={ref} type={type} onClick={ripple} className={cn(base, styles, className)}>
      {content}
    </button>
  );
}

/* --------------------------------------------------------------- Counter */
export function Counter({
  value,
  prefix = "",
  suffix = "",
  className,
  duration = 2,
}: {
  value: number;
  prefix?: string;
  suffix?: string;
  className?: string;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obj = { n: 0 };
    const ctx = gsap.context(() => {
      gsap.to(obj, {
        n: value,
        duration: prefersReduced ? 0 : duration,
        ease: "power2.out",
        snap: { n: value % 1 === 0 ? 1 : 0.1 },
        onUpdate: () => {
          el.textContent = `${prefix}${obj.n % 1 === 0 ? Math.round(obj.n) : obj.n.toFixed(1)}${suffix}`;
        },
        scrollTrigger: { trigger: el, start: "top 92%", once: true },
      });
    }, el);
    return () => ctx.revert();
  }, [value, prefix, suffix, duration]);

  return (
    <span ref={ref} className={className}>
      {prefix}0{suffix}
    </span>
  );
}

/* --------------------------------------------------------- Section header */
export function SectionHeading({
  index,
  title,
  accent,
  sub,
  align = "left",
}: {
  index: string;
  title: string;
  accent?: string;
  sub?: string;
  align?: "left" | "center";
}) {
  return (
    <Reveal
      className={cn("flex flex-col gap-4", align === "center" && "items-center text-center")}
      stagger={0.12}
    >
      <div className="flex items-center gap-3">
        <span className="font-mono text-[11px] tracking-[0.4em] text-ice/70">{index}</span>
        <span className="h-px w-16 hairline" />
        {sub && <span className="font-mono text-[11px] uppercase tracking-[0.35em] text-white/40">{sub}</span>}
      </div>
      <h2 className="max-w-4xl text-4xl leading-[0.95] font-extrabold tracking-[-0.03em] text-white sm:text-6xl lg:text-7xl">
        {title}{" "}
        {accent && <span className="text-fire-ice">{accent}</span>}
      </h2>
    </Reveal>
  );
}

/* ------------------------------------------------------------- Glass card */
export function GlassCard({
  children,
  className,
  tilt = true,
  radius = "rounded-[28px]",
}: {
  children: React.ReactNode;
  className?: string;
  tilt?: boolean;
  radius?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !tilt || prefersReduced) return;
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      gsap.to(el, {
        rotateY: px * 9,
        rotateX: -py * 9,
        transformPerspective: 1000,
        duration: 0.8,
        ease: "power3.out",
      });
      el.style.setProperty("--mx", `${(px + 0.5) * 100}%`);
      el.style.setProperty("--my", `${(py + 0.5) * 100}%`);
    };
    const leave = () => gsap.to(el, { rotateX: 0, rotateY: 0, duration: 1.2, ease: "power3.out" });
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, [tilt]);

  return (
    <div
      ref={ref}
      className={cn("glass glass-refract edge-lit grain overflow-hidden will-change-transform", radius, className)}
      style={{ transformStyle: "preserve-3d" }}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 hover:opacity-100"
        style={{
          background:
            "radial-gradient(420px circle at var(--mx,50%) var(--my,50%), rgba(255,255,255,.12), transparent 65%)",
        }}
      />
      {children}
    </div>
  );
}

/* -------------------------------------------------------------- Tag pill */
export function Tag({ children, tone = "neutral" }: { children: React.ReactNode; tone?: "neutral" | "fire" | "ice" }) {
  const tones = {
    neutral: "border-white/12 bg-white/5 text-white/70",
    fire: "border-fire/30 bg-fire/10 text-ember",
    ice: "border-ice/30 bg-ice/10 text-frost",
  }[tone];
  return (
    <span className={cn("rounded-full border px-3 py-1 font-mono text-[10.5px] tracking-wider uppercase", tones)}>
      {children}
    </span>
  );
}

/* ------------------------------------------------------------ Globe icon */
export function GlobeIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden>
      <circle cx="24" cy="24" r="21" stroke="currentColor" strokeWidth="1.4" />
      <ellipse cx="24" cy="24" rx="9.5" ry="21" stroke="currentColor" strokeWidth="1.2" />
      <ellipse cx="24" cy="24" rx="18" ry="21" stroke="currentColor" strokeWidth="0.9" opacity=".6" />
      <path d="M3 24h42M6.6 13.5h34.8M6.6 34.5h34.8" stroke="currentColor" strokeWidth="1.1" />
    </svg>
  );
}

/* ------------------------------------------------- Rotating role subtitle */
export function RotatingRoles({ roles, className }: { roles: string[]; className?: string }) {
  const [i, setI] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const id = window.setInterval(() => {
      const el = ref.current;
      if (!el) return;
      gsap
        .timeline()
        .to(el, { opacity: 0, y: -14, filter: "blur(8px)", duration: 0.45, ease: "power2.in" })
        .add(() => setI((v) => (v + 1) % roles.length))
        .fromTo(
          el,
          { opacity: 0, y: 14, filter: "blur(8px)" },
          { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.6, ease: "power3.out" },
        );
    }, 2800);
    return () => window.clearInterval(id);
  }, [roles.length]);

  return (
    <span ref={ref} className={className}>
      {roles[i]}
    </span>
  );
}
