import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Code2, Sparkles, Terminal, Users } from 'lucide-react';
import './About.css';

const CODE_TABS = [
  {
    id: 'academic',
    label: 'academic.js',
    lines: [
      { kw: 'const', plain: ' education = {' },
      { prop: '  degree', val: '"B.Tech Software Engineering"', type: 'str', comma: true },
      { prop: '  year', val: '"Second Year (2025–2029)"', type: 'str', comma: true },
      { prop: '  college', val: '"MIT Academy of Engineering, Alandi"', type: 'str', comma: true },
      { prop: '  cgpa', val: '"8.69 / 10"', type: 'str', comma: true },
      { plain: '};' },
    ],
  },
  {
    id: 'technical',
    label: 'stack.js',
    lines: [
      { kw: 'const', plain: ' stack = {' },
      { prop: '  languages', val: '["Java", "Python", "C", "C++"]', type: 'arr', comma: true },
      { prop: '  web', val: '["HTML", "CSS", "JavaScript"]', type: 'arr', comma: true },
      { prop: '  databases', val: '["Supabase", "PostgreSQL", "MongoDB"]', type: 'arr', comma: true },
      { prop: '  tools', val: '["Git", "GitHub", "Docker", "Linux"]', type: 'arr', comma: true },
      { plain: '};' },
    ],
  },
  {
    id: 'projects',
    label: 'projects.js',
    lines: [
      { kw: 'const', plain: ' projects = {' },
      { prop: '  teamPrototype', val: '"CrewForge AI"', type: 'str', comma: true },
      { prop: '  evsGroup', val: '"Vasundhara AI"', type: 'str', comma: true },
      { prop: '  sem3Integrated', val: '"Clash of Bytes"', type: 'str', comma: true },
      { prop: '  individual', val: '["Nisarg_Connect", "PDF-Summarizer"]', type: 'arr', comma: true },
      { plain: '};' },
    ],
  },
];

const INTEREST_STRIP = [
  {
    index: '01',
    label: 'Software Engineering',
    value: 'OOP with Java & Problem Solving',
    Icon: Code2,
  },
  {
    index: '02',
    label: 'Technical Exploration',
    value: 'Python, AI & Web Development',
    Icon: Sparkles,
  },
  {
    index: '03',
    label: 'Team Experience',
    value: 'Hackathons & Collaborative Builds',
    Icon: Users,
  },
];

const EASE = [0.22, 1, 0.36, 1];

/**
 * Developer Profile (`whoami`) section:
 * - Tech-native heading replacing generic "About Me"
 * - Balanced 2-column top layout: concise intro + valid interactive code panel
 * - Full-width aligned 3-column focus strip underneath
 */
export default function About() {
  const [activeTab, setActiveTab] = useState('academic');
  const prefersReduced = useReducedMotion();
  const currentTab = CODE_TABS.find((t) => t.id === activeTab) || CODE_TABS[0];

  return (
    <section
      id="about"
      tabIndex={-1}
      className="section section-alt about-section"
      aria-labelledby="about-heading"
    >
      <div className="container">
        <div className="about-layout">
          {/* Section Header */}
          <motion.header
            className="about-header"
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: EASE }}
          >
            <span className="section-eyebrow">System Profile</span>
            <h2 id="about-heading" className="about-tech-title">
              <Terminal size={24} className="about-title-icon" aria-hidden="true" />
              <span className="about-title-prompt" aria-hidden="true">$</span>
              <span>whoami</span>
            </h2>
            <p className="section-subtitle">
              MIT Academy of Engineering · Alandi, Pune
            </p>
          </motion.header>

          {/* Balanced Two-Column Row: Concise Intro + Interactive Profile Code Panel */}
          <div className="about-main-grid">
            <motion.div
              className="about-copy-card"
              initial={prefersReduced ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.52, delay: 0.05, ease: EASE }}
            >
              <p className="about-lead-statement">
                I am a 2nd-year{' '}
                <span className="about-tok about-tok--purple">
                  Software Engineering undergraduate
                </span>{' '}
                at MIT Academy of Engineering, Alandi, learning{' '}
                <span className="about-tok about-tok--orange">Java</span>,{' '}
                <span className="about-tok about-tok--blue">Python</span>, and{' '}
                <span className="about-tok about-tok--cyan">
                  web development
                </span>
                .
              </p>
              <p className="about-supporting-copy">
                My coursework and projects center on Object-Oriented Programming,
                Data Structures,{' '}
                <span className="about-tok about-tok--lavender">
                  AI-assisted applications
                </span>
                , and collaborative hackathons.
              </p>
            </motion.div>

            <motion.div
              className="ts-panel"
              initial={prefersReduced ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: 0.12, ease: EASE }}
            >
              <div className="ts-panel-bar">
                <div className="ts-panel-dots" aria-hidden="true">
                  <span className="ts-dot ts-dot--red" />
                  <span className="ts-dot ts-dot--amber" />
                  <span className="ts-dot ts-dot--green" />
                </div>

                <div
                  className="ts-panel-tabs"
                  role="tablist"
                  aria-label="Varsharani Patil profile overview"
                >
                  {CODE_TABS.map((tab) => {
                    const isActive = tab.id === activeTab;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        className={`ts-tab-btn ${isActive ? 'is-active' : ''}`}
                        onClick={() => setActiveTab(tab.id)}
                      >
                        <span>{tab.label}</span>
                        {isActive && (
                          <motion.span
                            layoutId="about-ts-tab-underline"
                            className="ts-tab-underline"
                            transition={{ duration: 0.24, ease: EASE }}
                          />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="ts-code-body" role="tabpanel">
                <AnimatePresence mode="wait">
                  <motion.pre
                    key={currentTab.id}
                    className="ts-code-pre"
                    initial={prefersReduced ? false : { opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReduced ? undefined : { opacity: 0, y: -4 }}
                    transition={{ duration: 0.2, ease: EASE }}
                  >
                    <code>
                      {currentTab.lines.map((line, idx) => (
                        <span key={idx} className="ts-code-line">
                          <span className="ts-line-num" aria-hidden="true">
                            {idx + 1}
                          </span>
                          <span>
                            {line.kw && <span className="tok-kw">{line.kw}</span>}
                            {line.plain && (
                              <span className="tok-plain">{line.plain}</span>
                            )}
                            {line.prop && (
                              <>
                                <span className="tok-prop">{line.prop}</span>
                                <span className="tok-plain">: </span>
                                <span
                                  className={
                                    line.type === 'arr' ? 'tok-arr' : 'tok-str'
                                  }
                                >
                                  {line.val}
                                </span>
                                {line.comma && <span className="tok-plain">,</span>}
                              </>
                            )}
                          </span>
                        </span>
                      ))}
                    </code>
                  </motion.pre>
                </AnimatePresence>
              </div>
            </motion.div>
          </div>

          {/* Aligned Three-Column Focus Strip */}
          <motion.div
            className="about-spec-strip"
            aria-label="Areas of focus"
            initial={prefersReduced ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: 0.16, ease: EASE }}
          >
            {INTEREST_STRIP.map(({ index, label, value, Icon }) => (
              <div key={index} className="spec-strip-item">
                <div className="spec-strip-top">
                  <span className="spec-strip-index">{index}</span>
                  <Icon size={16} className="spec-strip-icon" aria-hidden="true" />
                </div>
                <p className="spec-strip-label">{label}</p>
                <p className="spec-strip-value">{value}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
