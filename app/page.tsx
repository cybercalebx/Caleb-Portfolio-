import Chrome from "@/components/Chrome";
import Hero from "@/components/Hero";
import Automation from "@/components/Automation";
import Security from "@/components/Security";
import Projects from "@/components/Projects";
import { About, Credentials } from "@/components/About";
import Contact from "@/components/Contact";
import Assistant from "@/components/Assistant";

export default function Home() {
  return (
    <>
      <Chrome />
      <main id="main">
        <Hero />
        <Automation />
        <Security />
        <Projects />
        <About />
        <Credentials />
        <Contact />
      </main>
      <Assistant />
    </>
  );
}
