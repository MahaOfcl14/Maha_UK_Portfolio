"use client";
import { animate, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";

export default function Counter({ value, decimals = 0, suffix = "" }: { value: number; decimals?: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.6 });
  const reduced = useReducedMotion();
  useEffect(() => {
    const el = ref.current;
    if (!el || !seen || reduced) return;
    const c = animate(0, value, { duration: 1.4, ease: [0.2, 0.7, 0.2, 1], onUpdate: (v) => { el.textContent = v.toFixed(decimals) + suffix; } });
    return () => { c.stop(); el.textContent = value.toFixed(decimals) + suffix; };
  }, [seen, reduced, value, decimals, suffix]);
  return (<><span className="sr-only">{value.toFixed(decimals) + suffix}</span><span aria-hidden ref={ref}>{value.toFixed(decimals) + suffix}</span></>);
}
