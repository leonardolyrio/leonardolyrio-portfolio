import Hero from "../sections/Hero";
import ProjectsGrid from "../sections/ProjectsGrid";
import Contact from "../components/Contact";
import { Reveal } from "../components/Reveal";
import { PageSEO } from "../components/PageSEO";

function Home() {
  return (
    <main>
      <PageSEO
        title="Leonardo Lyrio | Full Stack Developer in training"
        description="Portfólio de Leonardo Lyrio, desenvolvedor full stack em formação. Projetos web, experimentos com código e interfaces com atenção aos detalhes."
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