import { ExternalLink, Lock } from "lucide-react";
import { projects } from "@/data/content";
import { GitHubIcon } from "../ui/icons";
import Mockup from "../ui/Mockup";
import Reveal from "../ui/Reveal";
import Tilt from "../ui/Tilt";

export default function Projects() {
  return (
    <section id="projects" className="section bg-[radial-gradient(50%_30%_at_10%_10%,#4c1d9526,transparent)]">
      <div className="wrap">
        <h2 className="h2">Featured engineering projects</h2>
        <p className="mt-4 text-fog">What each one solves, how it&apos;s built and what I did on it.</p>
        <div className="mt-14 space-y-8">
          {projects.map((p, i) => (
            <Reveal key={p.id}>
              <article aria-labelledby={`p-${p.id}`} className="glass grid items-center gap-8 rounded-[2rem] p-6 transition-colors duration-300 hover:border-violet/50 sm:p-9 lg:grid-cols-2 lg:gap-14">
                <Tilt className={i % 2 ? "lg:order-2" : ""}><Mockup id={p.id} /></Tilt>
                <div>
                  <p className="text-sm text-cyan">{p.category}</p>
                  <h3 id={`p-${p.id}`} className="mt-2 text-3xl font-medium tracking-tight sm:text-4xl">{p.title}</h3>
                  <p className="mt-4 text-fog">{p.description}</p>
                  <dl className="mt-6 space-y-4 text-sm">
                    <div><dt className="font-medium">Problem</dt><dd className="mt-1 text-fog">{p.problem}</dd></div>
                    <div><dt className="font-medium">Solution</dt><dd className="mt-1 text-fog">{p.solution}</dd><dd className="mt-2 text-fog">{p.features.join(", ")}.</dd></div>
                    <div className="border-l-2 border-violet pl-4"><dt className="font-medium">My contribution</dt><dd className="mt-1 text-snow">{p.contribution}</dd></div>
                  </dl>
                  <ul aria-label="Technology stack" className="mt-6 flex flex-wrap gap-2">{p.stack.map((s) => <li key={s} className="chip font-mono">{s}</li>)}</ul>
                  <div className="mt-7 flex flex-wrap gap-3">
                    {p.demo && <a className="btn btn-primary" href={p.demo} target="_blank" rel="noopener noreferrer">Live demo<ExternalLink className="size-4" /><span className="sr-only"> of {p.title}</span></a>}
                    {p.github
                      ? <a className="btn btn-ghost" href={p.github} target="_blank" rel="noopener noreferrer"><GitHubIcon className="size-4" />GitHub<span className="sr-only"> repository for {p.title}</span></a>
                      : <span className="inline-flex items-center gap-2 px-2 text-sm text-fog"><Lock className="size-4" />Code available on request</span>}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
