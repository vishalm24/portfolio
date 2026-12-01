import Contact from "@/components/Contact";
import Experience from "@/components/Experience";
import Expertise from "@/components/Expertise";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Projects from "@/components/Projects";
import { profile } from "@/data/portfolio";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Marquee />
        <Expertise />
        <Experience />
        <Projects />
        <Contact />
      </main>
      <footer className="mx-auto flex max-w-300 flex-wrap justify-between gap-3 px-5 pb-10 font-mono text-xs text-muted sm:px-8">
        <span>
          © 2026 {profile.name}
        </span>
        <span>Designed &amp; built by Vishal · Mumbai</span>
      </footer>
    </>
  );
}
