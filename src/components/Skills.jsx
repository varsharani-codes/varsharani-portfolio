import { useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { SKILL_GROUPS } from '../data/portfolioData';
import TechIcon from './TechIcon';
import './Skills.css';

function MarqueeSequence({ isClone = false }) {
  return (
    <div
      className={`marquee-sequence ${isClone ? 'marquee-sequence--clone' : ''}`}
      aria-hidden={isClone || undefined}
    >
      {SKILL_GROUPS.map((group, groupIndex) => (
        <div
          key={`${isClone ? 'clone-' : ''}${group.id}`}
          className="marquee-category-cluster"
        >
          <div className="marquee-category-content">
            <span className="marquee-cat-label">
              <span className="marquee-cat-num">
                {String(groupIndex + 1).padStart(2, '0')}
              </span>
              <span>{group.title}</span>
            </span>

            <ul
              className="marquee-skill-row"
              aria-label={isClone ? undefined : `${group.title} skills`}
            >
              {group.items.map((item) => (
                <li
                  key={`${isClone ? 'clone-' : ''}${item.name}`}
                  className="marquee-card"
                  title={item.title || item.name}
                  aria-label={!isClone && item.title ? item.title : undefined}
                >
                  <TechIcon
                    name={item.name}
                    size={28}
                    colored
                    decorative={isClone}
                  />
                  <span className="marquee-card-label">{item.name}</span>
                </li>
              ))}
            </ul>
          </div>

          <span className="marquee-cat-divider" aria-hidden="true" />
        </div>
      ))}
    </div>
  );
}

/**
 * Technical Competencies — Compact Horizontal Technology-Logo Marquee.
 * - 7 clearly labeled, visually separated categories covering all 25 skills.
 * - Small, uniform rounded cards with colorful official logos and names.
 * - Continuous seamless right-to-left loop; pauses on hover/focus or toggle.
 * - Touch-scrollable on mobile; static wrapping layout for reduced motion.
 */
export default function Skills() {
  const [paused, setPaused] = useState(false);

  return (
    <section
      id="skills"
      tabIndex={-1}
      className="section skills-section"
      aria-labelledby="skills-heading"
    >
      <div className="container">
        <div className="skills-header-row reveal">
          <div className="section-header" style={{ marginBlockEnd: 0 }}>
            <span className="section-eyebrow">Technical Competencies</span>
            <h2 id="skills-heading" className="section-title">
              Tools &amp; Technologies
            </h2>
            <p className="section-subtitle">
              Programming languages, web development, databases, developer
              tools, AI prompting, data visualization, and deployment organized
              across seven core areas.
            </p>
          </div>

          <button
            type="button"
            className="marquee-toggle"
            onClick={() => setPaused((prev) => !prev)}
            aria-label={paused ? 'Play skills marquee' : 'Pause skills marquee'}
          >
            {paused ? (
              <>
                <Play size={13} aria-hidden="true" />
                <span>Play</span>
              </>
            ) : (
              <>
                <Pause size={13} aria-hidden="true" />
                <span>Pause</span>
              </>
            )}
          </button>
        </div>

        {/* Compact Category Index Legend */}
        <ul className="skills-legend reveal" aria-label="Skill categories">
          {SKILL_GROUPS.map((group, idx) => (
            <li key={group.id} className="skills-legend-item">
              <span className="skills-legend-num" aria-hidden="true">
                {String(idx + 1).padStart(2, '0')}
              </span>
              <span>{group.title}</span>
            </li>
          ))}
        </ul>

        {/* Seamless Right-to-Left Compact Card Marquee */}
        <div
          className={`skills-marquee reveal ${paused ? 'is-paused' : ''}`}
          role="region"
          aria-label="Scrolling technology logo cards across seven categories"
        >
          <div className="marquee-track">
            <MarqueeSequence />
            <MarqueeSequence isClone />
          </div>
        </div>
      </div>
    </section>
  );
}
