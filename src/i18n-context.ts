import { createContext, useContext } from "react";

export type Language = "pt" | "en";

export const translations = {
  pt: {
    nav: { home: "Home", projects: "Projetos", about: "Sobre", label: "Navegação principal" },
    hero: {
      greeting: "Olá 👋, Eu sou Leonardo",
      titleTop: "Full stack developer",
      titleBottom: "in training",
      description:
        "Construo interfaces com atenção aos detalhes, animações e transições, enquanto aprofundo JavaScript, React e Node.js.",
      work: "Veja meu trabalho",
      photoAlt: "Gatinho tigrado na grama, imagem de perfil de Leonardo Lyrio",
    },
    contactButton: {
      label: "Contato",
      copy: (email: string) => `Copiar e-mail ${email}`,
      copied: (email: string) => `E-mail ${email} copiado para a área de transferência`,
    },
    projects: {
      title: "Meus Projetos",
      description:
        "Uma seleção de projetos, desde experimentos simples até sistemas mais estruturados.",
      viewAll: "Ver todos os projetos",
      viewProject: "Ver projeto",
      previewAlt: (name: string) => `Preview do projeto ${name}`,
      stackLabel: (name: string) => `Tecnologias usadas em ${name}`,
      githubLabel: (name: string) => `Ver código-fonte de ${name} no GitHub`,
      githubTitle: "Ver repositório no GitHub",
      liveLabel: (name: string) => `Ver projeto ${name} ao vivo`,
      items: {
        "casa-do-corte": {
          subtitle: "Site moderno e funcional para barbearia",
          description:
            "Interface focada em conversão, com fluxo de agendamento simplificado e design responsivo.",
          role: "Direção, testes e refinamento meus",
          category: "Web & Design",
        },
        "ascii-art": {
          subtitle: "Animações procedurais em ASCII para Reels",
          description:
            "Coleção de cenas animadas em ASCII, incluindo Gargantua, globo de neve e trenó do Papai Noel, exportadas em vídeo vertical.",
          role: "Ideias e direção visual minhas",
          category: "Experimento",
        },
      },
    },
    about: {
      role: "Desenvolvedor full stack em formação",
      heading: "Interfaces bem pensadas, código em evolução.",
      paragraph:
        "Olá, me chamo Leonardo Lyrio. Tenho base sólida em HTML, CSS e Tailwind e presto muita atenção aos detalhes de uma interface: animações, transições e o que ainda pode melhorar. Agora estou aprofundando JavaScript assíncrono e React hooks e dando os primeiros passos no backend com Node.js, no caminho para me tornar desenvolvedor full stack.",
      focusTitle: "Foco Atual",
      focusHeading: "JavaScript, React & Node.js",
      focusText: "Aprofundando lógica, JavaScript assíncrono e React hooks",
      focusNote: "Primeiros passos no backend com Node.js e estudos de Linux",
      skillsTitle: "Habilidades",
      learningTitle: "Estudando agora",
      learning: ["JavaScript assíncrono", "React hooks", "Node.js", "Linux"],
      photoAlt: "Gatinho tigrado na grama, imagem de perfil de Leonardo Lyrio",
    },
    contact: {
      title: "Vamos nos conectar",
      description:
        "Estou aberto a discutir novos projetos, ideias ou oportunidades. Entre em contato!",
      projects: "Veja os projetos",
      emailLabel: "Enviar e-mail para Leonardo Lyrio",
      linkedinLabel: "Perfil de Leonardo Lyrio no LinkedIn",
      githubLabel: "Perfil de Leonardo Lyrio no GitHub",
    },
    seo: {
      homeTitle: "Leonardo Lyrio | Full Stack Developer in training",
      homeDescription:
        "Portfólio de Leonardo Lyrio, desenvolvedor full stack em formação. Projetos web, experimentos com código e interfaces com atenção aos detalhes.",
      projectsTitle: "Projetos | Leonardo Lyrio – Full Stack Developer in training",
      projectsOgTitle: "Meus Projetos | Leonardo Lyrio",
      projectsDescription:
        "Projetos e experimentos de Leonardo Lyrio: sites, código e interfaces construídas com atenção aos detalhes.",
      aboutTitle: "Sobre Mim | Leonardo Lyrio – Full Stack Developer in training",
      aboutOgTitle: "Sobre Mim | Leonardo Lyrio",
      aboutDescription:
        "Conheça Leonardo Lyrio, desenvolvedor full stack em formação, sua base em HTML, CSS e Tailwind e os estudos atuais em JavaScript, React, Node.js e Linux.",
    },
    language: { label: "Alterar idioma", pt: "Português", en: "English" },
  },
  en: {
    nav: { home: "Home", projects: "Projects", about: "About", label: "Main navigation" },
    hero: {
      greeting: "Hi 👋, I'm Leonardo",
      titleTop: "Full stack developer",
      titleBottom: "in training",
      description:
        "I build interfaces with attention to detail, animation and transitions while deepening my JavaScript, React and Node.js skills.",
      work: "See my work",
      photoAlt: "Tabby kitten in the grass, Leonardo Lyrio's profile image",
    },
    contactButton: {
      label: "Contact",
      copy: (email: string) => `Copy email ${email}`,
      copied: (email: string) => `Email ${email} copied to clipboard`,
    },
    projects: {
      title: "My Projects",
      description:
        "A selection of projects, from simple experiments to more structured systems.",
      viewAll: "View all projects",
      viewProject: "View project",
      previewAlt: (name: string) => `Preview of the ${name} project`,
      stackLabel: (name: string) => `Technologies used in ${name}`,
      githubLabel: (name: string) => `View ${name} source code on GitHub`,
      githubTitle: "View repository on GitHub",
      liveLabel: (name: string) => `View the ${name} project live`,
      items: {
        "casa-do-corte": {
          subtitle: "Modern, functional barbershop website",
          description:
            "Conversion-focused interface with a simplified booking flow and responsive design.",
          role: "Direction, testing and refinement by me",
          category: "Web & Design",
        },
        "ascii-art": {
          subtitle: "Procedural ASCII animations for Reels",
          description:
            "A collection of animated ASCII scenes, including Gargantua, a snow globe and Santa's sleigh, exported as vertical video.",
          role: "Ideas and visual direction by me",
          category: "Experiment",
        },
      },
    },
    about: {
      role: "Full stack developer in training",
      heading: "Thoughtful interfaces, evolving code.",
      paragraph:
        "Hi, I'm Leonardo Lyrio. I have a solid foundation in HTML, CSS and Tailwind, and I pay close attention to interface details: animations, transitions and what can still improve. I'm now deepening my async JavaScript and React hooks skills and taking my first backend steps with Node.js on the path to becoming a full stack developer.",
      focusTitle: "Current Focus",
      focusHeading: "JavaScript, React & Node.js",
      focusText: "Deepening logic, async JavaScript and React hooks",
      focusNote: "First backend steps with Node.js and Linux studies",
      skillsTitle: "Skills",
      learningTitle: "Currently learning",
      learning: ["Async JavaScript", "React hooks", "Node.js", "Linux"],
      photoAlt: "Tabby kitten in the grass, Leonardo Lyrio's profile image",
    },
    contact: {
      title: "Let's connect",
      description:
        "I'm open to discussing new projects, ideas or opportunities. Get in touch!",
      projects: "See the projects",
      emailLabel: "Send an email to Leonardo Lyrio",
      linkedinLabel: "Leonardo Lyrio's LinkedIn profile",
      githubLabel: "Leonardo Lyrio's GitHub profile",
    },
    seo: {
      homeTitle: "Leonardo Lyrio | Full Stack Developer in training",
      homeDescription:
        "Portfolio of Leonardo Lyrio, a full stack developer in training. Web projects, code experiments and interfaces built with attention to detail.",
      projectsTitle: "Projects | Leonardo Lyrio – Full Stack Developer in training",
      projectsOgTitle: "My Projects | Leonardo Lyrio",
      projectsDescription:
        "Projects and experiments by Leonardo Lyrio: websites, code and interfaces built with attention to detail.",
      aboutTitle: "About Me | Leonardo Lyrio – Full Stack Developer in training",
      aboutOgTitle: "About Me | Leonardo Lyrio",
      aboutDescription:
        "Meet Leonardo Lyrio, a full stack developer in training, with a foundation in HTML, CSS and Tailwind and current studies in JavaScript, React, Node.js and Linux.",
    },
    language: { label: "Change language", pt: "Português", en: "English" },
  },
} as const;

export type Translations = (typeof translations)[Language];

export interface LanguageContextValue {
  language: Language;
  setLanguage: (language: Language) => void;
  t: Translations;
}

export const LanguageContext = createContext<LanguageContextValue | null>(null);

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage must be used within LanguageProvider");
  return context;
}
