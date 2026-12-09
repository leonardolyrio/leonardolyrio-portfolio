import { Link } from "react-router-dom";
import project1Photo from "../assets/barbearia-casa-do-corte-banner.webp";
import asciiArtPhoto from "../assets/ascii-art-banner.webp";
import { ArrowRight } from "lucide-react";
import ProjectCard, { type ProjectItem } from "../components/ProjectCard";

const PROJECTS: ProjectItem[] = [
  {
    id: "1",
    name: "Casa do Corte",
    subtitle: "Site moderno e funcional para barbearia",
    description:
      "Interface focada em conversão, com fluxo de agendamento simplificado e design responsivo.",
    role: "Direção, testes e refinamento meus",
    photo: project1Photo,
    domain: "barbearia-casa-do-corte.vercel.app",
    category: "Web & Design",
    year: "2026",
    stack: ["React", "Tailwind CSS", "JavaScript"],
    githubUrl: "https://github.com/leonardolyrio/barbearia-casa-do-corte",
    liveUrl: "https://barbearia-casa-do-corte.vercel.app/",
  },
  {
    id: "2",
    name: "ASCII Art",
    subtitle: "Animações procedurais em ASCII para Reels",
    description:
      "Coleção de cenas animadas em ASCII, incluindo Gargantua, globo de neve e trenó do Papai Noel, exportadas em vídeo vertical.",
    role: "Ideias e direção visual minhas",
    photo: asciiArtPhoto,
    domain: "github.com/leonardolyrio/ascii-art",
    category: "Experimento",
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
  const displayedProjects = limit ? PROJECTS.slice(0, limit) : PROJECTS;

  return (
    <section className="flex flex-col items-center gap-12 md:gap-16 px-6 py-16 md:py-24 w-full">
      {/* Cabeçalho da Seção */}
      <div className="flex flex-col items-center gap-4 text-center">
        <Heading className="text-[clamp(2rem,4vw,3rem)] font-semibold tracking-tight text-zinc-900">
          Meus Projetos
        </Heading>
        <p className="max-w-150 text-[clamp(1rem,1.5vw,1.125rem)] leading-relaxed text-zinc-600">
          Uma seleção de projetos, desde experimentos simples até sistemas mais estruturados.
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
          Ver todos os projetos
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" aria-hidden="true" />
        </Link>
      )}
    </section>
  );
}

export default ProjectsGrid;
