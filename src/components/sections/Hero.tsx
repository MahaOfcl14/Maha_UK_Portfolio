import { ArrowDown, Download, Mail, MapPin } from "lucide-react";
import { hero, site } from "@/data/content";
import type { Resume } from "@/lib/resume";
import SceneLoader from "../hero/SceneLoader";
import { GitHubIcon } from "../ui/icons";

const d = (s: number) => ({ "--d": `${s}s` }) as React.CSSProperties;

export default function Hero({ resume }: { resume: Resume }) {
  return (
    <section id="home" className="relative isolate flex min-h-svh items-center overflow-hidden pt-24 pb-12">
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(60%_55%_at_78%_38%,#4c1d9540,transparent),radial-gradient(45%_45%_at_60%_85%,#0e749026,transparent)]" />
      <div className="wrap grid items-center gap-6 lg:grid-cols-[1.02fr_1fr]">
        <div>
          <p className="rise inline-flex items-center gap-3 rounded-full border border-line bg-navy/70 py-2 pr-4 pl-3 text-xs text-fog sm:text-sm">
            <span className="pulse-dot size-2 shrink-0 rounded-full bg-cyan" />{site.availability}
          </p>
          <p className="rise mt-8 font-mono text-sm tracking-[0.18em]" style={d(0.08)}>MAHALAKSHMI MANOHAR</p>
          <p className="rise mt-2 flex flex-wrap gap-x-6 gap-y-1 font-mono text-xs tracking-[0.14em] text-fog" style={d(0.12)}>
            <span>GRADUATE SOFTWARE ENGINEER</span>
            <span className="inline-flex items-center gap-1.5"><MapPin className="size-3.5 text-cyan" />LONDON, UK</span>
          </p>
          <h1 className="mt-6 text-[clamp(2.6rem,6.4vw,5rem)] leading-[1.01] font-medium tracking-[-0.035em]">{hero.heading}</h1>
          <p className="mt-6 max-w-xl text-lg text-fog">{hero.support}</p>
          <p className="rise mt-3 text-sm text-fog/90" style={d(0.32)}>React, Next.js, TypeScript, Node.js, Express and MongoDB.</p>
          <div className="rise mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap" style={d(0.38)}>
            <a className="btn btn-primary" href="#projects">Explore My Work<ArrowDown className="size-4" /></a>
            <a className="btn btn-ghost" href={site.github} target="_blank" rel="noopener noreferrer"><GitHubIcon className="size-4" />View GitHub</a>
            <a className="btn btn-ghost" href={resume.href} download={resume.download}>{resume.download ? <Download className="size-4" /> : <Mail className="size-4" />}{resume.label}</a>
          </div>
        </div>
        <div className="rise" style={d(0.2)}><SceneLoader /></div>
      </div>
    </section>
  );
}
