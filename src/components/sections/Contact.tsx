import { Download, Mail, MapPin } from "lucide-react";
import { contact, site } from "@/data/content";
import type { Resume } from "@/lib/resume";
import ContactForm from "../ui/ContactForm";
import { GitHubIcon, LinkedInIcon } from "../ui/icons";
import Reveal from "../ui/Reveal";

export default function Contact({ resume }: { resume: Resume }) {
  return (
    <>
      <section id="contact" className="section bg-[radial-gradient(60%_60%_at_50%_100%,#4c1d9540,transparent)]">
        <Reveal className="wrap grid gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-20">
          <div>
            <h2 className="text-[clamp(2.4rem,5.5vw,4.25rem)] leading-[1.04] font-medium tracking-[-0.03em]">{contact.heading}</h2>
            <p className="mt-6 max-w-lg text-lg text-fog">{contact.support}</p>
            <address className="mt-9 space-y-3 not-italic">
              <p><a className="inline-flex items-center gap-3 break-all hover:text-cyan" href={`mailto:${site.email}`}><Mail className="size-5 shrink-0 text-violet" />{site.email}</a></p>
              <p><a className="inline-flex items-center gap-3 hover:text-cyan" href={site.linkedin} target="_blank" rel="noopener noreferrer"><LinkedInIcon className="size-5 text-violet" />linkedin.com/in/mahalakshmi-manohar</a></p>
              <p><a className="inline-flex items-center gap-3 hover:text-cyan" href={site.github} target="_blank" rel="noopener noreferrer"><GitHubIcon className="size-5 text-violet" />github.com/{site.githubUser}</a></p>
              <p className="flex items-center gap-3"><MapPin className="size-5 text-violet" />{site.location}</p>
            </address>
            <div className="mt-9 grid gap-3 sm:grid-cols-2 sm:max-w-md">
              <a className="btn btn-primary" href={`mailto:${site.email}`}><Mail className="size-4" />Email me</a>
              <a className="btn btn-ghost" href={site.linkedin} target="_blank" rel="noopener noreferrer"><LinkedInIcon className="size-4" />LinkedIn</a>
              <a className="btn btn-ghost" href={site.github} target="_blank" rel="noopener noreferrer"><GitHubIcon className="size-4" />GitHub</a>
              <a className="btn btn-ghost" href={resume.href} download={resume.download}>{resume.download ? <Download className="size-4" /> : <Mail className="size-4" />}{resume.label}</a>
            </div>
            {site.showVisaNote && <p className="mt-8 max-w-lg border-l-2 border-line pl-4 text-sm text-fog">{site.visaNote}</p>}
          </div>
          <ContactForm />
        </Reveal>
      </section>
      <footer className="border-t border-line/60 py-8">
        <div className="wrap flex flex-col justify-between gap-2 text-sm text-fog sm:flex-row">
          <p>© {new Date().getFullYear()} {site.name}</p>
          <p>Built with Next.js, TypeScript and React Three Fiber.</p>
        </div>
      </footer>
    </>
  );
}
