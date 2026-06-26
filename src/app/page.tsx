import { ParallaxBackground } from "@/components/site/parallax-background";
import { CursorGlow } from "@/components/site/cursor-glow";
import { ScrollProgress } from "@/components/site/scroll-progress";
import { Navbar } from "@/components/site/navbar";
import { Hero } from "@/components/site/hero";
import { Marquee } from "@/components/site/marquee";
import { Services } from "@/components/site/services";
import { Process } from "@/components/site/process";
import { Work } from "@/components/site/work";
import { Stats } from "@/components/site/stats";
import { Studio } from "@/components/site/studio";
import { Testimonials } from "@/components/site/testimonials";
import { TechStack } from "@/components/site/tech-stack";
import { Contact } from "@/components/site/contact";
import { Footer } from "@/components/site/footer";

export default function Home() {
  return (
    <div className="relative flex min-h-screen flex-col">
      {/* Fixed full-viewport background that shifts with scroll */}
      <ParallaxBackground />
      {/* Soft glow that follows the cursor (desktop only) */}
      <CursorGlow />
      {/* Top scroll progress bar */}
      <ScrollProgress />

      <Navbar />

      <main className="relative z-10 flex-1">
        <Hero />
        <Marquee />
        <Services />
        <Process />
        <Work />
        <Stats />
        <Studio />
        <Testimonials />
        <TechStack />
        <Contact />
      </main>

      {/* Sticky footer — pushed to bottom by flex-1 main */}
      <Footer />
    </div>
  );
}
