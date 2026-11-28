import ProjectsGrid from "../sections/ProjectsGrid";
import Contact from "../components/Contact";
import PageHero from "../sections/PageHero";
import { Reveal } from "../components/Reveal";
import { PageSEO } from "../components/PageSEO";

function Projects() {
  return (
    <main className="min-h-screen bg-white sm:m-2 sm:rounded-t-4xl overflow-hidden">
      <PageSEO
        title="Projetos | Leonardo Lyrio – Frontend Developer"
        ogTitle="Meus Projetos | Leonardo Lyrio"
        description="Confira os projetos desenvolvidos por Leonardo Lyrio com foco em performance, design limpo, responsividade e excelente experiência de uso."
        path="/projects"
      />

      <Reveal>
        <PageHero />
      </Reveal>
      <Reveal delay={0.2}>
        <ProjectsGrid headingAs="h1" />
      </Reveal>
      <Reveal delay={0.4}>
        <Contact />
      </Reveal>
    </main>
  );
}

export default Projects;
