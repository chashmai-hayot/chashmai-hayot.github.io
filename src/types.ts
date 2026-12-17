export type Language = 'tj' | 'ru' | 'en';

export type NewsCategory = 'projects' | 'women_rights' | 'migration' | 'education' | 'events';

export interface NewsArticle {
  id: string;
  titleRu: string;
  titleTj: string;
  titleEn: string;
  excerptRu: string;
  excerptTj: string;
  excerptEn: string;
  contentRu: string;
  contentTj: string;
  contentEn: string;
  category: NewsCategory;
  date: string; // YYYY-MM-DD
  imageUrl: string;
  authorUid: string;
  authorName: string;
  published: boolean;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export type ThematicDirection = 'protection' | 'education' | 'family' | 'community';

export interface ProjectItem {
  id: string;
  status: 'active' | 'completed';
  direction: ThematicDirection;
  period: string;
  imageUrl?: string;
  donor: Record<Language, string>;
  geography: Record<Language, string>;
  title: Record<Language, string>;
  summary: Record<Language, string>;
  goals: Record<Language, string[]>;
  results: Record<Language, string[]>;
}

export type TeamDepartment =
  | 'leadership'
  | 'legal'
  | 'projects'
  | 'finance'
  | 'it'
  | 'programs'
  | 'volunteers';

export interface TeamMemberItem {
  id: string;
  nameRu: string;
  nameTj: string;
  nameEn: string;
  roleRu: string;
  roleTj: string;
  roleEn: string;
  department: TeamDepartment;
  bioRu: string;
  bioTj: string;
  bioEn: string;
  quoteRu: string;
  quoteTj: string;
  quoteEn: string;
  contactEmail: string;
  contactPhone: string;
  photoUrl: string;
  initials: string;
  sortOrder: number;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface PolicyDocument {
  id: string;
  code: string;
  updated: string;
  title: Record<Language, string>;
  summary: Record<Language, string>;
  sections: Record<Language, Array<{ heading: string; body: string }>>;
}

export interface AnnualReportItem {
  year: string;
  code: string;
  auditStatus: Record<Language, string>;
  beneficiaries: string;
  programsCount: string;
  title: Record<Language, string>;
  summary: Record<Language, string>;
  highlights: Record<Language, string[]>;
  donors: string[];
}

export interface RegionalHubItem {
  id: string;
  isHeadquarters?: boolean;
  mapX: number;
  mapY: number;
  region: 'sughd' | 'khatlon';
  name: Record<Language, string>;
  role: Record<Language, string>;
  focus: Record<Language, string>;
  addressOrDesk: Record<Language, string>;
  hotline: string;
}

export interface PublicationItem {
  id: string;
  year: string;
  city: Record<Language, string>;
  type: Record<Language, string>;
  title: Record<Language, string>;
  description: Record<Language, string>;
}

export interface FeedbackSubmission {
  id: string;
  type: 'contact' | 'volunteer' | 'anonymous_report' | 'partner_inquiry';
  name: string;
  email: string;
  phone: string;
  topic: string;
  message: string;
  isAnonymous: boolean;
  status: 'new' | 'reviewed' | 'resolved';
  authorUid: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface ChatActionLink {
  label: string;
  action: 'scroll-contacts' | 'scroll-projects' | 'scroll-documents' | 'open-whistleblowing' | 'open-partner';
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  actionLinks?: ChatActionLink[];
  timestamp: string;
}

export type PartnerEmblemKey =
  | 'un'
  | 'iom'
  | 'osce'
  | 'undp'
  | 'eu'
  | 'usaid'
  | 'akf'
  | 'unifem'
  | 'sughd_gov'
  | 'women_committee'
  | 'migration_service'
  | 'dca'
  | 'sdf'
  | 'tiroz_fidokor'
  | 'custom';

export interface PartnerItem {
  id: string;
  nameRu: string;
  nameTj: string;
  nameEn: string;
  shortCode: string;
  category: 'international' | 'donor' | 'state' | 'civil_society';
  emblemKey: PartnerEmblemKey;
  logoUrl?: string;
  websiteUrl?: string;
  sortOrder: number;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface CertificateItem {
  id: string;
  year: string;
  imageUrl: string;
  rotation: 0 | 90 | 180 | 270;
  sortOrder?: number;
  issuer: Record<Language, string>;
  title: Record<Language, string>;
  description: Record<Language, string>;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface YearlyReachPoint {
  year: string;
  count: number;
}

export interface AidCategorySlice {
  id: string;
  percent: number;
  count: number;
  color: string;
  label: Record<Language, string>;
}

export interface DistrictReachItem {
  id: string;
  count: number;
  color: string;
  label: Record<Language, string>;
  program?: Record<Language, string>;
}

export interface BotFaqItem {
  id: string;
  keywords: string;
  question: Record<Language, string>;
  answer: Record<Language, string>;
}

export interface SiteConfigData {
  id: string;
  beneficiariesCount: string;
  yearlyReach: YearlyReachPoint[];
  aidCategories: AidCategorySlice[];
  districtDistribution: DistrictReachItem[];
  pseaOfficers: Record<Language, string>;
  pseaEmail: string;
  pseaDropbox: Record<Language, string>;
  contactPhone1: string;
  contactPhone2: string;
  contactEmail: string;
  contactAddress: Record<Language, string>;
  workingHours: Record<Language, string>;
  heroTitle: Record<Language, string>;
  heroSubtitle: Record<Language, string>;
  aboutLead: Record<Language, string>;
  botGreeting?: Record<Language, string>;
  botFaq?: BotFaqItem[];
  updatedAt?: unknown;
}

export interface PseaStandardItem {
  id: string;
  number: number;
  verified: boolean;
  title: Record<Language, string>;
  finding: Record<Language, string>;
}

