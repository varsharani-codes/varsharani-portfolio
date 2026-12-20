import { Image } from 'lucide-react';

function getDisplayHost(url) {
  if (!url) return 'preview';
  try {
    const parsed = new URL(url);
    return parsed.host;
  } catch {
    return url;
  }
}

/**
 * Slim browser-window frame used inside the Compact Live App Windows Gallery
 * (and in expanded mode inside the View Details modal).
 */
export default function ProjectPreview({ project, index, expanded = false }) {
  const toolbarLabel = expanded
    ? getDisplayHost(project.liveUrl)
    : project.title;
  const appId =
    typeof index === 'number'
      ? `APP_${String(index + 1).padStart(2, '0')}`
      : null;

  return (
    <div className={`compact-win ${expanded ? 'compact-win--expanded' : ''}`}>
      {/* Slim Browser Toolbar */}
      <div className="compact-win-bar" aria-hidden="true">
        <div className="compact-win-dots">
          <span className="cw-dot cw-dot--close" />
          <span className="cw-dot cw-dot--min" />
          <span className="cw-dot cw-dot--max" />
        </div>
        <span className="compact-win-label">{toolbarLabel}</span>
        {appId && !expanded && (
          <span className="compact-win-id">
            <span className="compact-win-accent-dot" />
            <span>{appId}</span>
          </span>
        )}
      </div>

      {/* Controlled-Height Screenshot Viewport (preserves aspect ratio) */}
      <div className="compact-win-viewport">
        {project.imageUrl ? (
          <img
            src={project.imageUrl}
            alt={project.imageAlt || `${project.title} screenshot`}
            className="compact-win-img"
            loading="lazy"
          />
        ) : (
          <div className="compact-win-empty">
            <Image size={18} aria-hidden="true" />
            <span>Preview unavailable</span>
          </div>
        )}
      </div>
    </div>
  );
}
