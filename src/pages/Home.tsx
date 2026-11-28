import Hero from "../sections/Hero";
import ProjectsGrid from "../sections/ProjectsGrid";
import Contact from "../components/Contact";
import { Reveal } from "../components/Reveal";
import { PageSEO } from "../components/PageSEO";

function Home() {
  return (
    <main>
      <PageSEO
        title="Leonardo Lyrio | Frontend Developer"
        description="Explore o portfólio de Leonardo Lyrio, desenvolvedor frontend e entusiasta de IA. Conheça projetos web modernos, performáticos e bem estruturados."
        path="/"
      />

      <Hero />
      <Reveal delay={0.2}>
        <ProjectsGrid limit={3} showViewAllButton />
      </Reveal>
      <Reveal delay={0.4}>
        <Contact />
      </Reveal>
    </main>
  );
}

export default Home;