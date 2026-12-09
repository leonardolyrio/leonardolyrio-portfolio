import Hero from "../sections/Hero";
import ProjectsGrid from "../sections/ProjectsGrid";
import Contact from "../components/Contact";
import { Reveal } from "../components/Reveal";
import { PageSEO } from "../components/PageSEO";
import { useLanguage } from "../i18n-context";

function Home() {
  const { t } = useLanguage();
  return (
    <main>
      <PageSEO
        title={t.seo.homeTitle}
        description={t.seo.homeDescription}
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