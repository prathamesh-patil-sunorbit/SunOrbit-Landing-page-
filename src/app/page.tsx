import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { About } from "@/components/About";
import { Services } from "@/components/Services";
import { Projects } from "@/components/Projects";
import { CTA } from "@/components/CTA";
import { Footer } from "@/components/Footer";
import { Loader } from "@/components/Loader";
import { SmoothScroll } from "@/components/SmoothScroll";
import { ScrollReveal } from "@/components/ScrollReveal";

export default function HomePage() {
  return (
    <SmoothScroll>
      <Loader />
      <Navbar />
      <main className="relative">
        <Hero />
        <Marquee />
        <ScrollReveal>
          <About />
          <Services />
          <Projects />
          <CTA />
        </ScrollReveal>
        <Footer />
      </main>
    </SmoothScroll>
  );
}
