import {
  SiC,
  SiCplusplus,
  SiPython,
  SiJavascript,
  SiTypescript,
  SiHtml5,
  SiCss,
  SiReact,
  SiNextdotjs,
  SiVite,
  SiTailwindcss,
  SiFramer,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiSupabase,
  SiPostgresql,
  SiSqlite,
  SiFastapi,
  SiLeaflet,
  SiDocker,
  SiNginx,
  SiI18Next,
  SiFontawesome,
  SiGit,
  SiGithub,
  SiLinux,
  SiStreamlit,
  SiOpengl,
} from 'react-icons/si';
import { FaJava } from 'react-icons/fa6';
import { VscVscode } from 'react-icons/vsc';
import {
  Database,
  Binary,
  BarChart3,
  Cpu,
  Code2,
  Layers,
  FileText,
  ScanEye,
} from 'lucide-react';

/**
 * Maps technology names to official brand logos and readable brand colors
 * calibrated for strong visibility on the dark midnight-indigo (#12123E) theme.
 */
const TECH_MAP = {
  c: { Icon: SiC, color: '#A8B9CC' },
  'c++': { Icon: SiCplusplus, color: '#659AD2' },
  java: { Icon: FaJava, color: '#ED8B00' },
  'oop with java': { Icon: FaJava, color: '#ED8B00' },
  python: { Icon: SiPython, color: '#4B9CE2' },
  html: { Icon: SiHtml5, color: '#E34F26' },
  html5: { Icon: SiHtml5, color: '#E34F26' },
  css: { Icon: SiCss, color: '#4C9AFF' },
  css3: { Icon: SiCss, color: '#4C9AFF' },
  javascript: { Icon: SiJavascript, color: '#F7DF1E' },
  'basic javascript': { Icon: SiJavascript, color: '#F7DF1E' },
  typescript: { Icon: SiTypescript, color: '#3178C6' },
  react: { Icon: SiReact, color: '#61DAFB' },
  'next.js': { Icon: SiNextdotjs, color: '#FFFFFF' },
  vite: { Icon: SiVite, color: '#9D7BFF' },
  'tailwind css': { Icon: SiTailwindcss, color: '#38BDF8' },
  'framer motion': { Icon: SiFramer, color: '#BB7BFF' },
  'node.js': { Icon: SiNodedotjs, color: '#5FA04E' },
  express: { Icon: SiExpress, color: '#E2E8F0' },
  mongodb: { Icon: SiMongodb, color: '#47A248' },
  supabase: { Icon: SiSupabase, color: '#3ECF8E' },
  postgresql: { Icon: SiPostgresql, color: '#699ECA' },
  sqlite: { Icon: SiSqlite, color: '#6BA7CC' },
  fastapi: { Icon: SiFastapi, color: '#009688' },
  leaflet: { Icon: SiLeaflet, color: '#7AC943' },
  docker: { Icon: SiDocker, color: '#2496ED' },
  nginx: { Icon: SiNginx, color: '#009639' },
  i18next: { Icon: SiI18Next, color: '#26A69A' },
  'font awesome': { Icon: SiFontawesome, color: '#538DD7' },
  pypdf2: { Icon: FileText, color: '#9C97F1' },
  recharts: { Icon: BarChart3, color: '#38BDF8' },
  yolov8: { Icon: ScanEye, color: '#AA6BE4' },
  git: { Icon: SiGit, color: '#F05032' },
  github: { Icon: SiGithub, color: '#FFFFFF' },
  'vs code': { Icon: VscVscode, color: '#38BDF8' },
  linux: { Icon: SiLinux, color: '#FCC624' },
  opengl: { Icon: SiOpengl, color: '#78B7D8' },
  streamlit: { Icon: SiStreamlit, color: '#FF4B4B' },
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
  className = '',
}) {
  const key = (name || '').toLowerCase().trim();
  const entry = TECH_MAP[key] || { Icon: Code2, color: '#9C97F1' };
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
