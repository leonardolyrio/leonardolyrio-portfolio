import { Link } from "react-router-dom";
import profilePhoto from "../assets/photo.webp";
import GradientASCII from "../components/GradientASCII";
import CopyEmailButton from "../components/CopyEmailButton";
import { ArrowRight } from "lucide-react";
import { ASCII_BG_PROPS } from "../data/profile";

function Hero() {

  return (
    <section className="relative isolate overflow-hidden min-h-dvh flex flex-col md:flex-row items-center justify-center gap-8 md:gap-10 lg:gap-16 sm:m-2 sm:rounded-t-4xl px-6 md:px-10 lg:px-16 box-border pt-28 lg:pt-0">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <GradientASCII {...ASCII_BG_PROPS} />
      </div>

      <div className="flex flex-col gap-5 text-left flex-1 max-w-3xl w-full">
        <span className="text-lg font-medium text-zinc-900 animate-hero-1">
          Olá 👋, Eu sou Leonardo
        </span>

        <div className="flex flex-col gap-3">
          <h1 className="text-[clamp(2.5rem,4.5vw,4rem)] font-semibold leading-[1.05] tracking-tight text-zinc-900 animate-hero-2">
            <span className="md:whitespace-nowrap">Full stack developer</span>{" "}
            <br className="hidden md:block" /> in training
          </h1>
          <p className="max-w-full text-[clamp(1.125rem,2vw,1.25rem)] leading-relaxed text-zinc-700 animate-hero-3">
            Construo interfaces com atenção aos detalhes, animações e
            transições, enquanto aprofundo JavaScript, React e Node.js.
          </p>
        </div>

        <div className="flex flex-row flex-wrap items-start content-start justify-start gap-4 mt-2 min-h-28 xl:min-h-0 text-[14px] sm:text-[15px] text-white animate-hero-4">
          <CopyEmailButton variant="hero" />
          <Link
            to="/projects"
            className="group flex items-center gap-1 px-4 py-3 bg-white border border-zinc-200 rounded-xl shadow-sm text-[14px] sm:text-[15px] text-zinc-800 font-medium"
          >
            Veja meu trabalho
            <ArrowRight className="scale-70 group-hover:translate-x-1 transition-transform duration-200" />
          </Link>
        </div>
      </div>

      <img
        src={profilePhoto}
        alt="Gatinho tigrado na grama, imagem de perfil de Leonardo Lyrio"
        width={736}
        height={736}
        fetchPriority="high"
        decoding="async"
        className="w-full max-w-full sm:max-w-md md:max-w-[clamp(20rem,35vw,28rem)] rounded-3xl border-4 md:border-5 border-white shadow-sm h-auto object-cover shrink-0 animate-hero-photo"
      />
    </section>
  );
}

export default Hero;
