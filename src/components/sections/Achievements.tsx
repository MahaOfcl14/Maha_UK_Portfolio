import { ArrowUpRight, Award, Code2, Terminal } from "lucide-react";
import { achievements, certifications, projects, site } from "@/data/content";
import { GitHubIcon } from "../ui/icons";
import Reveal from "../ui/Reveal";

async function getGitHub() {
  try {
    const res = await fetch(`https://api.github.com/users/${site.githubUser}`, { next: { revalidate: 86400 }, signal: AbortSignal.timeout(5000), headers: { Accept: "application/vnd.github+json" } });
    if (!res.ok) return null;
    const d: { public_repos?: number } = await res.json();
    return typeof d.public_repos === "number" ? d.public_repos : null;
  } catch { return null; }
}

export default async function Achievements() {
  const repos = await getGitHub();
  const profiles = [
    { name: "GitHub", handle: site.githubUser, href: site.github, note: repos !== null ? `${repos} public repositories` : "Code and projects", Icon: GitHubIcon },
    { name: "LeetCode", handle: "mahalakshmi1417", href: site.leetcode, note: "Problem solving", Icon: Code2 },
    { name: "HackerRank", handle: "Mahalakshmi82100", href: site.hackerrank, note: "Badges and certificates", Icon: Terminal },
  ];
  return (
    <section id="achievements" className="section">
      <div className="wrap">
        <h2 className="h2">Achievements and certifications</h2>
        <Reveal className="mt-12 grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
          <ul className="space-y-3">
            {achievements.map((a) => (
              <li key={a.label} className="glass flex items-baseline gap-5 rounded-2xl px-6 py-5">
                <span className="w-28 shrink-0 bg-gradient-to-r from-violet to-cyan bg-clip-text font-display text-3xl text-transparent">{a.value}</span>
                <span className="text-fog">{a.label}</span>
              </li>
            ))}
          </ul>
          <ul className="divide-y divide-line border-y border-line">
            {certifications.map((c) => (
              <li key={c.name} className="flex items-start gap-4 py-5">
                <Award aria-hidden className="mt-0.5 size-5 shrink-0 text-violet" />
                <div><p>{c.name}</p><p className="text-sm text-fog">{c.issuer}</p></div>
              </li>
            ))}
          </ul>
        </Reveal>
        <h3 className="mt-20 text-2xl font-medium sm:text-3xl">Coding profiles</h3>
        <ul className="mt-8 grid gap-4 md:grid-cols-3">
          {profiles.map(({ name, handle, href, note, Icon }) => (
            <li key={name}>
              <a href={href} target="_blank" rel="noopener noreferrer" className="glass group block h-full rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-cyan/50">
                <span className="flex items-center justify-between"><Icon className="size-7" /><ArrowUpRight className="size-5 text-fog transition-colors group-hover:text-cyan" /></span>
                <span className="mt-6 block font-display text-xl">{name}</span>
                <span className="mt-1 block font-mono text-xs text-fog">{handle}</span>
                <span className="mt-3 block text-sm text-fog">{note}</span>
              </a>
            </li>
          ))}
        </ul>
        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
          <span className="text-fog">Repositories</span>
          {projects.filter((p) => p.github).map((p) => <a key={p.id} href={p.github} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-10 items-center gap-1 underline decoration-line underline-offset-4 hover:decoration-cyan">{p.title}</a>)}
        </div>
      </div>
    </section>
  );
}
