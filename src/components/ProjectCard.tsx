import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { GitHub } from "./icons/GitHub";
import { useLanguage } from "../i18n-context";

export interface ProjectItem {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  role: string;
  photo: string;
  hoverPhoto?: string;
  domain: string;
  category: string;
  year: string;
  stack: readonly string[];
  githubUrl: string;
  liveUrl: string;
}

interface ProjectCardProps {
  project: ProjectItem;
}

function ProjectCard({ project }: ProjectCardProps) {
  const { t } = useLanguage();
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef<HTMLElement>(null);
  const prefersReducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  useEffect(() => {
    if (!project.hoverPhoto || prefersReducedMotion || !cardRef.current) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          const image = new Image();
          image.src = project.hoverPhoto as string;
          observer.disconnect();
        }
      },
      { rootMargin: "200px" },
    );
    observer.observe(cardRef.current);
    return () => observer.disconnect();
  }, [project.hoverPhoto, prefersReducedMotion]);
  return (
    <article
      ref={cardRef}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => setIsHovered(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setIsHovered(false);
        }
      }}
      className="group relative flex flex-col h-full rounded-2xl border border-zinc-200/80 bg-white p-4 md:p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      {/* Preview com Moldura de Navegador Minimalista */}
      <div className="rounded-xl overflow-hidden border border-zinc-200/80 bg-zinc-50">
        <div className="h-7 px-3 flex items-center justify-between gap-3 border-b border-zinc-200/80 bg-zinc-50">
          <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
            <span className="w-2 h-2 rounded-full bg-zinc-300" />
            <span className="w-2 h-2 rounded-full bg-zinc-300" />
            <span className="w-2 h-2 rounded-full bg-zinc-300" />
          </div>
          <span className="text-[11px] font-medium text-zinc-600 truncate">
            {project.domain}
          </span>
        </div>

        <div className="overflow-hidden bg-zinc-100">
          <img
            src={
              isHovered && project.hoverPhoto && !prefersReducedMotion
                ? project.hoverPhoto
                : project.photo
            }
            alt={t.projects.previewAlt(project.name)}
            width={1415}
            height={743}
            loading="lazy"
            decoding="async"
            className="aspect-[16/10] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </div>
      </div>

      {/* Corpo do Card e Hierarquia Tipográfica */}
      <div className="flex flex-col flex-1 mt-4">
        <p className="text-xs font-medium tracking-wide text-zinc-600">
          {project.subtitle}
        </p>

        <h3 className="text-xl font-bold tracking-tight text-zinc-900 mt-1">
          {project.name}
        </h3>

        <p className="text-sm leading-relaxed text-zinc-600 mt-2 line-clamp-3">
          {project.description}
        </p>
        <p className="text-xs leading-relaxed text-zinc-500 mt-2">
          {project.role}
        </p>

        {/* Stack de Tecnologias */}
        <ul
          className="flex flex-wrap gap-1.5 mt-4"
          aria-label={t.projects.stackLabel(project.name)}
        >
          {project.stack.map((tech) => (
            <li
              key={tech}
              className="text-xs font-medium px-2.5 py-0.5 rounded-md bg-zinc-100 text-zinc-700 border border-zinc-200/70"
            >
              {tech}
            </li>
          ))}
        </ul>
      </div>

      {/* Rodapé com Metadados e CTA Explícito */}
      <footer className="mt-auto pt-5">
        <div className="pt-4 border-t border-zinc-200/80 flex items-center justify-between gap-3">
          <span className="text-xs font-medium text-zinc-600">
            {project.category} • {project.year}
          </span>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t.projects.githubLabel(project.name)}
              title={t.projects.githubTitle}
              className="relative z-10 inline-flex items-center justify-center w-8 h-8 rounded-lg border border-zinc-200 text-zinc-600 hover:text-zinc-950 hover:bg-zinc-50 hover:border-zinc-300 transition-colors focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
            >
              <GitHub className="w-4 h-4" />
            </a>

            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t.projects.liveLabel(project.name)}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-zinc-950 text-white text-xs font-semibold hover:bg-zinc-800 transition-colors whitespace-nowrap shrink-0 focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 after:content-[''] after:absolute after:inset-0 after:rounded-2xl after:z-0"
            >
              <span>{t.projects.viewProject}</span>
              <ArrowUpRight
                className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
      </footer>
    </article>
  );
}

export default ProjectCard;
