import { useEffect, Suspense, lazy } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { LazyMotion } from "framer-motion";
import Navbar from "./components/Navbar";
import LanguageToggle from "./components/LanguageToggle";
import Lenis from "lenis";
import ScrollToTop from "./components/ScrollToTop";

import {
  loadAboutPage,
  loadHomePage,
  loadProjectsPage,
  preloadAllRoutes,
} from "./data/routes";

const loadMotionFeatures = () =>
  import("framer-motion").then((mod) => mod.domMax);

const Home = lazy(loadHomePage);
const Projects = lazy(loadProjectsPage);
const About = lazy(loadAboutPage);

function App() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Standard cubic easing
      smoothWheel: true,
    });

    // Tornando o lenis disponível globalmente para o ScrollToTop conseguir acessá-lo
    window.lenisInstance = lenis;

    let rafId = 0;

    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }

    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      delete window.lenisInstance;
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      preloadAllRoutes();
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <LazyMotion features={loadMotionFeatures} strict>
      <div className="lenis">
        <ScrollToTop />
        <Navbar />
        <LanguageToggle />

        <Suspense fallback={<div className="h-screen w-full bg-white" />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/about" element={<About />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </div>
    </LazyMotion>
  );
}

export default App;
