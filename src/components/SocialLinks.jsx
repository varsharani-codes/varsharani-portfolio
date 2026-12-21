import { Github, Linkedin, Mail } from 'lucide-react';
import { SiLeetcode } from 'react-icons/si';
import { useState } from 'react';
import { PROFILE } from '../data/portfolioData';

/**
 * Reusable social icon links.
 * - When `scrollToContact` is true (Hero), clicking GitHub, LinkedIn, or Email
 *   smoothly scrolls to the existing `#contact` section instead of leaving the page.
 * - When false (Footer), links open the external profiles directly.
 */
export default function SocialLinks({
  className = '',
  showLabels = false,
  scrollToContact = false,
}) {
  const [showNote, setShowNote] = useState(false);

  const handleContactScroll = (event) => {
    event.preventDefault();
    const target = document.getElementById('contact');
    if (target) {
      const prefersMotion = window.matchMedia(
        '(prefers-reduced-motion: no-preference)'
      ).matches;
      target.scrollIntoView({ behavior: prefersMotion ? 'smooth' : 'auto' });
      target.focus({ preventScroll: true });
    }
  };

  if (scrollToContact) {
    return (
      <div className={`social-links ${className}`}>
        <a
          href="#contact"
          onClick={handleContactScroll}
          className="social-icon-link"
          aria-label="Go to Contact section for GitHub link"
        >
          <Github size={19} aria-hidden="true" />
          {showLabels && <span>GitHub</span>}
        </a>

        <a
          href="#contact"
          onClick={handleContactScroll}
          className="social-icon-link"
          aria-label="Go to Contact section for LinkedIn link"
        >
          <Linkedin size={19} aria-hidden="true" />
          {showLabels && <span>LinkedIn</span>}
        </a>

        <a
          href="#contact"
          onClick={handleContactScroll}
          className="social-icon-link"
          aria-label="Go to Contact section for LeetCode link"
        >
          <SiLeetcode size={19} aria-hidden="true" />
          {showLabels && <span>LeetCode</span>}
        </a>

        <a
          href="#contact"
          onClick={handleContactScroll}
          className="social-icon-link"
          aria-label="Go to Contact section for Email address"
        >
          <Mail size={19} aria-hidden="true" />
          {showLabels && <span>Email</span>}
        </a>
      </div>
    );
  }

  return (
    <div className={`social-links ${className}`}>
      <a
        href={PROFILE.githubUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="social-icon-link"
        aria-label="Varsharani Patil on GitHub (opens in new tab)"
      >
        <Github size={19} aria-hidden="true" />
        {showLabels && <span>GitHub</span>}
      </a>

      {PROFILE.linkedinUrl ? (
        <a
          href={PROFILE.linkedinUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="social-icon-link"
          aria-label="Varsharani Patil on LinkedIn (opens in new tab)"
        >
          <Linkedin size={19} aria-hidden="true" />
          {showLabels && <span>LinkedIn</span>}
        </a>
      ) : (
        <button
          type="button"
          className="social-icon-link social-icon-link--pending"
          aria-label="LinkedIn profile URL not configured yet"
          aria-expanded={showNote}
          onClick={() => setShowNote((prev) => !prev)}
          title="LinkedIn URL coming soon"
        >
          <Linkedin size={19} aria-hidden="true" />
          {showLabels && <span>LinkedIn (Pending)</span>}
        </button>
      )}

      {PROFILE.leetcodeUrl && (
        <a
          href={PROFILE.leetcodeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="social-icon-link"
          aria-label="Varsharani Patil on LeetCode (opens in new tab)"
        >
          <SiLeetcode size={19} aria-hidden="true" />
          {showLabels && <span>LeetCode</span>}
        </a>
      )}

      {showNote && !PROFILE.linkedinUrl && (
        <span className="social-pending-note" role="status">
          LinkedIn profile link coming soon.
        </span>
      )}
    </div>
  );
}
