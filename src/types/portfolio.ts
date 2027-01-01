export type Locale = 'es' | 'en';

export interface LocalizedText {
  es: string;
  en: string;
}

export interface LocalizedList {
  es: string[];
  en: string[];
}

export type SkillIconKey =
  | 'typescript'
  | 'javascript'
  | 'java'
  | 'python'
  | 'sql'
  | 'html5'
  | 'css3'
  | 'bash'
  | 'react'
  | 'angular'
  | 'material'
  | 'flutter'
  | 'tailwind'
  | 'vite'
  | 'threejs'
  | 'rxjs'
  | 'nodejs'
  | 'express'
  | 'flask'
  | 'rest'
  | 'prisma'
  | 'openapi'
  | 'sse'
  | 'postgresql'
  | 'mysql'
  | 'sqlite'
  | 'storage'
  | 'aws'
  | 'docker'
  | 'actions'
  | 'linux'
  | 'nginx'
  | 'vitest'
  | 'playwright'
  | 'pytest'
  | 'git'
  | 'github'
  | 'architecture'
  | 'docs'
  | 'obsidian';

export interface SkillItem {
  name: string;
  icon: SkillIconKey;
}

export interface SkillCategory {
  id: string;
  title: LocalizedText;
  items: SkillItem[];
}

export interface ExperienceItem {
  id: string;
  organization: string;
  current?: boolean;
  period: LocalizedText;
  engagement: LocalizedText;
  role: LocalizedText;
  location: string;
  highlights: LocalizedList;
  logo?: 'ecuaconexion' | 'microsoft' | 'ug' | 'ikea';
  linkUrl?: string;
  linkLabel?: LocalizedText;
}

export interface EducationItem {
  id: string;
  degree: LocalizedText;
  institution: string;
  period: LocalizedText;
  location: string;
  status: LocalizedText;
  completed?: boolean;
  highlight?: LocalizedText;
  logo?: 'ug' | 'school';
}

export type CertificateCategory = 'ai' | 'cloud' | 'dev';

export interface CertificateItem {
  id: string;
  title: LocalizedText;
  issuer: string;
  date: LocalizedText;
  category: CertificateCategory;
  isBootcamp?: boolean;
  pdfUrl?: string;
}

export interface ProjectMetric {
  value: LocalizedText;
  label: LocalizedText;
}

export interface ProjectStage {
  index: string;
  title: LocalizedText;
  body: LocalizedText;
}

export interface ProjectItem {
  slug: string;
  index: string;
  title: LocalizedText;
  shortDescription: LocalizedText;
  evidenceLines: LocalizedList;
  accentColor: string;
  accentSoft: string;
  badgeTag: string;
  stack: Array<{ name: string; highlight?: string }>;
  externalUrl?: string;
  externalLabel?: LocalizedText;
  overview: LocalizedText;
  disclaimer?: LocalizedText;
  caseHeadline: LocalizedText;
  caseSummary: LocalizedText;
  kpis: ProjectMetric[];
  stages: ProjectStage[];
  myRole: LocalizedText;
  achievements: LocalizedList;
  mockupVariant: 'alice' | 'soundvault' | 'servigest' | 'flowdesk';
}
