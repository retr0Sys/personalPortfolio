export type Lang = 'es' | 'en';

export type LensId = 'all' | 'educacion' | 'cybersec' | 'dev' | 'tecnico';

export interface LocalizedText {
  es: string;
  en: string;
}

export type CertIssuer = 'Google' | 'Cisco' | 'Fortinet' | 'UTEC / AGESIC' | 'OPSWAT' | 'Otros';
export type CertCategory = 'cybersec' | 'networks' | 'ai-data' | 'it-support';

export interface Certification {
  id: string;
  title: LocalizedText;
  issuer: CertIssuer;
  category: CertCategory;
  lens: LensId[];
  description: LocalizedText;
  image: string;
  verifyUrl?: string;
  featured?: boolean;
}

export type TechCategory = 'lenguajes' | 'herramientas' | 'ciberseguridad' | 'cloud';

export interface TechItem {
  id: string;
  name: string;
  category: TechCategory;
  level: 1 | 2 | 3 | 4 | 5;
  lens: LensId[];
  iconClass?: string;
  badge?: string;
}

export interface TimelineEntry {
  id: string;
  date: LocalizedText;
  title: LocalizedText;
  institution?: string;
  description: LocalizedText;
  type: 'formal' | 'autodidacta';
  lens: LensId[];
  highlight?: boolean;
}

export interface Profession {
  id: Exclude<LensId, 'all'>;
  title: LocalizedText;
  tagline: LocalizedText;
  description: LocalizedText;
  skills: LocalizedText[];
  accent: string;
}

export interface EduValue {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  iconName: 'seedling' | 'users' | 'lightbulb' | 'flask' | 'globe' | 'book';
}

export interface ProjectCaseStudy {
  context: LocalizedText;
  approach: LocalizedText;
  takeaway: LocalizedText;
}

export interface ProjectItem {
  id: string;
  type: 'desarrollo' | 'recurso';
  lens: LensId[];
  title: LocalizedText;
  description: LocalizedText;
  image: string;
  url: string;
  linkType: 'github' | 'external';
  stack: string[];
  caseStudy: ProjectCaseStudy;
}

export interface GuideItem {
  id: string;
  tag: LocalizedText;
  lens: LensId[];
  readTime: LocalizedText;
  title: LocalizedText;
  summary: LocalizedText;
  sections: Array<{
    heading: LocalizedText;
    body: LocalizedText;
    code?: string;
  }>;
  externalUrl?: string;
  externalLabel?: LocalizedText;
}

export function toThumbPath(imagePath: string): string {
  const dotIdx = imagePath.lastIndexOf('.');
  const slashIdx = imagePath.lastIndexOf('/');
  if (dotIdx === -1 || slashIdx === -1) return imagePath;
  const dir = imagePath.slice(0, slashIdx);
  const stem = imagePath.slice(slashIdx + 1, dotIdx);
  return `${dir}/thumbs/${stem}.webp`;
}
