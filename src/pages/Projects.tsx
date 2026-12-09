import ProjectsGrid from "../sections/ProjectsGrid";
import Contact from "../components/Contact";
import PageHero from "../sections/PageHero";
import { Reveal } from "../components/Reveal";
import { PageSEO } from "../components/PageSEO";
import { useLanguage } from "../i18n-context";

function Projects() {
  const { t } = useLanguage();
  return (
    <main className="min-h-screen bg-white sm:m-2 sm:rounded-t-4xl overflow-hidden">
      <PageSEO
        title={t.seo.projectsTitle}
        ogTitle={t.seo.projectsOgTitle}
        description={t.seo.projectsDescription}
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
