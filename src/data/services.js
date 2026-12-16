import energie480 from '../assets/img/ingeelectric-480.webp';
import energie800 from '../assets/img/ingeelectric-800.webp';
import { projects } from './projects.js';
import { siteImages } from './siteImages.js';

// Les images renvoient aux photographies client et aux références documentées.
export const services = [
  { key: 'p1', id: 'batiment', image: siteImages.building, imageAltKey: 'gallery.images.image-051', projectKey: 'ansoumania' },
  { key: 'p2', id: 'energie', image: { src: energie800, srcSet: `${energie480} 480w, ${energie800} 800w`, width: 800, height: 600 }, imageAltKey: 'expertiseServicesPage.pillars.p2.imageAlt' },
  { key: 'p3', id: 'industrie', image: projects.find(project => project.key === 'hangar').image, imageAltKey: 'portfolio.details.hangar.imageAlt', isRender: true, projectKey: 'hangar' },
  { key: 'p4', id: 'etudes', image: siteImages.studies, imageAltKey: 'gallery.images.image-006', isRender: true, projectKey: 'r4' },
];

export const servicePath = (service) => `/expertiseservices#${service.id}`;
