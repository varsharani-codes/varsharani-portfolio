import { useCallback, useRef, useState } from 'react';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Github,
  X,
} from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import ProjectPreview from './ProjectPreview';
import TechIcon from './TechIcon';
import './Projects.css';

const PROJECT_ACCENTS = {
  'pdf-summarizer': '#9C97F1',
  'kokan-webpage': '#78B7D8',
  'crewforge-ai': '#AA6BE4',
  'nisarg-connect': '#69C9A5',
  'vasundhara-ai': '#9999FB',
  'clash-of-bytes': '#C084FC',
};

const MAX_CARD_TECH = 5;
const SWIPE_THRESHOLD = 45;

function getCircularOffset(index, active, total) {
  let offset = index - active;
  if (offset > total / 2) offset -= total;
  if (offset < -total / 2) offset += total;
  return offset;
}

function ContributionBlock({ project }) {
  if (project.contributionGroups?.length > 0) {
    return (
      <div className="modal-detail-block modal-contrib-groups">
        {project.contributionGroups.map((group) => (
          <div key={group.label} className="modal-contrib-group">
            <span className="modal-detail-label">{group.label}</span>
            <ul className="project-highlights-list">
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    );
  }

  if (project.contributionItems?.length > 0) {
    return (
      <div className="modal-detail-block">
        <span className="modal-detail-label">
          {project.contributionLabel || 'My Contributions'}
        </span>
        <ul className="project-highlights-list">
          {project.contributionItems.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    );
  }

  if (project.contribution) {
    return (
      <div className="modal-detail-block">
        <span className="modal-detail-label">My Contribution</span>
        <p className="modal-detail-text">{project.contribution}</p>
      </div>
    );
  }

  return null;
}

/**
 * Projects — 3D Horizontal Project Coverflow Carousel.
 * - One project sharp and prominent in the center; neighbors scaled, angled,
 *   progressively blurred, and layered behind using pure CSS 3D transforms.
 * - Supports Prev/Next arrows, clicking adjacent cards, horizontal mouse drag,
 *   mobile touch swipe, dot indicators, and keyboard Left/Right arrows.
 * - Never auto-rotates; respects prefers-reduced-motion.
 */
export default function Projects() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [activeProject, setActiveProject] = useState(null);

  const dialogRef = useRef(null);
  const pointerStartX = useRef(null);
  const didDrag = useRef(false);

  const total = PROJECTS.length;

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const goTo = useCallback(
    (index) => {
      setActiveIndex(((index % total) + total) % total);
    },
    [total]
  );

  const handleKeyDown = (event) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      goPrev();
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      goNext();
    }
  };

  const handlePointerDown = (event) => {
    // Ignore drag start on interactive buttons/links inside the active card
    if (event.target.closest('a, button')) return;
    pointerStartX.current = event.clientX;
    didDrag.current = false;
    setDragging(true);
  };

  const handlePointerMove = (event) => {
    if (pointerStartX.current === null) return;
    const delta = event.clientX - pointerStartX.current;
    if (Math.abs(delta) > 8) {
      didDrag.current = true;
    }
  };

  const handlePointerUp = (event) => {
    if (pointerStartX.current === null) return;
    const delta = event.clientX - pointerStartX.current;
    pointerStartX.current = null;
    setDragging(false);

    if (delta <= -SWIPE_THRESHOLD) {
      goNext();
    } else if (delta >= SWIPE_THRESHOLD) {
      goPrev();
    }
  };

  const handlePointerCancel = () => {
    pointerStartX.current = null;
    didDrag.current = false;
    setDragging(false);
  };

  const openDetails = (project) => {
    setActiveProject(project);
    requestAnimationFrame(() => {
      dialogRef.current?.showModal();
    });
  };

  const closeDetails = () => {
    dialogRef.current?.close();
    setActiveProject(null);
  };

  const handleBackdropClick = (event) => {
    if (event.target === dialogRef.current) closeDetails();
  };

  return (
    <section
      id="projects"
      tabIndex={-1}
      className="section section-alt coverflow-section"
      aria-labelledby="projects-heading"
    >
      <div className="container">
        <div className="coverflow-header reveal">
          <div className="section-header" style={{ marginBlockEnd: 0 }}>
            <span className="section-eyebrow">Projects</span>
            <h2 id="projects-heading" className="section-title">
              Project Showcase
            </h2>
            <p className="section-subtitle">
              Drag, swipe, or use the arrows to explore six verified
              applications in focus.
            </p>
          </div>

          <div className="coverflow-counter" aria-live="polite">
            <span className="coverflow-counter-current">
              {String(activeIndex + 1).padStart(2, '0')}
            </span>
            <span className="coverflow-counter-sep" aria-hidden="true">
              /
            </span>
            <span className="coverflow-counter-total">
              {String(total).padStart(2, '0')}
            </span>
          </div>
        </div>

        {/* 3D Coverflow Stage */}
        <div
          className={`coverflow-stage reveal ${dragging ? 'is-dragging' : ''}`}
          role="region"
          aria-roledescription="carousel"
          aria-label="Featured projects 3D coverflow carousel"
          tabIndex={0}
          onKeyDown={handleKeyDown}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerCancel}
          onPointerLeave={handlePointerCancel}
        >
          <div className="coverflow-track">
            {PROJECTS.map((project, index) => {
              const offset = getCircularOffset(index, activeIndex, total);
              const isActive = offset === 0;
              const isAdjacent = Math.abs(offset) === 1;
              const isSolo = project.scope?.startsWith('Individual');
              const visibleTech = project.techStack.slice(0, MAX_CARD_TECH);
              const extraTechCount =
                project.techStack.length - visibleTech.length;

              const handleCardClick = () => {
                if (didDrag.current) return;
                if (!isActive && isAdjacent) {
                  goTo(index);
                }
              };

              return (
                <article
                  key={project.id}
                  id={`project-${project.id}`}
                  className={`cf-card ${isActive ? 'is-active' : ''} ${
                    isAdjacent ? 'is-adjacent' : ''
                  }`}
                  data-offset={offset}
                  style={{
                    '--app-accent': PROJECT_ACCENTS[project.id] || '#9C97F1',
                  }}
                  aria-hidden={!isActive}
                  onClick={handleCardClick}
                >
                  <ProjectPreview project={project} index={index} />

                  <div className="cf-card-body">
                    <div className="cf-card-meta">
                      <span className="cf-card-category">
                        {project.category}
                      </span>
                      {project.scope && (
                        <span
                          className={`cf-card-scope ${
                            isSolo
                              ? 'cf-card-scope--solo'
                              : 'cf-card-scope--team'
                          }`}
                        >
                          {project.scopeBadge || (isSolo ? 'Individual' : 'Team')}
                        </span>
                      )}
                    </div>

                    <h3 className="cf-card-title">{project.title}</h3>

                    <p className="cf-card-desc">{project.shortDescription}</p>

                    <ul
                      className="cf-card-tech"
                      aria-label={`${project.title} technologies`}
                    >
                      {project.subjectTags?.map((subj) => (
                        <li
                          key={subj}
                          className="cf-tech-chip cf-tech-chip--subject"
                          title={subj}
                        >
                          <span>{subj}</span>
                        </li>
                      ))}
                      {visibleTech.map((tech) => (
                        <li key={tech} className="cf-tech-chip" title={tech}>
                          <TechIcon name={tech} size={10} colored />
                          <span>{tech}</span>
                        </li>
                      ))}
                      {extraTechCount > 0 && (
                        <li className="cf-tech-chip cf-tech-chip--more">
                          +{extraTechCount}
                        </li>
                      )}
                    </ul>

                    <div className="cf-card-actions">
                      <div className="cf-card-links">
                        {project.repoUrl && (
                          <a
                            href={project.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="cf-icon-link"
                            tabIndex={isActive ? 0 : -1}
                          >
                            <Github size={14} aria-hidden="true" />
                            <span>GitHub</span>
                          </a>
                        )}
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="cf-icon-link cf-icon-link--live"
                            tabIndex={isActive ? 0 : -1}
                          >
                            <ExternalLink size={14} aria-hidden="true" />
                            <span>Live Demo</span>
                          </a>
                        )}
                      </div>

                      <button
                        type="button"
                        className="cf-details-btn"
                        tabIndex={isActive ? 0 : -1}
                        onClick={(e) => {
                          e.stopPropagation();
                          openDetails(project);
                        }}
                        aria-label={`View details for ${project.title}`}
                      >
                        <span>View Details</span>
                        <ArrowUpRight size={14} aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Bottom Controls: Prev Arrow, Indicator Dots, Next Arrow */}
        <div className="coverflow-controls reveal">
          <button
            type="button"
            className="cf-nav-btn"
            onClick={goPrev}
            aria-label="Previous project"
          >
            <ChevronLeft size={18} aria-hidden="true" />
          </button>

          <div
            className="cf-dots"
            role="tablist"
            aria-label="Select a project"
          >
            {PROJECTS.map((project, index) => (
              <button
                key={project.id}
                type="button"
                role="tab"
                aria-selected={index === activeIndex}
                aria-label={`Show project ${index + 1}: ${project.title}`}
                className={`cf-dot ${index === activeIndex ? 'is-active' : ''}`}
                onClick={() => goTo(index)}
              />
            ))}
          </div>

          <button
            type="button"
            className="cf-nav-btn"
            onClick={goNext}
            aria-label="Next project"
          >
            <ChevronRight size={18} aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Expanded Case-Study Modal */}
      <dialog
        ref={dialogRef}
        className="project-dialog"
        aria-labelledby="project-dialog-title"
        onClick={handleBackdropClick}
        onClose={() => setActiveProject(null)}
      >
        {activeProject && (
          <>
            <div className="project-dialog-header">
              <div>
                <p className="modal-kicker">
                  {activeProject.category}
                  {activeProject.scope ? ` · ${activeProject.scope}` : ''}
                </p>
                <h3 id="project-dialog-title" className="modal-title">
                  {activeProject.title}
                </h3>
              </div>
              <button
                type="button"
                className="project-dialog-close"
                onClick={closeDetails}
                aria-label="Close project details"
                autoFocus
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            <div className="project-dialog-body">
              <ProjectPreview project={activeProject} expanded />

              <p className="modal-overview">{activeProject.fullDescription}</p>

              {activeProject.subjectIntegration?.length > 0 && (
                <div className="modal-detail-block modal-integration-block">
                  <span className="modal-detail-label">
                    Four-Subject Integration
                  </span>
                  <div className="modal-subjects-grid">
                    {activeProject.subjectIntegration.map((entry) => (
                      <section
                        key={entry.code}
                        className="modal-subject-card"
                        aria-label={`${entry.subject} concepts`}
                      >
                        <div className="modal-subject-head">
                          <span className="modal-subject-code">
                            {entry.code}
                          </span>
                          <h4 className="modal-subject-title">
                            {entry.subject}
                          </h4>
                        </div>
                        <ul className="project-highlights-list">
                          {entry.items.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      </section>
                    ))}
                  </div>
                </div>
              )}

              {activeProject.problem && (
                <div className="modal-detail-block">
                  <span className="modal-detail-label">Problem Addressed</span>
                  <p className="modal-detail-text">{activeProject.problem}</p>
                </div>
              )}

              {activeProject.workflow && (
                <div className="modal-detail-block">
                  <span className="modal-detail-label">How It Works</span>
                  <p className="modal-detail-text">{activeProject.workflow}</p>
                </div>
              )}

              {activeProject.highlights?.length > 0 && (
                <div className="modal-detail-block">
                  <span className="modal-detail-label">
                    Key Implemented Features
                  </span>
                  <ul className="project-highlights-list">
                    {activeProject.highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              )}

              <ContributionBlock project={activeProject} />

              {activeProject.limitations && (
                <div className="modal-detail-block">
                  <span className="modal-detail-label">
                    Scope &amp; Known Limitations
                  </span>
                  <p className="modal-detail-text">
                    {activeProject.limitations}
                  </p>
                </div>
              )}

              <div className="modal-detail-block">
                <span className="modal-detail-label">
                  Verified Technology Stack
                </span>
                <ul className="cf-card-tech" aria-label="Technologies used">
                  {activeProject.techStack.map((tech) => (
                    <li key={tech} className="cf-tech-chip">
                      <TechIcon name={tech} size={11} colored />
                      <span>{tech}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="project-dialog-footer">
                {activeProject.repoUrl && (
                  <a
                    href={activeProject.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary btn-sm"
                  >
                    <Github size={15} aria-hidden="true" />
                    <span>View on GitHub</span>
                  </a>
                )}
                {activeProject.liveUrl && (
                  <a
                    href={activeProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary btn-sm"
                  >
                    <ExternalLink size={15} aria-hidden="true" />
                    <span>Live Demo</span>
                  </a>
                )}
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  onClick={closeDetails}
                >
                  Close
                </button>
              </div>
            </div>
          </>
        )}
      </dialog>
    </section>
  );
}
