import GradientASCII from "../components/GradientASCII";
import { ASCII_BG_PROPS } from "../data/profile";

function PageHero() {
  return (
    <section className="relative w-full h-[40vh] md:h-[50vh] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <GradientASCII {...ASCII_BG_PROPS} />
      </div>
    </section>
  );
}

export default PageHero;
