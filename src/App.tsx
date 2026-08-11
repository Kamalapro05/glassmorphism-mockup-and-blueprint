import { useCallback, useEffect, useRef, useState } from "react";
import Backdrop from "./components/Backdrop";
import Preloader from "./components/Preloader";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Certifications from "./components/Certifications";
import Dashboard from "./components/Dashboard";
import Contact from "./components/Contact";
import { useSmoothScroll } from "./lib/useSmoothScroll";
import { ScrollTrigger, prefersReduced } from "./lib/gsap";
import { gsap } from "./lib/gsap";

/* ------------------------------------------------------- custom cursor */
function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReduced || window.matchMedia("(pointer: coarse)").matches) return;
    const d = dot.current!;
    const r = ring.current!;
    const pos = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const ringPos = { ...pos };
    let raf = 0;

    const move = (e: PointerEvent) => {
      pos.x = e.clientX;
      pos.y = e.clientY;
      const t = e.target as HTMLElement;
      const interactive = !!t.closest("a,button,input,textarea,[data-cursor]");
      gsap.to(r, { scale: interactive ? 1.9 : 1, borderColor: interactive ? "rgba(255,214,10,.9)" : "rgba(255,255,255,.35)", duration: 0.4 });
    };
    const loop = () => {
      ringPos.x += (pos.x - ringPos.x) * 0.16;
      ringPos.y += (pos.y - ringPos.y) * 0.16;
      d.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%,-50%)`;
      r.style.transform = `translate3d(${ringPos.x}px, ${ringPos.y}px, 0) translate(-50%,-50%)`;
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener("pointermove", move);
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("pointermove", move);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-[500] hidden lg:block">
      <div ref={dot} className="absolute h-1.5 w-1.5 rounded-full bg-solar mix-blend-screen" />
      <div ref={ring} className="absolute h-8 w-8 rounded-full border border-white/35" />
    </div>
  );
}

export default function App() {
  const [loading, setLoading] = useState(true);
  const onDone = useCallback(() => setLoading(false), []);

  useEffect(() => {
    document.documentElement.style.overflow = loading ? "hidden" : "";
    if (!loading) {
      const id = window.setTimeout(() => ScrollTrigger.refresh(), 300);
      return () => window.clearTimeout(id);
    }
  }, [loading]);

  useSmoothScroll(!loading);

  return (
    <div className="relative min-h-screen w-full overflow-x-clip">
      <Backdrop />
      <Cursor />

      {loading && <Preloader onDone={onDone} />}

      {!loading && (
        <>
          <Nav />
          <main className="relative z-10">
            <Hero />
            <About />
            <Skills />
            <Projects />
            <Experience />
            <Certifications />
            <Dashboard />
            <Contact />
          </main>
        </>
      )}
    </div>
  );
}
