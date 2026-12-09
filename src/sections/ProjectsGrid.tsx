import { Link } from "react-router-dom";
import project1Photo from "../assets/barbearia-casa-do-corte-banner.webp";
import asciiArtPhoto from "../assets/ascii-art-banner.webp";
import asciiArtHover from "../assets/ascii-art-hover.webp";
import { ArrowRight } from "lucide-react";
import ProjectCard, { type ProjectItem } from "../components/ProjectCard";
import { useLanguage } from "../i18n-context";

const PROJECTS: Omit<ProjectItem, "subtitle" | "description" | "role" | "category">[] = [
  {
    id: "casa-do-corte",
    name: "Casa do Corte",
    photo: project1Photo,
    domain: "barbearia-casa-do-corte.vercel.app",
    year: "2026",
    stack: ["HTML", "CSS", "JavaScript"],
    githubUrl: "https://github.com/leonardolyrio/barbearia-casa-do-corte",
    liveUrl: "https://barbearia-casa-do-corte.vercel.app/",
  },
  {
    id: "ascii-art",
    name: "ASCII Art",
    photo: asciiArtPhoto,
    hoverPhoto: asciiArtHover,
    domain: "github.com/leonardolyrio/ascii-art",
    year: "2026",
    stack: ["Python", "NumPy", "pygame-ce"],
    githubUrl: "https://github.com/leonardolyrio/ascii-art",
    liveUrl: "https://github.com/leonardolyrio/ascii-art",
  },
];

function ProjectsGrid({
  showViewAllButton = false,
  limit,
  headingAs: Heading = "h2",
}: {
  showViewAllButton?: boolean;
  limit?: number;
  headingAs?: "h1" | "h2";
}) {
  const { t } = useLanguage();
  const localizedProjects: ProjectItem[] = PROJECTS.map((project) => ({
    ...project,
    ...t.projects.items[project.id as keyof typeof t.projects.items],
  }));
  const displayedProjects = limit
    ? localizedProjects.slice(0, limit)
    : localizedProjects;

  return (
    <section className="flex flex-col items-center gap-12 md:gap-16 px-6 py-16 md:py-24 w-full">
      {/* Cabeçalho da Seção */}
      <div className="flex flex-col items-center gap-4 text-center">
        <Heading className="text-[clamp(2rem,4vw,3rem)] font-semibold tracking-tight text-zinc-900">
          {t.projects.title}
        </Heading>
        <p className="max-w-150 text-[clamp(1rem,1.5vw,1.125rem)] leading-relaxed text-zinc-600">
          {t.projects.description}
        </p>
      </div>

      {/* Grid de Projetos - Limitado a max-w-5xl para alinhamento perfeito no desktop */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 w-full max-w-5xl items-stretch">
        {displayedProjects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>

      {/* Botão de Ver Todos */}
      {showViewAllButton && (
        <Link
          to="/projects"
          className="group flex items-center gap-2 px-5 py-2.5 bg-white border border-zinc-200 rounded-xl text-sm font-medium text-zinc-800 shadow-sm hover:bg-zinc-50 transition-colors cursor-pointer mt-4"
        >
          {t.projects.viewAll}
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" aria-hidden="true" />
        </Link>
      )}
    </section>
  );
}

export default ProjectsGrid;
