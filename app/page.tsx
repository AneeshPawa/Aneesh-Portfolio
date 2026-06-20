import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="pt-xl overflow-hidden">
        <Hero />
        <Experience />
        <Skills />
        <Projects />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
