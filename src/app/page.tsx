import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import Architecture from "@/components/Architecture";
import Terminal from "@/components/Terminal";
import CodeSnippet from "@/components/CodeSnippet";
import Projects from "@/components/Projects";
import ContributionGrid from "@/components/ContributionGrid";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navigation />
      <main>
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Architecture />
        <Terminal />
        <CodeSnippet />
        <Projects />
        <ContributionGrid />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
