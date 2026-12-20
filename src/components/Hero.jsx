import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowRight, FileText } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import SocialLinks from './SocialLinks';
import './Hero.css';

const TAGLINES = [
  'Software Engineering Undergraduate',
  'Java · Python · Web Development',
  'B.Tech · MIT Academy of Engineering',
  'Hackathon Participant & Builder',
];

const FLOATING_SYMBOLS = [
  { text: '{ }', className: 'float-sym float-sym--1', duration: 11, y: 12 },
  { text: '</>', className: 'float-sym float-sym--2', duration: 13, y: -14 },
  { text: '01', className: 'float-sym float-sym--4', duration: 14, y: -11 },
];

const EASE = [0.22, 1, 0.36, 1];

/**
 * Personalized Editorial Opening Spread Hero.
 * Uses only genuine personal details—no generic slogans or fake file labels.
 */
export default function Hero() {
  const heroRef = useRef(null);
  const rafRef = useRef(null);
  const prefersReduced = useReducedMotion();

  const [phraseIndex, setPhraseIndex] = useState(0);
  const [typed, setTyped] = useState(TAGLINES[0]);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (prefersReduced) {
      setTyped(TAGLINES[0]);
      return;
    }

    const current = TAGLINES[phraseIndex];
    let timeout;

    if (!isDeleting && typed === current) {
      timeout = setTimeout(() => setIsDeleting(true), 2200);
    } else if (isDeleting && typed === '') {
      setIsDeleting(false);
      setPhraseIndex((prev) => (prev + 1) % TAGLINES.length);
    } else {
      const nextLength = isDeleting ? typed.length - 1 : typed.length + 1;
      timeout = setTimeout(
        () => setTyped(current.slice(0, nextLength)),
        isDeleting ? 36 : 64
      );
    }

    return () => clearTimeout(timeout);
  }, [typed, isDeleting, phraseIndex, prefersReduced]);

  const handlePointerMove = (event) => {
    if (prefersReduced || event.pointerType === 'touch' || !heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;

    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      heroRef.current?.style.setProperty('--mx', `${x.toFixed(2)}%`);
      heroRef.current?.style.setProperty('--my', `${y.toFixed(2)}%`);
    });
  };

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <section
      id="home"
      ref={heroRef}
      tabIndex={-1}
      className="hero"
      aria-label="Introduction"
      onPointerMove={handlePointerMove}
    >
      <div className="hero-spotlight" aria-hidden="true" />

      <div className="hero-symbols" aria-hidden="true">
        {FLOATING_SYMBOLS.map((sym) => (
          <motion.span
            key={sym.text}
            className={sym.className}
            animate={
              prefersReduced
                ? undefined
                : { y: [0, sym.y, 0], opacity: [0.13, 0.22, 0.13] }
            }
            transition={{
              duration: sym.duration,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            {sym.text}
          </motion.span>
        ))}
      </div>

      <div className="container">
        {/* Top Personal Identity Bar */}
        <motion.div
          className="hero-meta-bar"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EASE }}
        >
          <span className="hero-meta-left">
            <span className="hero-meta-id">{PROFILE.name}</span>
            <span className="hero-meta-sep" aria-hidden="true">·</span>
            <span>B.Tech · Software Engineering</span>
          </span>

          {PROFILE.showStatusBadge && (
            <span className="hero-status-inline">
              <span>{PROFILE.statusLabel}</span>
            </span>
          )}
        </motion.div>

        {/* Asymmetric Two-Column Opening Spread */}
        <div className="hero-spread">
          <div className="hero-statement">
            <motion.p
              className="hero-typing-row"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.06, ease: EASE }}
              aria-live="off"
            >
              <span className="hero-typing-value">{typed}</span>
              {!prefersReduced && (
                <span className="hero-typing-cursor" aria-hidden="true" />
              )}
            </motion.p>

            <motion.h1
              className="hero-title"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.56, delay: 0.12, ease: EASE }}
            >
              Hi, I&apos;m{' '}
              <span className="accent-text">{PROFILE.name}.</span>
            </motion.h1>

            <motion.p
              className="hero-lead"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.54, delay: 0.2, ease: EASE }}
            >
              {PROFILE.description}
            </motion.p>

            <motion.div
              className="hero-actions"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.28, ease: EASE }}
            >
              <motion.a
                href="#projects"
                className="btn btn-primary"
                whileHover={prefersReduced ? undefined : { y: -2 }}
                whileTap={prefersReduced ? undefined : { scale: 0.98 }}
              >
                <span>Explore My Projects</span>
                <ArrowRight size={17} aria-hidden="true" />
              </motion.a>

              <motion.a
                href="#resume"
                className="btn btn-secondary"
                whileHover={prefersReduced ? undefined : { y: -2 }}
                whileTap={prefersReduced ? undefined : { scale: 0.98 }}
              >
                <FileText size={17} aria-hidden="true" />
                <span>View Resume</span>
              </motion.a>
            </motion.div>

            <motion.div
              className="hero-social-row"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.36, ease: EASE }}
            >
              <span className="hero-social-label">Connect</span>
              <SocialLinks scrollToContact />
            </motion.div>
          </div>

          <motion.aside
            className="hero-dossier"
            aria-label="Academic summary"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.58, delay: 0.18, ease: EASE }}
          >
            <div className="portrait-plate-wrap">
              <div className="portrait-glow" aria-hidden="true" />
              <div
                className={`portrait-plate ${
                  PROFILE.photoUrl ? 'portrait-plate--cutout' : ''
                }`}
              >
                {PROFILE.photoUrl ? (
                  <img
                    src={PROFILE.photoUrl}
                    alt={`Portrait of ${PROFILE.name}`}
                    className="portrait-img portrait-img--cutout"
                  />
                ) : (
                  <>
                    <span className="portrait-name">{PROFILE.name}</span>
                    <span className="portrait-caption">
                      B.Tech · Software Engineering
                    </span>
                    <span className="portrait-subnote">
                      MIT Academy of Engineering, Alandi
                    </span>
                  </>
                )}
              </div>
            </div>

            <dl className="dossier-ledger">
              <div className="dossier-row">
                <dt>Degree</dt>
                <dd>B.Tech · 2nd Year SE</dd>
              </div>
              <div className="dossier-row">
                <dt>College</dt>
                <dd>MIT AOE, Alandi</dd>
              </div>
              <div className="dossier-row">
                <dt>Core Focus</dt>
                <dd>Java · Python · Web</dd>
              </div>
            </dl>
          </motion.aside>
        </div>

        <motion.div
          className="hero-scroll-footer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.45, ease: EASE }}
        >
          <a href="#about" className="hero-scroll-indicator">
            <span className="hero-scroll-line" aria-hidden="true" />
            <span>About &amp; Projects</span>
            <motion.span
              className="hero-scroll-arrow"
              aria-hidden="true"
              animate={prefersReduced ? undefined : { y: [0, 3, 0] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            >
              <ArrowDown size={13} />
            </motion.span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
