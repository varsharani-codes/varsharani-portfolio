import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Info,
  Loader2,
  MapPin,
  Send,
} from 'lucide-react';
import { SiGithub, SiLeetcode } from 'react-icons/si';
import { FaLinkedin } from 'react-icons/fa6';
import { MdEmail } from 'react-icons/md';
import { PROFILE } from '../data/portfolioData';
import './Contact.css';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

const EASE = [0.22, 1, 0.36, 1];

// Supports either Vite env var or the placeholder field in portfolioData.js (no secrets exposed)
const FORMSPREE_ENDPOINT =
  import.meta.env.VITE_FORMSPREE_ENDPOINT || PROFILE.formspreeEndpoint || '';

/**
 * Editorial Engineering Contact Dossier:
 * - Left: Closing statement + 3 illuminated directly clickable brand links
 * - Right: Accessible, validated "CONTACT ME" // Send a message form
 *   Uses real Formspree POST when configured; otherwise validates and offers
 *   transparent mailto: & Copy Message fallbacks (never fakes a sent state).
 */
export default function Contact() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [submitState, setSubmitState] = useState('idle'); // 'idle' | 'submitting' | 'success' | 'fallback' | 'error'
  const [feedbackMessage, setFeedbackMessage] = useState('');
  const [copiedDraft, setCopiedDraft] = useState(false);
  const [announcement, setAnnouncement] = useState('');

  const formRef = useRef(null);
  const flaggedRef = useRef(new WeakSet());
  const announcedRef = useRef(new WeakSet());
  const timerRef = useRef(null);
  const prefersReduced = useReducedMotion();

  const hasFormspree = Boolean(FORMSPREE_ENDPOINT);

  const linkError = (el, shown) => {
    const errorId = el.dataset.error;
    if (!errorId) return;
    const ids = (el.getAttribute('aria-describedby') || '')
      .split(/\s+/)
      .filter((id) => id && id !== errorId);
    if (shown) ids.push(errorId);
    if (ids.length) el.setAttribute('aria-describedby', ids.join(' '));
    else el.removeAttribute('aria-describedby');
  };

  const announceFieldError = (el) => {
    const errorEl = document.getElementById(el.dataset.error);
    if (!errorEl) return;
    const labelText =
      el.labels?.[0]?.textContent?.replace('*', '').trim() || 'Field';
    clearTimeout(timerRef.current);
    setAnnouncement('');
    timerRef.current = setTimeout(() => {
      setAnnouncement(`${labelText}: ${errorEl.textContent.trim()}`);
    }, 450);
  };

  const syncAria = (el, announce = false) => {
    if (!el?.matches?.('input, textarea')) return;
    const supportsUserInvalid =
      typeof CSS !== 'undefined' && CSS.supports('selector(:user-invalid)');
    const isInvalid = supportsUserInvalid
      ? el.matches(':user-invalid')
      : el.classList.contains('user-invalid-fallback');

    if (isInvalid) {
      if (announce && !announcedRef.current.has(el)) {
        announceFieldError(el);
        announcedRef.current.add(el);
      }
      el.setAttribute('aria-invalid', 'true');
      linkError(el, true);
      flaggedRef.current.add(el);
    } else if (
      flaggedRef.current.has(el) ||
      el.getAttribute('aria-invalid') !== 'true'
    ) {
      el.setAttribute('aria-invalid', 'false');
      linkError(el, false);
      flaggedRef.current.delete(el);
      announcedRef.current.delete(el);
    }
  };

  useEffect(() => {
    const form = formRef.current;
    if (!form) return;

    const controls = form.querySelectorAll('input, textarea');
    controls.forEach((el) => el.setAttribute('aria-invalid', 'false'));

    const supportsUserInvalid =
      typeof CSS !== 'undefined' && CSS.supports('selector(:user-invalid)');

    const onBlur = (e) => {
      if (!supportsUserInvalid && e.target.matches?.('input, textarea')) {
        const valid = e.target.validity.valid;
        e.target.classList.toggle('user-invalid-fallback', !valid);
        e.target.classList.toggle('user-valid-fallback', valid);
      }
      syncAria(e.target, true);
    };

    const onInput = (e) => {
      if (!supportsUserInvalid && e.target.matches?.('input, textarea')) {
        if (
          e.target.classList.contains('user-invalid-fallback') &&
          e.target.validity.valid
        ) {
          e.target.classList.remove('user-invalid-fallback');
          e.target.classList.add('user-valid-fallback');
        }
      }
      if (e.target.hasAttribute?.('aria-invalid')) {
        syncAria(e.target, false);
      }
    };

    const onInvalid = (e) => {
      announcedRef.current.add(e.target);
      if (!supportsUserInvalid) {
        e.target.classList.add('user-invalid-fallback');
        e.target.classList.remove('user-valid-fallback');
      }
      syncAria(e.target, false);
    };

    form.addEventListener('blur', onBlur, true);
    form.addEventListener('input', onInput);
    form.addEventListener('invalid', onInvalid, true);

    return () => {
      clearTimeout(timerRef.current);
      form.removeEventListener('blur', onBlur, true);
      form.removeEventListener('input', onInput);
      form.removeEventListener('invalid', onInvalid, true);
    };
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (submitState !== 'idle' && submitState !== 'submitting') {
      setSubmitState('idle');
      setFeedbackMessage('');
    }
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(formData.subject.trim());
    const body = encodeURIComponent(
      `Hi Varsharani,\n\n${formData.message.trim()}\n\nBest regards,\n${formData.name.trim()}\n(${formData.email.trim()})`
    );
    return `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  const buildPlainDraft = () =>
    `Subject: ${formData.subject.trim()}\nFrom: ${formData.name.trim()} <${formData.email.trim()}>\n\n${formData.message.trim()}`;

  const handleCopyDraft = async () => {
    try {
      await navigator.clipboard.writeText(buildPlainDraft());
      setCopiedDraft(true);
      setTimeout(() => setCopiedDraft(false), 2200);
    } catch {
      setCopiedDraft(false);
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const form = formRef.current;
    if (!form) return;

    if (!form.checkValidity()) {
      const firstInvalid = form.querySelector(':invalid');
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    // Honeypot spam check (bots commonly fill hidden inputs)
    const honeypot = form.querySelector('input[name="_gotcha"]')?.value?.trim();
    if (honeypot) {
      return;
    }

    if (hasFormspree) {
      setSubmitState('submitting');
      setFeedbackMessage('');
      try {
        const response = await fetch(FORMSPREE_ENDPOINT, {
          method: 'POST',
          headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(formData),
        });

        if (response.ok) {
          setSubmitState('success');
          setFeedbackMessage(
            'Your message has been sent successfully. Thank you for reaching out!'
          );
          setFormData(INITIAL_FORM);
          form.reset();
        } else {
          setSubmitState('error');
          setFeedbackMessage(
            'Unable to send your message right now. Please try again or reach out directly via email.'
          );
        }
      } catch {
        setSubmitState('error');
        setFeedbackMessage(
          'Network error while sending your message. Please check your connection or use email directly.'
        );
      }
      return;
    }

    // Transparent fallback when Formspree endpoint is not configured yet
    setSubmitState('fallback');
    setFeedbackMessage(
      'Your message is valid and ready! Because a live form backend (Formspree) is not configured yet, no message was sent automatically—open it in your email app or copy the formatted draft below.'
    );
  };

  return (
    <section
      id="contact"
      tabIndex={-1}
      className="section contact-dossier-section"
      aria-labelledby="contact-heading"
    >
      <div className="contact-ambient" aria-hidden="true" />
      <div className="contact-grid-bg" aria-hidden="true" />

      <div className="container">
        <div className="contact-dossier-layout">
          {/* Left Side: Editorial Introduction & Illuminated Social Contact Links */}
          <motion.div
            className="contact-left"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: EASE }}
          >
            <span className="section-eyebrow">Let&apos;s Connect</span>

            <h2 id="contact-heading" className="contact-headline">
              LET&apos;S BUILD{' '}
              <span className="contact-headline-accent">
                SOMETHING TOGETHER.
              </span>
            </h2>

            <span className="availability-pill">
              <span className="availability-dot" aria-hidden="true" />
              <span>OPEN TO OPPORTUNITIES</span>
            </span>

            <p className="contact-invitation">
              I&apos;m open to exploring professional opportunities,
              collaborating on meaningful projects, connecting with developers,
              and contributing to innovative ideas.
            </p>

            <hr className="contact-divider" aria-hidden="true" />

            {/* Compact Clickable Social Icon Links (labels only — no visible URLs or email text) */}
            <div className="contact-channels" aria-label="Contact platforms">
              <motion.a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="compact-social-link"
                aria-label="Open GitHub profile (opens in new tab)"
                whileHover={prefersReduced ? undefined : { y: -2 }}
              >
                <span className="dossier-brand-icon dossier-brand-icon--github" aria-hidden="true">
                  <SiGithub size={19} />
                </span>
                <span className="compact-social-label">GitHub</span>
              </motion.a>

              <motion.a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="compact-social-link"
                aria-label="Open LinkedIn profile (opens in new tab)"
                whileHover={prefersReduced ? undefined : { y: -2 }}
              >
                <span className="dossier-brand-icon dossier-brand-icon--linkedin" aria-hidden="true">
                  <FaLinkedin size={20} />
                </span>
                <span className="compact-social-label">LinkedIn</span>
              </motion.a>

              <motion.a
                href={PROFILE.leetcodeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="compact-social-link"
                aria-label="Open LeetCode profile (opens in new tab)"
                whileHover={prefersReduced ? undefined : { y: -2 }}
              >
                <span className="dossier-brand-icon dossier-brand-icon--leetcode" aria-hidden="true">
                  <SiLeetcode size={19} />
                </span>
                <span className="compact-social-label">LeetCode</span>
              </motion.a>

              <motion.a
                href={`mailto:${PROFILE.email}`}
                className="compact-social-link"
                aria-label="Send an email (opens email client)"
                whileHover={prefersReduced ? undefined : { y: -2 }}
              >
                <span className="dossier-brand-icon dossier-brand-icon--email" aria-hidden="true">
                  <MdEmail size={20} />
                </span>
                <span className="compact-social-label">Email</span>
              </motion.a>
            </div>

            <p className="contact-location-line">
              <MapPin size={14} aria-hidden="true" />
              <span>{PROFILE.college}</span>
            </p>
          </motion.div>

          {/* Right Side: Technical "CONTACT ME" Form Panel */}
          <motion.div
            className="contact-form-wrap"
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.58, delay: 0.08, ease: EASE }}
          >
            <div className="contact-form-backlight" aria-hidden="true" />
            <div className="contact-form-panel">
              <div className="contact-form-top-glow" aria-hidden="true" />
              <div className="contact-form-header">
                <div>
                  <p className="contact-form-eyebrow">CONTACT ME</p>
                  <motion.h3
                    className="contact-form-code-title"
                    initial={{ opacity: 0, y: 6 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 0.45, delay: 0.1, ease: EASE }}
                  >
                    // INITIATE_CONNECTION
                  </motion.h3>
                  <motion.p
                    className="contact-form-subtitle"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 0.45, delay: 0.2, ease: EASE }}
                  >
                    Have an idea? Let&apos;s make it happen.
                  </motion.p>
                </div>
              </div>

            <form
              ref={formRef}
              className="contact-form"
              onSubmit={handleSubmit}
              aria-label="Contact form"
            >
              {/* Hidden honeypot field for Formspree spam protection */}
              <input
                type="text"
                name="_gotcha"
                tabIndex={-1}
                autoComplete="off"
                className="visually-hidden"
                aria-hidden="true"
              />
              <div className="form-row">
                <div className="field">
                  <label htmlFor="contact-name">
                    Full Name <span className="field-req" aria-hidden="true">*</span>
                  </label>
                  <span id="name-hint" className="field-hint">
                    Minimum 2 characters.
                  </span>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    minLength={2}
                    maxLength={100}
                    autoComplete="name"
                    placeholder="Your name"
                    value={formData.name}
                    onChange={handleChange}
                    aria-describedby="name-hint"
                    data-error="name-error"
                  />
                  <div id="name-error" className="field-error">
                    <AlertCircle size={14} aria-hidden="true" />
                    <span>Enter your full name (at least 2 characters).</span>
                  </div>
                </div>

                <div className="field">
                  <label htmlFor="contact-email">
                    Email Address <span className="field-req" aria-hidden="true">*</span>
                  </label>
                  <span id="email-hint" className="field-hint">
                    Format: you@example.com
                  </span>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    autoCorrect="off"
                    autoCapitalize="none"
                    spellCheck={false}
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    aria-describedby="email-hint"
                    data-error="email-error"
                  />
                  <div id="email-error" className="field-error">
                    <AlertCircle size={14} aria-hidden="true" />
                    <span>Enter a valid email address (e.g. you@example.com).</span>
                  </div>
                </div>
              </div>

              <div className="field">
                <label htmlFor="contact-subject">
                  Subject <span className="field-req" aria-hidden="true">*</span>
                </label>
                <span id="subject-hint" className="field-hint">
                  Minimum 3 characters.
                </span>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  minLength={3}
                  maxLength={140}
                  placeholder="e.g. Professional Opportunity / Collaboration / Project Discussion"
                  value={formData.subject}
                  onChange={handleChange}
                  aria-describedby="subject-hint"
                  data-error="subject-error"
                />
                <div id="subject-error" className="field-error">
                  <AlertCircle size={14} aria-hidden="true" />
                  <span>Please include a short subject (at least 3 characters).</span>
                </div>
              </div>

              <div className="field">
                <label htmlFor="contact-message">
                  Message <span className="field-req" aria-hidden="true">*</span>
                </label>
                <span id="message-hint" className="field-hint">
                  Minimum 10 characters.
                </span>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  minLength={10}
                  maxLength={2000}
                  placeholder="Write your message here…"
                  value={formData.message}
                  onChange={handleChange}
                  aria-describedby="message-hint"
                  data-error="message-error"
                />
                <div id="message-error" className="field-error">
                  <AlertCircle size={14} aria-hidden="true" />
                  <span>Please write at least 10 characters.</span>
                </div>
              </div>

              <div className="form-actions">
                <motion.button
                  type="submit"
                  className="btn btn-primary contact-submit-btn"
                  disabled={submitState === 'submitting'}
                  whileHover={
                    prefersReduced || submitState === 'submitting'
                      ? undefined
                      : { y: -1 }
                  }
                  whileTap={
                    prefersReduced || submitState === 'submitting'
                      ? undefined
                      : { scale: 0.98 }
                  }
                >
                  {submitState === 'submitting' ? (
                    <>
                      <Loader2 size={16} className="spin-icon" aria-hidden="true" />
                      <span>SENDING…</span>
                    </>
                  ) : (
                    <>
                      <Send size={16} aria-hidden="true" />
                      <span>SEND MESSAGE</span>
                    </>
                  )}
                </motion.button>
              </div>

              {feedbackMessage && (
                <div
                  role="status"
                  className={`form-feedback ${
                    submitState === 'success'
                      ? 'form-feedback--success'
                      : submitState === 'error'
                      ? 'form-feedback--error'
                      : 'form-feedback--info'
                  }`}
                >
                  <p className="form-feedback-text">
                    {submitState === 'success' ? (
                      <CheckCircle2 size={17} aria-hidden="true" />
                    ) : submitState === 'error' ? (
                      <AlertCircle size={17} aria-hidden="true" />
                    ) : (
                      <Info size={17} aria-hidden="true" />
                    )}
                    <span>{feedbackMessage}</span>
                  </p>

                  {submitState === 'fallback' && (
                    <div className="form-feedback-actions">
                      <a href={buildMailtoHref()} className="btn btn-primary btn-sm">
                        <ExternalLink size={14} aria-hidden="true" />
                        <span>Open in Email App</span>
                      </a>
                      <button
                        type="button"
                        className="btn btn-secondary btn-sm"
                        onClick={handleCopyDraft}
                      >
                        {copiedDraft ? (
                          <>
                            <Check size={14} aria-hidden="true" />
                            <span>Copied Draft</span>
                          </>
                        ) : (
                          <>
                            <Copy size={14} aria-hidden="true" />
                            <span>Copy Message</span>
                          </>
                        )}
                      </button>
                    </div>
                  )}
                </div>
              )}
            </form>

            {!hasFormspree && (
              <details className="contact-setup-details">
                <summary>Enable direct Formspree submission</summary>
                <ol>
                  <li>Create a free form at <code>formspree.io</code>.</li>
                  <li>
                    Set <code>VITE_FORMSPREE_ENDPOINT</code> in <code>.env</code>{' '}
                    (or <code>formspreeEndpoint</code> in{' '}
                    <code>src/data/portfolioData.js</code>).
                  </li>
                  <li>Rebuild/redeploy to activate live submissions.</li>
                </ol>
              </details>
            )}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Single polite live region for blur validation announcements */}
      <div className="visually-hidden" aria-live="polite">
        {announcement}
      </div>
    </section>
  );
}
