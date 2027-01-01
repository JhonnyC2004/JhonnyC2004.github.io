import type { SkillIconKey } from '../types/portfolio';

interface IconSpec {
  bg: string;
  fg: string;
  glyph: string;
}

const ICON_MAP: Record<SkillIconKey, IconSpec> = {
  typescript: { bg: '#E6F0FF', fg: '#2563EB', glyph: 'TS' },
  javascript: { bg: '#FEF3C7', fg: '#B45309', glyph: 'JS' },
  java: { bg: '#FEE2E2', fg: '#B91C1C', glyph: 'JV' },
  python: { bg: '#E0F2FE', fg: '#0369A1', glyph: 'PY' },
  sql: { bg: '#EDE9FE', fg: '#6D28D9', glyph: 'SQL' },
  html5: { bg: '#FFEDD5', fg: '#C2410C', glyph: 'H5' },
  css3: { bg: '#DBEAFE', fg: '#1D4ED8', glyph: 'C3' },
  bash: { bg: '#E5E7EB', fg: '#1F2937', glyph: '$_' },
  react: { bg: '#E0F7FF', fg: '#0284C7', glyph: 'Re' },
  angular: { bg: '#FFE4E6', fg: '#BE123C', glyph: 'Ng' },
  material: { bg: '#F3E8FF', fg: '#7E22CE', glyph: 'Md' },
  flutter: { bg: '#E0F2FE', fg: '#0369A1', glyph: 'Fl' },
  tailwind: { bg: '#CCFBF1', fg: '#0F766E', glyph: 'Tw' },
  vite: { bg: '#EDE9FE', fg: '#6D28D9', glyph: 'Vi' },
  threejs: { bg: '#E5E7EB', fg: '#111827', glyph: '3D' },
  rxjs: { bg: '#FCE7F3', fg: '#BE185D', glyph: 'Rx' },
  nodejs: { bg: '#DCFCE7', fg: '#15803D', glyph: 'Nd' },
  express: { bg: '#F3F4F6', fg: '#1F2937', glyph: 'Ex' },
  flask: { bg: '#E5E7EB', fg: '#111827', glyph: 'Fl' },
  rest: { bg: '#DBEAFE', fg: '#1D4ED8', glyph: '{}' },
  prisma: { bg: '#E0E7FF', fg: '#3730A3', glyph: 'Pr' },
  openapi: { bg: '#DCFCE7', fg: '#15803D', glyph: 'OA' },
  sse: { bg: '#FFEDD5', fg: '#C2410C', glyph: '>>' },
  postgresql: { bg: '#DBEAFE', fg: '#1E40AF', glyph: 'PG' },
  mysql: { bg: '#E0F2FE', fg: '#0369A1', glyph: 'MY' },
  sqlite: { bg: '#E0E7FF', fg: '#4338CA', glyph: 'SQ' },
  storage: { bg: '#FEF3C7', fg: '#B45309', glyph: 'DB' },
  aws: { bg: '#FFEDD5', fg: '#C2410C', glyph: 'AWS' },
  docker: { bg: '#E0F2FE', fg: '#0284C7', glyph: 'Dk' },
  actions: { bg: '#DBEAFE', fg: '#1D4ED8', glyph: 'CI' },
  linux: { bg: '#FEF3C7', fg: '#92400E', glyph: 'Lx' },
  nginx: { bg: '#DCFCE7', fg: '#15803D', glyph: 'Nx' },
  vitest: { bg: '#ECFCCB', fg: '#4D7C0F', glyph: 'Vt' },
  playwright: { bg: '#DCFCE7', fg: '#15803D', glyph: 'PW' },
  pytest: { bg: '#E0F2FE', fg: '#0369A1', glyph: 'PT' },
  git: { bg: '#FFEDD5', fg: '#C2410C', glyph: 'Gt' },
  github: { bg: '#E5E7EB', fg: '#111827', glyph: 'GH' },
  architecture: { bg: '#E0E7FF', fg: '#1E3A8A', glyph: 'AR' },
  docs: { bg: '#FEF3C7', fg: '#B45309', glyph: 'MD' },
  obsidian: { bg: '#F3E8FF', fg: '#6B21A8', glyph: 'Ob' },
};

export function SkillIcon({ icon }: { icon: SkillIconKey }) {
  const spec = ICON_MAP[icon];
  return (
    <span
      className="skill-icon-box"
      style={{
        backgroundColor: spec.bg,
        color: spec.fg,
        fontFamily: 'var(--font-mono)',
        fontSize: spec.glyph.length > 2 ? '10px' : '11.5px',
        fontWeight: 700,
        letterSpacing: '-0.02em',
      }}
      aria-hidden="true"
    >
      {spec.glyph}
    </span>
  );
}
