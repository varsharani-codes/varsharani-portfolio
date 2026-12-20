import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Award,
  BookOpen,
  Calendar,
  CheckCircle2,
  ChevronDown,
  Clock,
} from 'lucide-react';
import { COURSEWORK } from '../data/portfolioData';
import TechIcon from './TechIcon';
import './Coursework.css';

const CARD_EASE = [0.22, 1, 0.36, 1];

/**
 * Academic Journey & Technical Learning — 3 Premium Animated Semester Cards.
 * - Desktop: 3 balanced cards in one row | Tablet: 2 cols | Mobile: 1 col.
 * - Always keeps semester number, term date/status, and SGPA (where completed) visible.
 * - Each card independently expands/collapses its verified subject list smoothly.
 */
export default function Coursework() {
  const [expanded, setExpanded] = useState({});

  const toggleSemester = (id) => {
    setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      id="coursework"
      tabIndex={-1}
      className="section section-alt coursework-section"
      aria-labelledby="coursework-heading"
    >
      <div className="coursework-ambient" aria-hidden="true" />

      <div className="container">
        <div className="section-header reveal">
          <span className="section-eyebrow">Academic Journey</span>
          <h2 id="coursework-heading" className="section-title">
            Academic Journey &amp; Technical Learning
          </h2>
          <p className="section-subtitle">
            Semester-wise progress, verified SGPAs, and official coursework in
            B.Tech Software Engineering.
          </p>
        </div>

        <div className="semester-cards-grid">
          {COURSEWORK.map((sem, index) => {
            const isOngoing = !sem.sgpa;
            const isOpen = Boolean(expanded[sem.id]);
            const panelId = `semester-subjects-${sem.id}`;

            return (
              <motion.article
                key={sem.id}
                className={`sem-glass-card ${
                  isOngoing ? 'sem-glass-card--ongoing' : ''
                } ${isOpen ? 'is-open' : ''}`}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.16 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.09,
                  ease: CARD_EASE,
                }}
              >
                <div className="sem-card-glow-edge" aria-hidden="true" />

                <div className="sem-card-inner">
                  {/* Top Row: Prominent Number + Status / Date */}
                  <div className="sem-card-top">
                    <span className="sem-card-num" aria-hidden="true">
                      {sem.semesterNumber}
                    </span>

                    {isOngoing ? (
                      <span className="sem-status-badge sem-status-badge--ongoing">
                        <span className="sem-live-dot" aria-hidden="true" />
                        <span>Currently Studying</span>
                      </span>
                    ) : (
                      <span className="sem-status-badge sem-status-badge--done">
                        <CheckCircle2 size={12} aria-hidden="true" />
                        <span>Completed</span>
                      </span>
                    )}
                  </div>

                  {/* Semester Heading & Date */}
                  <div className="sem-card-heading">
                    <h3 className="sem-card-title">{sem.semesterLabel}</h3>
                    <p className="sem-card-term">
                      {isOngoing ? (
                        <>
                          <Clock size={12} aria-hidden="true" />
                          <span>Registered Coursework</span>
                        </>
                      ) : (
                        <>
                          <Calendar size={12} aria-hidden="true" />
                          <span>{sem.term}</span>
                        </>
                      )}
                    </p>
                  </div>

                  {/* SGPA Highlight (Completed Semesters Only — NEVER shown for Sem 3) */}
                  <div className="sem-card-highlight">
                    {sem.sgpa ? (
                      <div className="sem-sgpa-box">
                        <Award size={16} aria-hidden="true" />
                        <span className="sem-sgpa-label">SGPA</span>
                        <strong className="sem-sgpa-value">{sem.sgpa}</strong>
                      </div>
                    ) : (
                      <div className="sem-ongoing-box">
                        <BookOpen size={15} aria-hidden="true" />
                        <span>{sem.focus}</span>
                      </div>
                    )}
                  </div>

                  {/* Clear Expand / Collapse Subject Toggle */}
                  <button
                    type="button"
                    className="sem-expand-btn"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleSemester(sem.id)}
                  >
                    <span>
                      {isOpen
                        ? 'Hide subjects'
                        : isOngoing
                        ? `View ${sem.subjects.length} registered subjects`
                        : `View ${sem.subjects.length} subjects`}
                    </span>
                    <ChevronDown
                      size={16}
                      aria-hidden="true"
                      className={`sem-expand-chevron ${isOpen ? 'is-open' : ''}`}
                    />
                  </button>

                  {/* Smooth Expandable Subject List */}
                  <div
                    id={panelId}
                    className={`sem-subjects-collapse ${isOpen ? 'is-open' : ''}`}
                    aria-hidden={!isOpen}
                  >
                    <div className="sem-subjects-collapse-inner">
                      <ul
                        className="sem-subjects-list"
                        aria-label={`${sem.semesterLabel} subjects`}
                      >
                        {sem.subjects.map((subject, idx) => (
                          <li key={subject.name} className="sem-subject-row">
                            <span className="sem-subject-head">
                              {subject.icon ? (
                                <TechIcon name={subject.icon} size={14} colored />
                              ) : (
                                <span
                                  className="sem-subject-idx"
                                  aria-hidden="true"
                                >
                                  {String(idx + 1).padStart(2, '0')}
                                </span>
                              )}
                              <span className="sem-subject-name">
                                {subject.name}
                              </span>
                            </span>

                            {subject.note && (
                              <span className="sem-subject-note">
                                {subject.note}
                              </span>
                            )}

                            {subject.practical?.length > 0 && (
                              <span className="sem-practical-tags">
                                {subject.practical.map((tech) => (
                                  <span
                                    key={tech}
                                    className="sem-practical-chip"
                                  >
                                    <TechIcon name={tech} size={11} colored />
                                    <span>{tech}</span>
                                  </span>
                                ))}
                              </span>
                            )}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
