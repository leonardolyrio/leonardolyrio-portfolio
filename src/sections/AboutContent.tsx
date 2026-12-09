import { Code, GraduationCap } from "lucide-react";
import profilePhoto from "../assets/photo.webp";
import { useLanguage } from "../i18n-context";

const SKILLS = [
  "HTML",
  "CSS",
  "JavaScript",
  "React",
  "Tailwind CSS",
  "Git",
  "GitHub",
] as const;

function AboutContent() {
  const { t } = useLanguage();
  return (
    <section className="flex flex-col items-center gap-16 md:gap-24 px-6 py-16 md:py-24 w-full max-w-5xl mx-auto">
      {/* Seção Principal: Bio */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
        <div className="md:col-span-4 flex flex-col items-center md:items-start gap-6">
          <div className="w-48 h-48 md:w-64 md:h-64 rounded-4xl overflow-hidden shadow-sm border-4 border-white">
            <img
              src={profilePhoto}
              alt={t.about.photoAlt}
              width={736}
              height={736}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex flex-col gap-2 text-center md:text-left">
            <h3 className="text-xl font-bold text-zinc-900">Leonardo Lyrio</h3>
            <p className="text-zinc-500 text-sm">{t.about.role}</p>
          </div>
        </div>

        <div className="md:col-span-8 flex flex-col gap-6">
          <h1 className="text-[clamp(2rem,4vw,3rem)] font-bold tracking-tight text-zinc-900 leading-tight">
            {t.about.heading}
          </h1>
          <div className="space-y-4 text-[clamp(1rem,1.5vw,1.125rem)] leading-relaxed text-zinc-600">
            <p>
              {t.about.paragraph}
            </p>
          </div>
        </div>
      </div>

      {/* Seção de Detalhes: Educação & Habilidades */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full">
        <div className="p-8 bg-zinc-50 border border-zinc-200/70 rounded-4xl flex flex-col gap-6">
          <div className="flex items-center gap-3 text-zinc-900">
            <div className="w-10 h-10 rounded-xl bg-white border border-zinc-200 flex items-center justify-center shadow-sm">
              <GraduationCap className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-semibold">{t.about.focusTitle}</h3>
          </div>
          <div className="space-y-4">
            <div className="flex flex-col gap-1">
              <span className="font-medium text-zinc-800">{t.about.focusHeading}</span>
              <span className="text-sm text-zinc-500">{t.about.focusText}</span>
              <span className="text-xs text-zinc-400 italic">{t.about.focusNote}</span>
            </div>
          </div>
        </div>

        <div className="p-8 bg-zinc-50 border border-zinc-200/70 rounded-4xl flex flex-col gap-6">
          <div className="flex items-center gap-3 text-zinc-900">
            <div className="w-10 h-10 rounded-xl bg-white border border-zinc-200 flex items-center justify-center shadow-sm">
              <Code className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-semibold">{t.about.skillsTitle}</h3>
          </div>
          <div className="flex flex-col gap-4">
            <div className="flex flex-wrap gap-2">
              {SKILLS.map((skill) => (
                <span key={skill} className="px-3 py-1 bg-white border border-zinc-200 rounded-full text-xs font-medium text-zinc-600">
                  {skill}
                </span>
              ))}
            </div>
            <div className="flex flex-col gap-2">
              <span className="text-sm font-medium text-zinc-800">{t.about.learningTitle}</span>
              <div className="flex flex-wrap gap-2">
                {t.about.learning.map((skill) => (
                  <span key={skill} className="px-3 py-1 bg-white border border-zinc-200/70 rounded-full text-xs font-medium text-zinc-500">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutContent;
