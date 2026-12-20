import { Calendar, ExternalLink, Award, FileText } from 'lucide-react';
import { EDUCATION } from '../data/portfolioData';
import './Education.css';

/**
 * "My Education" section featuring a 3-card horizontal grid on desktop
 * (2-column on tablet, stacked on mobile) with campus/school photography
 * above verified academic details, results, and document links.
 */
export default function Education() {
  return (
    <section id="education" tabIndex={-1} className="section">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-eyebrow">Education</span>
          <h2 className="section-title">My Education</h2>
          <p className="section-subtitle">
            Academic foundation built through consistent performance from school
            through my ongoing Software Engineering degree.
          </p>
        </div>

        <div className="education-grid">
          {EDUCATION.map((item, index) => {
            const isPursuing = item.status === 'Currently Pursuing';
            return (
              <article
                key={item.id}
                className={`surface-card education-card reveal reveal-delay-${(index % 3) + 1}`}
              >
                {/* Top Institutional Image */}
                {item.imageUrl && (
                  <div className="education-media">
                    <img
                      src={item.imageUrl}
                      alt={item.imageAlt || `${item.institution} campus`}
                      className="education-card-img"
                      loading="lazy"
                    />
                    <span
                      className={`education-media-badge ${
                        isPursuing ? 'education-media-badge--active' : ''
                      }`}
                    >
                      {isPursuing && (
                        <span className="education-status-dot" aria-hidden="true" />
                      )}
                      <span>{item.status}</span>
                    </span>
                  </div>
                )}

                {/* Information Below Image */}
                <div className="education-card-body">
                  <div className="education-meta-top">
                    <span className="education-level">{item.level}</span>
                    <span className="education-period">
                      <Calendar size={12} aria-hidden="true" />
                      <span>{item.period}</span>
                    </span>
                  </div>

                  <div>
                    <h3 className="education-institution">{item.institution}</h3>
                    <p className="education-degree">{item.degree}</p>
                  </div>

                  <p className="education-details">{item.details}</p>

                  {/* Highlighted Academic Results */}
                  <ul
                    className="education-results"
                    aria-label={`${item.institution} academic results`}
                  >
                    {item.results.map((result) => (
                      <li key={result.label} className="education-result-pill">
                        <Award size={14} aria-hidden="true" />
                        <span>
                          {result.label}: <strong>{result.value}</strong>
                        </span>
                      </li>
                    ))}
                  </ul>

                  {/* Result-view buttons rendered only when valid links exist */}
                  {item.resultLinks && item.resultLinks.length > 0 && (
                    <div className="education-actions">
                      {item.resultLinks.map((link) => (
                        <a
                          key={link.url}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-secondary btn-sm"
                        >
                          {link.icon === 'file' ? (
                            <>
                              <FileText size={14} aria-hidden="true" />
                              <span>{link.label}</span>
                            </>
                          ) : (
                            <>
                              <ExternalLink size={14} aria-hidden="true" />
                              <span>View {link.label}</span>
                            </>
                          )}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
