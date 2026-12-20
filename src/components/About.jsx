import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Code2, Sparkles, Users } from 'lucide-react';
import './About.css';

const CODE_TABS = [
  {
    id: 'academic',
    label: 'Academic',
    lines: [
      { kw: 'const', plain: ' education = {' },
      { prop: '  degree', val: '"B.Tech Software Engineering"', type: 'str' },
      { prop: '  college', val: '"MIT Academy of Engineering, Alandi"', type: 'str' },
      { prop: '  semesters', val: '"Sem 1: 8.48 · Sem 2: 8.9 SGPA"', type: 'str' },
      { plain: '};' },
    ],
  },
  {
    id: 'technical',
    label: 'Technical',
    lines: [
      { kw: 'const', plain: ' learning = {' },
      { prop: '  languages', val: '["C", "C++", "Java", "Python"]', type: 'arr' },
      { prop: '  web', val: '["HTML5", "CSS3", "JavaScript"]', type: 'arr' },
      { prop: '  coursework', val: '"DSA, OpenGL & COA Basics"', type: 'str' },
      { plain: '};' },
    ],
  },
  {
    id: 'projects',
    label: 'Projects',
    lines: [
      { kw: 'const', plain: ' built = [' },
      { prop: '  collegeProject', val: '"Vasundhara AI"', type: 'str' },
      { prop: '  pythonApp', val: '"PDF Summarizer"', type: 'str' },
      { prop: '  javaDesktop', val: '"Clash of Bytes"', type: 'str' },
      { plain: '];' },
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
 * Personalized "About Me" section grounded strictly in verified academic
 * and technical facts—no generic slogans or fake file metadata.
 */
export default function About() {
  const [activeTab, setActiveTab] = useState('academic');
  const prefersReduced = useReducedMotion();
  const currentTab = CODE_TABS.find((t) => t.id === activeTab) || CODE_TABS[0];

  return (
    <section id="about" tabIndex={-1} className="section section-alt about-section">
      <div className="container">
        <div className="editorial-chapter">
          <motion.div
            className="editorial-rail"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: EASE }}
          >
            <div className="section-header">
              <span className="section-eyebrow">About</span>
              <h2 className="section-title">About Me</h2>
              <p className="section-subtitle">
                MIT Academy of Engineering · Alandi, Pune
              </p>
            </div>
          </motion.div>

          <div className="about-body">
            <motion.div
              className="about-copy"
              initial={{ opacity: 0, y: 16 }}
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
              className="about-spec-strip"
              aria-label="Areas of focus"
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: 0.1, ease: EASE }}
            >
              {INTEREST_STRIP.map(({ index, label, value, Icon }) => (
                <div key={index} className="spec-strip-item">
                  <div className="spec-strip-top">
                    <span className="spec-strip-index">{index}</span>
                    <Icon size={15} className="spec-strip-icon" aria-hidden="true" />
                  </div>
                  <p className="spec-strip-label">{label}</p>
                  <p className="spec-strip-value">{value}</p>
                </div>
              ))}
            </motion.div>

            <motion.div
              className="ts-panel"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: 0.14, ease: EASE }}
            >
              <div
                className="ts-panel-bar"
                role="tablist"
                aria-label="Varsharani Patil profile overview"
              >
                <div className="ts-panel-tabs">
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
                                <span className="tok-plain">;</span>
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
        </div>
      </div>
    </section>
  );
}
