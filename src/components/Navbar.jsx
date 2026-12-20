import { useEffect, useRef, useState } from 'react';
import { FileText, Menu, X } from 'lucide-react';
import { NAV_LINKS, PROFILE } from '../data/portfolioData';
import './Navbar.css';

/**
 * Sticky site navigation bar with:
 * - Varsharani Patil wordmark
 * - Desktop inline links synced with scroll position
 * - Clean Resume Coming Soon pill
 * - Accessible mobile slide-in <dialog> drawer
 */
export default function Navbar({ activeSection }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const drawerRef = useRef(null);
  const scrollerRef = useRef(null);
  const sheetRef = useRef(null);
  const progressRef = useRef(null);
  const isOpeningRef = useRef(false);

  useEffect(() => {
    const supportsScrollTimeline =
      typeof CSS !== 'undefined' && CSS.supports('animation-timeline: scroll()');
    const prefersMotion = window.matchMedia(
      '(prefers-reduced-motion: no-preference)'
    ).matches;

    const onScroll = () => {
      setIsScrolled(window.scrollY > 18);
      if (!supportsScrollTimeline && prefersMotion && progressRef.current) {
        const docHeight =
          document.documentElement.scrollHeight - window.innerHeight;
        const ratio = docHeight > 0 ? Math.min(window.scrollY / docHeight, 1) : 0;
        progressRef.current.style.transform = `scaleX(${ratio})`;
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const drawer = drawerRef.current;
    const sheet = sheetRef.current;
    const scroller = scrollerRef.current;
    if (!drawer || !sheet || !scroller) return;

    const visibleThreshold = 1 / Math.max(window.innerWidth, 1);

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries.at(-1);
        if (!entry) return;
        if (entry.intersectionRatio < visibleThreshold && drawer.open && !isOpeningRef.current) {
          drawer.close();
          setDrawerOpen(false);
        } else if (entry.intersectionRatio > 0.95) {
          isOpeningRef.current = false;
          setDrawerOpen(true);
        }
      },
      { root: drawer, threshold: [visibleThreshold, 0.98] }
    );

    observer.observe(sheet);

    const supportsTimeline =
      typeof CSS !== 'undefined' && CSS.supports('animation-timeline: scroll()');
    const onDrawerScroll = () => {
      if (supportsTimeline) return;
      const maxScroll = Math.max(scroller.scrollWidth - scroller.clientWidth, 1);
      const ratio = Math.min(Math.max(scroller.scrollLeft / maxScroll, 0), 1);
      drawer.style.setProperty('--drawer-backdrop', String(ratio));
    };

    scroller.addEventListener('scroll', onDrawerScroll, { passive: true });
    return () => {
      observer.disconnect();
      scroller.removeEventListener('scroll', onDrawerScroll);
    };
  }, []);

  const openDrawer = () => {
    const drawer = drawerRef.current;
    const scroller = scrollerRef.current;
    if (!drawer || !scroller) return;

    isOpeningRef.current = true;
    drawer.showModal();
    scroller.scrollTo({ left: 0, behavior: 'instant' });
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        scroller.scrollTo({ left: scroller.scrollWidth, behavior: 'auto' });
        setTimeout(() => {
          isOpeningRef.current = false;
        }, 450);
      });
    });
  };

  const closeDrawer = () => {
    const drawer = drawerRef.current;
    const scroller = scrollerRef.current;
    if (!drawer || !scroller) return;
    isOpeningRef.current = false;
    scroller.scrollTo({ left: 0, behavior: 'auto' });
  };

  const handleDrawerLinkClick = (sectionId) => {
    closeDrawer();
    const target = document.getElementById(sectionId);
    if (target) {
      const prefersMotion = window.matchMedia(
        '(prefers-reduced-motion: no-preference)'
      ).matches;
      setTimeout(() => {
        target.scrollIntoView({ behavior: prefersMotion ? 'smooth' : 'auto' });
        target.focus({ preventScroll: true });
      }, 180);
    }
  };

  const handleDrawerBackdropClick = (event) => {
    if (sheetRef.current && !sheetRef.current.contains(event.target)) {
      closeDrawer();
    }
  };

  const handleDrawerCancel = (event) => {
    if (event.cancelable) {
      event.preventDefault();
      closeDrawer();
    }
  };

  return (
    <header className={`site-header ${isScrolled ? 'is-scrolled' : ''}`}>
      <div
        ref={progressRef}
        className="scroll-progress-bar"
        aria-hidden="true"
      />
      <div className="container header-inner">
        <a
          href="#home"
          className="brand-logo"
          aria-label={`${PROFILE.name} — Back to top`}
        >
          <span className="brand-accent-dot" aria-hidden="true" />
          <span className="brand-name">{PROFILE.name}</span>
        </a>

        <nav className="desktop-nav" aria-label="Primary navigation">
          <ul className="desktop-nav-links">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    className={isActive ? 'target-current' : ''}
                    aria-current={isActive ? 'true' : undefined}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>

          <a href="#resume" className="btn btn-secondary btn-sm">
            <FileText size={14} aria-hidden="true" />
            <span>Resume</span>
          </a>
        </nav>

        <button
          type="button"
          className="menu-toggle"
          aria-label="Open navigation menu"
          aria-expanded={drawerOpen}
          aria-controls="mobile-nav-drawer"
          onClick={openDrawer}
        >
          <Menu size={20} aria-hidden="true" />
          <span>Menu</span>
        </button>
      </div>

      <dialog
        id="mobile-nav-drawer"
        ref={drawerRef}
        className={`nav-drawer ${drawerOpen ? 'is-open' : ''}`}
        aria-label="Mobile navigation menu"
        onClick={handleDrawerBackdropClick}
        onCancel={handleDrawerCancel}
      >
        <div ref={scrollerRef} className="nav-drawer-scroller">
          <div className="nav-drawer-spacer" aria-hidden="true" />
          <div ref={sheetRef} className="nav-drawer-sheet">
            <div className="nav-drawer-header">
              <span className="brand-logo" aria-hidden="true">
                <span className="brand-accent-dot" />
                <span style={{ fontWeight: 700, fontSize: '0.95rem' }}>
                  {PROFILE.name}
                </span>
              </span>
              <button
                type="button"
                className="nav-drawer-close"
                aria-label="Close navigation menu"
                autoFocus
                onClick={closeDrawer}
              >
                <X size={20} aria-hidden="true" />
              </button>
            </div>

            <ul className="nav-drawer-links">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <li key={link.id}>
                    <a
                      href={`#${link.id}`}
                      aria-current={isActive ? 'true' : undefined}
                      onClick={(e) => {
                        e.preventDefault();
                        handleDrawerLinkClick(link.id);
                      }}
                    >
                      <span>{link.label}</span>
                      {isActive && (
                        <span className="drawer-current-badge">Current</span>
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>

            <div className="nav-drawer-footer">
              <a
                href="#resume"
                className="btn btn-primary"
                onClick={(e) => {
                  e.preventDefault();
                  handleDrawerLinkClick('resume');
                }}
              >
                <FileText size={15} aria-hidden="true" />
                <span>Resume</span>
              </a>
              <p className="drawer-college-caption">{PROFILE.college}</p>
            </div>
          </div>
        </div>
      </dialog>
    </header>
  );
}
