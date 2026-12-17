"use client";
import { Menu, X } from "lucide-react";
import { MotionConfig, motion } from "motion/react";
import { useEffect, useState } from "react";
import { nav, site } from "@/data/content";
import type { Resume } from "@/lib/resume";

export default function Nav({ resume }: { resume: Resume }) {
  const [active, setActive] = useState<string>("home");
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => {
      let cur: string = "home";
      for (const [id] of nav) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top < innerHeight * 0.35) cur = id;
      }
      if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) cur = "contact";
      setActive(cur);
    };
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("keydown", onKey);
    return () => { removeEventListener("scroll", onScroll); removeEventListener("keydown", onKey); };
  }, []);
  return (
    <MotionConfig reducedMotion="user">
      <header className="fixed inset-x-0 top-3 z-50 px-3">
        <nav aria-label="Primary" className="mx-auto max-w-6xl rounded-3xl border border-line bg-ink/80 backdrop-blur-xl xl:rounded-full">
          <div className="flex items-center justify-between gap-3 py-2 pr-2 pl-5">
            <a href="#home" className="font-display font-medium tracking-tight" aria-label={`${site.name}, back to top`}>Mahalakshmi</a>
            <ul className="hidden items-center xl:flex">
              {nav.map(([id, label]) => (
                <li key={id}>
                  <a href={`#${id}`} aria-current={active === id ? "location" : undefined} className={`relative block rounded-full px-3.5 py-2 text-sm transition-colors ${active === id ? "text-snow" : "text-fog hover:text-snow"}`}>
                    {active === id && <motion.span layoutId="nav-pill" className="absolute inset-0 rounded-full border border-violet/40 bg-violet/15" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
                    <span className="relative">{label}</span>
                  </a>
                </li>
              ))}
            </ul>
            <div className="flex items-center gap-2">
              <a href={resume.href} download={resume.download} className="btn btn-primary !min-h-10 !py-2 !text-sm">{resume.download ? "Resume" : "Request resume"}</a>
              <button type="button" className="grid size-10 place-items-center rounded-full border border-line xl:hidden" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
                {open ? <X className="size-5" /> : <Menu className="size-5" />}
              </button>
            </div>
          </div>
          {open && (
            <ul id="mobile-menu" className="grid gap-1 border-t border-line p-3 xl:hidden">
              {nav.map(([id, label]) => (
                <li key={id}><a href={`#${id}`} onClick={() => setOpen(false)} className={`block rounded-2xl px-4 py-3 ${active === id ? "bg-violet/15 text-snow" : "text-fog"}`}>{label}</a></li>
              ))}
            </ul>
          )}
        </nav>
      </header>
    </MotionConfig>
  );
}
