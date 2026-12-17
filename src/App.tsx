import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Award,
  Check,
  CheckCircle2,
  ChevronDown,
  Download,
  ExternalLink,
  Eye,
  FileText,
  Handshake,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  PieChart,
  Printer,
  Search,
  ShieldAlert,
  ShieldCheck,
  UserCheck,
  WifiOff,
} from 'lucide-react';
import { AdminPanel } from './components/AdminPanel';
import { ChatAssistant } from './components/ChatAssistant';
import { Header } from './components/Header';
import {
  AnnualReportModal,
  ArchitectModal,
  CertificateViewerModal,
  ConfidentialReportModal,
  downloadAnnualReportSummary,
  LegalNoticeModal,
  NewsArticleModal,
  OrientedCertificateImage,
  PartnerSupportModal,
  PolicyDocumentModal,
  ProjectDetailModal,
  PseaLeafletModal,
} from './components/Modals';
import {
  AnimatedCounter,
  HeroGirih3D,
  ParallaxLayer,
  ScrollReveal,
  TajikistanMountains3D,
  TiltCard3D,
} from './components/Motion3D';
import { PartnersMarquee } from './components/PartnersMarquee';
import { ResilientImage } from './components/ResilientImage';
import { SughdInteractiveMap } from './components/SughdInteractiveMap';
import {
  AtlasOrnamentDivider,
  GirehLattice,
  SuzaniCornerMedallions,
  SuzaniRibbon,
  TajikStarMark,
} from './components/TajikMotifs';
import { TeamMemberModal, TeamSection } from './components/TeamSection';
import { TransparencyCharts } from './components/TransparencyCharts';
import { syncSeoMetadata } from './utils/seoManager';
import { APP_CONFIG } from './config';
import { useFirebase } from './contexts/FirebaseContext';
import {
  ANNUAL_REPORTS,
  BUDGET_ALLOCATION,
  FAQ_ITEMS,
  IOM_PSEA_PDF_URL,
  IOM_PSEA_STANDARDS,
  NETWORKS_LIST,
  POLICY_DOCUMENTS,
  PROJECTS,
  PUBLICATIONS,
  REGIONAL_HUBS,
  SIX_PARTY_SIGNATORIES,
  TIMELINE_MILESTONES,
  WORK_DIRECTIONS,
} from './data/ngoData';
import { TRANSLATIONS } from './data/translations';
import {
  loadLocalCertificates,
  loadLocalNews,
  loadLocalPartners,
  loadLocalSiteConfig,
  loadLocalTeamMembers,
  submitFeedback,
  subscribeToCertificates,
  subscribeToNews,
  subscribeToPartners,
  subscribeToSiteConfig,
  subscribeToTeamMembers,
} from './services/storageService';
import type {
  AnnualReportItem,
  CertificateItem,
  ChatActionLink,
  Language,
  NewsArticle,
  PartnerItem,
  PolicyDocument,
  ProjectItem,
  SiteConfigData,
  TeamMemberItem,
  ThematicDirection,
} from './types';

function resolveInitialLanguage(): Language {
  try {
    const param = new URLSearchParams(window.location.search).get('lang');
    if (param === 'tj' || param === 'ru' || param === 'en') {
      return param;
    }
  } catch {
    // Ignore query parse error
  }
  return APP_CONFIG.DEFAULT_LANGUAGE;
}

function resolveNewsDirection(item: NewsArticle): ThematicDirection {
  if (item.category === 'education') return 'education';
  const idLower = item.id.toLowerCase();
  const textLower = `${item.titleRu} ${item.titleEn}`.toLowerCase();
  if (
    idLower.includes('kuhsor') ||
    textLower.includes('кооператив') ||
    item.category === 'events'
  ) {
    return 'community';
  }
  if (item.category === 'women_rights' || idLower.includes('koshonai')) {
    return 'family';
  }
  return 'protection';
}

export default function App() {
  const { user, hasCloudEditorAccess, signInWithGoogle, signOutUser } = useFirebase();

  const [lang, setLang] = useState<Language>(() => resolveInitialLanguage());
  const t = TRANSLATIONS[lang];

  // Accessibility & Data Saver modes persisted in localStorage
  const [highContrast, setHighContrast] = useState<boolean>(() => {
    try {
      return localStorage.getItem('chashmai_a11y_contrast') === '1';
    } catch {
      return false;
    }
  });
  const [dataSaver, setDataSaver] = useState<boolean>(() => {
    try {
      return localStorage.getItem('chashmai_data_saver') === '1';
    } catch {
      return false;
    }
  });

  // Dynamic news, partners, team, certificates & live site configuration state
  const [newsList, setNewsList] = useState<NewsArticle[]>(() => loadLocalNews());
  const [dataSource, setDataSource] = useState<'firestore' | 'supabase' | 'local'>('local');
  const [partnersList, setPartnersList] = useState<PartnerItem[]>(() => loadLocalPartners());
  const [partnersSource, setPartnersSource] = useState<'firestore' | 'local'>('local');
  const [teamList, setTeamList] = useState<TeamMemberItem[]>(() => loadLocalTeamMembers());
  const [teamSource, setTeamSource] = useState<'firestore' | 'local'>('local');
  const [certificatesList, setCertificatesList] = useState<CertificateItem[]>(() =>
    loadLocalCertificates()
  );
  const [certificatesSource, setCertificatesSource] = useState<'firestore' | 'local'>('local');
  const [siteConfig, setSiteConfig] = useState<SiteConfigData>(() => loadLocalSiteConfig());
  const [newsDirection, setNewsDirection] = useState<'all' | ThematicDirection>('all');
  const [newsQuery, setNewsQuery] = useState('');

  // Project filter & Regional Geography state
  const [projectFilter, setProjectFilter] = useState<'all' | 'active' | 'completed'>('all');
  const [projectDirection, setProjectDirection] = useState<'all' | ThematicDirection>('all');
  const [selectedHubId, setSelectedHubId] = useState<string>(REGIONAL_HUBS[0].id);

  // Modals & drawers
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [selectedArticle, setSelectedArticle] = useState<NewsArticle | null>(null);
  const [selectedPolicy, setSelectedPolicy] = useState<PolicyDocument | null>(null);
  const [selectedReport, setSelectedReport] = useState<AnnualReportItem | null>(null);
  const [selectedTeamMember, setSelectedTeamMember] = useState<TeamMemberItem | null>(null);
  const [selectedCertificate, setSelectedCertificate] = useState<CertificateItem | null>(null);
  const [whistleblowingOpen, setWhistleblowingOpen] = useState(false);
  const [pseaLeafletOpen, setPseaLeafletOpen] = useState(false);
  const [partnerModalOpen, setPartnerModalOpen] = useState(false);
  const [legalModal, setLegalModal] = useState<'privacy' | 'terms' | null>(null);
  const [architectOpen, setArchitectOpen] = useState(false);
  const [adminOpen, setAdminOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);

  // FAQ state
  const [openFaqId, setOpenFaqId] = useState<string | null>('faq-legal');

  // Contact & Anonymous Feedback state
  const [feedbackMode, setFeedbackMode] = useState<'contact' | 'volunteer' | 'anonymous_report'>(
    'contact'
  );
  const [fbReporterRole, setFbReporterRole] = useState<'victim' | 'witness'>('victim');
  const [fbName, setFbName] = useState('');
  const [fbPhone, setFbPhone] = useState('');
  const [fbEmail, setFbEmail] = useState('');
  const [fbTopic, setFbTopic] = useState(t.contacts.topics[0]);
  const [fbMessage, setFbMessage] = useState('');
  const [fbSubmitting, setFbSubmitting] = useState(false);
  const [fbStatus, setFbStatus] = useState<string | null>(null);
  const [fbError, setFbError] = useState<string | null>(null);

  // Support ?admin=true deep link
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('admin') === 'true') {
      setAdminOpen(true);
    }
  }, []);

  const [langTransition, setLangTransition] = useState(false);
  const isInitialLangRef = useRef(true);

  // Keep <html lang> synced + gentle crossfade on language switch
  useEffect(() => {
    document.documentElement.lang = lang === 'tj' ? 'tg' : lang;
    if (isInitialLangRef.current) {
      isInitialLangRef.current = false;
      return;
    }
    if (dataSaver) return;
    setLangTransition(true);
    const timer = window.setTimeout(() => setLangTransition(false), 340);
    return () => window.clearTimeout(timer);
  }, [lang, dataSaver]);

  // Synchronize multilingual SEO meta tags & Schema.org JSON-LD graph
  useEffect(() => {
    syncSeoMetadata(lang, siteConfig);
  }, [lang, siteConfig]);

  // Apply WCAG High Contrast & Data Saver classes on <html>
  useEffect(() => {
    document.documentElement.classList.toggle('a11y-high-contrast', highContrast);
    try {
      localStorage.setItem('chashmai_a11y_contrast', highContrast ? '1' : '0');
    } catch {
      // Ignore storage error
    }
  }, [highContrast]);

  useEffect(() => {
    document.documentElement.classList.toggle('data-saver', dataSaver);
    try {
      localStorage.setItem('chashmai_data_saver', dataSaver ? '1' : '0');
    } catch {
      // Ignore storage error
    }
  }, [dataSaver]);

  // Reset topic option when language switches
  useEffect(() => {
    setFbTopic(t.contacts.topics[0]);
  }, [t.contacts.topics]);

  // Subscribe to Firestore / Supabase / local news
  useEffect(() => {
    const unsub = subscribeToNews(hasCloudEditorAccess, (items, source) => {
      setNewsList(items);
      setDataSource(source);
    });
    return () => unsub();
  }, [hasCloudEditorAccess]);

  // Subscribe to Firestore / local partners
  useEffect(() => {
    const unsub = subscribeToPartners((items, source) => {
      setPartnersList(items);
      setPartnersSource(source);
    });
    return () => unsub();
  }, []);

  // Subscribe to Firestore / local team members
  useEffect(() => {
    const unsub = subscribeToTeamMembers((items, source) => {
      setTeamList(items);
      setTeamSource(source);
    });
    return () => unsub();
  }, []);

  // Subscribe to Firestore / local certificates
  useEffect(() => {
    const unsub = subscribeToCertificates((items, source) => {
      setCertificatesList(items);
      setCertificatesSource(source);
    });
    return () => unsub();
  }, []);

  // Subscribe to Firestore / local siteConfig
  useEffect(() => {
    const unsub = subscribeToSiteConfig((config) => {
      setSiteConfig(config);
    });
    return () => unsub();
  }, []);

  const selectedHub = useMemo(() => {
    const baseHub = REGIONAL_HUBS.find((h) => h.id === selectedHubId);
    const cfgItem = siteConfig.districtDistribution?.find((d) => d.id === selectedHubId);
    if (baseHub) {
      return {
        ...baseHub,
        liveCount: cfgItem?.count,
        liveProgram: cfgItem?.program?.[lang] || baseHub.focus[lang],
        liveName: cfgItem?.label?.[lang] || baseHub.name[lang],
      };
    }
    if (cfgItem) {
      return {
        id: cfgItem.id,
        name: cfgItem.label,
        role: {
          ru: 'Программный район',
          tj: 'Минтақаи барномавӣ',
          en: 'Program District',
        },
        focus: cfgItem.program || {
          ru: t.geography.subtitle,
          tj: t.geography.subtitle,
          en: t.geography.subtitle,
        },
        addressOrDesk: siteConfig.contactAddress,
        hotline: siteConfig.contactPhone1,
        region: 'sughd' as const,
        mapX: 50,
        mapY: 50,
        liveCount: cfgItem.count,
        liveProgram: cfgItem.program?.[lang] || '',
        liveName: cfgItem.label[lang],
      };
    }
    const fallback = REGIONAL_HUBS[0];
    return {
      ...fallback,
      liveCount: siteConfig.districtDistribution?.[0]?.count,
      liveProgram: fallback.focus[lang],
      liveName: fallback.name[lang],
    };
  }, [selectedHubId, siteConfig, lang, t.geography.subtitle]);

  const handleAssistantAction = (action: ChatActionLink['action']) => {
    const scrollBehavior = dataSaver ? 'auto' : 'smooth';
    if (action === 'open-whistleblowing') {
      setWhistleblowingOpen(true);
    } else if (action === 'open-partner') {
      setPartnerModalOpen(true);
    } else if (action === 'scroll-contacts') {
      document.getElementById('contacts')?.scrollIntoView({ behavior: scrollBehavior });
    } else if (action === 'scroll-projects') {
      document.getElementById('projects')?.scrollIntoView({ behavior: scrollBehavior });
    } else if (action === 'scroll-documents') {
      document.getElementById('documents')?.scrollIntoView({ behavior: scrollBehavior });
    }
  };

  const handleLocalRefresh = () => {
    if (dataSource === 'local') {
      setNewsList(loadLocalNews());
    }
  };

  const handlePartnersRefresh = () => {
    if (partnersSource === 'local') {
      setPartnersList(loadLocalPartners());
    }
  };

  const handleTeamRefresh = () => {
    if (teamSource === 'local') {
      setTeamList(loadLocalTeamMembers());
    }
  };

  const handleCertificatesRefresh = () => {
    if (certificatesSource === 'local') {
      setCertificatesList(loadLocalCertificates());
    }
  };

  const handleSiteConfigRefresh = (nextConfig: SiteConfigData) => {
    setSiteConfig(nextConfig);
  };

  const filteredProjects = useMemo(() => {
    return PROJECTS.filter((p) => {
      if (projectFilter !== 'all' && p.status !== projectFilter) return false;
      if (projectDirection !== 'all' && p.direction !== projectDirection) return false;
      return true;
    });
  }, [projectFilter, projectDirection]);

  const filteredNews = useMemo(() => {
    const q = newsQuery.trim().toLowerCase();
    return newsList
      .filter((item) => item.published !== false || hasCloudEditorAccess)
      .filter((item) =>
        newsDirection === 'all' ? true : resolveNewsDirection(item) === newsDirection
      )
      .filter((item) => {
        if (!q) return true;
        const title =
          lang === 'tj' ? item.titleTj : lang === 'en' ? item.titleEn : item.titleRu;
        const excerpt =
          lang === 'tj' ? item.excerptTj : lang === 'en' ? item.excerptEn : item.excerptRu;
        return title.toLowerCase().includes(q) || excerpt.toLowerCase().includes(q);
      });
  }, [newsList, newsDirection, newsQuery, lang, hasCloudEditorAccess]);

  const handleFeedbackSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFbSubmitting(true);
    setFbStatus(null);
    setFbError(null);

    try {
      const isAnonymousMode = feedbackMode === 'anonymous_report';
      const roleLabelText =
        fbReporterRole === 'victim' ? t.whistleblowing.roleVictim : t.whistleblowing.roleWitness;
      const optionalPhone = fbPhone.trim();
      const optionalEmail = fbEmail.trim();
      const hasOptionalContact = Boolean(optionalPhone || optionalEmail);

      await submitFeedback({
        type: feedbackMode,
        name: isAnonymousMode ? 'Анонимно' : fbName || user?.displayName || 'Гость',
        email: isAnonymousMode ? optionalEmail : fbEmail || user?.email || '',
        phone: fbPhone,
        topic: isAnonymousMode ? `${fbTopic} · ${roleLabelText}` : fbTopic,
        message: isAnonymousMode
          ? `[${t.whistleblowing.roleLabel}: ${roleLabelText}]\n${fbMessage.trim()}`
          : fbMessage,
        isAnonymous: isAnonymousMode && !hasOptionalContact,
      });
      setFbStatus(t.contacts.successMsg);
      setFbMessage('');
      setFbName('');
      setFbPhone('');
      setFbEmail('');
    } catch (err) {
      setFbError(err instanceof Error ? err.message : 'Unable to send message.');
    } finally {
      setFbSubmitting(false);
    }
  };

  const getArticleTitle = (item: NewsArticle) =>
    lang === 'tj' ? item.titleTj : lang === 'en' ? item.titleEn : item.titleRu;
  const getArticleExcerpt = (item: NewsArticle) =>
    lang === 'tj' ? item.excerptTj : lang === 'en' ? item.excerptEn : item.excerptRu;

  return (
    <div id="top" className="min-h-screen flex flex-col bg-[#FAF7F2] text-stone-900">
      <Header
        lang={lang}
        setLang={setLang}
        t={t}
        highContrast={highContrast}
        setHighContrast={setHighContrast}
        dataSaver={dataSaver}
        setDataSaver={setDataSaver}
      />

      <main className={`flex-1 ${langTransition ? 'lang-transition-active' : ''}`}>
        {/* 1. HERO SECTION — Editorial Ivory & Khujand Heritage */}
        <section className="relative overflow-hidden bg-[#FAF7F2] border-b border-stone-200/80">
          <ParallaxLayer
            speed={0.07}
            disabled={dataSaver}
            className="pointer-events-none absolute inset-0 text-[#0D5C54]"
          >
            <GirehLattice tone="ivory" className="opacity-75" />
          </ParallaxLayer>
          <TajikistanMountains3D tone="ivory" disabled={dataSaver} className="z-0 opacity-95" />

          <div className="relative max-w-6xl mx-auto px-4 sm:px-6 pt-10 pb-14 lg:pt-16 lg:pb-18">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
              {/* Left Editorial Column */}
              <div className="lg:col-span-7 flex flex-col justify-between py-1 relative z-10">
                <div>
                  <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-[#0D5C54] mb-4">
                    <TajikStarMark className="w-4 h-4 text-[#C48422]" />
                    <span>{t.hero.kicker}</span>
                  </div>
                  <h1 className="text-3xl sm:text-4xl lg:text-[3.1rem] font-bold text-stone-900 font-editorial leading-[1.1] tracking-tight mb-5">
                    {siteConfig.heroTitle[lang] || t.hero.title}
                  </h1>
                  <p className="text-base sm:text-lg text-stone-700 leading-relaxed max-w-2xl mb-8">
                    {siteConfig.heroSubtitle[lang] || t.hero.subtitle}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href="#projects"
                    className="btn-tajik-sheen btn-emerald-glow inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#0D5C54] hover:bg-[#08443E] rounded-xl whitespace-nowrap shrink-0"
                  >
                    <span>{t.hero.primaryCta}</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                  <button
                    type="button"
                    onClick={() => setPartnerModalOpen(true)}
                    className="btn-tajik-sheen inline-flex items-center gap-2 px-5 py-3.5 text-sm font-semibold text-[#9E2A2B] bg-white hover:bg-[#F3EDE2] hover:-translate-y-0.5 hover:shadow-sm border border-stone-300 rounded-xl whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Handshake className="w-4 h-4 text-[#C48422]" />
                    <span>{t.partnerModal.ctaBtn}</span>
                  </button>
                  <a
                    href="#news"
                    className="inline-flex items-center gap-2 px-4 py-3 text-sm font-semibold text-stone-700 hover:text-[#0D5C54] rounded-xl transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>{t.hero.secondaryCta}</span>
                  </a>
                </div>
              </div>

              {/* Right Documentary Media Column with Interactive 3D Tajik Girih & Suzani Trim */}
              <div className="lg:col-span-5 relative">
                <div className="pointer-events-none absolute -top-12 -right-10 sm:-top-16 sm:-right-14 z-0 opacity-90">
                  <HeroGirih3D disabled={dataSaver} />
                </div>

                <TiltCard3D
                  glowTone="gold"
                  maxTilt={3.5}
                  disabled={dataSaver}
                  className="relative z-10 h-72 sm:h-96 lg:h-full min-h-[360px] rounded-2xl overflow-hidden border border-stone-300/80 bg-[#F3EDE2] shadow-lg flex flex-col"
                >
                  <div className="relative flex-1 overflow-hidden">
                    <ResilientImage
                      src="./src/assets/images/hero_community_meeting_1795893773186.jpg"
                      alt={t.hero.imageCaption}
                      fallbackTitle={t.brandName}
                      className="w-full h-full object-cover transition-transform duration-500 ease-out hover:scale-[1.03]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-stone-950/85 via-stone-950/20 to-transparent" />
                    <SuzaniCornerMedallions />
                    <p className="relative z-10 absolute bottom-4 left-5 right-5 text-xs sm:text-sm font-medium text-white leading-snug">
                      {t.hero.imageCaption}
                    </p>
                  </div>
                  <SuzaniRibbon />
                </TiltCard3D>
              </div>
            </div>

            {/* Full-Width 4-Column Impact Strip (charity: water clarity) */}
            <div className="relative z-10 mt-12 pt-8 border-t border-stone-300/80 grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
              {t.hero.kpis.map((kpi, idx) => {
                const displayValue =
                  idx === 1
                    ? siteConfig.beneficiariesCount === '2 500+' && lang === 'en'
                      ? '2,500+'
                      : siteConfig.beneficiariesCount || kpi.value
                    : kpi.value;
                return (
                  <ScrollReveal key={idx} delayMs={idx * 65} disabled={dataSaver} className="space-y-1">
                    <div
                      className={`text-2xl sm:text-3xl font-bold font-editorial tabular-nums ${
                        idx === 1
                          ? 'text-[#C48422]'
                          : idx === 2
                            ? 'text-[#9E2A2B]'
                            : 'text-[#0D5C54]'
                      }`}
                    >
                      <AnimatedCounter value={displayValue} disabled={dataSaver} />
                    </div>
                    <div className="text-sm font-semibold text-stone-900">{kpi.label}</div>
                    <div className="text-xs text-stone-600">{kpi.detail}</div>
                  </ScrollReveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* 2. ABOUT, DIRECTIONS, TIMELINE & TEAM */}
        <section id="about" className="py-16 lg:py-24 bg-[#F3EDE2] border-b border-stone-200/80">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-20">
            {/* Mission Split */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <ScrollReveal disabled={dataSaver} className="lg:col-span-5">
                <TiltCard3D
                  glowTone="emerald"
                  maxTilt={4}
                  disabled={dataSaver}
                  className="rounded-2xl overflow-hidden border border-stone-300/80 bg-white shadow-sm"
                >
                  <SuzaniRibbon />
                  <div className="aspect-[4/3] w-full overflow-hidden">
                    <ResilientImage
                      src="./src/assets/images/about_khujand_courtyard_1795893772648.jpg"
                      alt={`${t.brandName} · ${t.about.title}`}
                      fallbackTitle={t.brandName}
                      className="w-full h-full object-cover transition-transform duration-500 ease-out hover:scale-[1.03]"
                    />
                  </div>
                  <div className="px-5 py-3.5 text-xs font-medium text-stone-700 border-t border-stone-100 bg-[#FAF7F2]">
                    {t.about.regBadge}
                  </div>
                </TiltCard3D>
              </ScrollReveal>

              <ScrollReveal delayMs={90} disabled={dataSaver} className="lg:col-span-7 space-y-5">
                <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-[#9E2A2B]">
                  <TajikStarMark className="w-3.5 h-3.5 text-[#C48422]" />
                  <span>{t.about.eyebrow}</span>
                </div>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-stone-900 font-editorial leading-tight">
                  {t.about.title}
                </h2>
                <p className="text-base sm:text-lg font-medium text-stone-800 leading-relaxed">
                  {siteConfig.aboutLead[lang] || t.about.lead}
                </p>
                <div className="space-y-4 text-sm sm:text-base text-stone-700 leading-relaxed">
                  {t.about.paragraphs.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>
              </ScrollReveal>
            </div>

            <AtlasOrnamentDivider />

            {/* 6 Core Directions */}
            <div className="space-y-8">
              <ScrollReveal disabled={dataSaver} className="max-w-2xl">
                <h3 className="text-2xl sm:text-3xl font-bold text-stone-900 font-editorial mb-2">
                  {t.about.directionsTitle}
                </h3>
                <p className="text-sm sm:text-base text-stone-600">{t.about.directionsSubtitle}</p>
              </ScrollReveal>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {WORK_DIRECTIONS.map((dir, index) => (
                  <ScrollReveal
                    key={dir.id}
                    delayMs={index * 55}
                    disabled={dataSaver}
                    className="flex"
                  >
                    <TiltCard3D
                      glowTone={index % 2 === 0 ? 'emerald' : 'gold'}
                      disabled={dataSaver}
                      className="w-full bg-white border border-stone-200/90 rounded-2xl p-6 flex flex-col justify-between hover:border-[#0D5C54]/60"
                    >
                      <div>
                        <div className="text-xs font-mono text-[#0D5C54] mb-3 flex items-center justify-between">
                          <span className="font-bold">{String(index + 1).padStart(2, '0')}.</span>
                          <span className="tabular-nums text-stone-500">{dir.period}</span>
                        </div>
                        <h4 className="text-lg font-bold text-stone-900 font-editorial mb-2.5">
                          {dir.title[lang]}
                        </h4>
                        <p className="text-sm text-stone-600 leading-relaxed">
                          {dir.description[lang]}
                        </p>
                      </div>
                    </TiltCard3D>
                  </ScrollReveal>
                ))}
              </div>
            </div>

            {/* Institutional Timeline */}
            <div className="space-y-8">
              <ScrollReveal disabled={dataSaver}>
                <h3 className="text-2xl sm:text-3xl font-bold text-stone-900 font-editorial">
                  {t.about.timelineTitle}
                </h3>
              </ScrollReveal>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {TIMELINE_MILESTONES.map((ms, idx) => (
                  <ScrollReveal
                    key={ms.year}
                    delayMs={idx * 60}
                    disabled={dataSaver}
                    className="flex"
                  >
                    <TiltCard3D
                      glowTone={idx % 2 === 0 ? 'emerald' : 'crimson'}
                      maxTilt={4.5}
                      disabled={dataSaver}
                      className="w-full bg-white border border-stone-200/90 rounded-2xl p-5 space-y-2 relative overflow-hidden hover:border-[#C48422]/60"
                    >
                      <div
                        className={`text-sm font-bold font-mono tabular-nums ${
                          idx % 2 === 0 ? 'text-[#0D5C54]' : 'text-[#9E2A2B]'
                        }`}
                      >
                        {ms.year}
                      </div>
                      <h4 className="text-base font-bold text-stone-900">{ms.title[lang]}</h4>
                      <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                        {ms.description[lang]}
                      </p>
                    </TiltCard3D>
                  </ScrollReveal>
                ))}
              </div>
            </div>

            <AtlasOrnamentDivider />

            {/* Leadership & Expert Team */}
            <TeamSection
              members={teamList}
              lang={lang}
              title={t.about.teamTitle}
              subtitle={t.about.teamSubtitle}
              dataSaver={dataSaver}
              onSelectMember={setSelectedTeamMember}
            />
          </div>
        </section>

        {/* 3. PROJECTS & PROGRAMS + ENGLISH ACCESS CALL */}
        <section id="projects" className="py-16 lg:py-24 bg-white border-b border-stone-200/80">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-12">
            <div className="flex flex-col gap-6">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div className="max-w-2xl space-y-2">
                  <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-[#0D5C54]">
                    <TajikStarMark className="w-3.5 h-3.5 text-[#C48422]" />
                    <span>{t.projects.eyebrow}</span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-stone-900 font-editorial">
                    {t.projects.title}
                  </h2>
                  <p className="text-sm sm:text-base text-stone-600">{t.projects.subtitle}</p>
                </div>

                {/* Status Filter Tabs */}
                <div className="inline-flex items-center p-1 bg-[#F3EDE2] rounded-xl border border-stone-200/80 self-start">
                  {(
                    [
                      ['all', t.projects.filterAll],
                      ['active', t.projects.filterActive],
                      ['completed', t.projects.filterCompleted],
                    ] as const
                  ).map(([key, label]) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setProjectFilter(key)}
                      className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        projectFilter === key
                          ? 'bg-[#0D5C54] text-white shadow-xs'
                          : 'text-stone-600 hover:text-stone-900'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Unified Animated Direction Filter Bar */}
              <div className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#FAF7F2] border border-stone-200/80 rounded-xl w-fit">
                <button
                  type="button"
                  onClick={() => setProjectDirection('all')}
                  className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                    projectDirection === 'all'
                      ? 'bg-[#0D5C54] text-white shadow-xs'
                      : 'text-stone-600 hover:text-stone-900 hover:bg-white/70'
                  }`}
                >
                  {t.directionsFilter.all}
                </button>
                {(Object.keys(t.directionsFilter.items) as ThematicDirection[]).map((dirKey) => (
                  <button
                    key={dirKey}
                    type="button"
                    onClick={() => setProjectDirection(dirKey)}
                    className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                      projectDirection === dirKey
                        ? 'bg-[#0D5C54] text-white shadow-xs'
                        : 'text-stone-600 hover:text-stone-900 hover:bg-white/70'
                    }`}
                  >
                    {t.directionsFilter.items[dirKey]}
                  </button>
                ))}
              </div>
            </div>

            {/* Projects Grid */}
            {filteredProjects.length === 0 ? (
              <div className="bg-[#FAF7F2] border border-stone-200 rounded-2xl p-10 text-center text-sm text-stone-500">
                {t.news.emptyState}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProjects.map((project, idx) => (
                  <div
                    key={`${projectFilter}-${projectDirection}-${project.id}`}
                    style={!dataSaver ? { animationDelay: `${idx * 45}ms` } : undefined}
                    className={`flex ${dataSaver ? '' : 'animate-filter-item'}`}
                  >
                    <TiltCard3D
                      glowTone="emerald"
                      disabled={dataSaver}
                      className="w-full group bg-[#FAF7F2] border border-stone-200/90 rounded-2xl overflow-hidden flex flex-col justify-between hover:border-[#0D5C54]/60"
                    >
                      <div>
                        <div className="aspect-[4/3] w-full overflow-hidden bg-[#F3EDE2] relative">
                          <ResilientImage
                            src={project.imageUrl || ''}
                            alt={project.title[lang]}
                            fallbackTitle={project.title[lang]}
                            className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                          />
                        </div>
                        <div className="p-6 space-y-3">
                          <div className="text-xs text-stone-500 flex flex-wrap items-center gap-2">
                            <span
                              className={`font-semibold ${
                                project.status === 'active' ? 'text-[#0D5C54]' : 'text-stone-600'
                              }`}
                            >
                              {project.status === 'active'
                                ? t.projects.statusActive
                                : t.projects.statusCompleted}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span className="text-[#9E2A2B] font-medium">
                              {t.directionsFilter.items[project.direction]}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span className="font-mono tabular-nums">{project.period}</span>
                          </div>
                          <h3 className="text-lg font-bold text-stone-900 font-editorial leading-snug group-hover:text-[#0D5C54] transition-colors">
                            {project.title[lang]}
                          </h3>
                          <p className="text-sm text-stone-600 leading-relaxed">
                            {project.summary[lang]}
                          </p>
                        </div>
                      </div>

                      <div className="px-6 pb-6 pt-2">
                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0D5C54] hover:text-[#9E2A2B] cursor-pointer"
                        >
                          <span>{t.projects.detailsBtn}</span>
                          <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                        </button>
                      </div>
                    </TiltCard3D>
                  </div>
                ))}
              </div>
            )}

            {/* Featured Announcement: English Access Scholarship 2026–2028 */}
            <ScrollReveal disabled={dataSaver}>
              <div className="relative overflow-hidden bg-tajik-emerald-deep text-white rounded-2xl border border-[#0D5C54]">
                <SuzaniRibbon variant="dark" />
                <ParallaxLayer
                  speed={0.08}
                  disabled={dataSaver}
                  className="pointer-events-none absolute inset-0 text-white"
                >
                  <GirehLattice className="opacity-35" />
                </ParallaxLayer>
                <TajikistanMountains3D tone="dark" disabled={dataSaver} className="opacity-60" />

                <div className="relative p-6 sm:p-10 space-y-6">
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-white/15 pb-6">
                    <div>
                      <p className="text-xs font-semibold text-[#F5C15C] mb-1.5">
                        {t.projects.accessSubtitle}
                      </p>
                      <h3 className="text-2xl sm:text-3xl font-bold font-editorial">
                        {t.projects.accessTitle}
                      </h3>
                    </div>
                    <a
                      href="#contacts"
                      className="btn-tajik-sheen btn-gold-glow inline-flex items-center justify-center px-5 py-2.5 text-xs font-semibold text-stone-950 bg-[#F5C15C] hover:bg-[#e5b04a] rounded-xl whitespace-nowrap shrink-0 self-start"
                    >
                      {t.nav.contactBtn}
                    </a>
                  </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-white/[0.06] border border-white/15 rounded-xl p-5 space-y-2.5">
                    <h4 className="text-base font-bold text-white">{t.projects.accessStudentRole}</h4>
                    <p className="text-sm text-stone-200 leading-relaxed">
                      {t.projects.accessStudentDesc}
                    </p>
                    <p className="text-xs text-stone-300">{t.projects.accessStudentDocs}</p>
                    <p className="text-xs font-semibold text-[#F5C15C] pt-1">
                      {t.projects.accessStudentDeadline}
                    </p>
                  </div>

                  <div className="bg-white/[0.06] border border-white/15 rounded-xl p-5 space-y-2.5">
                    <h4 className="text-base font-bold text-white">{t.projects.accessTeacherRole}</h4>
                    <p className="text-sm text-stone-200 leading-relaxed">
                      {t.projects.accessTeacherDesc}
                    </p>
                    <p className="text-xs text-stone-300">{t.projects.accessTeacherReqs}</p>
                    <p className="text-xs font-semibold text-[#F5C15C] pt-1">
                      {t.projects.accessTeacherDeadline}
                    </p>
                  </div>
                </div>

                <p className="text-xs text-stone-200 font-mono tabular-nums">
                  {t.projects.accessHotline}
                </p>
              </div>
            </div>
            </ScrollReveal>
          </div>
        </section>

        {/* 4. DYNAMIC NEWSROOM */}
        <section id="news" className="py-16 lg:py-24 bg-[#FAF7F2] border-b border-stone-200/80">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-10">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="max-w-2xl space-y-2">
                <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-[#0D5C54]">
                  <TajikStarMark className="w-3.5 h-3.5 text-[#C48422]" />
                  <span>{t.news.eyebrow}</span>
                </div>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-stone-900 font-editorial">
                  {t.news.title}
                </h2>
                <p className="text-sm sm:text-base text-stone-600">{t.news.subtitle}</p>
              </div>

              <div className="relative w-full lg:w-72">
                <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  value={newsQuery}
                  onChange={(e) => setNewsQuery(e.target.value)}
                  placeholder={t.news.searchPlaceholder}
                  className="w-full pl-10 pr-4 py-2.5 text-sm bg-white border border-stone-200 rounded-xl focus:outline-none focus:border-[#0D5C54]"
                />
              </div>
            </div>

            {/* Unified Animated Direction Filter Bar */}
            <div className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#F3EDE2] border border-stone-200/70 rounded-xl w-fit">
              <button
                type="button"
                onClick={() => setNewsDirection('all')}
                className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                  newsDirection === 'all'
                    ? 'bg-[#0D5C54] text-white shadow-xs'
                    : 'text-stone-600 hover:text-stone-900 hover:bg-white/60'
                }`}
              >
                {t.directionsFilter.all}
              </button>
              {(Object.keys(t.directionsFilter.items) as ThematicDirection[]).map((dirKey) => (
                <button
                  key={dirKey}
                  type="button"
                  onClick={() => setNewsDirection(dirKey)}
                  className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                    newsDirection === dirKey
                      ? 'bg-[#0D5C54] text-white shadow-xs'
                      : 'text-stone-600 hover:text-stone-900 hover:bg-white/60'
                  }`}
                >
                  {t.directionsFilter.items[dirKey]}
                </button>
              ))}
            </div>

            {filteredNews.length === 0 ? (
              <div className="bg-white border border-stone-200 rounded-2xl p-10 text-center text-sm text-stone-500">
                {t.news.emptyState}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredNews.map((item, idx) => (
                  <div
                    key={`${newsDirection}-${item.id}`}
                    style={!dataSaver ? { animationDelay: `${idx * 45}ms` } : undefined}
                    className={`flex ${dataSaver ? '' : 'animate-filter-item'}`}
                  >
                    <TiltCard3D
                      glowTone="gold"
                      disabled={dataSaver}
                      className="w-full group bg-white border border-stone-200/90 rounded-2xl overflow-hidden flex flex-col justify-between hover:border-[#0D5C54]/60"
                    >
                      <article className="flex flex-col justify-between h-full">
                        <div>
                          <div className="aspect-[16/10] w-full overflow-hidden bg-[#F3EDE2]">
                            <ResilientImage
                              src={item.imageUrl}
                              alt={getArticleTitle(item)}
                              fallbackTitle={getArticleTitle(item)}
                              className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                            />
                          </div>
                          <div className="p-6 space-y-3">
                            <div className="text-xs text-stone-500 flex flex-wrap items-center gap-2">
                              <span className="font-semibold text-[#0D5C54]">
                                {t.news.categories[item.category]}
                              </span>
                              <span aria-hidden="true">·</span>
                              <span className="font-mono tabular-nums">{item.date}</span>
                            </div>
                            <h3 className="text-xl font-bold text-stone-900 font-editorial leading-snug group-hover:text-[#0D5C54] transition-colors">
                              {getArticleTitle(item)}
                            </h3>
                            <p className="text-sm text-stone-600 leading-relaxed">
                              {getArticleExcerpt(item)}
                            </p>
                          </div>
                        </div>

                        <div className="px-6 pb-6 pt-1">
                          <button
                            type="button"
                            onClick={() => setSelectedArticle(item)}
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C48422] hover:text-[#9E2A2B] cursor-pointer"
                          >
                            <span>{t.news.readMore}</span>
                            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                          </button>
                        </div>
                      </article>
                    </TiltCard3D>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* 5. COMPLIANCE, TRANSPARENCY (85/10/5), IOM PSEA SCORE & HISTORICAL CERTIFICATES */}
        <section id="documents" className="py-16 lg:py-24 bg-white border-b border-stone-200/80">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-20">
            {/* Financial Transparency & Annual Reports Block */}
            <div className="space-y-10">
              <div className="max-w-3xl space-y-2">
                <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-[#0D5C54]">
                  <TajikStarMark className="w-3.5 h-3.5 text-[#C48422]" />
                  <span>{t.transparency.eyebrow}</span>
                </div>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-stone-900 font-editorial">
                  {t.transparency.title}
                </h2>
                <p className="text-sm sm:text-base text-stone-600">{t.transparency.subtitle}</p>
              </div>

              {/* 85 / 10 / 5 Visual Allocation Bar + Breakdown */}
              <div className="bg-[#FAF7F2] border border-stone-200/90 rounded-2xl p-6 sm:p-8 space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <PieChart className="w-5 h-5 text-[#0D5C54] shrink-0" />
                    <h3 className="text-lg sm:text-xl font-bold text-stone-900 font-editorial">
                      {t.transparency.allocationTitle}
                    </h3>
                  </div>
                  <span className="text-xs font-mono text-stone-600 tabular-nums">
                    85% · 10% · 5%
                  </span>
                </div>

                {/* Stacked Proportional Bar */}
                <div
                  className="h-5 w-full rounded-xl overflow-hidden flex bg-stone-200"
                  role="img"
                  aria-label="85% direct programs, 10% community development, 5% administration"
                >
                  {BUDGET_ALLOCATION.map((seg) => (
                    <div
                      key={seg.id}
                      style={{ width: `${seg.percent}%` }}
                      className={`${seg.barClass} h-full transition-all`}
                      title={`${seg.percent}% — ${seg.label[lang]}`}
                    />
                  ))}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
                  {BUDGET_ALLOCATION.map((seg) => (
                    <div
                      key={seg.id}
                      className="bg-white border border-stone-200 rounded-xl p-5 space-y-2.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-2 text-xs font-semibold text-stone-800">
                          <span className={`w-2.5 h-2.5 rounded-full ${seg.dotClass}`} />
                          <span>{seg.label[lang]}</span>
                        </span>
                        <span className="text-xl font-bold font-editorial text-[#0D5C54] tabular-nums">
                          <AnimatedCounter value={`${seg.percent}%`} disabled={dataSaver} />
                        </span>
                      </div>
                      <p className="text-xs text-stone-600 leading-relaxed">
                        {seg.description[lang]}
                      </p>
                    </div>
                  ))}
                </div>

                <p className="text-xs text-stone-500">{t.transparency.allocationNote}</p>

                {/* Interactive Program Reach & Distribution Charts */}
                <TransparencyCharts
                  config={siteConfig}
                  lang={lang}
                  t={t}
                  dataSaver={dataSaver}
                />
              </div>

              {/* IOM / UN Annex X PSEA Partner Assessment Scorecard (July 28, 2025) */}
              <ScrollReveal disabled={dataSaver}>
                <div className="bg-[#FAF7F2] border border-stone-200 rounded-2xl overflow-hidden">
                  <SuzaniRibbon />
                  <div className="p-6 sm:p-8 space-y-6">
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 pb-5 border-b border-stone-200">
                      <div className="space-y-2 max-w-2xl">
                        <div className="text-xs font-semibold tracking-wider uppercase text-[#0D5C54]">
                          {t.pseaVerification.eyebrow}
                        </div>
                        <h3 className="text-xl sm:text-2xl font-bold font-editorial text-stone-900">
                          {t.pseaVerification.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                          {t.pseaVerification.subtitle}
                        </p>
                      </div>

                      <div className="flex flex-col sm:items-end gap-2.5 shrink-0">
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#0D5C54] text-white text-xs sm:text-sm font-bold shadow-xs">
                          <Award className="w-4 h-4 text-[#F5C15C] shrink-0" />
                          <AnimatedCounter
                            value={t.pseaVerification.scoreBadge}
                            disabled={dataSaver}
                          />
                        </div>
                        <span className="text-[11px] font-mono text-stone-600">
                          {t.pseaVerification.assessedBy}
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                      {IOM_PSEA_STANDARDS.map((std) => (
                        <div
                          key={std.id}
                          className="bg-white border border-stone-200/90 rounded-xl p-4 space-y-2 hover:border-[#0D5C54]/50 transition-colors"
                        >
                          <div className="flex items-center justify-between text-xs font-mono text-[#0D5C54]">
                            <span className="font-bold">0{std.number}</span>
                            {std.verified && (
                              <CheckCircle2 className="w-4 h-4 text-[#0D5C54] shrink-0" />
                            )}
                          </div>
                          <h4 className="text-sm font-bold text-stone-900 leading-snug">
                            {std.title[lang]}
                          </h4>
                          <p className="text-xs text-stone-600 leading-relaxed">
                            {std.finding[lang]}
                          </p>
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-stone-200/80">
                      <span className="text-xs text-stone-600">
                        Annex X · PSEA Implementing Partner Assessment · IOM Tajikistan
                      </span>
                      <a
                        href={IOM_PSEA_PDF_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-tajik-sheen btn-emerald-glow inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-[#0D5C54] hover:bg-[#08443E] rounded-xl"
                      >
                        <FileText className="w-3.5 h-3.5" />
                        <span>{t.pseaVerification.openPdfBtn}</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                </div>
              </ScrollReveal>

              {/* Annual Reports 2023–2026 Download & Inspect Grid */}
              <div className="space-y-5">
                <div>
                  <h3 className="text-2xl font-bold text-stone-900 font-editorial mb-1">
                    {t.transparency.reportsTitle}
                  </h3>
                  <p className="text-sm text-stone-600">{t.transparency.reportsSubtitle}</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                  {ANNUAL_REPORTS.map((rep, idx) => (
                    <ScrollReveal
                      key={rep.year}
                      delayMs={idx * 55}
                      disabled={dataSaver}
                      className="flex"
                    >
                      <TiltCard3D
                        glowTone="emerald"
                        maxTilt={4.5}
                        disabled={dataSaver}
                        className="w-full bg-[#FAF7F2] border border-stone-200/90 rounded-2xl p-5 flex flex-col justify-between space-y-4 hover:border-[#0D5C54]/60"
                      >
                        <div className="space-y-2.5">
                          <div className="flex items-center justify-between text-xs font-mono text-stone-500">
                            <span className="text-base font-bold text-[#0D5C54] tabular-nums">
                              {rep.year}
                            </span>
                            <span>{rep.code}</span>
                          </div>
                          <h4 className="text-sm font-bold text-stone-900 leading-snug">
                            {rep.title[lang]}
                          </h4>
                          <p className="text-xs text-stone-600 leading-relaxed line-clamp-3">
                            {rep.summary[lang]}
                          </p>
                          <div className="pt-2 border-t border-stone-200/80 flex items-center justify-between text-xs text-stone-600">
                            <span>{t.transparency.beneficiariesLabel}:</span>
                            <span className="font-bold text-stone-900 tabular-nums">
                              {rep.beneficiaries}
                            </span>
                          </div>
                        </div>

                        <div className="flex flex-col gap-2 pt-1">
                          <button
                            type="button"
                            onClick={() => setSelectedReport(rep)}
                            className="btn-tajik-sheen w-full py-2 px-3 text-xs font-semibold text-[#0D5C54] bg-white hover:bg-[#0D5C54]/10 border border-[#0D5C54]/30 rounded-lg cursor-pointer"
                          >
                            {t.transparency.viewReportBtn}
                          </button>
                          <button
                            type="button"
                            onClick={() => downloadAnnualReportSummary(rep, lang)}
                            className="inline-flex items-center justify-center gap-1.5 w-full py-2 px-3 text-xs font-medium text-stone-700 hover:text-stone-950 bg-white hover:bg-stone-100 border border-stone-200 rounded-lg transition-colors cursor-pointer"
                          >
                            <Download className="w-3.5 h-3.5" />
                            <span>{t.transparency.downloadReportBtn}</span>
                          </button>
                        </div>
                      </TiltCard3D>
                    </ScrollReveal>
                  ))}
                </div>
              </div>
            </div>

            {/* Authentic Historical Certificates Gallery */}
            <div className="space-y-8 pt-6 border-t border-stone-200">
              <ScrollReveal disabled={dataSaver} className="max-w-2xl space-y-2">
                <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-[#9E2A2B]">
                  <TajikStarMark className="w-3.5 h-3.5 text-[#C48422]" />
                  <span>{t.certificates.eyebrow}</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold text-stone-900 font-editorial">
                  {t.certificates.title}
                </h2>
                <p className="text-sm sm:text-base text-stone-600">{t.certificates.subtitle}</p>
              </ScrollReveal>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {certificatesList.map((cert, idx) => (
                  <ScrollReveal
                    key={cert.id}
                    delayMs={idx * 70}
                    disabled={dataSaver}
                    className="flex"
                  >
                    <TiltCard3D
                      glowTone="gold"
                      disabled={dataSaver}
                      className="w-full rounded-2xl flex"
                    >
                      <button
                        type="button"
                        onClick={() => setSelectedCertificate(cert)}
                        className="group w-full min-w-0 text-left bg-[#FAF7F2] border border-stone-200/90 rounded-2xl overflow-hidden flex flex-col justify-between hover:border-[#0D5C54]/70 cursor-pointer"
                      >
                        <div className="min-w-0">
                          <OrientedCertificateImage
                            src={cert.imageUrl}
                            alt={cert.title[lang] || cert.title.ru}
                            rotation={cert.rotation}
                            className="w-full aspect-[4/3] border-b border-stone-200"
                          />
                          <div className="p-4 sm:p-5 space-y-2 min-w-0">
                            <div className="text-xs font-mono text-[#0D5C54] font-semibold break-words">
                              {cert.year} · {cert.issuer[lang] || cert.issuer.ru}
                            </div>
                            <h3 className="text-base font-bold text-stone-900 font-editorial leading-snug group-hover:text-[#0D5C54] transition-colors break-words">
                              {cert.title[lang] || cert.title.ru}
                            </h3>
                            <p className="text-xs text-stone-600 leading-relaxed line-clamp-3 break-words">
                              {cert.description[lang] || cert.description.ru}
                            </p>
                          </div>
                        </div>

                        <div className="px-4 sm:px-5 pb-5 pt-2 flex items-center gap-1.5 text-xs font-semibold text-[#C48422] group-hover:text-[#9E2A2B] transition-colors">
                          <span>{t.certificates.inspectBtn}</span>
                          <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                        </div>
                      </button>
                    </TiltCard3D>
                  </ScrollReveal>
                ))}
              </div>
            </div>

            {/* Institutional Policies (PSEA, GEP, Charter, Summary) */}
            <div className="space-y-8 pt-6 border-t border-stone-200">
              <div className="max-w-2xl space-y-2">
                <p className="text-xs font-semibold tracking-wider uppercase text-[#0D5C54]">
                  {t.documents.eyebrow}
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold text-stone-900 font-editorial">
                  {t.documents.title}
                </h2>
                <p className="text-sm sm:text-base text-stone-600">{t.documents.subtitle}</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {POLICY_DOCUMENTS.map((docItem, idx) => (
                  <ScrollReveal
                    key={docItem.id}
                    delayMs={idx * 55}
                    disabled={dataSaver}
                    className="flex"
                  >
                    <TiltCard3D
                      glowTone="emerald"
                      maxTilt={4.5}
                      disabled={dataSaver}
                      className="w-full group bg-[#FAF7F2] border border-stone-200/90 rounded-2xl p-6 flex flex-col justify-between space-y-5 hover:border-[#0D5C54]/60"
                    >
                      <div className="space-y-2.5">
                        <div className="flex items-center justify-between text-xs font-mono text-stone-500">
                          <span>{docItem.code}</span>
                          <FileText className="w-4 h-4 text-[#0D5C54]" />
                        </div>
                        <h3 className="text-base font-bold text-stone-900 leading-snug">
                          {docItem.title[lang]}
                        </h3>
                        <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                          {docItem.summary[lang]}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => setSelectedPolicy(docItem)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0D5C54] hover:text-[#9E2A2B] cursor-pointer"
                      >
                        <span>{t.documents.viewDoc}</span>
                        <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                      </button>
                    </TiltCard3D>
                  </ScrollReveal>
                ))}
              </div>
            </div>

            {/* Publications Archive */}
            <div className="space-y-6 pt-6 border-t border-stone-200">
              <div>
                <h3 className="text-2xl font-bold text-stone-900 font-editorial mb-1.5">
                  {t.documents.publicationsTitle}
                </h3>
                <p className="text-sm text-stone-600">{t.documents.publicationsSubtitle}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {PUBLICATIONS.map((pub) => (
                  <div
                    key={pub.id}
                    className="border border-stone-200 rounded-xl p-5 bg-[#FAF7F2]/60 space-y-2"
                  >
                    <div className="text-xs text-stone-500 flex items-center gap-2">
                      <span className="font-mono font-semibold text-[#0D5C54] tabular-nums">
                        {pub.year}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{pub.city[lang]}</span>
                      <span aria-hidden="true">·</span>
                      <span>{pub.type[lang]}</span>
                    </div>
                    <h4 className="text-sm font-bold text-stone-900 leading-snug">
                      {pub.title[lang]}
                    </h4>
                    <p className="text-xs text-stone-600 leading-relaxed">
                      {pub.description[lang]}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 6. GEOGRAPHIC REACH: INTERACTIVE SUGHD & TAJIKISTAN MAP + REGIONAL DESKS */}
        <section className="py-16 lg:py-24 bg-[#F3EDE2] border-b border-stone-200/80">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-12">
            <div className="max-w-2xl space-y-2">
              <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-[#0D5C54]">
                <TajikStarMark className="w-3.5 h-3.5 text-[#C48422]" />
                <span>{t.geography.eyebrow}</span>
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-stone-900 font-editorial">
                {t.geography.title}
              </h2>
              <p className="text-sm sm:text-base text-stone-600">{t.geography.subtitle}</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Interactive Sughd & Khatlon Vector Map */}
              <div className="lg:col-span-6 bg-white border border-stone-200 rounded-2xl p-5 sm:p-6 space-y-4">
                <SughdInteractiveMap
                  siteConfig={siteConfig}
                  lang={lang}
                  selectedHubId={selectedHubId}
                  onSelectHubId={setSelectedHubId}
                  beneficiariesUnit={t.geography.beneficiariesUnit}
                  mapTitle={t.geography.mapTitle}
                  hoverHint={t.geography.hoverHint}
                  dataSaver={dataSaver}
                />

                {/* Map Legend */}
                <div className="flex flex-wrap items-center gap-4 text-xs text-stone-600 pt-1">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#C48422]" />
                    <span>{t.geography.mapLegendHq}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#0D5C54]" />
                    <span>{t.geography.mapLegendSughd}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#1D3E6E]" />
                    <span>{t.geography.mapLegendKhatlon}</span>
                  </span>
                </div>
              </div>

              {/* Selected Hub Details + District Selector Grid */}
              <div className="lg:col-span-6 space-y-5">
                <div className="bg-white border border-[#0D5C54]/30 rounded-2xl p-6 space-y-3 shadow-xs">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="text-xs font-semibold text-[#0D5C54]">
                      {t.geography.selectedHubLabel} · {selectedHub.role[lang]}
                    </div>
                    {typeof selectedHub.liveCount === 'number' && (
                      <span className="text-xs font-mono font-bold text-[#9E2A2B] tabular-nums">
                        {selectedHub.liveCount.toLocaleString(
                          lang === 'en' ? 'en-US' : 'ru-RU'
                        )}{' '}
                        {t.geography.beneficiariesUnit}
                      </span>
                    )}
                  </div>
                  <h3 className="text-xl font-bold text-stone-900 font-editorial">
                    {selectedHub.liveName}
                  </h3>
                  <p className="text-sm text-stone-700 leading-relaxed">
                    {selectedHub.liveProgram}
                  </p>
                  <div className="pt-3 border-t border-stone-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-stone-600">
                    <span>{selectedHub.addressOrDesk[lang]}</span>
                    <a
                      href={`tel:${selectedHub.hotline.replace(/\s+/g, '')}`}
                      className="font-mono font-bold text-[#0D5C54] hover:underline tabular-nums shrink-0"
                    >
                      {t.geography.hotlineLabel} {selectedHub.hotline}
                    </a>
                  </div>
                </div>

                <div className="space-y-2.5">
                  <div className="text-xs font-semibold text-stone-500">
                    {t.geography.allDistrictsTitle}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {REGIONAL_HUBS.map((hub) => {
                      const active = hub.id === selectedHub.id;
                      return (
                        <button
                          key={hub.id}
                          type="button"
                          onClick={() => setSelectedHubId(hub.id)}
                          className={`text-left p-3.5 rounded-xl border transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#0D5C54] text-white border-[#0D5C54]'
                              : 'bg-white text-stone-800 border-stone-200 hover:border-[#0D5C54]/60'
                          }`}
                        >
                          <div className="text-xs font-bold leading-snug">{hub.name[lang]}</div>
                          <div
                            className={`text-[11px] font-mono tabular-nums mt-1 ${
                              active ? 'text-stone-200' : 'text-stone-500'
                            }`}
                          >
                            {hub.hotline}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 7. PARTNERS & STATE COOPERATION */}
        <section className="py-16 lg:py-24 bg-white border-b border-stone-200/80">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-14">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="max-w-2xl space-y-2">
                <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-[#0D5C54]">
                  <TajikStarMark className="w-3.5 h-3.5 text-[#C48422]" />
                  <span>{t.partners.eyebrow}</span>
                </div>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-stone-900 font-editorial">
                  {t.partners.title}
                </h2>
                <p className="text-sm sm:text-base text-stone-600">{t.partners.subtitle}</p>
              </div>

              <button
                type="button"
                onClick={() => setPartnerModalOpen(true)}
                className="btn-tajik-sheen btn-gold-glow inline-flex items-center gap-2 px-5 py-3 text-xs sm:text-sm font-semibold text-white bg-[#C48422] hover:bg-[#A86F1A] rounded-xl whitespace-nowrap shrink-0 self-start cursor-pointer"
              >
                <Handshake className="w-4 h-4" />
                <span>{t.partnerModal.ctaBtn}</span>
              </button>
            </div>

            <PartnersMarquee partners={partnersList} lang={lang} dataSaver={dataSaver} />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="bg-[#FAF7F2] border border-stone-200/90 rounded-2xl p-6 sm:p-8 space-y-4">
                <h3 className="text-xl font-bold text-stone-900 font-editorial">
                  {t.partners.networksTitle}
                </h3>
                <ul className="space-y-3 text-sm text-stone-700 list-disc pl-5">
                  {NETWORKS_LIST[lang].map((net, i) => (
                    <li key={i} className="leading-relaxed">
                      {net}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-[#FAF7F2] border border-stone-200/90 rounded-2xl p-6 sm:p-8 space-y-4">
                <div className="text-xs font-semibold text-[#0D5C54]">
                  {t.partners.statePlanBadge}
                </div>
                <h3 className="text-xl font-bold text-stone-900 font-editorial">
                  {t.partners.stateTitle}
                </h3>
                <p className="text-sm text-stone-600">{t.partners.stateSubtitle}</p>
                <ol className="space-y-2 text-xs sm:text-sm text-stone-700 list-decimal pl-5">
                  {SIX_PARTY_SIGNATORIES[lang].map((party, i) => (
                    <li key={i} className="leading-relaxed">
                      {party}
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </section>

        {/* 8. DEDICATED CONFIDENTIAL FEEDBACK & WHISTLEBLOWING MECHANISM (PSEA / CRM) */}
        <section className="relative overflow-hidden bg-tajik-emerald-deep text-white border-b border-[#0D5C54]">
          <SuzaniRibbon variant="dark" />
          <ParallaxLayer
            speed={0.08}
            disabled={dataSaver}
            className="pointer-events-none absolute inset-0 text-white"
          >
            <GirehLattice className="opacity-35" />
          </ParallaxLayer>
          <TajikistanMountains3D tone="dark" disabled={dataSaver} className="opacity-55" />

          <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-14 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <ScrollReveal disabled={dataSaver} className="lg:col-span-7 space-y-4">
              <p className="text-xs font-semibold tracking-wider uppercase text-[#F5C15C]">
                {t.whistleblowing.eyebrow}
              </p>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-editorial leading-tight">
                {t.whistleblowing.title}
              </h2>
              <p className="text-sm sm:text-base text-stone-200 leading-relaxed max-w-2xl">
                {t.whistleblowing.subtitle}
              </p>
              <p className="text-xs text-stone-300 leading-relaxed max-w-2xl">
                {lang === 'en'
                  ? `Responsible PSEA focal points: ${siteConfig.pseaOfficers.en} (${siteConfig.pseaEmail}). Physical confidential complaint box: ${siteConfig.pseaDropbox.en}.`
                  : lang === 'tj'
                    ? `Шахсони масъули ПСЭН: ${siteConfig.pseaOfficers.tj} (${siteConfig.pseaEmail}). Қуттии махфии шикоятҳо: ${siteConfig.pseaDropbox.tj}.`
                    : `Ответственные за ПСЭН: ${siteConfig.pseaOfficers.ru} (${siteConfig.pseaEmail}). Физический ящик обращений: ${siteConfig.pseaDropbox.ru}.`}
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setWhistleblowingOpen(true)}
                  className="btn-tajik-sheen btn-gold-glow inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-stone-950 bg-[#F5C15C] hover:bg-[#e5b04a] rounded-xl cursor-pointer"
                >
                  <ShieldAlert className="w-4 h-4 shrink-0" />
                  <span>{t.whistleblowing.ctaButton}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPseaLeafletOpen(true)}
                  className="btn-tajik-sheen inline-flex items-center gap-2 px-5 py-3.5 text-xs sm:text-sm font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/25 rounded-xl cursor-pointer"
                >
                  <Printer className="w-4 h-4 shrink-0" />
                  <span>{t.whistleblowing.leafletBtn}</span>
                </button>
              </div>
            </ScrollReveal>

            <div className="lg:col-span-5 bg-white/[0.06] border border-white/15 rounded-2xl p-6 space-y-3.5">
              <div className="flex items-start gap-3 text-sm text-stone-100">
                <ShieldCheck className="w-5 h-5 text-[#F5C15C] shrink-0 mt-0.5" />
                <span>{t.whistleblowing.guarantee1}</span>
              </div>
              <div className="flex items-start gap-3 text-sm text-stone-100">
                <ShieldCheck className="w-5 h-5 text-[#F5C15C] shrink-0 mt-0.5" />
                <span>{t.whistleblowing.guarantee2}</span>
              </div>
              <div className="flex items-start gap-3 text-sm text-stone-100">
                <ShieldCheck className="w-5 h-5 text-[#F5C15C] shrink-0 mt-0.5" />
                <span>{t.whistleblowing.guarantee3}</span>
              </div>
              <div className="pt-3 border-t border-white/15 text-xs font-mono text-[#F5C15C] space-y-1 break-all">
                <div>{siteConfig.pseaEmail}</div>
                <div>{siteConfig.contactPhone1}</div>
              </div>
            </div>
          </div>
        </section>

        {/* 9. FAQ & URGENT ASSISTANCE */}
        <section className="py-16 lg:py-24 bg-white border-b border-stone-200/80">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-5 space-y-5">
              <p className="text-xs font-semibold tracking-wider uppercase text-[#0D5C54]">
                {t.faq.eyebrow}
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold font-editorial text-stone-900">
                {t.faq.title}
              </h2>

              <div className="bg-tajik-emerald text-white rounded-2xl p-6 space-y-4">
                <h3 className="text-lg font-bold font-editorial">{t.faq.urgentTitle}</h3>
                <p className="text-sm text-stone-200 leading-relaxed">{t.faq.urgentDesc}</p>
                <div className="space-y-1.5 font-mono text-sm tabular-nums">
                  <div>
                    <a
                      href={`tel:${siteConfig.contactPhone1.replace(/[^+\d]/g, '')}`}
                      className="hover:underline"
                    >
                      {siteConfig.contactPhone1}
                    </a>
                  </div>
                  {siteConfig.contactPhone2 && (
                    <div>
                      <a
                        href={`tel:${siteConfig.contactPhone2.replace(/[^+\d]/g, '')}`}
                        className="hover:underline"
                      >
                        {siteConfig.contactPhone2}
                      </a>
                    </div>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => setChatOpen(true)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-stone-950 bg-[#F5C15C] hover:bg-[#e5b04a] rounded-xl transition-colors cursor-pointer"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>{t.assistant.buttonLabel}</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 divide-y divide-stone-200 border-y border-stone-200">
              {FAQ_ITEMS.map((item) => {
                const isOpen = openFaqId === item.id;
                return (
                  <div key={item.id} className="py-4">
                    <button
                      type="button"
                      onClick={() => setOpenFaqId(isOpen ? null : item.id)}
                      className="w-full flex items-center justify-between gap-4 text-left py-1 cursor-pointer"
                      aria-expanded={isOpen}
                    >
                      <span className="text-sm sm:text-base font-semibold text-stone-900">
                        {item.question[lang]}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-stone-500 shrink-0 transition-transform ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <p className="mt-2.5 text-sm text-stone-600 leading-relaxed">
                        {item.answer[lang]}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 10. CONTACTS & FEEDBACK / ANONYMOUS PSEA REPORTING */}
        <section id="contacts" className="py-16 lg:py-24 bg-[#FAF7F2]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Contact Info Column */}
            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-2">
                <p className="text-xs font-semibold tracking-wider uppercase text-[#0D5C54]">
                  {t.contacts.eyebrow}
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold font-editorial text-stone-900">
                  {t.contacts.title}
                </h2>
                <p className="text-sm text-stone-600 leading-relaxed">{t.contacts.subtitle}</p>
              </div>

              <div className="bg-white border border-stone-200 rounded-2xl p-6 space-y-5 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#0D5C54] mt-1 shrink-0" />
                  <div>
                    <div className="text-xs font-semibold text-stone-500 mb-0.5">
                      {t.contacts.addressLabel}
                    </div>
                    <div className="text-stone-900 font-medium">
                      {siteConfig.contactAddress[lang] || t.contacts.addressValue}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#0D5C54] mt-1 shrink-0" />
                  <div>
                    <div className="text-xs font-semibold text-stone-500 mb-0.5">
                      {t.contacts.phoneLabel}
                    </div>
                    <div className="space-y-1 font-mono text-stone-900 tabular-nums">
                      <div>{siteConfig.contactPhone1}</div>
                      {siteConfig.contactPhone2 && <div>{siteConfig.contactPhone2}</div>}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#0D5C54] mt-1 shrink-0" />
                  <div>
                    <div className="text-xs font-semibold text-stone-500 mb-0.5">
                      {t.contacts.emailLabel}
                    </div>
                    <div className="space-y-1 text-stone-900 break-all">
                      <div className="font-semibold text-[#0D5C54]">
                        {siteConfig.pseaEmail} (PSEA)
                      </div>
                      <div>{siteConfig.contactEmail}</div>
                      <div>rboboeva@gmail.com</div>
                      <div>marhabohon72@mail.ru</div>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-stone-100 text-xs text-stone-600 space-y-1">
                  <div className="font-semibold text-stone-900">{t.contacts.hoursLabel}</div>
                  <div>{siteConfig.workingHours[lang] || t.contacts.hoursValue}</div>
                </div>
              </div>

              <div className="bg-white border border-stone-200 rounded-2xl p-6 space-y-2">
                <h3 className="text-sm font-bold text-stone-900">{t.contacts.statusTitle}</h3>
                <p className="text-xs text-stone-600 leading-relaxed">{t.contacts.statusText}</p>
              </div>
            </div>

            {/* Interactive Feedback / Anonymous Form */}
            <div className="lg:col-span-7">
              <div className="bg-white border border-stone-200 rounded-2xl p-6 sm:p-8 space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-stone-200">
                  <div>
                    <h3 className="text-xl font-bold text-stone-900 font-editorial">
                      {t.contacts.formTitle}
                    </h3>
                    <p className="text-xs text-stone-500 mt-0.5">{t.contacts.formSubtitle}</p>
                  </div>

                  {/* Firebase Google Sign-In Status */}
                  {user ? (
                    <div className="flex items-center gap-2 text-xs text-stone-600">
                      <UserCheck className="w-4 h-4 text-[#0D5C54]" />
                      <span className="truncate max-w-[160px]">{user.email}</span>
                      <button
                        type="button"
                        onClick={() => void signOutUser()}
                        className="underline text-stone-500 hover:text-stone-900 cursor-pointer"
                      >
                        {t.admin.googleSignOut}
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => void signInWithGoogle()}
                      className="text-xs font-semibold text-[#0D5C54] hover:text-[#083D38] underline text-left cursor-pointer"
                    >
                      {t.contacts.signInPrompt}
                    </button>
                  )}
                </div>

                {/* Mode Switcher */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-1.5 p-1 bg-[#F3EDE2] rounded-xl">
                  {(
                    [
                      ['contact', t.contacts.modeContact],
                      ['volunteer', t.contacts.modeVolunteer],
                      ['anonymous_report', t.contacts.modeAnonymous],
                    ] as const
                  ).map(([mode, label]) => (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => setFeedbackMode(mode)}
                      className={`py-2 px-3 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                        feedbackMode === mode
                          ? mode === 'anonymous_report'
                            ? 'bg-[#0D5C54] text-white shadow-xs'
                            : 'bg-white text-stone-900 shadow-xs'
                          : 'text-stone-600 hover:text-stone-900'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>

                {feedbackMode === 'anonymous_report' && (
                  <div className="p-4 rounded-xl bg-[#FAF7F2] border border-stone-200 text-xs text-stone-800 space-y-2">
                    <div className="flex items-start gap-2.5">
                      <ShieldCheck className="w-4 h-4 text-[#0D5C54] mt-0.5 shrink-0" />
                      <p className="leading-relaxed font-medium">{t.whistleblowing.zeroToleranceNotice}</p>
                    </div>
                    <p className="text-[11px] text-stone-600 pl-6">
                      {t.whistleblowing.officersNotice}
                    </p>
                  </div>
                )}

                <form onSubmit={handleFeedbackSubmit} className="space-y-4">
                  {feedbackMode === 'anonymous_report' ? (
                    <div className="space-y-4">
                      <div>
                        <div className="text-xs font-semibold text-stone-700 mb-1.5">
                          {t.whistleblowing.roleLabel}
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          <button
                            type="button"
                            onClick={() => setFbReporterRole('victim')}
                            className={`flex items-center gap-2.5 p-3 rounded-xl border text-left text-xs font-semibold transition-colors cursor-pointer ${
                              fbReporterRole === 'victim'
                                ? 'bg-[#0D5C54]/10 border-[#0D5C54] text-[#0D5C54]'
                                : 'bg-white border-stone-300 text-stone-700 hover:border-stone-400'
                            }`}
                          >
                            <span
                              className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 ${
                                fbReporterRole === 'victim'
                                  ? 'bg-[#0D5C54] border-[#0D5C54] text-white'
                                  : 'border-stone-400'
                              }`}
                            >
                              {fbReporterRole === 'victim' && <Check className="w-3 h-3" />}
                            </span>
                            <span>{t.whistleblowing.roleVictim}</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => setFbReporterRole('witness')}
                            className={`flex items-center gap-2.5 p-3 rounded-xl border text-left text-xs font-semibold transition-colors cursor-pointer ${
                              fbReporterRole === 'witness'
                                ? 'bg-[#0D5C54]/10 border-[#0D5C54] text-[#0D5C54]'
                                : 'bg-white border-stone-300 text-stone-700 hover:border-stone-400'
                            }`}
                          >
                            <span
                              className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 ${
                                fbReporterRole === 'witness'
                                  ? 'bg-[#0D5C54] border-[#0D5C54] text-white'
                                  : 'border-stone-400'
                              }`}
                            >
                              {fbReporterRole === 'witness' && <Check className="w-3 h-3" />}
                            </span>
                            <span>{t.whistleblowing.roleWitness}</span>
                          </button>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-semibold text-stone-700 mb-1">
                            {t.contacts.phoneInputLabel}
                          </label>
                          <input
                            type="tel"
                            value={fbPhone}
                            onChange={(e) => setFbPhone(e.target.value)}
                            placeholder="+992..."
                            maxLength={40}
                            className="w-full px-3.5 py-2.5 text-sm border border-stone-300 rounded-xl focus:outline-none focus:border-[#0D5C54]"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-stone-700 mb-1">
                            {t.contacts.emailInputLabel}
                          </label>
                          <input
                            type="email"
                            value={fbEmail}
                            onChange={(e) => setFbEmail(e.target.value)}
                            placeholder="example@mail.com"
                            maxLength={160}
                            className="w-full px-3.5 py-2.5 text-sm border border-stone-300 rounded-xl focus:outline-none focus:border-[#0D5C54]"
                          />
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-stone-700 mb-1">
                          {t.contacts.nameLabel} *
                        </label>
                        <input
                          type="text"
                          required
                          value={fbName}
                          onChange={(e) => setFbName(e.target.value)}
                          maxLength={120}
                          className="w-full px-3.5 py-2.5 text-sm border border-stone-300 rounded-xl focus:outline-none focus:border-[#0D5C54]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-stone-700 mb-1">
                          {t.contacts.phoneInputLabel}
                        </label>
                        <input
                          type="tel"
                          value={fbPhone}
                          onChange={(e) => setFbPhone(e.target.value)}
                          placeholder="+992..."
                          maxLength={40}
                          className="w-full px-3.5 py-2.5 text-sm border border-stone-300 rounded-xl focus:outline-none focus:border-[#0D5C54]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-stone-700 mb-1">
                          {t.contacts.emailInputLabel}
                        </label>
                        <input
                          type="email"
                          value={fbEmail}
                          onChange={(e) => setFbEmail(e.target.value)}
                          placeholder="example@mail.com"
                          maxLength={160}
                          className="w-full px-3.5 py-2.5 text-sm border border-stone-300 rounded-xl focus:outline-none focus:border-[#0D5C54]"
                        />
                      </div>
                    </div>
                  )}

                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1">
                      {t.contacts.topicLabel}
                    </label>
                    <select
                      value={fbTopic}
                      onChange={(e) => setFbTopic(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm border border-stone-300 rounded-xl bg-white focus:outline-none focus:border-[#0D5C54]"
                    >
                      {t.contacts.topics.map((topic) => (
                        <option key={topic} value={topic}>
                          {topic}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1">
                      {t.contacts.messageLabel} *
                    </label>
                    <textarea
                      rows={4}
                      required
                      minLength={5}
                      maxLength={4000}
                      value={fbMessage}
                      onChange={(e) => setFbMessage(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm border border-stone-300 rounded-xl focus:outline-none focus:border-[#0D5C54]"
                    />
                  </div>

                  {fbStatus && (
                    <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-medium text-emerald-900">
                      {fbStatus}
                    </div>
                  )}
                  {fbError && (
                    <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-xs font-medium text-rose-900">
                      {fbError}
                    </div>
                  )}

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
                    <p className="text-xs text-stone-500">{t.contacts.consentNote}</p>
                    <button
                      type="submit"
                      disabled={fbSubmitting}
                      className="btn-tajik-sheen btn-gold-glow px-6 py-3 text-sm font-semibold text-white bg-[#C48422] hover:bg-[#A86F1A] disabled:opacity-50 rounded-xl whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {fbSubmitting ? t.contacts.submittingBtn : t.contacts.submitBtn}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 11. FOOTER */}
      <footer className="bg-[#121C1A] text-stone-300 border-t border-[#1F312D]">
        <SuzaniRibbon variant="dark" />
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 space-y-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="space-y-3">
              <div className="text-lg font-bold text-white font-editorial">{t.brandName}</div>
              <p className="text-xs leading-relaxed text-stone-400">{t.footer.tagline}</p>
              <p className="text-xs font-mono text-stone-400">Рег. № 004-2075 «А»</p>
            </div>

            <div className="space-y-3">
              <div className="text-xs font-semibold text-white">{t.footer.navTitle}</div>
              <ul className="space-y-2 text-xs">
                <li>
                  <a href="#about" className="hover:text-white transition-colors">
                    {t.nav.about}
                  </a>
                </li>
                <li>
                  <a href="#projects" className="hover:text-white transition-colors">
                    {t.nav.projects}
                  </a>
                </li>
                <li>
                  <a href="#news" className="hover:text-white transition-colors">
                    {t.nav.news}
                  </a>
                </li>
                <li>
                  <a href="#documents" className="hover:text-white transition-colors">
                    {t.nav.documents}
                  </a>
                </li>
                <li>
                  <a href="#contacts" className="hover:text-white transition-colors">
                    {t.nav.contacts}
                  </a>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <div className="text-xs font-semibold text-white">{t.footer.directionsTitle}</div>
              <ul className="space-y-2 text-xs text-stone-400">
                {WORK_DIRECTIONS.slice(0, 5).map((dir) => (
                  <li key={dir.id}>{dir.title[lang]}</li>
                ))}
              </ul>
            </div>

            <div className="space-y-3">
              <div className="text-xs font-semibold text-white">{t.footer.legalTitle}</div>
              <ul className="space-y-2 text-xs">
                <li>
                  <button
                    type="button"
                    onClick={() => setLegalModal('privacy')}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    {t.footer.privacy}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setLegalModal('terms')}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    {t.footer.terms}
                  </button>
                </li>
                <li className="pt-2 font-mono text-stone-400 tabular-nums">
                  {siteConfig.contactPhone1}
                </li>
                <li className="text-stone-400 break-all">{siteConfig.pseaEmail}</li>
                <li className="text-stone-400 break-all">{siteConfig.contactEmail}</li>
              </ul>
            </div>
          </div>

          <div className="pt-6 border-t border-white/10 flex flex-col lg:flex-row items-center justify-between gap-4 text-xs text-stone-400">
            <div className="flex flex-col sm:flex-row items-center gap-3 text-center sm:text-left">
              <span>{t.footer.copyright}</span>
              <button
                type="button"
                onClick={() => setArchitectOpen(true)}
                className="group relative inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/70 backdrop-blur-md border border-emerald-400/35 hover:border-amber-300/65 text-slate-200 hover:text-white shadow-[0_0_20px_-6px_rgba(16,185,129,0.3)] hover:shadow-[0_0_26px_-4px_rgba(245,158,11,0.38)] transition-all duration-200 cursor-pointer"
              >
                <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
                </span>
                <span className="text-[11px] sm:text-xs font-medium bg-gradient-to-r from-emerald-200 via-white to-amber-200 bg-clip-text text-transparent group-hover:from-emerald-100 group-hover:to-amber-100">
                  {lang === 'tj'
                    ? 'Меъмории рақамӣ ва зеҳни сунъӣ: Ҳасан Абдуллоев • Hasan Group'
                    : lang === 'en'
                      ? 'Digital Architecture & AI Engineering: Hasan Abdulloev • Hasan Group'
                      : 'Цифровая архитектура и AI-интеграция: Хасан Абдуллоев • Hasan Group'}
                </span>
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <span className="text-stone-500">{t.a11y.footerLabel}</span>
              <button
                type="button"
                onClick={() => setHighContrast((prev) => !prev)}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border text-xs transition-colors cursor-pointer ${
                  highContrast
                    ? 'bg-[#0D5C54] text-white border-[#0D5C54]'
                    : 'border-stone-700 text-stone-300 hover:text-white'
                }`}
              >
                <Eye className="w-3.5 h-3.5" />
                <span>{t.a11y.highContrastLabel}</span>
              </button>
              <button
                type="button"
                onClick={() => setDataSaver((prev) => !prev)}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border text-xs transition-colors cursor-pointer ${
                  dataSaver
                    ? 'bg-[#0D5C54] text-white border-[#0D5C54]'
                    : 'border-stone-700 text-stone-300 hover:text-white'
                }`}
              >
                <WifiOff className="w-3.5 h-3.5" />
                <span>{t.a11y.dataSaverLabel}</span>
              </button>
              <button
                type="button"
                onClick={() => setAdminOpen(true)}
                className="text-xs text-stone-300 hover:text-white underline underline-offset-4 transition-colors cursor-pointer ml-2"
              >
                {t.footer.editorBtn}
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Modals & Drawers */}
      <ProjectDetailModal
        project={selectedProject}
        lang={lang}
        t={t}
        onClose={() => setSelectedProject(null)}
      />
      <NewsArticleModal
        article={selectedArticle}
        lang={lang}
        t={t}
        onClose={() => setSelectedArticle(null)}
      />
      <PolicyDocumentModal
        docItem={selectedPolicy}
        lang={lang}
        t={t}
        onClose={() => setSelectedPolicy(null)}
      />
      <AnnualReportModal
        report={selectedReport}
        lang={lang}
        t={t}
        onClose={() => setSelectedReport(null)}
      />
      <TeamMemberModal
        member={selectedTeamMember}
        lang={lang}
        onClose={() => setSelectedTeamMember(null)}
      />
      <CertificateViewerModal
        certificate={selectedCertificate}
        lang={lang}
        onClose={() => setSelectedCertificate(null)}
      />
      <ConfidentialReportModal
        open={whistleblowingOpen}
        lang={lang}
        t={t}
        siteConfig={siteConfig}
        onClose={() => setWhistleblowingOpen(false)}
        onOpenLeaflet={() => {
          setWhistleblowingOpen(false);
          setPseaLeafletOpen(true);
        }}
      />
      <PseaLeafletModal
        open={pseaLeafletOpen}
        lang={lang}
        t={t}
        siteConfig={siteConfig}
        onClose={() => setPseaLeafletOpen(false)}
      />
      <PartnerSupportModal
        open={partnerModalOpen}
        lang={lang}
        t={t}
        siteConfig={siteConfig}
        onClose={() => setPartnerModalOpen(false)}
      />
      <LegalNoticeModal kind={legalModal} lang={lang} onClose={() => setLegalModal(null)} />
      <ArchitectModal
        open={architectOpen}
        lang={lang}
        onClose={() => setArchitectOpen(false)}
      />

      <AdminPanel
        open={adminOpen}
        onClose={() => setAdminOpen(false)}
        lang={lang}
        t={t}
        newsList={newsList}
        partnersList={partnersList}
        teamList={teamList}
        certificatesList={certificatesList}
        siteConfig={siteConfig}
        dataSource={dataSource}
        onLocalRefresh={handleLocalRefresh}
        onPartnersRefresh={handlePartnersRefresh}
        onTeamRefresh={handleTeamRefresh}
        onCertificatesRefresh={handleCertificatesRefresh}
        onSiteConfigRefresh={handleSiteConfigRefresh}
      />

      <ChatAssistant
        lang={lang}
        t={t}
        open={chatOpen}
        setOpen={setChatOpen}
        onActionLink={handleAssistantAction}
      />
    </div>
  );
}
