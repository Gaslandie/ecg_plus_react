import { useEffect, useId, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useI18n } from '../i18n/I18nContext.jsx';
import SectionHead from './SectionHead.jsx';
import '../styles/project-gallery.css';

const CATEGORY_ORDER = ['batiments', 'maisons', 'interieurs', 'energie', 'chantiers'];
const imageProps = image => ({ src: image.src, srcSet: image.srcSet, width: image.width, height: image.height });

function ExpandArrow() {
  return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"
    style={{ color: '#0f3d3e' }}>
    <path d="M6 18 18 6M6 6h12v12" />
  </svg>;
}

function GalleryDialog({ project, startIndex, trigger, onClose }) {
  const { t } = useI18n();
  const dialogRef = useRef(null);
  const touchStart = useRef(null);
  const thumbnailRefs = useRef([]);
  const titleId = useId();
  const [index, setIndex] = useState(startIndex);
  const current = project.images[index];
  const currentAlt = t(`gallery.images.${current.id}`);
  const move = direction => setIndex(value => (value + direction + project.images.length) % project.images.length);

  useEffect(() => {
    const dialog = dialogRef.current;
    const overflow = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = 'hidden';
    return () => {
      if (dialog.open) dialog.close();
      document.body.style.overflow = overflow;
      if (trigger?.isConnected) trigger.focus({ preventScroll: true });
    };
  }, [trigger]);

  useEffect(() => {
    const thumbnail = thumbnailRefs.current[index];
    const strip = thumbnail?.parentElement;
    if (!strip) return;
    const itemRect = thumbnail.getBoundingClientRect();
    const stripRect = strip.getBoundingClientRect();
    if (itemRect.left < stripRect.left) strip.scrollLeft -= stripRect.left - itemRect.left;
    else if (itemRect.right > stripRect.right) strip.scrollLeft += itemRect.right - stripRect.right;
  }, [index]);

  return (
    <dialog ref={dialogRef} className="portfolio-lightbox" aria-labelledby={titleId}
      onCancel={event => { event.preventDefault(); onClose(); }}
      onClose={() => { if (dialogRef.current && !dialogRef.current.open) onClose(); }}
      onClick={event => {
        if (event.target !== event.currentTarget) return;
        const rect = event.currentTarget.getBoundingClientRect();
        if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) onClose();
      }}
      onKeyDown={event => {
        if (event.altKey || event.ctrlKey || event.metaKey || project.images.length < 2) return;
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
          event.preventDefault();
          move(event.key === 'ArrowLeft' ? -1 : 1);
        }
      }}>
      <header className="portfolio-lightbox__header">
        <div>
          <p className="portfolio-lightbox__eyebrow">{t(`gallery.categories.${project.category}`)}</p>
          <h2 id={titleId}>{t(`gallery.projects.${project.id}.title`)}</h2>
        </div>
        <button type="button" className="portfolio-lightbox__close" onClick={onClose} aria-label={t('gallery.close')}>
          <span aria-hidden="true">×</span>
        </button>
      </header>
      <figure className="portfolio-lightbox__figure">
        <div className="portfolio-lightbox__stage"
          onTouchStart={event => { touchStart.current = event.touches.length === 1 ? { x: event.touches[0].clientX, y: event.touches[0].clientY } : null; }}
          onTouchCancel={() => { touchStart.current = null; }}
          onTouchEnd={event => {
            if (!touchStart.current || !event.changedTouches.length || project.images.length < 2) return;
            const deltaX = event.changedTouches[0].clientX - touchStart.current.x;
            const deltaY = event.changedTouches[0].clientY - touchStart.current.y;
            touchStart.current = null;
            if (Math.abs(deltaX) > 60 && Math.abs(deltaX) > Math.abs(deltaY) * 1.5) move(deltaX > 0 ? -1 : 1);
          }}>
          <img key={current.id} {...imageProps(current)} sizes="(max-width: 800px) 100vw, 90vw" alt={currentAlt} decoding="async" />
          {project.images.length > 1 && <>
            <button type="button" className="portfolio-lightbox__arrow portfolio-lightbox__arrow--previous" onClick={() => move(-1)} aria-label={t('gallery.previous')}><span aria-hidden="true">←</span></button>
            <button type="button" className="portfolio-lightbox__arrow portfolio-lightbox__arrow--next" onClick={() => move(1)} aria-label={t('gallery.next')}><span aria-hidden="true">→</span></button>
          </>}
        </div>
        <figcaption aria-live="polite" aria-atomic="true">
          <span className="portfolio-lightbox__caption"><strong>{t(`gallery.kinds.${current.kind}`)}</strong><span>{currentAlt}</span></span>
          <span className="portfolio-lightbox__count">{index + 1} / {project.images.length}</span>
        </figcaption>
      </figure>
      {project.images.length > 1 && <div className="portfolio-lightbox__thumbnails" role="group" aria-label={t('gallery.chooseImage')}>
        {project.images.map((item, itemIndex) => <button key={item.id} ref={element => { thumbnailRefs.current[itemIndex] = element; }}
          type="button" aria-current={itemIndex === index ? 'true' : undefined}
          aria-label={`${t('gallery.image')} ${itemIndex + 1} : ${t(`gallery.images.${item.id}`)}`}
          onClick={() => setIndex(itemIndex)}>
          <img src={item.thumbnail || item.src} alt="" width="112" height="76" loading="lazy" decoding="async" />
        </button>)}
      </div>}
    </dialog>
  );
}

function useGallerySelection() {
  const [selection, setSelection] = useState(null);
  const openImage = (event, project, imageId) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const index = Math.max(0, project.images.findIndex(image => image.id === imageId));
    setSelection({ project, index, trigger: event.currentTarget });
  };
  const viewer = selection && <GalleryDialog key={selection.project.id} project={selection.project}
    startIndex={selection.index} trigger={selection.trigger} onClose={() => setSelection(null)} />;
  return { openImage, viewer };
}

export function MaquetteRealisation({ projects, compact = false, id = 'maquettes-realisations' }) {
  const { t } = useI18n();
  const { openImage, viewer } = useGallerySelection();
  const comparisons = projects.filter(project => project.comparison).slice(0, compact ? 2 : undefined);
  if (!comparisons.length) return null;

  return (
    <section id={id} className={`ecg-section portfolio-comparisons${compact ? ' portfolio-comparisons--compact' : ''}`} aria-labelledby={`${id}-title`}>
      <div className="ds-container">
        <SectionHead eyebrow={t('gallery.comparisonEyebrow')} title={t('gallery.comparisonTitle')} titleId={`${id}-title`}
          lead={t('gallery.comparisonLead')}
          action={compact && <Link to="/realisations#galerie" className="ecg-link"><span>{t('gallery.seeAll')}</span><i className="bi bi-arrow-right" aria-hidden="true" /></Link>} />
        <div className="portfolio-comparisons__list">
          {comparisons.map(project => (
            <article className="portfolio-comparison" key={project.id}>
              <div className="portfolio-comparison__heading">
                <h3>{t(`gallery.projects.${project.id}.title`)}</h3>
                <p>{t(`gallery.projects.${project.id}.description`)}</p>
              </div>
              <div className="portfolio-comparison__pair">
                {['maquette', 'realisation'].map(kind => {
                  const image = project.images.find(item => item.id === project.comparison[kind]);
                  if (!image) return null;
                  return <figure key={kind}>
                    <a href={image.src} onClick={event => openImage(event, project, image.id)} aria-haspopup="dialog"
                      aria-label={`${t('gallery.enlarge')} : ${t(`gallery.images.${image.id}`)}`}>
                      <img {...imageProps(image)} sizes="(max-width: 600px) calc(100vw - 40px), (max-width: 991px) 46vw, 42vw"
                        alt={t(`gallery.images.${image.id}`)} loading="lazy" decoding="async" />
                      <span className="portfolio-comparison__enlarge" aria-hidden="true"><ExpandArrow /></span>
                    </a>
                    <figcaption><span>{t(`gallery.kinds.${kind}`)}</span>{image.kind === 'chantier' && <span>{t('gallery.inProgress')}</span>}</figcaption>
                  </figure>;
                })}
              </div>
              <a className="ecg-link portfolio-comparison__more" href={project.images[0].src} aria-haspopup="dialog"
                onClick={event => openImage(event, project, project.comparison.realisation)}>
                <span>{t('gallery.viewGallery')} · {project.images.length} {t(project.images.length === 1 ? 'gallery.image' : 'gallery.imagesLabel')}</span>
                <i className="bi bi-arrow-right" aria-hidden="true" />
              </a>
            </article>
          ))}
        </div>
      </div>
      {viewer}
    </section>
  );
}

export default function PortfolioGallery({ projects, id = 'galerie', projectOnly = false }) {
  const { t } = useI18n();
  const [category, setCategory] = useState('all');
  const { openImage, viewer } = useGallerySelection();
  const categories = CATEGORY_ORDER.filter(value => projects.some(project => project.category === value));
  const visible = projects.filter(project => category === 'all' || project.category === category);
  if (!projects.length) return null;

  return (
    <section id={id} className="ecg-section ecg-section--paper portfolio-gallery" aria-labelledby={`${id}-title`}>
      <div className="ds-container">
        <SectionHead eyebrow={t('gallery.eyebrow')} title={t(projectOnly ? 'gallery.projectTitle' : 'gallery.title')}
          titleId={`${id}-title`} lead={!projectOnly ? t('gallery.lead') : undefined} />
        {!projectOnly && <div className="portfolio-gallery__toolbar">
          <div className="portfolio-gallery__filters" role="group" aria-label={t('gallery.filterLabel')}>
            {['all', ...categories].map(value => <button key={value} type="button" className="ecg-chip" aria-pressed={category === value}
              onClick={() => setCategory(value)}>{t(`gallery.categories.${value}`)}</button>)}
          </div>
          <p className="portfolio-gallery__result" role="status">{visible.length} {t(visible.length === 1 ? 'gallery.gallery' : 'gallery.galleries')}</p>
        </div>}
        {projectOnly ? <div className="portfolio-gallery__detail-grid">
          {projects.flatMap(project => project.images.map(image => <figure key={image.id}>
            <a href={image.src} onClick={event => openImage(event, project, image.id)} aria-haspopup="dialog"
              aria-label={`${t('gallery.enlarge')} : ${t(`gallery.images.${image.id}`)}`}>
              <img {...imageProps(image)} sizes="(max-width: 575px) calc(100vw - 40px), (max-width: 991px) 45vw, 30vw"
                alt={t(`gallery.images.${image.id}`)} loading="lazy" decoding="async" />
              <span className="portfolio-comparison__enlarge" aria-hidden="true"><ExpandArrow /></span>
            </a>
            <figcaption><strong>{t(`gallery.kinds.${image.kind}`)}</strong><span>{t(`gallery.images.${image.id}`)}</span></figcaption>
          </figure>))}
        </div> : <ul className="portfolio-gallery__grid">
          {visible.map(project => {
            const cover = project.images.find(image => image.id === project.cover) || project.images[0];
            const kinds = [...new Set(project.images.map(image => image.kind))];
            return <li key={project.id}>
              <article className="portfolio-gallery-card">
                <a href={cover.src} onClick={event => openImage(event, project, cover.id)} aria-haspopup="dialog">
                  <div className="portfolio-gallery-card__image">
                    <img {...imageProps(cover)} sizes="(max-width: 575px) calc(100vw - 40px), (max-width: 991px) 45vw, 30vw"
                      alt={t(`gallery.images.${cover.id}`)} loading="lazy" decoding="async" />
                    <span className="portfolio-gallery-card__count">{project.images.length} {t(project.images.length === 1 ? 'gallery.image' : 'gallery.imagesLabel')}</span>
                  </div>
                  <div className="portfolio-gallery-card__body">
                    <p className="portfolio-gallery-card__kind">{kinds.map(kind => t(`gallery.kinds.${kind}`)).join(' · ')}</p>
                    <h3>{t(`gallery.projects.${project.id}.title`)}</h3>
                    <p className="portfolio-gallery-card__description">{t(`gallery.projects.${project.id}.description`)}</p>
                    <span className="portfolio-gallery-card__cta">{t('gallery.viewGallery')}<span aria-hidden="true"><ExpandArrow /></span></span>
                  </div>
                </a>
              </article>
            </li>;
          })}
        </ul>}
      </div>
      {viewer}
    </section>
  );
}
