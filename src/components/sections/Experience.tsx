import { ArrowUpRight, Briefcase, GraduationCap } from "lucide-react";
import { education, freelance, internships, webWork } from "@/data/content";
import Reveal from "../ui/Reveal";

function Item({ period, title, place, detail }: { period?: string; title: string; place?: string; detail?: string }) {
  return (
    <li className="group relative pb-9 pl-8 last:pb-0">
      <span aria-hidden className="absolute top-1.5 -left-[7px] size-3.5 rounded-full border-2 border-violet bg-ink transition-shadow duration-300 group-hover:shadow-[0_0_0_6px_#9b5cff22]" />
      {period && <p className="font-mono text-xs text-cyan">{period}</p>}
      <h4 className="mt-1 text-lg font-medium">{title}</h4>
      {place && <p className="text-fog">{place}</p>}
      {detail && <p className="mt-1.5 text-sm text-fog">{detail}</p>}
    </li>
  );
}

export default function Experience() {
  return (
    <section id="experience" className="section border-t border-line/60">
      <div className="wrap">
        <h2 className="h2">Engineering journey</h2>
        <div className="mt-14 grid gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <h3 className="mb-8 flex items-center gap-3 text-xl"><Briefcase className="size-5 text-violet" />Experience</h3>
            <ol className="border-l border-line">
              {internships.length
                ? internships.map((r) => <Item key={r.place + r.period} {...r} />)
                : <Item title="Engineering and STEM internships" detail="Three internships across engineering and STEM. Employers, dates and responsibilities are on my resume." />}
              <Item title={freelance.title} place="Independent" detail={freelance.detail} />
            </ol>
          </Reveal>
          <Reveal>
            <h3 className="mb-8 flex items-center gap-3 text-xl"><GraduationCap className="size-5 text-violet" />Education</h3>
            <ol className="border-l border-line">{education.map((e) => <Item key={e.title} {...e} />)}</ol>
          </Reveal>
        </div>
        <div className="mt-24">
          <h3 className="text-2xl font-medium sm:text-3xl">Web Development Experience</h3>
          <ul className="mt-8 divide-y divide-line border-y border-line">
            {webWork.map((w) => (
              <li key={w.title}>
                <a href={w.href} target="_blank" rel="noopener noreferrer" className="group grid gap-3 py-7 transition-colors hover:bg-navy/70 md:grid-cols-[1fr_1.5fr_auto] md:items-center md:gap-8 md:px-4">
                  <div><h4 className="font-display text-xl">{w.title}</h4><p className="mt-1 font-mono text-xs text-cyan">{w.stack}</p></div>
                  <ul className="list-disc space-y-1 pl-5 text-sm text-fog">{w.points.map((p) => <li key={p}>{p}</li>)}</ul>
                  <span className="inline-flex items-center gap-1.5 text-sm">Visit site<ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
