import {
  SiTypescript,
  SiReact,
  SiNextdotjs,
  SiVite,
  SiTailwindcss,
  SiFramer,
  SiNodedotjs,
  SiExpress,
  SiSqlite,
  SiFastapi,
  SiLeaflet,
  SiVercel,
  SiRender,
  SiNginx,
  SiI18Next,
  SiFontawesome,
  SiGithub,
  SiOpengl,
} from 'react-icons/si';
import {
  Database,
  Binary,
  BarChart3,
  Cpu,
  Code2,
  Infinity as InfinityIcon,
  Layers,
  Sparkles,
  FileText,
  ScanEye,
} from 'lucide-react';

/**
 * Maps technology names to official brand logos and readable brand colors
 * calibrated for strong visibility on the dark midnight-indigo (#12123E) theme.
 */
const TECH_MAP = {
  // Authentic official multi-color brand SVGs/PNGs bundled in public/tech/
  c: { img: '/tech/c.svg', color: '#A9BACD', label: 'C' },
  'c++': { img: '/tech/cplusplus.svg', color: '#659AD2', label: 'C++' },
  java: { img: '/tech/java.svg', color: '#ED8B00', label: 'Java' },
  'oop with java': { img: '/tech/java.svg', color: '#ED8B00', label: 'Java' },
  python: { img: '/tech/python.svg', color: '#4B9CE2', label: 'Python' },
  html: { img: '/tech/html5.svg', color: '#E34F26', label: 'HTML5' },
  html5: { img: '/tech/html5.svg', color: '#E34F26', label: 'HTML5' },
  css: { img: '/tech/css3.svg', color: '#264DE4', label: 'CSS3' },
  css3: { img: '/tech/css3.svg', color: '#264DE4', label: 'CSS3' },
  javascript: { img: '/tech/javascript.svg', color: '#F7DF1E', label: 'JavaScript' },
  'basic javascript': { img: '/tech/javascript.svg', color: '#F7DF1E', label: 'JavaScript' },
  mongodb: { img: '/tech/mongodb.svg', color: '#47A248', label: 'MongoDB' },
  supabase: { img: '/tech/supabase.svg', color: '#3ECF8E', label: 'Supabase' },
  postgresql: { img: '/tech/postgresql.svg', color: '#699ECA', label: 'PostgreSQL' },
  docker: { img: '/tech/docker.svg', color: '#2496ED', label: 'Docker' },
  'github actions': { img: '/tech/githubactions.svg', color: '#2088FF', label: 'GitHub Actions' },
  tableau: { img: '/tech/tableau.svg', color: '#E97627', label: 'Tableau' },
  orange: { img: '/tech/orange.png', color: '#FF8C1A', label: 'Orange Data Mining' },
  antigravity: { img: '/tech/antigravity.svg', color: '#9C97F1', label: 'Google Antigravity' },
  git: { img: '/tech/git.svg', color: '#F05032', label: 'Git' },
  'vs code': { img: '/tech/vscode.svg', color: '#007ACC', label: 'Visual Studio Code' },
  'visual studio code': { img: '/tech/vscode.svg', color: '#007ACC', label: 'Visual Studio Code' },
  'code::blocks': { img: '/tech/codeblocks.svg', color: '#4C9AFF', label: 'Code::Blocks' },
  linux: { img: '/tech/linux.svg', color: '#FCC624', label: 'Linux' },
  streamlit: { img: '/tech/streamlit.svg', color: '#FF4B4B', label: 'Streamlit' },

  // Official monochrome marks calibrated for high contrast on dark indigo
  github: { Icon: SiGithub, color: '#FFFFFF' },
  vercel: { Icon: SiVercel, color: '#FFFFFF' },
  render: { Icon: SiRender, color: '#46E3B7' },

  // Recognizable conceptual icons where no official brand logo exists
  'ci/cd': { Icon: InfinityIcon, color: '#38BDF8' },
  'prompt engineering': { Icon: Sparkles, color: '#C084FC' },

  // Existing mappings used by Projects / Coursework sections
  typescript: { Icon: SiTypescript, color: '#3178C6' },
  react: { Icon: SiReact, color: '#61DAFB' },
  'next.js': { Icon: SiNextdotjs, color: '#FFFFFF' },
  vite: { Icon: SiVite, color: '#9D7BFF' },
  'tailwind css': { Icon: SiTailwindcss, color: '#38BDF8' },
  'framer motion': { Icon: SiFramer, color: '#BB7BFF' },
  'node.js': { Icon: SiNodedotjs, color: '#5FA04E' },
  express: { Icon: SiExpress, color: '#E2E8F0' },
  sqlite: { Icon: SiSqlite, color: '#6BA7CC' },
  fastapi: { Icon: SiFastapi, color: '#009688' },
  leaflet: { Icon: SiLeaflet, color: '#7AC943' },
  nginx: { Icon: SiNginx, color: '#009639' },
  i18next: { Icon: SiI18Next, color: '#26A69A' },
  'font awesome': { Icon: SiFontawesome, color: '#538DD7' },
  pypdf2: { Icon: FileText, color: '#9C97F1' },
  recharts: { Icon: BarChart3, color: '#38BDF8' },
  yolov8: { Icon: ScanEye, color: '#AA6BE4' },
  opengl: { Icon: SiOpengl, color: '#78B7D8' },
  sql: { Icon: Database, color: '#9C97F1' },
  'data visualization': { Icon: BarChart3, color: '#AA6BE4' },
  'data structures & algorithms': { Icon: Binary, color: '#9C97F1' },
  'data structures': { Icon: Binary, color: '#9C97F1' },
  'computer organization and architecture': { Icon: Cpu, color: '#B4B4D4' },
  'assembly language': { Icon: Cpu, color: '#B4B4D4' },
  'assembly basics': { Icon: Cpu, color: '#B4B4D4' },
  'oop fundamentals': { Icon: Code2, color: '#ED8B00' },
  'graphics fundamentals': { Icon: Layers, color: '#78B7D8' },
  'architecture fundamentals': { Icon: Cpu, color: '#B4B4D4' },
};

export default function TechIcon({
  name,
  size = 16,
  colored = false,
  decorative = true,
  className = '',
}) {
  const key = (name || '').toLowerCase().trim();
  const entry = TECH_MAP[key] || { Icon: Code2, color: '#9C97F1' };

  if (entry.img) {
    return (
      <span
        className={`tech-icon tech-icon--asset ${colored ? 'tech-icon--colored' : ''} ${className}`}
        style={colored ? { '--tech-glow': entry.color } : undefined}
        aria-hidden={decorative || undefined}
      >
        <img
          src={entry.img}
          alt={decorative ? '' : `${entry.label || name} logo`}
          width={size}
          height={size}
          loading="lazy"
          decoding="async"
          className="tech-icon-img"
          style={{ width: size, height: size }}
        />
      </span>
    );
  }

  const Icon = entry.Icon;

  return (
    <span
      className={`tech-icon ${colored ? 'tech-icon--colored' : ''} ${className}`}
      style={
        colored
          ? { color: entry.color, '--tech-glow': entry.color }
          : undefined
      }
      aria-hidden="true"
    >
      <Icon size={size} />
    </span>
  );
}
