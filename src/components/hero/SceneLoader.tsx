"use client";

import dynamic from "next/dynamic";
import { Component, useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";

const Scene = dynamic(() => import("./Scene"), { ssr: false });

function Fallback() {
  return (
    <div className="absolute inset-0 grid place-items-center p-6">
      <div className="glass w-full max-w-md rounded-2xl p-6 font-mono text-xs leading-7 text-fog shadow-[0_30px_90px_-30px_#9b5cff] sm:text-sm">
        <p><span className="text-violet">const</span> engineer = {"{"}</p>
        <p className="pl-4">name: <span className="text-cyan">&quot;Mahalakshmi&quot;</span>,</p>
        <p className="pl-4">based: <span className="text-cyan">&quot;London, UK&quot;</span>,</p>
        <p className="pl-4">stack: [<span className="text-cyan">&quot;React&quot;</span>, <span className="text-cyan">&quot;Next.js&quot;</span>,</p>
        <p className="pl-12"><span className="text-cyan">&quot;Node.js&quot;</span>, <span className="text-cyan">&quot;MongoDB&quot;</span>],</p>
        <p>{"};"}</p>
      </div>
    </div>
  );
}

class Boundary extends Component<{ children: React.ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() { return this.state.failed ? <Fallback /> : this.props.children; }
}

function hasWebGL() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch { return false; }
}

export default function SceneLoader() {
  const ref = useRef<HTMLDivElement>(null);
  const [gl, setGl] = useState<boolean | null>(null);
  const [active, setActive] = useState(true);
  const reduced = useReducedMotion();
  useEffect(() => {
    let id = 0;
    const start = () => { id = window.setTimeout(() => setGl(hasWebGL()), 900); };
    if (document.readyState === "complete") start(); else addEventListener("load", start, { once: true });
    const io = new IntersectionObserver(([e]) => setActive(e.isIntersecting));
    if (ref.current) io.observe(ref.current);
    return () => { clearTimeout(id); removeEventListener("load", start); io.disconnect(); };
  }, []);
  return (
    <div ref={ref} aria-hidden className="relative h-[19rem] w-full sm:h-[26rem] lg:h-[36rem]">
      {gl === false && <Fallback />}
      {gl && <Boundary><Scene animate={!reduced} active={active} /></Boundary>}
    </div>
  );
}
