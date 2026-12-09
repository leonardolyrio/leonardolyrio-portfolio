import AboutContent from "../sections/AboutContent";
import Contact from "../components/Contact";
import PageHero from "../sections/PageHero";
import { Reveal } from "../components/Reveal";
import { PageSEO } from "../components/PageSEO";
import { useLanguage } from "../i18n-context";

function About() {
  const { t } = useLanguage();
  return (
    <main className="min-h-screen bg-white sm:m-2 sm:rounded-t-4xl overflow-hidden">
      <PageSEO
        title={t.seo.aboutTitle}
        ogTitle={t.seo.aboutOgTitle}
        description={t.seo.aboutDescription}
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
