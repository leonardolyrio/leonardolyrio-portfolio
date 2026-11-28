import { Link } from "react-router-dom";
import GradientASCII from "./GradientASCII";
import CopyEmailButton from "./CopyEmailButton";
import { Mail, ArrowRight } from "lucide-react";
import { LinkedIn } from "./icons/LinkedIn";
import { GitHub } from "./icons/GitHub";
import { ASCII_BG_PROPS, SOCIAL_LINKS } from "../data/profile";

function Contact() {

  return (
    <section className="flex flex-col items-center justify-center px-4 py-16 md:py-24 w-full">
      <div className="w-full max-w-5xl relative isolate overflow-hidden flex flex-col md:flex-row items-center justify-between gap-12 md:gap-16 px-6 py-12 md:p-10 border border-zinc-200/80 rounded-[2.5rem] shadow-sm">
        {/* Background Animation */}
        <div className="pointer-events-none absolute inset-0 -z-10">
          <GradientASCII {...ASCII_BG_PROPS} />
        </div>

        {/* Textos e Botões (Alinhados à esquerda) */}
        <div className="flex flex-col gap-8 w-full md:w-1/2 text-left">
          <div className="flex flex-col gap-4">
            <h2 className="text-[clamp(2.5rem,5vw,3.5rem)] font-semibold tracking-tight text-zinc-900 leading-tight">
              Vamos nos conectar
            </h2>
            <p className="max-w-105 text-[clamp(1rem,1.5vw,1.125rem)] leading-relaxed text-zinc-700">
              Estou aberto a discutir novos projetos, ideias ou oportunidades. Entre em contato!
            </p>
          </div>

          <div className="flex flex-wrap items-start content-start justify-start gap-3 min-h-28 text-[14.5px] font-medium text-white mt-2">
            <CopyEmailButton variant="contact" />
            <Link
              to="/projects"
              className="group flex items-center gap-2 px-5 py-3 bg-white/90 backdrop-blur-sm border border-zinc-200 rounded-xl shadow-sm text-zinc-800 hover:bg-white transition-colors duration-200 shrink-0 whitespace-nowrap"
            >
              Veja os projetos
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Card Branco de Redes Sociais */}
        <div className="flex justify-center md:justify-end w-full md:w-1/2">
          <div className="w-80 max-w-sm h-70 flex flex-col items-center justify-center gap-8 bg-white p-10 rounded-4xl border border-zinc-200 shadow-sm">
            <ul className="flex items-center gap-4">
              <li>
                <a
                  href={SOCIAL_LINKS.email}
                  aria-label="Enviar e-mail para Leonardo Lyrio"
                  className="group w-12 h-12 flex items-center justify-center border border-zinc-200 rounded-xl hover:border-zinc-300 hover:bg-zinc-50 transition-all duration-200"
                >
                  <Mail className="w-5 h-5 text-zinc-600 group-hover:text-zinc-900" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={SOCIAL_LINKS.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Perfil de Leonardo Lyrio no LinkedIn"
                  className="group w-12 h-12 flex items-center justify-center border border-zinc-200 rounded-xl hover:border-zinc-300 hover:bg-zinc-50 transition-all duration-200"
                >
                  <LinkedIn className="w-5 h-5 text-zinc-600 group-hover:text-zinc-900" />
                </a>
              </li>
              <li>
                <a
                  href={SOCIAL_LINKS.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Perfil de Leonardo Lyrio no GitHub"
                  className="group w-12 h-12 flex items-center justify-center border border-zinc-200 rounded-xl hover:border-zinc-300 hover:bg-zinc-50 transition-all duration-200"
                >
                  <GitHub className="w-5 h-5 text-zinc-600 group-hover:text-zinc-900" />
                </a>
              </li>
            </ul>

            <div className="flex flex-col items-center gap-1.5 text-center">
              <p className="text-[13.5px] font-medium text-zinc-700">
                2026 &copy; Leonardo Lyrio
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
