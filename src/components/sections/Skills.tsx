"use client";
import { useState } from "react";
import { skills } from "@/data/content";

export default function Skills() {
  const [sel, setSel] = useState<string | null>(null);
  return (
    <section id="skills" className="section bg-navy/50">
      <div className="wrap">
        <h2 className="h2">Technical skills</h2>
        <div className="mt-10 flex flex-wrap gap-2" role="group" aria-label="Filter skills by group">
          {[null, ...skills.map((s) => s.group)].map((g) => (
            <button key={g ?? "all"} type="button" aria-pressed={sel === g} onClick={() => setSel(g)} className={`min-h-10 rounded-full border px-4 text-sm transition-colors ${sel === g ? "border-violet/60 bg-violet/15 text-snow" : "border-line text-fog hover:text-snow"}`}>
              {g ?? "All"}
            </button>
          ))}
        </div>
        <div className="mt-8 divide-y divide-line border-y border-line">
          {skills.filter((s) => !sel || s.group === sel).map((s) => (
            <div key={s.group} className="grid gap-4 py-6 md:grid-cols-[15rem_1fr] md:items-baseline">
              <h3 className="text-lg">{s.group}</h3>
              <ul className="flex flex-wrap gap-2.5">
                {s.items.map((i) => <li key={i} className="rounded-xl border border-line bg-ink px-3.5 py-2 font-mono text-[13px] text-fog transition-all duration-200 hover:-translate-y-0.5 hover:border-cyan/50 hover:text-snow">{i}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
