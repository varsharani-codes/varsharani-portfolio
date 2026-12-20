import { useEffect, useState } from 'react';
import { Download, ExternalLink, FileText, Clock } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import './ResumeBand.css';

/**
 * Compact, recruiter-friendly Resume area.
 * Checks live whether `/resume.pdf` exists in `public/`:
 * - When available: enables working View Resume & Download Resume actions.
 * - When absent: displays an honest Coming Soon state (no fake PDF or download).
 */
export default function ResumeBand() {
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

  return (
    <section
      id="resume"
      tabIndex={-1}
      className="section section-alt resume-band-section"
      aria-labelledby="resume-heading"
    >
      <div className="container">
        <div className="resume-band reveal">
          <div className="resume-band-info">
            <span className="section-eyebrow">Resume</span>
            <h2 id="resume-heading" className="resume-band-title">
              {hasResumePdf ? 'View or Download Resume' : 'Updated Resume Coming Soon'}
            </h2>
            <p className="resume-band-copy">
              {hasResumePdf
                ? 'Latest B.Tech Software Engineering resume ready for viewing or download.'
                : 'My updated 2nd-year resume is being finalized. Once uploaded to public/resume.pdf, View Resume and Download Resume activate automatically.'}
            </p>
          </div>

          <div className="resume-band-actions">
            {hasResumePdf ? (
              <>
                <a
                  href={PROFILE.resumePath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                >
                  <ExternalLink size={16} aria-hidden="true" />
                  <span>View Resume</span>
                </a>
                <a
                  href={PROFILE.resumePath}
                  download={PROFILE.resumeFileName}
                  className="btn btn-secondary"
                >
                  <Download size={16} aria-hidden="true" />
                  <span>Download Resume</span>
                </a>
              </>
            ) : (
              <span className="resume-pending-badge">
                <Clock size={15} aria-hidden="true" />
                <FileText size={15} aria-hidden="true" />
                <span>PDF Not Uploaded Yet</span>
              </span>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
