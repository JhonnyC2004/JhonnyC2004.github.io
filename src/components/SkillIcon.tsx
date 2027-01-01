import type { ReactNode } from 'react';
import type { SkillIconKey } from '../types/portfolio';

const LOGOS: Record<SkillIconKey, { bg: string; svg: ReactNode }> = {
  typescript: {
    bg: '#E8F1FC',
    svg: (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none">
        <rect x="2" y="2" width="20" height="20" rx="4" fill="#3178C6" />
        <path
          d="M6.3 11.4h6.4v1.7h-2.2v6.2H8.5v-6.2H6.3v-1.7Zm12.4 1.9c-.6-.4-1.3-.6-2.1-.6-.8 0-1.3.3-1.3.8 0 .5.4.7 1.5 1l.7.2c1.7.5 2.5 1.2 2.5 2.5 0 1.6-1.3 2.6-3.3 2.6-1.2 0-2.3-.3-3.1-.9l.8-1.5c.7.5 1.5.8 2.3.8.8 0 1.3-.3 1.3-.8 0-.5-.4-.7-1.5-1l-.7-.2c-1.5-.4-2.4-1.2-2.4-2.5 0-1.5 1.2-2.6 3.1-2.6 1 0 2 .3 2.7.7l-.7 1.5Z"
          fill="#FFFFFF"
        />
      </svg>
    ),
  },
  javascript: {
    bg: '#FEF7D6',
    svg: (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none">
        <rect x="2" y="2" width="20" height="20" rx="4" fill="#F7DF1E" />
        <path
          d="M11.7 16.9c0 1.8-1 2.7-2.6 2.7-1.1 0-1.9-.5-2.4-1.3l1.4-.9c.3.5.6.8 1 .8.5 0 .8-.2.8-1v-5.8h1.8v5.5Zm5.5 2.7c-1.6 0-2.6-.7-3.1-1.7l1.4-.9c.4.6.9 1 1.7 1 .7 0 1.2-.3 1.2-.8 0-.6-.5-.8-1.4-1.2l-.5-.2c-1.4-.6-2.2-1.3-2.2-2.7 0-1.4 1.1-2.4 2.7-2.4 1.2 0 2.1.4 2.7 1.4l-1.4.9c-.3-.5-.7-.8-1.3-.8-.6 0-.9.3-.9.8 0 .5.3.7 1.2 1.1l.5.2c1.6.7 2.5 1.4 2.5 2.9 0 1.6-1.3 2.4-3.1 2.4Z"
          fill="#1E2022"
        />
      </svg>
    ),
  },
  python: {
    bg: '#E8F3FC',
    svg: (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none">
        <path
          d="M11.9 2.5c-4.5 0-4.2 1.9-4.2 1.9v2h4.3v.6H6.1S3 6.7 3 11.4c0 4.6 2.6 4.4 2.6 4.4h1.6v-2.2s-.1-2.6 2.6-2.6h4.4s2.5 0 2.5-2.4V4.8s.4-2.3-4.8-2.3Zm-2.4 1.4a.8.8 0 1 1 0 1.6.8.8 0 0 1 0-1.6Z"
          fill="#3776AB"
        />
        <path
          d="M12.1 21.5c4.5 0 4.2-1.9 4.2-1.9v-2H12v-.6h5.9s3.1.3 3.1-4.4c0-4.6-2.6-4.4-2.6-4.4h-1.6v2.2s.1 2.6-2.6 2.6H9.8s-2.5 0-2.5 2.4v3.8s-.4 2.3 4.8 2.3Zm2.4-1.4a.8.8 0 1 1 0-1.6.8.8 0 0 1 0 1.6Z"
          fill="#FFD43B"
        />
      </svg>
    ),
  },
  java: {
    bg: '#FEECE4',
    svg: (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none">
        <path
          d="M10.8 3.2c1.2 1.4-.4 2.5-.8 3.6-.3.9.4 1.7 1.1 2.4M14 4c1 1.1-.3 2.1-.6 3-.3.7.3 1.4.8 2"
          stroke="#E76F00"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path
          d="M6.5 11.5h9.5v3.2a4.3 4.3 0 0 1-4.3 4.3h-.9a4.3 4.3 0 0 1-4.3-4.3v-3.2Z"
          fill="#5382A1"
        />
        <path
          d="M16 12.2h1.5a1.8 1.8 0 1 1 0 3.6H16"
          stroke="#5382A1"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path d="M5.5 20.6c3.8.8 8.6.8 12.5 0" stroke="#E76F00" strokeWidth="1.7" strokeLinecap="round" />
      </svg>
    ),
  },
  sql: {
    bg: '#EFEAFE',
    svg: (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none">
        <ellipse cx="12" cy="6" rx="7" ry="3" fill="#7C3AED" />
        <path
          d="M5 6v4.5c0 1.66 3.13 3 7 3s7-1.34 7-3V6"
          stroke="#7C3AED"
          strokeWidth="1.8"
          fill="#DDD6FE"
        />
        <path
          d="M5 10.5V15c0 1.66 3.13 3 7 3s7-1.34 7-3v-4.5"
          stroke="#6D28D9"
          strokeWidth="1.8"
          fill="#C4B5FD"
        />
        <path
          d="M5 15v3c0 1.66 3.13 3 7 3s7-1.34 7-3v-3"
          stroke="#5B21B6"
          strokeWidth="1.8"
          fill="#A78BFA"
        />
      </svg>
    ),
  },
  html5: {
    bg: '#FDECE4',
    svg: (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none">
        <path d="M4 3l1.45 16.2L12 21l6.55-1.8L20 3H4Z" fill="#E34F26" />
        <path d="M12 4.4v15.1l5.2-1.45L18.4 4.4H12Z" fill="#EF652A" />
        <path
          d="M7.5 7.4h9l-.22 2.1H9.7l.2 2.2h6.15l-.55 5.4L12 18.1l-3.5-1-.24-2.6h2.1l.12 1.25 1.52.42 1.52-.42.18-2.05H8.02L7.5 7.4Z"
          fill="#FFFFFF"
        />
      </svg>
    ),
  },
  css3: {
    bg: '#E4F0FC',
    svg: (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none">
        <path d="M4 3l1.45 16.2L12 21l6.55-1.8L20 3H4Z" fill="#1572B6" />
        <path d="M12 4.4v15.1l5.2-1.45L18.4 4.4H12Z" fill="#33A9DC" />
        <path
          d="M7.6 7.4h8.8l-.65 6.8-.32 2.9L12 18.1l-3.45-1-.22-2.4h2.08l.12 1.15 1.47.42 1.48-.42.17-1.95H8.4l-.2-2h5.65l.2-2.4H7.8l-.2-2.1Z"
          fill="#FFFFFF"
        />
      </svg>
    ),
  },
  bash: {
    bg: '#E8ECF0',
    svg: (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none">
        <rect x="2.5" y="4" width="19" height="16" rx="3.5" fill="#29313D" />
        <path
          d="M6.8 9.2 10.6 12l-3.8 2.8"
          stroke="#4EAA25"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <line x1="12.5" y1="15.2" x2="17.2" y2="15.2" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
  react: {
    bg: '#E0F7FF',
    svg: (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none">
        <circle cx="12" cy="12" r="2.1" fill="#087EA4" />
        <ellipse cx="12" cy="12" rx="9.2" ry="3.7" stroke="#087EA4" strokeWidth="1.5" />
        <ellipse
          cx="12"
          cy="12"
          rx="9.2"
          ry="3.7"
          stroke="#087EA4"
          strokeWidth="1.5"
          transform="rotate(60 12 12)"
        />
        <ellipse
          cx="12"
          cy="12"
          rx="9.2"
          ry="3.7"
          stroke="#087EA4"
          strokeWidth="1.5"
          transform="rotate(120 12 12)"
        />
      </svg>
    ),
  },
  angular: {
    bg: '#FDE8EC',
    svg: (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none">
        <path d="M12 2.2 3.4 5.3l1.35 11.4L12 21.8l7.25-5.1L20.6 5.3 12 2.2Z" fill="#DD0031" />
        <path d="M12 2.2v19.6l7.25-5.1L20.6 5.3 12 2.2Z" fill="#C3002F" />
        <path d="M12 5.2 7 16.5h1.9l1-2.5h4.2l1 2.5H17L12 5.2Zm1.4 7.1h-2.8L12 8.8l1.4 3.5Z" fill="#FFFFFF" />
      </svg>
    ),
  },
  material: {
    bg: '#EFE8FD',
    svg: (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none">
        <circle cx="12" cy="12" r="9" fill="#5E35B1" />
        <rect x="6.5" y="6.5" width="11" height="11" fill="#B388FF" />
        <polygon points="12,17.5 6.5,6.5 17.5,6.5" fill="#FFFFFF" />
      </svg>
    ),
  },
  flutter: {
    bg: '#E3F3FE',
    svg: (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none">
        <polygon points="13.4,2.5 4.2,11.7 7.1,14.6 19.2,2.5" fill="#42A5F5" />
        <polygon points="13.4,11.2 8.5,16.1 11.4,19 19.2,11.2" fill="#42A5F5" />
        <polygon points="11.4,19 13.4,21 19.2,21 14.3,16.1" fill="#0D47A1" />
        <polygon points="8.5,16.1 11.4,13.2 14.3,16.1 11.4,19" fill="#1976D2" />
      </svg>
    ),
  },
  tailwind: {
    bg: '#DFF8FB',
    svg: (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none">
        <path
          d="M7.2 10.6c.7-2.8 2.4-4.2 5.2-4.2 3.8 0 4.3 2.8 6.2 3.3 1.2.3 2.3-.1 3.2-1.3-.7 2.8-2.4 4.2-5.2 4.2-3.8 0-4.3-2.8-6.2-3.3-1.2-.3-2.3.1-3.2 1.3Zm-5 5.4c.7-2.8 2.4-4.2 5.2-4.2 3.8 0 4.3 2.8 6.2 3.3 1.2.3 2.3-.1 3.2-1.3-.7 2.8-2.4 4.2-5.2 4.2-3.8 0-4.3-2.8-6.2-3.3-1.2-.3-2.3.1-3.2 1.3Z"
          fill="#06B6D4"
        />
      </svg>
    ),
  },
  vite: {
    bg: '#EEEAFF',
    svg: (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none">
        <path d="M21 5.2 12.4 20.6a.6.6 0 0 1-1.04 0L3 5.2a.6.6 0 0 1 .65-.88L12 5.8l8.35-1.48a.6.6 0 0 1 .65.88Z" fill="#646CFF" />
        <path d="M16.2 3.2 9.9 4.5l-.6 6.2 2.4-.5-.7 5.2 5.5-7.4-2.5.4 2.2-5.2Z" fill="#FFCE00" />
      </svg>
    ),
  },
  rxjs: {
    bg: '#FCE7F3',
    svg: (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none">
        <circle cx="12" cy="12" r="9" fill="#B7178C" />
        <path
          d="M7 15.5c1.5-4.5 5-7 9.5-7-1.2 2.4-2.6 3.7-4.7 4.4 2.1.4 3.5 1.4 4.5 3.1-2.5.6-6.2.8-9.3-.5Z"
          fill="#FFFFFF"
        />
        <circle cx="15" cy="9.5" r="1.2" fill="#F472B6" />
      </svg>
    ),
  },
  threejs: {
    bg: '#EBEDF0',
    svg: (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none">
        <polygon points="4,4 20,8.5 8.5,20" stroke="#1E2022" strokeWidth="1.6" strokeLinejoin="round" />
        <polygon points="8.2,12 14.1,10.2 12.2,16.1" stroke="#1E2022" strokeWidth="1.4" strokeLinejoin="round" />
        <polygon points="4,4 12,6.2 6.2,12" stroke="#1E2022" strokeWidth="1.3" strokeLinejoin="round" />
      </svg>
    ),
  },
  nodejs: {
    bg: '#E4F7E8',
    svg: (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none">
        <path d="M12 2.4 20 7v10l-8 4.6L4 17V7l8-4.6Z" fill="#339933" />
        <path
          d="M9.4 15.4V8.8l5.2 6.6V8.8"
          stroke="#FFFFFF"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  express: {
    bg: '#ECEEF2',
    svg: (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none">
        <rect x="2.5" y="4.5" width="19" height="15" rx="4" fill="#1E2022" />
        <text x="12" y="15.2" textAnchor="middle" fill="#FFFFFF" fontFamily="sans-serif" fontSize="9.5" fontWeight="700">
          ex
        </text>
      </svg>
    ),
  },
  flask: {
    bg: '#ECEEF2',
    svg: (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none">
        <path
          d="M9.5 3.5h5m-4 0v5.1L5.2 18a2 2 0 0 0 1.73 3h10.14a2 2 0 0 0 1.73-3l-5.3-9.4V3.5"
          stroke="#1E2022"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M7.6 15.2h8.8l1.6 3.1a1 1 0 0 1-.88 1.45H6.88A1 1 0 0 1 6 18.3l1.6-3.1Z" fill="#0D339E" />
      </svg>
    ),
  },
  rest: {
    bg: '#E4EEFE',
    svg: (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none">
        <path
          d="M8.5 5.5C6.8 5.5 6.5 6.6 6.5 8v2.2c0 1-.7 1.8-1.7 1.8 1 0 1.7.8 1.7 1.8V16c0 1.4.3 2.5 2 2.5M15.5 5.5c1.7 0 2 1.1 2 2.5v2.2c0 1 .7 1.8 1.7 1.8-1 0-1.7.8-1.7 1.8V16c0 1.4-.3 2.5-2 2.5"
          stroke="#1D4ED8"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <circle cx="10.2" cy="12" r="1.2" fill="#FF8000" />
        <circle cx="13.8" cy="12" r="1.2" fill="#FF8000" />
      </svg>
    ),
  },
  prisma: {
    bg: '#E7EAFA',
    svg: (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none">
        <path
          d="M11.1 3.1 4.4 15.7a1.1 1.1 0 0 0 .35 1.45l4.4 3.1a1.3 1.3 0 0 0 1.13.18l8.7-2.6a1.1 1.1 0 0 0 .68-1.52L13.1 3.1a1.1 1.1 0 0 0-2 0Z"
          fill="#2D3748"
        />
        <path d="M12.1 6.3 17.2 16.5l-6.6 1.95 1.5-12.15Z" fill="#5A67D8" />
      </svg>
    ),
  },
  openapi: {
    bg: '#E7F6E3',
    svg: (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none">
        <circle cx="12" cy="12" r="9" fill="#6BA539" />
        <path
          d="M9.6 8.2c-1.2 0-1.6.7-1.6 1.7v1c0 .6-.4 1.1-1 1.1.6 0 1 .5 1 1.1v1c0 1 .4 1.7 1.6 1.7M14.4 8.2c1.2 0 1.6.7 1.6 1.7v1c0 .6.4 1.1 1 1.1-.6 0-1 .5-1 1.1v1c0 1-.4 1.7-1.6 1.7"
          stroke="#FFFFFF"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
        <circle cx="12" cy="12" r="1.2" fill="#FFFFFF" />
      </svg>
    ),
  },
  sse: {
    bg: '#FFEDD8',
    svg: (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none">
        <circle cx="6.5" cy="17.5" r="2.2" fill="#EA580C" />
        <path d="M6.5 11.5a6 6 0 0 1 6 6" stroke="#EA580C" strokeWidth="2" strokeLinecap="round" />
        <path d="M6.5 6.5a11 11 0 0 1 11 11" stroke="#FF8000" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
  postgresql: {
    bg: '#E3EFFA',
    svg: (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none">
        <path
          d="M16.8 5.2c-1.5-1.1-3.4-1.3-4.8-.6-1.4-.7-3.3-.5-4.8.6C5 6.9 4.5 10.6 5.6 13.8c.7 2 2.2 3.1 3.7 3.1.9 0 1.5-.3 2-.8v2.6c0 1.4 1.1 2.3 2.4 2.3 1.2 0 2.1-.8 2.3-2h-1.6c-.1.4-.4.6-.7.6-.5 0-.8-.3-.8-.9v-4.2c.5.5 1.1.8 2 .8 1.5 0 2.8-1.2 3.5-3.1 1.1-3.2.6-6.9-1.6-7Z"
          fill="#336791"
        />
        <circle cx="9.6" cy="9.6" r="1.1" fill="#FFFFFF" />
        <circle cx="14.4" cy="9.6" r="1.1" fill="#FFFFFF" />
      </svg>
    ),
  },
  mysql: {
    bg: '#E1F2F7',
    svg: (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none">
        <path
          d="M4.5 16.8c2.2-6.2 6.8-10.2 12.2-10.2 1.2 0 2.2.4 2.8 1.2-2.2.3-3.7 1.7-4.5 3.8 1.2.4 2.2 1.1 3 2.1-2.4-.4-4.7-.1-6.9 1.2-1.9 1.1-4.1 1.9-6.6 1.9Z"
          fill="#00758F"
        />
        <path d="M5.5 18.8h13" stroke="#F29111" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
  sqlite: {
    bg: '#E2F0FA',
    svg: (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none">
        <rect x="4" y="4" width="14" height="16" rx="3" fill="#003B57" />
        <path d="M19.5 4.2C14.8 6.8 11.4 11.4 9.8 18.2c3.5-2.6 7.4-7.1 9.7-14Z" fill="#0F80CC" />
        <path d="M10.2 17.5 17.6 7.4" stroke="#FFFFFF" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    ),
  },
  storage: {
    bg: '#FEF2D8',
    svg: (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none">
        <rect x="3.5" y="5" width="17" height="5.5" rx="2" fill="#D97706" />
        <rect x="3.5" y="13.5" width="17" height="5.5" rx="2" fill="#B45309" />
        <circle cx="7.5" cy="7.75" r="1" fill="#FFFFFF" />
        <circle cx="7.5" cy="16.25" r="1" fill="#FFFFFF" />
        <line x1="11" y1="7.75" x2="17" y2="7.75" stroke="#FEF3C7" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="11" y1="16.25" x2="17" y2="16.25" stroke="#FEF3C7" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  aws: {
    bg: '#FFF0DF',
    svg: (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none">
        <text x="12" y="12.5" textAnchor="middle" fill="#232F3E" fontFamily="sans-serif" fontSize="8.8" fontWeight="900">
          AWS
        </text>
        <path
          d="M4.8 15.8c4.2 3.1 10.2 3.1 14.4 0"
          stroke="#FF9900"
          strokeWidth="2.1"
          strokeLinecap="round"
        />
        <path d="M17.2 15.2 19.8 15.4 18.8 18" stroke="#FF9900" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  docker: {
    bg: '#E2F3FE',
    svg: (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none">
        <rect x="6.2" y="8.2" width="2.4" height="2.2" rx="0.4" fill="#2496ED" />
        <rect x="9.2" y="8.2" width="2.4" height="2.2" rx="0.4" fill="#2496ED" />
        <rect x="12.2" y="8.2" width="2.4" height="2.2" rx="0.4" fill="#2496ED" />
        <rect x="9.2" y="5.4" width="2.4" height="2.2" rx="0.4" fill="#2496ED" />
        <rect x="12.2" y="5.4" width="2.4" height="2.2" rx="0.4" fill="#2496ED" />
        <path
          d="M3.2 12h13.6c.8-.9 1.9-1.1 2.9-.7-.2 1.2-.8 2.1-1.7 2.6-.7 3.2-3.5 5.3-7.6 5.3-4.6 0-7.2-2.8-7.2-7.2Z"
          fill="#2496ED"
        />
        <circle cx="8" cy="14.6" r="0.8" fill="#FFFFFF" />
      </svg>
    ),
  },
  actions: {
    bg: '#E4F0FF',
    svg: (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none">
        <circle cx="12" cy="12" r="9" stroke="#2088FF" strokeWidth="1.9" fill="#DBEAFE" />
        <polygon points="10,8.2 16.4,12 10,15.8" fill="#2088FF" />
      </svg>
    ),
  },
  linux: {
    bg: '#FEF3D6',
    svg: (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none">
        <ellipse cx="12" cy="13" rx="6.2" ry="7.4" fill="#1E2022" />
        <ellipse cx="12" cy="14.5" rx="4" ry="5" fill="#FFFFFF" />
        <circle cx="10.2" cy="8.5" r="1.2" fill="#FFFFFF" />
        <circle cx="13.8" cy="8.5" r="1.2" fill="#FFFFFF" />
        <circle cx="10.4" cy="8.6" r="0.6" fill="#1E2022" />
        <circle cx="13.6" cy="8.6" r="0.6" fill="#1E2022" />
        <polygon points="10.2,10.2 13.8,10.2 12,12.2" fill="#F59E0B" />
        <ellipse cx="9" cy="19.8" rx="2.2" ry="1.1" fill="#F59E0B" />
        <ellipse cx="15" cy="19.8" rx="2.2" ry="1.1" fill="#F59E0B" />
      </svg>
    ),
  },
  nginx: {
    bg: '#E2F7E9',
    svg: (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none">
        <path d="M12 2.4 20 7v10l-8 4.6L4 17V7l8-4.6Z" fill="#009639" />
        <path
          d="M8.8 15.8V8.4l6.4 7.4V8.4"
          stroke="#FFFFFF"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  vitest: {
    bg: '#EEF9DC',
    svg: (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none">
        <path d="M4.5 6.5 11.4 19.2 18.8 6.5" stroke="#6E9F18" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        <polygon points="15.8,3.2 11.6,10.2 14.3,10.2 12.2,15.6 18.5,8.4 15.5,8.4" fill="#FCC72B" />
      </svg>
    ),
  },
  playwright: {
    bg: '#E4F7E6',
    svg: (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none">
        <path d="M3.5 7.5c2.2-1 5.2-1 7.4 0v5.4c0 2.7-1.7 4.7-3.7 5.4-2-.7-3.7-2.7-3.7-5.4V7.5Z" fill="#E2574C" />
        <path d="M12.2 6.5c2.6-1.2 6-1.2 8.4 0v6.2c0 3.1-1.9 5.3-4.2 6.1-2.3-.8-4.2-3-4.2-6.1V6.5Z" fill="#2EAD33" />
        <circle cx="14.9" cy="10.4" r="0.9" fill="#FFFFFF" />
        <circle cx="18" cy="10.4" r="0.9" fill="#FFFFFF" />
        <path d="M14.7 13.4c1 .9 2.5.9 3.5 0" stroke="#FFFFFF" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    ),
  },
  pytest: {
    bg: '#E4F4FC',
    svg: (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none">
        <rect x="4" y="5" width="3.2" height="14" rx="1.2" fill="#0A9EDC" />
        <rect x="8.6" y="5" width="3.2" height="11.5" rx="1.2" fill="#F39C12" />
        <rect x="13.2" y="5" width="3.2" height="9" rx="1.2" fill="#2ECC71" />
        <rect x="17.8" y="5" width="3.2" height="6.5" rx="1.2" fill="#E74C3C" />
        <rect x="3.5" y="4.2" width="18" height="2.2" rx="1" fill="#1E2022" />
      </svg>
    ),
  },
  git: {
    bg: '#FDECE8',
    svg: (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none">
        <rect
          x="4.5"
          y="4.5"
          width="15"
          height="15"
          rx="3"
          transform="rotate(45 12 12)"
          fill="#F05032"
        />
        <path d="M9.6 7.4 14.6 12.4M12 9.8v6.2" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" />
        <circle cx="12" cy="9.8" r="1.4" fill="#FFFFFF" />
        <circle cx="12" cy="15.8" r="1.4" fill="#FFFFFF" />
        <circle cx="15" cy="12.6" r="1.4" fill="#FFFFFF" />
      </svg>
    ),
  },
  github: {
    bg: '#ECEEF2',
    svg: (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none">
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M12 2.5A9.5 9.5 0 0 0 9 21c.48.09.65-.2.65-.45v-1.6c-2.64.57-3.2-1.27-3.2-1.27-.43-1.1-1.05-1.39-1.05-1.39-.86-.59.06-.58.06-.58.95.07 1.45.98 1.45.98.85 1.45 2.22 1.03 2.76.79.08-.61.33-1.03.6-1.27-2.1-.24-4.32-1.05-4.32-4.68 0-1.04.37-1.88.98-2.55-.1-.24-.42-1.21.09-2.52 0 0 .8-.26 2.61.97a9.1 9.1 0 0 1 4.76 0c1.81-1.23 2.61-.97 2.61-.97.51 1.31.19 2.28.09 2.52.61.67.98 1.51.98 2.55 0 3.64-2.22 4.44-4.34 4.67.34.3.65.88.65 1.77v2.62c0 .25.17.55.66.45A9.5 9.5 0 0 0 12 2.5Z"
          fill="#181717"
        />
      </svg>
    ),
  },
  architecture: {
    bg: '#E6ECFA',
    svg: (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none">
        <polygon points="12,3.5 20.5,8 12,12.5 3.5,8" fill="#0D339E" />
        <path d="M3.5 12 12 16.5 20.5 12" stroke="#00B8FF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M3.5 16 12 20.5 20.5 16" stroke="#FF8000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  docs: {
    bg: '#FEF3DC',
    svg: (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none">
        <path d="M6 3.5h8.5L18.5 7.5V20.5H6V3.5Z" fill="#FFFFFF" stroke="#B45309" strokeWidth="1.7" strokeLinejoin="round" />
        <path d="M14.5 3.5V7.5H18.5" stroke="#B45309" strokeWidth="1.7" strokeLinejoin="round" />
        <line x1="8.8" y1="11.5" x2="15.4" y2="11.5" stroke="#D97706" strokeWidth="1.7" strokeLinecap="round" />
        <line x1="8.8" y1="15" x2="13.8" y2="15" stroke="#D97706" strokeWidth="1.7" strokeLinecap="round" />
      </svg>
    ),
  },
  obsidian: {
    bg: '#F1E8FE',
    svg: (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none">
        <polygon points="13.8,2.6 6.2,7.4 4.8,14.8 11.4,21.4 18.2,17.2 19.2,8.8" fill="#483699" />
        <polygon points="13.8,2.6 11.2,11.6 18.2,17.2 19.2,8.8" fill="#7C3AED" />
        <polygon points="11.2,11.6 4.8,14.8 11.4,21.4 18.2,17.2" fill="#A78BFA" />
      </svg>
    ),
  },
};

export function SkillIcon({ icon }: { icon: SkillIconKey }) {
  const entry = LOGOS[icon];
  return (
    <span
      className="skill-icon-box"
      style={{ backgroundColor: entry.bg }}
      aria-hidden="true"
    >
      {entry.svg}
    </span>
  );
}
