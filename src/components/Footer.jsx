import { ArrowUp } from 'lucide-react';
import { SiGithub, SiLeetcode } from 'react-icons/si';
import { FaLinkedin } from 'react-icons/fa6';
import { MdEmail } from 'react-icons/md';
import { PROFILE } from '../data/portfolioData';
import './Footer.css';

/**
 * Minimal Editorial Engineering Monograph footer with compact social links
 * (GitHub, LinkedIn, and clickable mailto email) sourced from PROFILE.
 */
export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleBackToTop = (event) => {
    event.preventDefault();
    const prefersMotion = window.matchMedia(
      '(prefers-reduced-motion: no-preference)'
    ).matches;
    window.scrollTo({ top: 0, behavior: prefersMotion ? 'smooth' : 'auto' });
  };

  return (
    <footer className="site-footer">
      <div className="container footer-minimal">
        <div className="footer-brand-meta">
          <p className="footer-copy">
            &copy; {currentYear} {PROFILE.name}
          </p>
          <p className="footer-note">Designed &amp; Developed with care.</p>
        </div>

        <nav className="footer-social-links" aria-label="Footer social links">
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="footer-social-link"
            aria-label="Open GitHub profile (opens in new tab)"
          >
            <SiGithub size={14} className="footer-icon footer-icon--github" aria-hidden="true" />
            <span>GitHub</span>
          </a>

          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="footer-social-link"
            aria-label="Open LinkedIn profile (opens in new tab)"
          >
            <FaLinkedin size={15} className="footer-icon footer-icon--linkedin" aria-hidden="true" />
            <span>LinkedIn</span>
          </a>

          <a
            href={PROFILE.leetcodeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="footer-social-link"
            aria-label="Open LeetCode profile (opens in new tab)"
          >
            <SiLeetcode size={14} className="footer-icon footer-icon--leetcode" aria-hidden="true" />
            <span>LeetCode</span>
          </a>

          <a
            href={`mailto:${PROFILE.email}`}
            className="footer-social-link"
            aria-label={`Send email to ${PROFILE.email}`}
          >
            <MdEmail size={15} className="footer-icon footer-icon--email" aria-hidden="true" />
            <span>{PROFILE.email}</span>
          </a>
        </nav>

        <a
          href="#home"
          className="footer-top-link"
          onClick={handleBackToTop}
          aria-label="Back to top"
        >
          <span>Back to top</span>
          <ArrowUp size={13} aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
