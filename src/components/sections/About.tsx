import { about, metrics } from "@/data/content";
import Counter from "../ui/Counter";
import Reveal from "../ui/Reveal";

export default function About() {
  return (
    <section id="about" className="section border-t border-line/60">
      <div className="wrap grid gap-14 lg:grid-cols-[1fr_1.05fr] lg:gap-20">
        <Reveal>
          <h2 className="h2">{about.heading}</h2>
          <div className="mt-7 max-w-xl space-y-4 text-fog">{about.body.map((p) => <p key={p}>{p}</p>)}</div>
        </Reveal>
        <div>
          <h3 className="sr-only">Engineering snapshot</h3>
          <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-3">
            {metrics.map((m) => (
              <div key={m.label} className="flex flex-col-reverse justify-end gap-2 bg-navy p-5 sm:p-6">
                <dt className="text-sm text-fog">{m.label}</dt>
                <dd className="font-display text-3xl tabular-nums sm:text-4xl"><Counter value={m.value} decimals={m.decimals} suffix={m.suffix} /></dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
