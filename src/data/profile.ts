export const CONTACT_EMAIL = "leonardolyrio.contato@gmail.com";

export const SOCIAL_LINKS = {
  email: `mailto:${CONTACT_EMAIL}`,
  linkedin: "https://linkedin.com/in/leonardolyrio",
  github: "https://github.com/leonardolyrio",
} as const;

export const ASCII_BG_COLORS = ["#3b82f6", "#93c5fd", "#bfdbfe", "#e0f2fe"];

export const ASCII_BG_PROPS = {
  lightMode: true,
  colors: ASCII_BG_COLORS,
  shape: "horizon" as const,
  characters: " =+xX0S8#@",
  cellSize: 16,
  density: 0.8,
  gradientOpacity: 1,
  glyphOpacity: 0.7,
};
