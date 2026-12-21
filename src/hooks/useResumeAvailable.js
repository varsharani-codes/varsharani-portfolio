import { useEffect, useState } from 'react';
import { PROFILE } from '../data/portfolioData';

/**
 * Checks whether `/resume.pdf` is present and served as a PDF.
 * Returns `true` only when a real PDF exists at PROFILE.resumePath.
 */
export function useResumeAvailable() {
  const [hasResumePdf, setHasResumePdf] = useState(false);

  useEffect(() => {
    let active = true;
    fetch(PROFILE.resumePath, { method: 'HEAD', cache: 'no-cache' })
      .then((res) => {
        const ct = res.headers.get('content-type') || '';
        if (active) setHasResumePdf(res.ok && ct.toLowerCase().includes('pdf'));
      })
      .catch(() => {
        if (active) setHasResumePdf(false);
      });
    return () => {
      active = false;
    };
  }, []);

  return hasResumePdf;
}
