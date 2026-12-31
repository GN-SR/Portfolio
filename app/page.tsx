import "./polish.css";
import Motion from "@/components/ui/Motion";
import SiteHeader from "@/components/layout/SiteHeader";
import Hero from "@/components/sections/Hero";
import Overview from "@/components/sections/Overview";
import Experience from "@/components/sections/Experience";
import Skills from "@/components/sections/Skills";
import Projects from "@/components/sections/Projects";
import Social from "@/components/sections/Social";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return <>
    <Motion />
    <SiteHeader />
    <main className="wrap">
      <Hero />
      <Overview />
      <Experience />
      <Skills />
      <Projects />
      <div className="connect"><Social /><Contact /></div>
    </main>
  </>;
}
