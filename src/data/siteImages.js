import { portfolioProjects } from './portfolio.js';

const portfolioImage = (id) => {
  const image = portfolioProjects.flatMap(project => project.images).find(item => item.id === id);
  if (!image) throw new Error(`Missing portfolio image: ${id}`);
  const { src, srcSet, width, height } = image;
  return { src, srcSet, width, height };
};

// Des vues distinctes pour les rôles éditoriaux, issues du lot fourni par le client.
export const siteImages = {
  homeHero: portfolioImage('image-070'),
  homeCompany: portfolioImage('image-069'),
  building: portfolioImage('image-051'),
  studies: portfolioImage('image-006'),
  expertiseHero: portfolioImage('image-081'),
  contact: portfolioImage('image-006'),
  cta: portfolioImage('image-076'),
  quality: portfolioImage('image-040'),
  environment: portfolioImage('image-005'),
  followup: portfolioImage('image-078'),
};
