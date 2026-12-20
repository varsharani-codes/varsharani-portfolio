import { useEffect, useState } from 'react';

/**
 * Tracks which section is currently visible in the viewport so the
 * navigation bar can highlight the active section and expose
 * `aria-current="true"` for assistive technologies.
 *
 * When CSS `scroll-target-group: auto` is supported, native `:target-current`
 * handles visual styling and this hook syncs `activeId` on `scrollend`.
 * Otherwise it falls back to IntersectionObserver.
 */
export function useScrollSpy(sectionIds) {
  const [activeId, setActiveId] = useState(sectionIds[0] || '');

  useEffect(() => {
    if (!sectionIds.length) return;

    const supportsScrollTargetGroup =
      typeof CSS !== 'undefined' && CSS.supports('scroll-target-group: auto');

    if (supportsScrollTargetGroup) {
      const syncFromTargetCurrent = () => {
        const currentLink = document.querySelector(
          '.desktop-nav-links a:target-current'
        );
        if (currentLink) {
          const href = currentLink.getAttribute('href') || '';
          if (href.startsWith('#')) {
            setActiveId(href.slice(1));
          }
        }
      };

      syncFromTargetCurrent();
      document.addEventListener('scrollend', syncFromTargetCurrent);
      window.addEventListener('resize', syncFromTargetCurrent);
      return () => {
        document.removeEventListener('scrollend', syncFromTargetCurrent);
        window.removeEventListener('resize', syncFromTargetCurrent);
      };
    }

    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: '-40% 0px -50% 0px', threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [sectionIds]);

  return activeId;
}
