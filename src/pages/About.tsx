import AboutContent from "../sections/AboutContent";
import Contact from "../components/Contact";
import PageHero from "../sections/PageHero";
import { Reveal } from "../components/Reveal";
import { PageSEO } from "../components/PageSEO";

function About() {
  return (
    <main className="min-h-screen bg-white sm:m-2 sm:rounded-t-4xl overflow-hidden">
      <PageSEO
        title="Sobre Mim | Leonardo Lyrio – Full Stack Developer in training"
        ogTitle="Sobre Mim | Leonardo Lyrio"
        description="Conheça Leonardo Lyrio, desenvolvedor full stack em formação, sua base em HTML, CSS e Tailwind e os estudos atuais em JavaScript, React, Node.js e Linux."
        path="/about"
      />

      <Reveal>
        <PageHero />
      </Reveal>
      <Reveal delay={0.2}>
        <AboutContent />
      </Reveal>
      <Reveal delay={0.4}>
        <Contact />
      </Reveal>
    </main>
  );
}

export default About;
