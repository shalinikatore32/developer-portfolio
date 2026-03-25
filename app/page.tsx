import Hero from "@/components/hero/Hero";
import About from "@/components/about/About";
import Skills from "@/components/skills/Skills";
import Projects from "@/components/projects/Projects";
import Experience from "@/components/timeline/Experience";
import Contact from "@/components/contact/Contact";
import Footer from "@/components/footer/Footer";
import Education from "@/components/education/Education";

export default function Page() {
  return (
    <main className="overflow-x-hidden">
      <Hero />

      <About />

      <Skills />

      <Projects />

      <Experience />

      <Education />

      <Contact />

      <Footer />
    </main>
  );
}
