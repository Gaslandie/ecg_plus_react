import { portfolioProjects } from './portfolio.js';

const portfolioImage = (id) => {
  const image = portfolioProjects.flatMap(project => project.images).find(item => item.id === id);
  if (!image) throw new Error(`Missing portfolio image: ${id}`);
  const { src, srcSet, width, height } = image;
  return { src, srcSet, width, height };
};

const illustration = (name, originalWidth, originalHeight, width = 1280) => ({
  src: `/images/illustrations/${name}-${width}.webp`,
  srcSet: `/images/illustrations/${name}-640.webp 640w, /images/illustrations/${name}-${width}.webp ${width}w`,
  width,
  height: Math.round(width * originalHeight / originalWidth),
});

// Photographies client et illustrations des métiers. Sources : docs/illustrations-editoriales.md.
export const siteImages = {
  homeHero: portfolioImage('image-070'),
  homeCompany: portfolioImage('image-069'),
  building: portfolioImage('image-051'),
  studies: portfolioImage('image-006'),
  expertiseHero: portfolioImage('image-081'),
  contact: portfolioImage('image-006'),
  cta: portfolioImage('image-076'),
  quality: illustration('controle-chantier', 5990, 3999),
  environment: illustration('environnement-vegetation', 5472, 3648),
  followup: illustration('dialogue-suivi-iwaria', 5568, 3712),
  industry: illustration('technicien-installation-nigeria', 4000, 2670),
  industryHero: illustration('structures-metalliques', 6240, 4160, 1600),
};
