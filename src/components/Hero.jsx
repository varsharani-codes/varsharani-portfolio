import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowDown,
  ArrowRight,
  Building2,
  FileText,
  GraduationCap,
  MapPin,
} from 'lucide-react';
import { SiGithub, SiLeetcode } from 'react-icons/si';
import { FaLinkedin } from 'react-icons/fa6';
import { MdEmail } from 'react-icons/md';
import { PROFILE } from '../data/portfolioData';
import { useResumeAvailable } from '../hooks/useResumeAvailable';
import './Hero.css';

const EASE = [0.22, 1, 0.36, 1];

const ROLES = [
  'Software Engineering Student',
  'Developer',
  'Problem Solver',
  'Tech Enthusiast',
];

const LONGEST_ROLE = ROLES.reduce(
  (longest, role) => (role.length > longest.length ? role : longest),
  ''
);

function HeroOrbitalVisual() {
  return (
    <div className="hero-visual">
      <div className="hero-orbital-stage">
        {/* Ambient radial core halo */}
        <div className="hero-orbital-glow" aria-hidden="true" />

        {/* Futuristic geometric SVG orbital system */}
        <svg
          className="hero-orbital-svg"
          viewBox="0 0 420 420"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="heroRingGrad" x1="0" y1="0" x2="420" y2="420" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#AA6BE4" stopOpacity="0.65" />
              <stop offset="50%" stopColor="#9C97F1" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#9999FB" stopOpacity="0.58" />
            </linearGradient>
            <linearGradient id="heroArcGrad" x1="60" y1="40" x2="360" y2="380" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#C8C6FF" stopOpacity="0.85" />
              <stop offset="55%" stopColor="#AA6BE4" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#AA6BE4" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Subtle architectural crosshair axes */}
          <line x1="210" y1="8" x2="210" y2="412" stroke="rgba(156, 151, 241, 0.14)" strokeWidth="1" />
          <line x1="8" y1="210" x2="412" y2="210" stroke="rgba(156, 151, 241, 0.14)" strokeWidth="1" />

          {/* Cardinal precision ticks */}
          <line x1="210" y1="18" x2="210" y2="28" stroke="#9C97F1" strokeWidth="1.5" strokeOpacity="0.65" />
          <line x1="210" y1="392" x2="210" y2="402" stroke="#9C97F1" strokeWidth="1.5" strokeOpacity="0.65" />
          <line x1="18" y1="210" x2="28" y2="210" stroke="#9C97F1" strokeWidth="1.5" strokeOpacity="0.65" />
          <line x1="392" y1="210" x2="402" y2="210" stroke="#9C97F1" strokeWidth="1.5" strokeOpacity="0.65" />

          {/* Outer hairline ring */}
          <circle
            cx="210"
            cy="210"
            r="202"
            stroke="url(#heroRingGrad)"
            strokeWidth="1"
            strokeOpacity="0.65"
          />

          {/* Slow-rotating dashed orbital ring + glowing nodes */}
          <g className="orbital-spin-slow">
            <circle
              cx="210"
              cy="210"
              r="184"
              stroke="#9C97F1"
              strokeWidth="1"
              strokeOpacity="0.4"
              strokeDasharray="6 10"
            />
            <circle cx="210" cy="26" r="4.5" fill="#AA6BE4" />
            <circle cx="210" cy="26" r="9" fill="#AA6BE4" fillOpacity="0.24" />
            <circle cx="369" cy="302" r="3.2" fill="#9999FB" />
          </g>

          {/* Counter-rotating highlight arc */}
          <g className="orbital-spin-reverse">
            <circle
              cx="210"
              cy="210"
              r="166"
              stroke="url(#heroArcGrad)"
              strokeWidth="1.8"
              strokeDasharray="210 835"
              strokeLinecap="round"
            />
            <circle cx="48" cy="176" r="3.2" fill="#C8C6FF" fillOpacity="0.9" />
          </g>

          {/* Inner technical ring */}
          <circle
            cx="210"
            cy="210"
            r="152"
            stroke="rgba(170, 107, 228, 0.28)"
            strokeWidth="1"
          />

          {/* Decorative diagonal corner brackets */}
          <path d="M 38 54 L 38 38 L 54 38" stroke="#AA6BE4" strokeWidth="1.4" strokeOpacity="0.55" />
          <path d="M 366 38 L 382 38 L 382 54" stroke="#9C97F1" strokeWidth="1.4" strokeOpacity="0.45" />
          <path d="M 38 366 L 38 382 L 54 382" stroke="#9C97F1" strokeWidth="1.4" strokeOpacity="0.45" />
          <path d="M 366 382 L 382 382 L 382 366" stroke="#AA6BE4" strokeWidth="1.4" strokeOpacity="0.55" />
        </svg>

        {/* Portrait frame with subtle animated border light sweep */}
        <div className="hero-portrait-frame">
          <div className="hero-portrait-aperture">
            {PROFILE.photoUrl ? (
              <img
                src={PROFILE.photoUrl}
                alt={`Portrait of ${PROFILE.name}`}
                className="hero-portrait-photo"
              />
            ) : (
              <div className="hero-portrait-fallback" aria-hidden="true">
                <span>{PROFILE.name.charAt(0)}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Redesigned Editorial Hero Section:
 * - Bold asymmetric typography with animated midnight-indigo & lavender lighting
 * - Right-side orbital geometric SVG visual framing the portrait
 * - Direct GitHub, LinkedIn, LeetCode & Email links
 * - Subtle scroll-down indicator to #about
 */
export default function Hero() {
  const heroRef = useRef(null);
  const rafRef = useRef(null);
  const prefersReduced = useReducedMotion();

  const [roleIndex, setRoleIndex] = useState(0);
  const [charCount, setCharCount] = useState(ROLES[0].length);
  const [isDeleting, setIsDeleting] = useState(false);
  const [showResumeNote, setShowResumeNote] = useState(false);
  const hasResumePdf = useResumeAvailable();

  const currentRole = ROLES[roleIndex];
  const typedText = prefersReduced ? ROLES[0] : currentRole.slice(0, charCount);
  const isCursorPaused =
    (!isDeleting && charCount === currentRole.length) ||
    (isDeleting && charCount === 0);

  useEffect(() => {
    if (prefersReduced) {
      setRoleIndex(0);
      setCharCount(ROLES[0].length);
      setIsDeleting(false);
      return;
    }

    let timeout;
    if (!isDeleting && charCount === currentRole.length) {
      timeout = setTimeout(() => setIsDeleting(true), 1900);
    } else if (isDeleting && charCount === 0) {
      timeout = setTimeout(() => {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % ROLES.length);
      }, 320);
    } else if (isDeleting) {
      timeout = setTimeout(() => setCharCount((prev) => prev - 1), 38);
    } else {
      timeout = setTimeout(() => setCharCount((prev) => prev + 1), 68);
    }

    return () => clearTimeout(timeout);
  }, [charCount, currentRole.length, isDeleting, prefersReduced]);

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
      {/* Layered animated ambient lighting & subtle grid */}
      <div className="hero-aurora" aria-hidden="true" />
      <div className="hero-grid" aria-hidden="true" />
      <div className="hero-spotlight" aria-hidden="true" />

      <div className="container hero-container">
        {/* Main Asymmetric Editorial Spread */}
        <div className="hero-spread">
          <div className="hero-copy">
            <motion.p
              className="hero-greeting"
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.05, ease: EASE }}
            >
              <span className="hero-greeting-bar" aria-hidden="true" />
              <span>HELLO, I&apos;M</span>
            </motion.p>

            <motion.p
              className="hero-name"
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1, ease: EASE }}
            >
              Varsharani Patil.
            </motion.p>

            <motion.h1
              className="hero-headline"
              initial={prefersReduced ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.58, delay: 0.16, ease: EASE }}
            >
              I build{' '}
              <span className="hero-headline-accent">ideas into</span>{' '}
              software.
            </motion.h1>

            <motion.p
              className="hero-subtitle hero-typed-line"
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.22, ease: EASE }}
            >
              <span className="visually-hidden">
                I&apos;m a Software Engineering Student, Developer, Problem
                Solver, and Tech Enthusiast.
              </span>
              <span className="hero-typed-prefix" aria-hidden="true">
                I&apos;m a{' '}
              </span>
              <span className="hero-typed-slot" aria-hidden="true">
                <span className="hero-typed-sizer">{LONGEST_ROLE}</span>
                <span className="hero-typed-live">
                  <span className="hero-typed-value">{typedText}</span>
                  {!prefersReduced && (
                    <span
                      className={`hero-typed-cursor ${isCursorPaused ? 'is-blinking' : ''
                        }`}
                    />
                  )}
                </span>
              </span>
            </motion.p>

            <motion.div
              className="hero-actions"
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.28, ease: EASE }}
            >
              <motion.a
                href="#projects"
                className="btn btn-primary hero-cta-primary"
                whileHover={prefersReduced ? undefined : { y: -2 }}
                whileTap={prefersReduced ? undefined : { scale: 0.98 }}
              >
                <span>Explore Projects</span>
                <ArrowRight size={16} aria-hidden="true" />
              </motion.a>

              {hasResumePdf ? (
                <motion.a
                  href={PROFILE.resumePath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary hero-cta-secondary"
                  whileHover={prefersReduced ? undefined : { y: -2 }}
                  whileTap={prefersReduced ? undefined : { scale: 0.98 }}
                >
                  <FileText size={16} aria-hidden="true" />
                  <span>Resume</span>
                </motion.a>
              ) : (
                <motion.button
                  type="button"
                  className="btn btn-secondary hero-cta-secondary"
                  aria-expanded={showResumeNote}
                  onClick={() => setShowResumeNote((prev) => !prev)}
                  whileHover={prefersReduced ? undefined : { y: -2 }}
                  whileTap={prefersReduced ? undefined : { scale: 0.98 }}
                >
                  <FileText size={16} aria-hidden="true" />
                  <span>Resume</span>
                </motion.button>
              )}
            </motion.div>

            {showResumeNote && !hasResumePdf && (
              <p className="hero-resume-note" role="status">
                Updated resume PDF is coming soon.
              </p>
            )}

            {/* Social Links — Direct GitHub, LinkedIn, LeetCode & Email */}
            <motion.nav
              className="hero-socials"
              aria-label="Social links"
              initial={prefersReduced ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.48, delay: 0.4, ease: EASE }}
            >
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hero-social-btn"
                aria-label="GitHub profile (opens in new tab)"
                title="GitHub"
              >
                <SiGithub size={17} aria-hidden="true" />
                <span>GitHub</span>
              </a>

              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hero-social-btn hero-social-btn--linkedin"
                aria-label="LinkedIn profile (opens in new tab)"
                title="LinkedIn"
              >
                <FaLinkedin size={17} aria-hidden="true" />
                <span>LinkedIn</span>
              </a>

              <a
                href={PROFILE.leetcodeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hero-social-btn hero-social-btn--leetcode"
                aria-label="LeetCode profile (opens in new tab)"
                title="LeetCode"
              >
                <SiLeetcode size={17} aria-hidden="true" />
                <span>LeetCode</span>
              </a>

              <a
                href={`mailto:${PROFILE.email}`}
                className="hero-social-btn hero-social-btn--email"
                aria-label={`Send email to ${PROFILE.email}`}
                title="Email"
              >
                <MdEmail size={18} aria-hidden="true" />
                <span>Email</span>
              </a>
            </motion.nav>
          </div>

          <motion.div
            className="hero-visual-col"
            initial={prefersReduced ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.68, delay: 0.14, ease: EASE }}
          >
            <HeroOrbitalVisual />

            <motion.aside
              className="hero-academic-snapshot"
              aria-label="Academic snapshot"
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.52, delay: 0.36, ease: EASE }}
            >
              <div className="hero-acad-score-wrap" aria-label="CGPA: 8.69/10">
                <span className="hero-acad-label">CGPA:</span>
                <div className="hero-acad-score">
                  <span className="hero-acad-num">8.69</span>
                  <span className="hero-acad-denom">/10</span>
                </div>
              </div>

              <span className="hero-acad-divider" aria-hidden="true" />

              <ul className="hero-acad-details">
                <li className="hero-acad-item hero-acad-item--primary">
                  <GraduationCap size={14} aria-hidden="true" />
                  <span>
                    B.Tech · Software Engineering
                    <span className="hero-acad-year">Second Year</span>
                  </span>
                </li>
                <li className="hero-acad-item">
                  <Building2 size={13} aria-hidden="true" />
                  <span>MIT Academy of Engineering (MITAOE)</span>
                </li>
                <li className="hero-acad-item">
                  <MapPin size={13} aria-hidden="true" />
                  <span>Alandi, Pune</span>
                </li>
              </ul>
            </motion.aside>
          </motion.div>
        </div>

        {/* Bottom Scroll Indicator */}
        <div className="hero-bottom-bar">
          <motion.a
            href="#about"
            className="hero-scroll-indicator"
            initial={prefersReduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.46, ease: EASE }}
          >
            <span className="hero-scroll-text">Scroll to explore</span>
            <motion.span
              className="hero-scroll-pill"
              aria-hidden="true"
              animate={prefersReduced ? undefined : { y: [0, 4, 0] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            >
              <ArrowDown size={14} />
            </motion.span>
          </motion.a>
        </div>
      </div>
    </section>
  );
}
