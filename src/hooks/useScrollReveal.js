import { useEffect } from 'react';

/**
 * Progressive-enhancement hook for scroll reveal animations.
 *
 * Browsers that support native CSS scroll-driven animations
 * (`animation-timeline: view()` + `animation-range: entry`) animate
 * `.reveal` elements automatically on the compositor thread.
 *
 * Older browsers without support fall back cleanly to IntersectionObserver.
 * Respects `prefers-reduced-motion` so elements remain fully visible when reduced.
 */
export function useScrollReveal() {
  useEffect(() => {
    const supportsNative =
      typeof CSS !== 'undefined' &&
      CSS.supports('(animation-timeline: view()) and (animation-range: entry)');
    const prefersMotion = window.matchMedia(
      '(prefers-reduced-motion: no-preference)'
    ).matches;

    if (supportsNative || !prefersMotion) return;

    const elements = document.querySelectorAll('.reveal');
    if (!elements.length) return;

    elements.forEach((el) => el.classList.add('reveal-fallback'));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);
}
