import About from "@/components/sections/About";
import Achievements from "@/components/sections/Achievements";
import Contact from "@/components/sections/Contact";
import Experience from "@/components/sections/Experience";
import Growth from "@/components/sections/Growth";
import Hero from "@/components/sections/Hero";
import Projects from "@/components/sections/Projects";
import Skills from "@/components/sections/Skills";
import CursorGlow from "@/components/ui/CursorGlow";
import Nav from "@/components/ui/Nav";
import { getResume } from "@/lib/resume";

export default function Home() {
  const resume = getResume();
  return (
    <>
      <div className="loader" aria-hidden><span>npm run portfolio</span></div>
      <a href="#main" className="sr-only z-[110] rounded-full bg-violet px-4 py-2 focus:not-sr-only focus:fixed focus:top-3 focus:left-3">Skip to content</a>
      <Nav resume={resume} />
      <main id="main">
        <Hero resume={resume} />
        <About />
        <Projects />
        <Experience />
        <Skills />
        <Achievements />
        <Growth />
        <Contact resume={resume} />
      </main>
      <CursorGlow />
    </>
  );
}
