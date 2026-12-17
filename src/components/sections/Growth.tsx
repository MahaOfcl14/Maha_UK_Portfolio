import { growth } from "@/data/content";
import Reveal from "../ui/Reveal";

export default function Growth() {
  return (
    <section aria-labelledby="growth-h" className="border-t border-line/60 bg-navy/40 py-16 md:py-20">
      <Reveal className="wrap">
        <h2 id="growth-h" className="text-2xl font-medium tracking-tight sm:text-3xl">{growth.heading}</h2>
        <p className="mt-4 max-w-2xl text-fog">{growth.intro}</p>
        <ul className="mt-10 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-5">
          {growth.campaigns.map((c) => (
            <li key={c.client} className="border-t border-line pt-4">
              <h3 className="min-h-10 font-sans text-sm text-fog">{c.client}</h3>
              <p className="mt-2 font-display text-3xl">{c.headline}</p>
              <p className="text-sm">{c.unit}</p>
              <ul className="mt-2 space-y-0.5 text-xs text-fog">{c.more.map((m) => <li key={m}>{m}</li>)}</ul>
            </li>
          ))}
        </ul>
        <ul aria-label="Marketing and web tools" className="mt-10 flex flex-wrap gap-2">{growth.tools.map((t) => <li key={t} className="chip">{t}</li>)}</ul>
        <p className="mt-4 text-xs text-fog">{growth.note}</p>
      </Reveal>
    </section>
  );
}
