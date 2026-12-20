import { useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Award,
  BookOpen,
  BrainCircuit,
  Briefcase,
  BriefcaseBusiness,
  Building2,
  ChartNoAxesCombined,
  ChevronDown,
  Clock,
  Code2,
  ExternalLink,
  FileBadge,
  FileText,
  Flag,
  Folder,
  FolderOpen,
  GraduationCap,
  Medal,
  Search,
  Sparkles,
  Trophy,
  X,
  ZoomIn,
} from 'lucide-react';
import {
  SiAnthropic,
  SiCisco,
  SiClaude,
  SiCodecademy,
  SiCredly,
  SiJavascript,
  SiPython,
} from 'react-icons/si';
import {
  ACADEMIC_RECOGNITION,
  ACHIEVEMENTS,
  CERTIFICATE_CATEGORIES,
  INTERNSHIPS,
} from '../data/portfolioData';
import './Achievements.css';

const FOLDER_EASE = [0.22, 1, 0.36, 1];

const CERT_CATEGORY_META = {
  Code2: { Icon: Code2, color: '#60A5FA' },
  BrainCircuit: { Icon: BrainCircuit, color: '#AA6BE4' },
  ChartNoAxesCombined: { Icon: ChartNoAxesCombined, color: '#2DD4BF' },
  BriefcaseBusiness: { Icon: BriefcaseBusiness, color: '#FB923C' },
};

function getCertificateVisual(cert) {
  const title = (cert.title || '').toLowerCase();
  const issuer = (cert.issuer || '').toLowerCase();

  if (title.includes('python')) return { Icon: SiPython, color: '#4B9CE2' };
  if (title.includes('ibm javascript'))
    return { Icon: SiCodecademy, color: '#FFD300' };
  if (title.includes('javascript'))
    return { Icon: SiJavascript, color: '#F7DF1E' };
  if (title.includes('claude')) return { Icon: SiClaude, color: '#E07A5F' };
  if (issuer.includes('anthropic') || title.includes('ai fluency'))
    return { Icon: SiAnthropic, color: '#E5B293' };
  if (title.includes('data analytics'))
    return { Icon: ChartNoAxesCombined, color: '#2DD4BF' };
  if (title.includes('visualization'))
    return { Icon: ChartNoAxesCombined, color: '#38BDF8' };
  if (title.includes('career management'))
    return { Icon: BriefcaseBusiness, color: '#FB923C' };
  if (title.includes('fundamentals'))
    return { Icon: FileBadge, color: '#60A5FA' };
  if (title.includes('generative') || title.includes('modern ai'))
    return { Icon: Sparkles, color: '#22D3EE' };
  if (title.includes('apply ai'))
    return { Icon: BookOpen, color: '#34D399' };

  return { Icon: FileBadge, color: '#9C97F1' };
}

function getAchievementVisual(item) {
  const id = (item.id || '').toLowerCase();
  if (item.certificatePending) return { Icon: Clock, color: '#94A3B8' };
  if (id.includes('sih') || item.tag === 'Internal Qualification')
    return { Icon: Flag, color: '#38BDF8' };
  if (id.includes('codewars') || item.tag === 'Competition')
    return { Icon: Medal, color: '#FB923C' };
  if (id.includes('datathon') || item.tag === 'Participation')
    return { Icon: FileBadge, color: '#34D399' };
  if (id.includes('mit-india')) return { Icon: Trophy, color: '#FBBF24' };
  if (id.includes('codeapex')) return { Icon: Trophy, color: '#F59E0B' };
  return { Icon: Award, color: '#FBBF24' };
}

function getExperienceVisual(item) {
  const text = `${item.title} ${item.organization}`.toLowerCase();
  if (text.includes('cisco')) return { Icon: SiCisco, color: '#1BA0D7' };
  return { Icon: Building2, color: '#34D399' };
}

function ColorIcon({ Icon, color, size = 16, className = '' }) {
  return (
    <span
      className={`archive-color-icon ${className}`}
      style={{ color, '--icon-glow': color }}
      aria-hidden="true"
    >
      <Icon size={size} />
    </span>
  );
}

/**
 * Interactive 3D folder button with subtle mouse-position tilt and colorful 3D icon badge.
 */
function TechnicalFolder({
  number,
  title,
  codeLabel,
  countText,
  icon: Icon,
  iconColor,
  subIcons = [],
  accent,
  onOpen,
  reducedMotion,
}) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleMouseMove = (event) => {
    if (reducedMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -(py * 9), ry: px * 10 });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0 });
  };

  return (
    <button
      type="button"
      className="folder-3d-btn"
      style={{
        '--folder-accent': accent,
        '--folder-icon-color': iconColor,
        '--tilt-rx': `${tilt.rx}deg`,
        '--tilt-ry': `${tilt.ry}deg`,
      }}
      onClick={onOpen}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      aria-label={`Open ${title} folder (${countText})`}
    >
      <div className="folder-3d-shell">
        <div className="folder-back">
          <span className="folder-tab">
            <span className="folder-tab-num">{number}</span>
          </span>
        </div>

        <div className="folder-sheets" aria-hidden="true">
          <span className="folder-sheet folder-sheet--2" />
          <span className="folder-sheet folder-sheet--1" />
        </div>

        <div className="folder-front">
          <div className="folder-front-top">
            <span className="folder-icon-box" aria-hidden="true">
              <ColorIcon
                Icon={Icon}
                color={iconColor}
                size={22}
                className="folder-main-icon"
              />
            </span>
            <span className="folder-count-pill">{countText}</span>
          </div>

          <div className="folder-front-mid">
            <span className="folder-code-label">{codeLabel}</span>
            <h3 className="folder-title">{title}</h3>
          </div>

          <div className="folder-front-footer" aria-hidden="true">
            <span className="folder-open-cta">
              <span>OPEN_FOLDER</span>
              <ArrowRight size={13} className="folder-cta-arrow" />
            </span>

            {subIcons.length > 0 && (
              <span className="folder-mini-icons">
                {subIcons.map(({ Icon: SubIcon, color }, i) => (
                  <ColorIcon key={i} Icon={SubIcon} color={color} size={13} />
                ))}
              </span>
            )}
          </div>
        </div>
      </div>
    </button>
  );
}

/**
 * PROFESSIONAL JOURNEY & RECOGNITION — 3D Technical Folder Explorer.
 * Preserves all verified records, Drive PDF links, Credly badges, and award previews.
 */
export default function Achievements() {
  const [activeFolder, setActiveFolder] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [openAchDetails, setOpenAchDetails] = useState({});
  const [openCertGroups, setOpenCertGroups] = useState(() =>
    Object.fromEntries(CERTIFICATE_CATEGORIES.map((cat) => [cat.id, false]))
  );
  const [highlightedId, setHighlightedId] = useState(null);
  const [lightboxItem, setLightboxItem] = useState(null);

  const dialogRef = useRef(null);
  const explorerRef = useRef(null);
  const prefersReduced = useReducedMotion();

  const totalCertificates = useMemo(
    () =>
      CERTIFICATE_CATEGORIES.reduce(
        (sum, cat) => sum + cat.certificates.length,
        0
      ),
    []
  );

  const folders = useMemo(
    () => [
      {
        id: 'achievements',
        number: '01',
        title: 'HACKATHONS & ACHIEVEMENTS',
        codeLabel: 'ACHIEVEMENT_ARCHIVE',
        countText: `${ACHIEVEMENTS.length} records`,
        icon: Trophy,
        iconColor: '#FBBF24',
        accent: '#AA6BE4',
        subIcons: [
          { Icon: Flag, color: '#38BDF8' },
          { Icon: Medal, color: '#FB923C' },
          { Icon: Award, color: '#34D399' },
        ],
      },
      {
        id: 'certificates',
        number: '02',
        title: 'CERTIFICATES & COURSES',
        codeLabel: 'LEARNING_RESOURCES',
        countText: `${totalCertificates} files`,
        icon: GraduationCap,
        iconColor: '#38BDF8',
        accent: '#9C97F1',
        subIcons: [
          { Icon: SiPython, color: '#4B9CE2' },
          { Icon: SiJavascript, color: '#F7DF1E' },
          { Icon: SiAnthropic, color: '#E5B293' },
        ],
      },
      {
        id: 'experience',
        number: '03',
        title: 'EXPERIENCE',
        codeLabel: 'PROFESSIONAL_RECORDS',
        countText: `${INTERNSHIPS.length} ${
          INTERNSHIPS.length === 1 ? 'record' : 'records'
        }`,
        icon: Briefcase,
        iconColor: '#34D399',
        accent: '#9999FB',
        subIcons: [
          { Icon: SiCisco, color: '#1BA0D7' },
          { Icon: Building2, color: '#60A5FA' },
        ],
      },
    ],
    [totalCertificates]
  );

  const searchIndex = useMemo(() => {
    const items = [];

    ACHIEVEMENTS.forEach((item) => {
      const visual = getAchievementVisual(item);
      items.push({
        id: item.id,
        folderId: 'achievements',
        folderCode: '01 ACHIEVEMENT_ARCHIVE',
        title: item.title,
        meta: [item.tag, item.organization, item.date]
          .filter(Boolean)
          .join(' · '),
        searchText: [
          item.title,
          item.tag,
          item.organization,
          item.date,
          item.summary,
          item.details,
          'hackathon achievement competition award',
        ]
          .filter(Boolean)
          .join(' ')
          .toLowerCase(),
        visual,
        kind: 'achievement',
      });
    });

    CERTIFICATE_CATEGORIES.forEach((cat) => {
      cat.certificates.forEach((cert) => {
        const visual = getCertificateVisual(cert);
        items.push({
          id: cert.id,
          folderId: 'certificates',
          folderCode: '02 LEARNING_RESOURCES',
          categoryId: cat.id,
          title: cert.title,
          meta: [cat.title, cert.issuer, cert.date].filter(Boolean).join(' · '),
          searchText: [
            cert.title,
            cert.issuer,
            cert.date,
            cat.title,
            'certificate course completion learning',
          ]
            .filter(Boolean)
            .join(' ')
            .toLowerCase(),
          visual,
          kind: 'certificate',
        });
      });
    });

    INTERNSHIPS.forEach((exp) => {
      const visual = getExperienceVisual(exp);
      items.push({
        id: exp.id,
        folderId: 'experience',
        folderCode: '03 PROFESSIONAL_RECORDS',
        title: exp.title,
        meta: `${exp.organization} · ${exp.summary}`,
        searchText: [
          exp.title,
          exp.organization,
          exp.summary,
          'experience internship cisco sip summer',
        ]
          .filter(Boolean)
          .join(' ')
          .toLowerCase(),
        visual,
        kind: 'experience',
      });
    });

    return items;
  }, []);

  const trimmedQuery = searchQuery.trim().toLowerCase();
  const searchResults = useMemo(() => {
    if (!trimmedQuery) return [];
    const tokens = trimmedQuery.split(/\s+/).filter(Boolean);
    return searchIndex.filter((entry) =>
      tokens.every((token) => entry.searchText.includes(token))
    );
  }, [trimmedQuery, searchIndex]);

  const activeFolderMeta = folders.find((f) => f.id === activeFolder) || null;

  const openFolder = (folderId) => {
    setActiveFolder(folderId);
    setHighlightedId(null);
    requestAnimationFrame(() => {
      explorerRef.current?.scrollIntoView({
        behavior: prefersReduced ? 'auto' : 'smooth',
        block: 'nearest',
      });
    });
  };

  const handleSelectResult = (result) => {
    setActiveFolder(result.folderId);
    setHighlightedId(result.id);

    if (result.kind === 'certificate' && result.categoryId) {
      setOpenCertGroups((prev) => ({ ...prev, [result.categoryId]: true }));
    }

    if (result.kind === 'achievement') {
      setOpenAchDetails((prev) => ({ ...prev, [result.id]: true }));
    }

    setTimeout(() => {
      const target = document.getElementById(`archive-rec-${result.id}`);
      target?.scrollIntoView({
        behavior: prefersReduced ? 'auto' : 'smooth',
        block: 'center',
      });
    }, 240);

    setTimeout(() => {
      setHighlightedId((curr) => (curr === result.id ? null : curr));
    }, 2600);
  };

  const toggleAchDetail = (id) => {
    setOpenAchDetails((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleCertGroup = (id) => {
    setOpenCertGroups((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const openLightbox = (item) => {
    if (!item?.imageUrl) return;
    setLightboxItem(item);
    requestAnimationFrame(() => {
      dialogRef.current?.showModal();
    });
  };

  const closeLightbox = () => {
    dialogRef.current?.close();
    setLightboxItem(null);
  };

  const handleBackdropClick = (event) => {
    if (event.target === dialogRef.current) closeLightbox();
  };

  return (
    <section
      id="achievements"
      tabIndex={-1}
      className="section journey-archive-section"
      aria-labelledby="journey-archive-heading"
    >
      <div className="container">
        <header className="archive-masthead reveal">
          <p className="archive-code-subtitle">
            // EXPERIENCE · ACHIEVEMENTS · VERIFIED LEARNING
          </p>
          <h2 id="journey-archive-heading" className="archive-main-title">
            PROFESSIONAL JOURNEY &amp; RECOGNITION
          </h2>
          <div className="archive-masthead-rule" aria-hidden="true" />
        </header>

        {/* Technical Search Bar */}
        <div className="archive-search-wrap reveal" role="search">
          <div className="archive-search-box">
            <span className="archive-search-icon" aria-hidden="true">
              <ColorIcon Icon={Search} color="#38BDF8" size={16} />
            </span>
            <input
              type="text"
              className="archive-search-input"
              placeholder="Search achievements, certificates, experience..."
              aria-label="Search achievements, certificates, and experience"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            {searchQuery && (
              <button
                type="button"
                className="archive-search-clear"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
              >
                <X size={15} aria-hidden="true" />
              </button>
            )}
          </div>

          {trimmedQuery && (
            <div
              className="archive-search-results"
              aria-live="polite"
              aria-label="Search results"
            >
              <div className="search-results-head">
                <span>
                  {searchResults.length}{' '}
                  {searchResults.length === 1 ? 'match' : 'matches'} for &ldquo;
                  {searchQuery.trim()}&rdquo;
                </span>
              </div>

              {searchResults.length > 0 ? (
                <ul className="search-results-list">
                  {searchResults.map((res) => (
                    <li key={`${res.folderId}-${res.id}`}>
                      <button
                        type="button"
                        className="search-result-row"
                        onClick={() => handleSelectResult(res)}
                      >
                        <ColorIcon
                          Icon={res.visual.Icon}
                          color={res.visual.color}
                          size={15}
                        />
                        <span className="search-result-body">
                          <span className="search-result-title">
                            {res.title}
                          </span>
                          {res.meta && (
                            <span className="search-result-meta">
                              {res.meta}
                            </span>
                          )}
                        </span>
                        <span className="search-result-folder">
                          {res.folderCode}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="search-empty-state">
                  No matching records found for &ldquo;{searchQuery.trim()}
                  &rdquo;. Try searching for <code>Python</code>,{' '}
                  <code>Cisco</code>, <code>AI</code>, <code>Datathon</code>, or{' '}
                  <code>MIT</code>.
                </p>
              )}
            </div>
          )}
        </div>

        {/* Interactive 3D Folder Stage <-> File Explorer Panel */}
        <div ref={explorerRef} className="archive-stage-wrap">
          <AnimatePresence mode="wait">
            {!activeFolder ? (
              <motion.div
                key="folder-grid"
                className="folder-stage"
                initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? undefined : { opacity: 0, y: -10 }}
                transition={{ duration: 0.28, ease: FOLDER_EASE }}
              >
                <div className="folder-connector-rail" aria-hidden="true">
                  <span className="connector-node connector-node--1" />
                  <span className="connector-node connector-node--2" />
                  <span className="connector-node connector-node--3" />
                </div>

                <div className="folder-3d-grid">
                  {folders.map((folder) => (
                    <TechnicalFolder
                      key={folder.id}
                      {...folder}
                      reducedMotion={prefersReduced}
                      onOpen={() => openFolder(folder.id)}
                    />
                  ))}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key={`explorer-${activeFolder}`}
                className="file-explorer-panel"
                initial={
                  prefersReduced ? false : { opacity: 0, y: 14, scale: 0.99 }
                }
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={
                  prefersReduced ? undefined : { opacity: 0, y: -10, scale: 0.99 }
                }
                transition={{ duration: 0.3, ease: FOLDER_EASE }}
                role="region"
                aria-label={`${activeFolderMeta?.title} folder contents`}
              >
                {/* Explorer Header / Breadcrumb Toolbar */}
                <div className="explorer-toolbar">
                  <button
                    type="button"
                    className="explorer-back-btn"
                    onClick={() => setActiveFolder(null)}
                  >
                    <ArrowLeft size={15} aria-hidden="true" />
                    <span>All Folders</span>
                  </button>

                  <div className="explorer-breadcrumb">
                    <ColorIcon
                      Icon={FolderOpen}
                      color={activeFolderMeta?.iconColor || '#FBBF24'}
                      size={16}
                    />
                    <span className="explorer-path-root">ARCHIVE</span>
                    <span className="explorer-path-sep">/</span>
                    <span className="explorer-path-current">
                      {activeFolderMeta?.codeLabel}
                    </span>
                  </div>

                  <button
                    type="button"
                    className="explorer-close-btn"
                    onClick={() => setActiveFolder(null)}
                    aria-label="Close folder"
                  >
                    <X size={16} aria-hidden="true" />
                  </button>
                </div>

                <div className="explorer-content">
                  {/* FOLDER 01 — HACKATHONS & ACHIEVEMENTS */}
                  {activeFolder === 'achievements' && (
                    <>
                      <div className="explorer-section-head">
                        <ColorIcon Icon={Trophy} color="#FBBF24" size={16} />
                        <h3>Hackathons &amp; Competitions</h3>
                        <span className="explorer-count-tag">
                          {ACHIEVEMENTS.length} entries
                        </span>
                      </div>

                      <ul
                        className="doc-list"
                        aria-label="Hackathons and achievements"
                      >
                        {ACHIEVEMENTS.map((item, idx) => {
                          const isOpen = Boolean(openAchDetails[item.id]);
                          const isHighlighted = highlightedId === item.id;
                          const visual = getAchievementVisual(item);

                          return (
                            <li
                              key={item.id}
                              id={`archive-rec-${item.id}`}
                              className={`doc-row-wrap ${
                                isHighlighted ? 'is-highlighted' : ''
                              }`}
                            >
                              <div className="doc-row">
                                <span className="doc-row-left">
                                  <span className="doc-file-icon-box">
                                    <ColorIcon
                                      Icon={visual.Icon}
                                      color={visual.color}
                                      size={15}
                                    />
                                  </span>

                                  <span className="doc-row-text">
                                    <span className="doc-row-title-line">
                                      <span className="doc-idx" aria-hidden="true">
                                        {String(idx + 1).padStart(2, '0')}
                                      </span>
                                      {item.certificateUrl ? (
                                        <a
                                          href={item.certificateUrl}
                                          target="_blank"
                                          rel="noopener noreferrer"
                                          className="doc-title-link"
                                          aria-label={`Open ${item.title} certificate (opens in new tab)`}
                                        >
                                          <span>{item.title}</span>
                                          <ExternalLink
                                            size={13}
                                            className="doc-ext-icon"
                                            aria-hidden="true"
                                          />
                                        </a>
                                      ) : (
                                        <span className="doc-title-text">
                                          {item.title}
                                        </span>
                                      )}
                                    </span>

                                    {(item.organization || item.date) && (
                                      <span className="doc-row-org">
                                        {[item.organization, item.date]
                                          .filter(Boolean)
                                          .join(' · ')}
                                      </span>
                                    )}
                                  </span>
                                </span>

                                <button
                                  type="button"
                                  className="doc-expand-btn"
                                  aria-expanded={isOpen}
                                  aria-controls={`exp-ach-${item.id}`}
                                  onClick={() => toggleAchDetail(item.id)}
                                >
                                  <span className="doc-tag">{item.tag}</span>
                                  {item.certificatePending && (
                                    <span className="doc-pending-tag">
                                      Pending
                                    </span>
                                  )}
                                  <ChevronDown
                                    size={15}
                                    aria-hidden="true"
                                    className={`doc-chevron ${
                                      isOpen ? 'is-open' : ''
                                    }`}
                                  />
                                </button>
                              </div>

                              <div
                                id={`exp-ach-${item.id}`}
                                className={`explorer-collapse ${
                                  isOpen ? 'is-open' : ''
                                }`}
                                aria-hidden={!isOpen}
                              >
                                <div className="explorer-collapse-inner">
                                  <div className="doc-detail-panel">
                                    {item.summary && (
                                      <p className="doc-detail-summary">
                                        {item.summary}
                                      </p>
                                    )}
                                    {item.details && (
                                      <p className="doc-detail-extra">
                                        {item.details}
                                      </p>
                                    )}
                                    {item.certificateUrl && (
                                      <a
                                        href={item.certificateUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="doc-inline-open"
                                      >
                                        <ColorIcon
                                          Icon={FileText}
                                          color="#38BDF8"
                                          size={12}
                                        />
                                        <span>Open Drive certificate</span>
                                        <ExternalLink
                                          size={12}
                                          aria-hidden="true"
                                        />
                                      </a>
                                    )}
                                    {item.certificatePending && (
                                      <span className="doc-pending-tag">
                                        <Clock size={11} aria-hidden="true" />
                                        <span>Certificate pending</span>
                                      </span>
                                    )}
                                  </div>
                                </div>
                              </div>
                            </li>
                          );
                        })}
                      </ul>
                    </>
                  )}

                  {/* FOLDER 02 — CERTIFICATES & COURSES */}
                  {activeFolder === 'certificates' && (
                    <div className="cert-dir-list">
                      {CERTIFICATE_CATEGORIES.map((category) => {
                        const catMeta = CERT_CATEGORY_META[category.icon] || {
                          Icon: GraduationCap,
                          color: '#38BDF8',
                        };
                        const isOpen = Boolean(openCertGroups[category.id]);
                        const dirPanelId = `cert-dir-${category.id}`;

                        return (
                          <div
                            key={category.id}
                            className={`cert-dir-group ${
                              isOpen ? 'is-open' : ''
                            }`}
                          >
                            <button
                              type="button"
                              className="cert-dir-trigger"
                              aria-expanded={isOpen}
                              aria-controls={dirPanelId}
                              onClick={() => toggleCertGroup(category.id)}
                            >
                              <span className="cert-dir-left">
                                <ColorIcon
                                  Icon={isOpen ? FolderOpen : Folder}
                                  color={isOpen ? '#FBBF24' : '#F59E0B'}
                                  size={16}
                                  className="cert-dir-folder-icon"
                                />
                                <ColorIcon
                                  Icon={catMeta.Icon}
                                  color={catMeta.color}
                                  size={15}
                                />
                                <span className="cert-dir-title">
                                  {category.title}
                                </span>
                              </span>

                              <span className="cert-dir-right">
                                <span className="explorer-count-tag">
                                  {category.certificates.length}{' '}
                                  {category.certificates.length === 1
                                    ? 'file'
                                    : 'files'}
                                </span>
                                <ChevronDown
                                  size={16}
                                  aria-hidden="true"
                                  className={`doc-chevron ${
                                    isOpen ? 'is-open' : ''
                                  }`}
                                />
                              </span>
                            </button>

                            <div
                              id={dirPanelId}
                              className={`explorer-collapse ${
                                isOpen ? 'is-open' : ''
                              }`}
                              aria-hidden={!isOpen}
                            >
                              <div className="explorer-collapse-inner">
                                <ul
                                  className="doc-list doc-list--nested"
                                  aria-label={category.title}
                                >
                                  {category.certificates.map((cert) => {
                                    const visual = getCertificateVisual(cert);
                                    return (
                                      <li
                                        key={cert.id}
                                        id={`archive-rec-${cert.id}`}
                                        className={`doc-row doc-row--cert ${
                                          highlightedId === cert.id
                                            ? 'is-highlighted'
                                            : ''
                                        }`}
                                      >
                                        <span className="doc-row-left">
                                          <span className="doc-file-icon-box">
                                            <ColorIcon
                                              Icon={visual.Icon}
                                              color={visual.color}
                                              size={16}
                                            />
                                          </span>
                                          <span className="doc-row-text">
                                            <a
                                              href={cert.url}
                                              target="_blank"
                                              rel="noopener noreferrer"
                                              className="doc-title-link"
                                              aria-label={`Open ${cert.title} certificate (opens in new tab)`}
                                            >
                                              <span>{cert.title}</span>
                                              <ExternalLink
                                                size={13}
                                                className="doc-ext-icon"
                                                aria-hidden="true"
                                              />
                                            </a>
                                            {(cert.issuer || cert.badgeUrl) && (
                                              <span className="doc-cert-meta">
                                                {cert.issuer && (
                                                  <span className="doc-row-org">
                                                    {cert.issuer}
                                                  </span>
                                                )}
                                                {cert.badgeUrl && (
                                                  <a
                                                    href={cert.badgeUrl}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="doc-badge-link"
                                                  >
                                                    <ColorIcon
                                                      Icon={SiCredly}
                                                      color="#FF6B00"
                                                      size={12}
                                                    />
                                                    <span>Credly badge</span>
                                                    <ArrowUpRight
                                                      size={11}
                                                      aria-hidden="true"
                                                    />
                                                  </a>
                                                )}
                                              </span>
                                            )}
                                          </span>
                                        </span>

                                        {cert.date && (
                                          <span className="doc-date">
                                            {cert.date}
                                          </span>
                                        )}
                                      </li>
                                    );
                                  })}
                                </ul>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {/* FOLDER 03 — EXPERIENCE */}
                  {activeFolder === 'experience' && (
                    <ul className="doc-list" aria-label="Experience records">
                      {INTERNSHIPS.map((item) => {
                        const visual = getExperienceVisual(item);
                        return (
                          <li
                            key={item.id}
                            id={`archive-rec-${item.id}`}
                            className={`doc-row doc-row--exp ${
                              highlightedId === item.id ? 'is-highlighted' : ''
                            }`}
                          >
                            <span className="doc-row-left">
                              <span className="doc-file-icon-box doc-file-icon-box--wide">
                                <ColorIcon
                                  Icon={visual.Icon}
                                  color={visual.color}
                                  size={22}
                                />
                              </span>
                              <span className="doc-row-text">
                                <a
                                  href={item.certificateUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="doc-title-link"
                                  aria-label={`Open ${item.title} certificate (opens in new tab)`}
                                >
                                  <span>{item.title}</span>
                                  <ExternalLink
                                    size={13}
                                    className="doc-ext-icon"
                                    aria-hidden="true"
                                  />
                                </a>
                                <span className="doc-row-org">
                                  {item.organization}
                                </span>
                                <span className="doc-detail-summary">
                                  {item.summary}
                                </span>
                              </span>
                            </span>
                            <span className="doc-tag doc-tag--emerald">
                              Internship
                            </span>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* ACADEMIC RECOGNITION — Always visible below & independent of all folders */}
        <div
          className="bottom-recognition reveal"
          role="region"
          aria-labelledby="academic-recognition-heading"
        >
          <div className="bottom-recognition-head">
            <ColorIcon Icon={Award} color="#FBBF24" size={14} />
            <h3
              id="academic-recognition-heading"
              className="bottom-recognition-title"
            >
              ACADEMIC RECOGNITION
            </h3>
            <span className="bottom-recognition-rule" aria-hidden="true" />
          </div>

          <div className="recognition-strip-grid">
            {ACADEMIC_RECOGNITION.map((award) => (
              <button
                key={award.id}
                type="button"
                className="recognition-strip"
                onClick={() => openLightbox(award)}
                aria-label={`View larger image: ${award.title}`}
              >
                <span className="recognition-thumb-wrap">
                  <img
                    src={award.imageUrl}
                    alt={award.imageAlt}
                    className="recognition-thumb"
                    loading="lazy"
                  />
                </span>
                <span className="recognition-text">
                  <span className="recognition-name-row">
                    <ColorIcon Icon={Award} color="#FBBF24" size={12} />
                    <span className="recognition-name">{award.title}</span>
                  </span>
                  <span className="recognition-org">{award.organization}</span>
                </span>
                <ZoomIn
                  size={13}
                  aria-hidden="true"
                  className="recognition-zoom"
                />
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Accessible Lightbox for 10th & 12th Best Student Awards */}
      <dialog
        ref={dialogRef}
        className="award-lightbox"
        aria-labelledby="award-lightbox-title"
        onClick={handleBackdropClick}
        onClose={() => setLightboxItem(null)}
      >
        {lightboxItem && (
          <div className="award-lightbox-inner">
            <div className="award-lightbox-header">
              <div>
                <h3 id="award-lightbox-title" className="award-lightbox-title">
                  {lightboxItem.title}
                </h3>
                {lightboxItem.organization && (
                  <p className="award-lightbox-sub">
                    {lightboxItem.organization}
                  </p>
                )}
              </div>
              <button
                type="button"
                className="award-lightbox-close"
                onClick={closeLightbox}
                aria-label="Close award preview"
                autoFocus
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>
            <img
              src={lightboxItem.imageUrl}
              alt={lightboxItem.imageAlt || lightboxItem.title}
              className="award-lightbox-img"
            />
          </div>
        )}
      </dialog>
    </section>
  );
}
