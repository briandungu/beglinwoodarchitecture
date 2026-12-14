import Preloader from "@/components/Preloader";
import Hero from "@/components/Hero";
import Manifesto from "@/components/Manifesto";
import FeaturedProjects from "@/components/FeaturedProjects";
import Sectors from "@/components/Sectors";
import Services from "@/components/Services";
import Marquee from "@/components/Marquee";
import Process from "@/components/Process";
import Directors from "@/components/Directors";
import Press from "@/components/Press";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Preloader />
      <main>
        <Hero />
        <Manifesto />
        <FeaturedProjects />
        <Sectors />
        <Services />
        <Marquee />
        <Process />
        <Directors />
        <Press />
        <Contact />
      </main>
    </>
  );
}
