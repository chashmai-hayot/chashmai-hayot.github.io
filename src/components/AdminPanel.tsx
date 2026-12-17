import React, { useEffect, useRef, useState } from 'react';
import {
  Award,
  BarChart3,
  BookOpen,
  ChevronDown,
  ChevronUp,
  Cloud,
  Download,
  Edit3,
  ExternalLink,
  Globe,
  HardDrive,
  Image as ImageIcon,
  KeyRound,
  Lock,
  LogOut,
  Plus,
  RotateCcw,
  RotateCw,
  ShieldCheck,
  Sliders,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { useFirebase } from '../contexts/FirebaseContext';
import { DEFAULT_SITE_CONFIG, INITIAL_SEED_NEWS } from '../data/ngoData';
import type { Translations } from '../data/translations';
import {
  compressImageFile,
  deleteCertificateItem,
  deleteNewsArticle,
  deletePartnerItem,
  deleteTeamMemberItem,
  fetchTeamPasscodeConfig,
  processCertificateImageFile,
  processPartnerLogoFile,
  processTeamPhotoFile,
  resetLocalSiteConfig,
  saveCertificateItem,
  saveLocalNews,
  saveNewsArticle,
  savePartnerItem,
  saveSiteConfig,
  saveTeamMemberItem,
  saveTeamPasscodeConfig,
  seedCloudNews,
  subscribeToFeedback,
  updateFeedbackStatus,
} from '../services/storageService';
import type {
  BotFaqItem,
  CertificateItem,
  FeedbackSubmission,
  Language,
  NewsArticle,
  NewsCategory,
  PartnerEmblemKey,
  PartnerItem,
  SiteConfigData,
  TeamDepartment,
  TeamMemberItem,
} from '../types';
import { OrientedCertificateImage } from './Modals';
import { PartnerLogo } from './PartnerEmblems';
import { ResilientImage } from './ResilientImage';
import { TEAM_DEPARTMENT_LABELS, TeamAvatar } from './TeamSection';

interface AdminPanelProps {
  open: boolean;
  onClose: () => void;
  lang: Language;
  t: Translations;
  newsList: NewsArticle[];
  partnersList: PartnerItem[];
  teamList: TeamMemberItem[];
  certificatesList: CertificateItem[];
  siteConfig: SiteConfigData;
  dataSource: 'firestore' | 'supabase' | 'local';
  onLocalRefresh: () => void;
  onPartnersRefresh: () => void;
  onTeamRefresh: () => void;
  onCertificatesRefresh: () => void;
  onSiteConfigRefresh: (config: SiteConfigData) => void;
}

const LOCAL_PASSCODE_KEY = 'chashmai_hayot_local_editor_hash_v1';

interface StoredPasscodeVerifier {
  salt: string;
  hash: string;
  algorithm?: 'pbkdf2-sha256' | 'sha256';
}

function generateRandomSalt(): string {
  return Array.from(crypto.getRandomValues(new Uint8Array(16)))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

async function hashLegacySha256(passcode: string, salt: string): Promise<string> {
  const data = new TextEncoder().encode(`${salt}:${passcode}`);
  const digest = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

async function hashPasscodePbkdf2(passcode: string, salt: string): Promise<string> {
  const keyMaterial = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(passcode),
    { name: 'PBKDF2' },
    false,
    ['deriveBits']
  );
  const derivedBits = await crypto.subtle.deriveBits(
    {
      name: 'PBKDF2',
      salt: new TextEncoder().encode(salt),
      iterations: 100000,
      hash: 'SHA-256',
    },
    keyMaterial,
    256
  );
  return Array.from(new Uint8Array(derivedBits))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

async function verifyPasscodeAgainstRecord(
  passcode: string,
  record: StoredPasscodeVerifier
): Promise<boolean> {
  if (record.algorithm === 'pbkdf2-sha256') {
    const candidate = await hashPasscodePbkdf2(passcode, record.salt);
    return candidate === record.hash;
  }
  const legacyCandidate = await hashLegacySha256(passcode, record.salt);
  return legacyCandidate === record.hash;
}

function readLocalVerifier(): StoredPasscodeVerifier | null {
  try {
    const raw = localStorage.getItem(LOCAL_PASSCODE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<StoredPasscodeVerifier>;
    if (parsed.salt && parsed.hash) {
      return {
        salt: parsed.salt,
        hash: parsed.hash,
        algorithm: parsed.algorithm,
      };
    }
  } catch {
    // Ignore malformed local storage
  }
  return null;
}

const EMPTY_FORM = {
  id: '',
  category: 'events' as NewsCategory,
  date: new Date().toISOString().slice(0, 10),
  imageUrl: './src/assets/images/hero_community_meeting_1795893773186.jpg',
  titleRu: '',
  titleTj: '',
  titleEn: '',
  excerptRu: '',
  excerptTj: '',
  excerptEn: '',
  contentRu: '',
  contentTj: '',
  contentEn: '',
  published: true,
};

const EMPTY_PARTNER_FORM = {
  id: '',
  nameRu: '',
  nameTj: '',
  nameEn: '',
  shortCode: '',
  category: 'international' as PartnerItem['category'],
  emblemKey: 'custom' as PartnerEmblemKey,
  logoUrl: '',
  websiteUrl: '',
  sortOrder: 99,
};

const PARTNER_EMBLEM_OPTIONS: Array<{ value: PartnerEmblemKey; label: string }> = [
  { value: 'custom', label: 'Загруженный логотип / Монограмма' },
  { value: 'un', label: 'ООН / UN (Оливковый венок и глобус)' },
  { value: 'iom', label: 'МОМ / IOM (Гуманитарный глобус)' },
  { value: 'osce', label: 'ОБСЕ / OSCE (Векторная эмблема)' },
  { value: 'undp', label: 'ПРООН / UNDP (Геральдический знак)' },
  { value: 'eu', label: 'ЕС / EU (Венок из 12 звёзд)' },
  { value: 'usaid', label: 'USAID / Посольство США' },
  { value: 'akf', label: 'АКФ / Aga Khan Foundation' },
  { value: 'unifem', label: 'ООН-Женщины / UNIFEM' },
  { value: 'sughd_gov', label: 'Государственный орган / Хукумат' },
  { value: 'women_committee', label: 'Комитет по делам женщин' },
  { value: 'migration_service', label: 'Миграционная служба' },
  { value: 'dca', label: 'DCA Central Asia' },
  { value: 'sdf', label: 'Фонд устойчивого развития (SDF)' },
  { value: 'tiroz_fidokor', label: 'НПО / Гражданская сеть' },
];

const PARTNER_CATEGORY_OPTIONS: Array<{ value: PartnerItem['category']; label: string }> = [
  { value: 'international', label: 'Международная организация (UN / OSCE / IOM)' },
  { value: 'donor', label: 'Донор / Фонд развития' },
  { value: 'state', label: 'Государственный партнёр' },
  { value: 'civil_society', label: 'НПО / Гражданское общество' },
];

const EMPTY_TEAM_FORM = {
  id: '',
  nameRu: '',
  nameTj: '',
  nameEn: '',
  roleRu: '',
  roleTj: '',
  roleEn: '',
  department: 'programs' as TeamDepartment,
  bioRu: '',
  bioTj: '',
  bioEn: '',
  quoteRu: '',
  quoteTj: '',
  quoteEn: '',
  contactEmail: '',
  contactPhone: '',
  photoUrl: '',
  initials: '',
  sortOrder: 10,
};

const TEAM_DEPARTMENT_OPTIONS: Array<{ value: TeamDepartment; label: string }> = [
  { value: 'leadership', label: 'Руководство' },
  { value: 'projects', label: 'Проектный менеджмент' },
  { value: 'legal', label: 'Правовая защита' },
  { value: 'finance', label: 'Финансы и аудит' },
  { value: 'it', label: 'IT и цифровизация' },
  { value: 'programs', label: 'Координация программ' },
  { value: 'volunteers', label: 'Волонтёрский корпус' },
];

const EMPTY_CERT_FORM: {
  id: string;
  year: string;
  imageUrl: string;
  rotation: 0 | 90 | 180 | 270;
  sortOrder: number;
  issuer: Record<Language, string>;
  title: Record<Language, string>;
  description: Record<Language, string>;
} = {
  id: '',
  year: String(new Date().getFullYear()),
  imageUrl: '',
  rotation: 0,
  sortOrder: 10,
  issuer: { ru: '', tj: '', en: '' },
  title: { ru: '', tj: '', en: '' },
  description: { ru: '', tj: '', en: '' },
};

const CHART_COLOR_PRESETS = ['#0D5C54', '#C48422', '#1D3E6E', '#9E2A2B', '#0F766E', '#B45309'];

export function AdminPanel({
  open,
  onClose,
  lang,
  t,
  newsList,
  partnersList,
  teamList,
  certificatesList,
  siteConfig,
  dataSource,
  onLocalRefresh,
  onPartnersRefresh,
  onTeamRefresh,
  onCertificatesRefresh,
  onSiteConfigRefresh,
}: AdminPanelProps) {
  const {
    user,
    isAdmin,
    isAnonymousEditor,
    hasCloudEditorAccess,
    authError,
    signInWithGoogle,
    signInAnonymouslyEditor,
    signOutUser,
    clearAuthError,
  } = useFirebase();

  const [authTab, setAuthTab] = useState<'passcode' | 'google'>('passcode');
  const [cloudVerifier, setCloudVerifier] = useState<StoredPasscodeVerifier | null>(null);
  const [localVerifier, setLocalVerifier] = useState<StoredPasscodeVerifier | null>(() =>
    readLocalVerifier()
  );
  const [verifierLoading, setVerifierLoading] = useState(false);

  const [passcodeInput, setPasscodeInput] = useState('');
  const [localSessionUnlocked, setLocalSessionUnlocked] = useState(false);
  const [loginError, setLoginError] = useState<string | null>(null);
  const [loginBusy, setLoginBusy] = useState(false);

  // Admin-only team passcode rotation UI
  const [showRotatePasscode, setShowRotatePasscode] = useState(false);
  const [newTeamPasscode, setNewTeamPasscode] = useState('');

  // Two-level workspace: Level 1 ('editor': News + Feedback), Level 2 ('admin': All 7 tabs)
  const [workspaceRole, setWorkspaceRole] = useState<'editor' | 'admin'>(() =>
    isAdmin ? 'admin' : 'editor'
  );
  const [activeTab, setActiveTab] = useState<
    'news' | 'feedback' | 'metrics' | 'certificates' | 'team' | 'partners' | 'settings'
  >('news');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);
  const [formLangTab, setFormLangTab] = useState<Language>('ru');
  const [saving, setSaving] = useState(false);
  const [statusBanner, setStatusBanner] = useState<string | null>(null);
  const [guideOpen, setGuideOpen] = useState(true);
  const [feedbackList, setFeedbackList] = useState<FeedbackSubmission[]>([]);

  // Partners editor state
  const [showPartnerForm, setShowPartnerForm] = useState(false);
  const [editingPartnerId, setEditingPartnerId] = useState<string | null>(null);
  const [partnerForm, setPartnerForm] = useState(EMPTY_PARTNER_FORM);
  const [partnerSaving, setPartnerSaving] = useState(false);

  // Team editor state
  const [showTeamForm, setShowTeamForm] = useState(false);
  const [editingTeamId, setEditingTeamId] = useState<string | null>(null);
  const [teamForm, setTeamForm] = useState(EMPTY_TEAM_FORM);
  const [teamLangTab, setTeamLangTab] = useState<Language>('ru');
  const [teamSaving, setTeamSaving] = useState(false);

  // Certificates editor state
  const [showCertForm, setShowCertForm] = useState(false);
  const [editingCertId, setEditingCertId] = useState<string | null>(null);
  const [certForm, setCertForm] = useState(EMPTY_CERT_FORM);
  const [certLangTab, setCertLangTab] = useState<Language>('ru');
  const [certSaving, setCertSaving] = useState(false);

  // SiteConfig (Metrics + PSEA/Contacts/Copy) state
  const [configDraft, setConfigDraft] = useState<SiteConfigData>(siteConfig);
  const [configLangTab, setConfigLangTab] = useState<Language>('ru');
  const [configSaving, setConfigSaving] = useState(false);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const jsonImportRef = useRef<HTMLInputElement | null>(null);
  const partnerLogoInputRef = useRef<HTMLInputElement | null>(null);
  const teamPhotoInputRef = useRef<HTMLInputElement | null>(null);
  const certImageInputRef = useRef<HTMLInputElement | null>(null);

  const hasEditorAccess = hasCloudEditorAccess || localSessionUnlocked;
  const activeVerifier = cloudVerifier || localVerifier;
  const hasConfiguredPasscode = Boolean(activeVerifier);

  // Automatically default to Level 2 ('admin') when authenticated with full Google Admin rights
  useEffect(() => {
    if (isAdmin) {
      setWorkspaceRole('admin');
    }
  }, [isAdmin]);

  // Keep active tab within Level 1 bounds when switched to Editor role
  useEffect(() => {
    if (workspaceRole === 'editor' && activeTab !== 'news' && activeTab !== 'feedback') {
      setActiveTab('news');
    }
  }, [workspaceRole, activeTab]);

  // Keep local draft synchronized when external siteConfig loads from Firestore
  useEffect(() => {
    setConfigDraft(siteConfig);
  }, [siteConfig]);

  // Load shared team passcode hash from Firestore /settings/editor when panel opens
  useEffect(() => {
    if (!open) return;
    let active = true;
    setVerifierLoading(true);
    fetchTeamPasscodeConfig()
      .then((remote) => {
        if (!active) return;
        if (remote) {
          const synced: StoredPasscodeVerifier = {
            salt: remote.salt,
            hash: remote.hash,
            algorithm: remote.algorithm,
          };
          setCloudVerifier(synced);
          setLocalVerifier(synced);
          try {
            localStorage.setItem(LOCAL_PASSCODE_KEY, JSON.stringify(synced));
          } catch {
            // Ignore storage errors
          }
        }
      })
      .finally(() => {
        if (active) setVerifierLoading(false);
      });
    return () => {
      active = false;
    };
  }, [open]);

  // Subscribe to Firestore feedback once editor/admin access is granted
  useEffect(() => {
    if (!open || !hasEditorAccess) return;
    const unsub = subscribeToFeedback(hasCloudEditorAccess, user?.uid || null, (items) => {
      setFeedbackList(items);
    });
    return () => unsub();
  }, [open, hasEditorAccess, hasCloudEditorAccess, user?.uid]);

  if (!open) return null;

  const handlePasscodeSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError(null);
    clearAuthError();
    setLoginBusy(true);

    try {
      const cleaned = passcodeInput.trim();
      if (cleaned.length < 6) {
        throw new Error('Командный пароль должен содержать не менее 6 символов.');
      }

      let verifierToPersist: StoredPasscodeVerifier | null = null;

      if (!activeVerifier) {
        // First-time team passcode setup -> derive strong PBKDF2 hash
        const salt = generateRandomSalt();
        const hash = await hashPasscodePbkdf2(cleaned, salt);
        verifierToPersist = { salt, hash, algorithm: 'pbkdf2-sha256' };
        try {
          localStorage.setItem(LOCAL_PASSCODE_KEY, JSON.stringify(verifierToPersist));
        } catch {
          // Ignore storage quota errors
        }
        setLocalVerifier(verifierToPersist);
      } else {
        // Verify entered passcode against stored team verifier (cloud takes priority)
        const matched = await verifyPasscodeAgainstRecord(cleaned, activeVerifier);
        if (!matched) {
          throw new Error('Неверный командный пароль. Проверьте раскладку и повторите попытку.');
        }

        // Upgrade legacy SHA-256 verifier if needed
        if (!cloudVerifier && activeVerifier.algorithm !== 'pbkdf2-sha256') {
          const salt = generateRandomSalt();
          const hash = await hashPasscodePbkdf2(cleaned, salt);
          verifierToPersist = { salt, hash, algorithm: 'pbkdf2-sha256' };
          try {
            localStorage.setItem(LOCAL_PASSCODE_KEY, JSON.stringify(verifierToPersist));
          } catch {
            // Ignore
          }
          setLocalVerifier(verifierToPersist);
        } else if (!cloudVerifier) {
          verifierToPersist = {
            salt: activeVerifier.salt,
            hash: activeVerifier.hash,
            algorithm: activeVerifier.algorithm || 'sha256',
          };
        }
      }

      // Sign in anonymously to Firebase Auth in background for direct Firestore cloud access
      const anonResult = await signInAnonymouslyEditor();
      if (anonResult.user) {
        if (!cloudVerifier && verifierToPersist) {
          const savedRemote = await saveTeamPasscodeConfig(
            {
              salt: verifierToPersist.salt,
              hash: verifierToPersist.hash,
              algorithm: verifierToPersist.algorithm || 'pbkdf2-sha256',
            },
            false
          );
          if (savedRemote) {
            setCloudVerifier(verifierToPersist);
          }
        }
        setLocalSessionUnlocked(true);
        setPasscodeInput('');
        setStatusBanner(
          'Вход выполнен по командному паролю: синхронизация с облаком Firestore активна.'
        );
      } else {
        const isAnonDisabled =
          anonResult.errorCode === 'auth/operation-not-allowed' ||
          anonResult.errorCode === 'auth/admin-restricted-operation';
        setLocalSessionUnlocked(true);
        setPasscodeInput('');
        setStatusBanner(
          isAnonDisabled
            ? 'Пароль принят (открыт локальный режим). Чтобы сохранять новости и читать обращения в облаке Firestore, включите «Anonymous» в Firebase Console → Authentication → Sign-in method.'
            : 'Пароль принят (локальный режим): облачная сессия Firebase временно недоступна.'
        );
      }
    } catch (err) {
      setLoginError(err instanceof Error ? err.message : 'Ошибка проверки пароля.');
    } finally {
      setLoginBusy(false);
    }
  };

  const handleRotateTeamPasscode = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = newTeamPasscode.trim();
    if (cleaned.length < 6) {
      setStatusBanner('Новый командный пароль должен содержать не менее 6 символов.');
      return;
    }
    const salt = generateRandomSalt();
    const hash = await hashPasscodePbkdf2(cleaned, salt);
    const updated: StoredPasscodeVerifier = { salt, hash, algorithm: 'pbkdf2-sha256' };
    try {
      localStorage.setItem(LOCAL_PASSCODE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore
    }
    setLocalVerifier(updated);

    const savedRemote = await saveTeamPasscodeConfig(
      { salt, hash, algorithm: 'pbkdf2-sha256' },
      isAdmin
    );
    if (savedRemote) {
      setCloudVerifier(updated);
      setStatusBanner('Общий командный пароль обновлён в облаке Firestore для всех сотрудников.');
    } else {
      setStatusBanner('Командный пароль сохранён локально.');
    }
    setNewTeamPasscode('');
    setShowRotatePasscode(false);
  };

  const handleSignOut = async () => {
    await signOutUser();
    setLocalSessionUnlocked(false);
    setShowForm(false);
    setEditingId(null);
    setShowPartnerForm(false);
    setEditingPartnerId(null);
    setShowTeamForm(false);
    setEditingTeamId(null);
    setStatusBanner(null);
  };

  const openNewForm = () => {
    setEditingId(null);
    setForm({
      ...EMPTY_FORM,
      id: `news-${Date.now()}`,
      date: new Date().toISOString().slice(0, 10),
    });
    setFormLangTab(lang);
    setShowForm(true);
    setStatusBanner(null);
  };

  const openEditForm = (item: NewsArticle) => {
    setEditingId(item.id);
    setForm({
      id: item.id,
      category: item.category,
      date: item.date,
      imageUrl: item.imageUrl,
      titleRu: item.titleRu,
      titleTj: item.titleTj,
      titleEn: item.titleEn,
      excerptRu: item.excerptRu,
      excerptTj: item.excerptTj,
      excerptEn: item.excerptEn,
      contentRu: item.contentRu,
      contentTj: item.contentTj,
      contentEn: item.contentEn,
      published: item.published,
    });
    setFormLangTab(lang);
    setShowForm(true);
    setStatusBanner(null);
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const compressed = await compressImageFile(file);
      setForm((prev) => ({ ...prev, imageUrl: compressed }));
      setStatusBanner('Фотография сжата и готова к публикации.');
    } catch {
      setStatusBanner('Не удалось обработать изображение. Попробуйте JPG или PNG.');
    }
  };

  const handleCopyRuToEmpty = () => {
    const sourceTitle = form.titleRu || form.titleTj || form.titleEn;
    const sourceExcerpt = form.excerptRu || form.excerptTj || form.excerptEn || sourceTitle;
    const sourceContent = form.contentRu || form.contentTj || form.contentEn || sourceExcerpt;

    if (!sourceTitle.trim() || !sourceContent.trim()) {
      setStatusBanner('Заполните заголовок и текст хотя бы на одном языке.');
      return;
    }

    setForm((prev) => ({
      ...prev,
      titleRu: prev.titleRu || sourceTitle,
      titleTj: prev.titleTj || sourceTitle,
      titleEn: prev.titleEn || sourceTitle,
      excerptRu: prev.excerptRu || sourceExcerpt,
      excerptTj: prev.excerptTj || sourceExcerpt,
      excerptEn: prev.excerptEn || sourceExcerpt,
      contentRu: prev.contentRu || sourceContent,
      contentTj: prev.contentTj || sourceContent,
      contentEn: prev.contentEn || sourceContent,
    }));
    setStatusBanner(
      'Пустые языковые поля заполнены. При необходимости отредактируйте таджикскую и английскую вкладки.'
    );
  };

  const handleSaveNews = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setStatusBanner(null);
    try {
      const result = await saveNewsArticle(form, Boolean(editingId), hasCloudEditorAccess);
      onLocalRefresh();
      setShowForm(false);
      setEditingId(null);
      setStatusBanner(
        result.savedTo === 'firestore'
          ? 'Новость опубликована в облаке Firestore и сразу видна всем посетителям сайта.'
          : 'Новость сохранена локально (включите анонимный вход в Firebase Auth для облачной синхронизации).'
      );
    } catch (err) {
      setStatusBanner(err instanceof Error ? err.message : 'Ошибка сохранения.');
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteNews = async (id: string) => {
    try {
      const deletedFrom = await deleteNewsArticle(id, hasCloudEditorAccess);
      onLocalRefresh();
      setStatusBanner(
        deletedFrom === 'firestore' ? 'Новость удалена из облака Firestore.' : 'Новость удалена.'
      );
    } catch (err) {
      setStatusBanner(err instanceof Error ? err.message : 'Ошибка удаления.');
    }
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(newsList, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `chashmai-hayot-news-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportJson = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text) as unknown;
      if (!Array.isArray(parsed)) throw new Error('JSON must be an array of articles.');
      const imported = parsed.filter(
        (item): item is NewsArticle =>
          Boolean(item && typeof item === 'object' && 'titleRu' in item && 'id' in item)
      );
      if (imported.length === 0) throw new Error('No valid news articles found in JSON.');
      saveLocalNews(imported);
      if (hasCloudEditorAccess) {
        await seedCloudNews(imported);
      }
      onLocalRefresh();
      setStatusBanner(`Импортировано новостей: ${imported.length}`);
    } catch (err) {
      setStatusBanner(err instanceof Error ? err.message : 'Ошибка импорта JSON.');
    }
  };

  const handleSeedCloud = async () => {
    try {
      const count = await seedCloudNews(newsList.length > 0 ? newsList : INITIAL_SEED_NEWS);
      setStatusBanner(`Синхронизировано в облако Firestore: ${count} публикаций.`);
    } catch (err) {
      setStatusBanner(err instanceof Error ? err.message : 'Ошибка облачной синхронизации.');
    }
  };

  const openNewPartnerForm = () => {
    setEditingPartnerId(null);
    setPartnerForm({
      ...EMPTY_PARTNER_FORM,
      id: `partner-${Date.now()}`,
      sortOrder: partnersList.length + 1,
    });
    setShowPartnerForm(true);
    setStatusBanner(null);
  };

  const openEditPartnerForm = (item: PartnerItem) => {
    setEditingPartnerId(item.id);
    setPartnerForm({
      id: item.id,
      nameRu: item.nameRu,
      nameTj: item.nameTj,
      nameEn: item.nameEn,
      shortCode: item.shortCode,
      category: item.category,
      emblemKey: item.emblemKey,
      logoUrl: item.logoUrl || '',
      websiteUrl: item.websiteUrl || '',
      sortOrder: item.sortOrder,
    });
    setShowPartnerForm(true);
    setStatusBanner(null);
  };

  const handlePartnerLogoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const processed = await processPartnerLogoFile(file);
      setPartnerForm((prev) => ({
        ...prev,
        logoUrl: processed,
        emblemKey: prev.emblemKey || 'custom',
      }));
      setStatusBanner('Логотип партнёра обработан и готов к сохранению.');
    } catch (err) {
      setStatusBanner(
        err instanceof Error
          ? err.message
          : 'Не удалось обработать логотип. Используйте PNG, SVG или JPG.'
      );
    } finally {
      e.target.value = '';
    }
  };

  const handleSavePartner = async (e: React.FormEvent) => {
    e.preventDefault();
    setPartnerSaving(true);
    setStatusBanner(null);
    try {
      const result = await savePartnerItem(partnerForm, hasCloudEditorAccess);
      onPartnersRefresh();
      setShowPartnerForm(false);
      setEditingPartnerId(null);
      setStatusBanner(
        result.savedTo === 'firestore'
          ? 'Партнёр сохранён в облаке Firestore и отображается на сайте.'
          : 'Партнёр сохранён локально в этом браузере.'
      );
    } catch (err) {
      setStatusBanner(err instanceof Error ? err.message : 'Ошибка сохранения партнёра.');
    } finally {
      setPartnerSaving(false);
    }
  };

  const handleDeletePartner = async (id: string) => {
    try {
      const deletedFrom = await deletePartnerItem(id, hasCloudEditorAccess);
      onPartnersRefresh();
      setStatusBanner(
        deletedFrom === 'firestore' ? 'Партнёр удалён из облака Firestore.' : 'Партнёр удалён.'
      );
    } catch (err) {
      setStatusBanner(err instanceof Error ? err.message : 'Ошибка удаления партнёра.');
    }
  };

  const openNewTeamForm = () => {
    setEditingTeamId(null);
    setTeamForm({
      ...EMPTY_TEAM_FORM,
      id: `team-${Date.now()}`,
      sortOrder: teamList.length + 1,
    });
    setTeamLangTab(lang);
    setShowTeamForm(true);
    setStatusBanner(null);
  };

  const openEditTeamForm = (item: TeamMemberItem) => {
    setEditingTeamId(item.id);
    setTeamForm({
      id: item.id,
      nameRu: item.nameRu,
      nameTj: item.nameTj,
      nameEn: item.nameEn,
      roleRu: item.roleRu,
      roleTj: item.roleTj,
      roleEn: item.roleEn,
      department: item.department,
      bioRu: item.bioRu,
      bioTj: item.bioTj,
      bioEn: item.bioEn,
      quoteRu: item.quoteRu,
      quoteTj: item.quoteTj,
      quoteEn: item.quoteEn,
      contactEmail: item.contactEmail,
      contactPhone: item.contactPhone,
      photoUrl: item.photoUrl,
      initials: item.initials,
      sortOrder: item.sortOrder,
    });
    setTeamLangTab(lang);
    setShowTeamForm(true);
    setStatusBanner(null);
  };

  const handleTeamPhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const compressed = await processTeamPhotoFile(file);
      setTeamForm((prev) => ({ ...prev, photoUrl: compressed }));
      setStatusBanner('Фотография сотрудника сжата и готова к сохранению.');
    } catch {
      setStatusBanner('Не удалось обработать фотографию. Попробуйте JPG или PNG.');
    } finally {
      e.target.value = '';
    }
  };

  const handleCopyTeamRuToEmpty = () => {
    const srcName = teamForm.nameRu || teamForm.nameTj || teamForm.nameEn;
    const srcRole = teamForm.roleRu || teamForm.roleTj || teamForm.roleEn;
    const srcBio = teamForm.bioRu || teamForm.bioTj || teamForm.bioEn;
    const srcQuote = teamForm.quoteRu || teamForm.quoteTj || teamForm.quoteEn;

    if (!srcName.trim() || !srcRole.trim()) {
      setStatusBanner('Заполните ФИО и должность хотя бы на одном языке.');
      return;
    }

    setTeamForm((prev) => ({
      ...prev,
      nameRu: prev.nameRu || srcName,
      nameTj: prev.nameTj || srcName,
      nameEn: prev.nameEn || srcName,
      roleRu: prev.roleRu || srcRole,
      roleTj: prev.roleTj || srcRole,
      roleEn: prev.roleEn || srcRole,
      bioRu: prev.bioRu || srcBio,
      bioTj: prev.bioTj || srcBio,
      bioEn: prev.bioEn || srcBio,
      quoteRu: prev.quoteRu || srcQuote,
      quoteTj: prev.quoteTj || srcQuote,
      quoteEn: prev.quoteEn || srcQuote,
    }));
    setStatusBanner('Пустые языковые поля сотрудника заполнены.');
  };

  const handleSaveTeamMember = async (e: React.FormEvent) => {
    e.preventDefault();
    setTeamSaving(true);
    setStatusBanner(null);
    try {
      const result = await saveTeamMemberItem(teamForm, hasCloudEditorAccess);
      onTeamRefresh();
      setShowTeamForm(false);
      setEditingTeamId(null);
      setStatusBanner(
        result.savedTo === 'firestore'
          ? 'Сотрудник сохранён в облаке Firestore и сразу обновлён на сайте.'
          : 'Сотрудник сохранён локально в этом браузере.'
      );
    } catch (err) {
      setStatusBanner(err instanceof Error ? err.message : 'Ошибка сохранения профиля сотрудника.');
    } finally {
      setTeamSaving(false);
    }
  };

  const handleDeleteTeamMember = async (id: string) => {
    try {
      const deletedFrom = await deleteTeamMemberItem(id, hasCloudEditorAccess);
      onTeamRefresh();
      setStatusBanner(
        deletedFrom === 'firestore'
          ? 'Сотрудник удалён из облака Firestore.'
          : 'Сотрудник удалён.'
      );
    } catch (err) {
      setStatusBanner(err instanceof Error ? err.message : 'Ошибка удаления сотрудника.');
    }
  };

  // --- Certificates CRUD Handlers ---
  const openNewCertForm = () => {
    setEditingCertId(null);
    setCertForm({
      ...EMPTY_CERT_FORM,
      id: `cert-${Date.now()}`,
      sortOrder: certificatesList.length + 1,
      issuer: { ru: '', tj: '', en: '' },
      title: { ru: '', tj: '', en: '' },
      description: { ru: '', tj: '', en: '' },
    });
    setCertLangTab('ru');
    setShowCertForm(true);
  };

  const openEditCertForm = (cert: CertificateItem) => {
    setEditingCertId(cert.id);
    setCertForm({
      id: cert.id,
      year: cert.year,
      imageUrl: cert.imageUrl,
      rotation: cert.rotation || 0,
      sortOrder: cert.sortOrder ?? 10,
      issuer: { ...cert.issuer },
      title: { ...cert.title },
      description: { ...cert.description },
    });
    setCertLangTab('ru');
    setShowCertForm(true);
  };

  const handleCertImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const compressed = await processCertificateImageFile(file);
      setCertForm((prev) => ({ ...prev, imageUrl: compressed }));
      setStatusBanner('Скан / фото сертификата оптимизирован и загружен.');
    } catch (err) {
      setStatusBanner(err instanceof Error ? err.message : 'Не удалось обработать изображение сертификата.');
    }
  };

  const handleCopyCertRuToEmpty = () => {
    setCertForm((prev) => {
      const srcIssuer = prev.issuer.ru || prev.issuer.tj || prev.issuer.en;
      const srcTitle = prev.title.ru || prev.title.tj || prev.title.en;
      const srcDesc = prev.description.ru || prev.description.tj || prev.description.en;
      return {
        ...prev,
        issuer: {
          ru: prev.issuer.ru || srcIssuer,
          tj: prev.issuer.tj || srcIssuer,
          en: prev.issuer.en || srcIssuer,
        },
        title: {
          ru: prev.title.ru || srcTitle,
          tj: prev.title.tj || srcTitle,
          en: prev.title.en || srcTitle,
        },
        description: {
          ru: prev.description.ru || srcDesc,
          tj: prev.description.tj || srcDesc,
          en: prev.description.en || srcDesc,
        },
      };
    });
    setStatusBanner('Пустые языковые поля сертификата заполнены.');
  };

  const handleSaveCertificate = async (e: React.FormEvent) => {
    e.preventDefault();
    setCertSaving(true);
    setStatusBanner(null);
    try {
      const result = await saveCertificateItem(certForm, hasCloudEditorAccess);
      onCertificatesRefresh();
      setShowCertForm(false);
      setEditingCertId(null);
      setStatusBanner(
        result.savedTo === 'firestore'
          ? 'Сертификат сохранён в облаке Firestore и обновлён на сайте.'
          : 'Сертификат сохранён локально в этом браузере.'
      );
    } catch (err) {
      setStatusBanner(err instanceof Error ? err.message : 'Ошибка сохранения сертификата.');
    } finally {
      setCertSaving(false);
    }
  };

  const handleDeleteCertificate = async (id: string) => {
    try {
      const deletedFrom = await deleteCertificateItem(id, hasCloudEditorAccess);
      onCertificatesRefresh();
      setStatusBanner(
        deletedFrom === 'firestore'
          ? 'Сертификат удалён из облака Firestore.'
          : 'Сертификат удалён.'
      );
    } catch (err) {
      setStatusBanner(err instanceof Error ? err.message : 'Ошибка удаления сертификата.');
    }
  };

  // --- SiteConfig (Metrics, Charts & Settings) Handlers ---
  const handleSaveSiteConfig = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setConfigSaving(true);
    setStatusBanner(null);
    try {
      const result = await saveSiteConfig(configDraft, hasCloudEditorAccess);
      onSiteConfigRefresh(result.config);
      setStatusBanner(
        result.savedTo === 'firestore'
          ? 'Показатели, графики и настройки сайта сохранены в облаке Firestore.'
          : 'Показатели и настройки сохранены локально в этом браузере.'
      );
    } catch (err) {
      setStatusBanner(err instanceof Error ? err.message : 'Ошибка сохранения конфигурации сайта.');
    } finally {
      setConfigSaving(false);
    }
  };

  const handleResetSiteConfig = () => {
    const reset = resetLocalSiteConfig();
    setConfigDraft(reset);
    onSiteConfigRefresh(reset);
    setStatusBanner('Настройки сброшены к исходным значениям. Нажмите «Сохранить» для синхронизации с облаком.');
  };

  const getLocalizedTitle = (item: NewsArticle) =>
    lang === 'tj' ? item.titleTj : lang === 'en' ? item.titleEn : item.titleRu;

  const getLocalizedPartnerName = (item: PartnerItem) =>
    lang === 'tj' ? item.nameTj : lang === 'en' ? item.nameEn : item.nameRu;

  const getLocalizedTeamName = (item: TeamMemberItem) =>
    lang === 'tj' ? item.nameTj : lang === 'en' ? item.nameEn : item.nameRu;

  const getLocalizedTeamRole = (item: TeamMemberItem) =>
    lang === 'tj' ? item.roleTj : lang === 'en' ? item.roleEn : item.roleRu;

  const aidPercentSum = configDraft.aidCategories.reduce(
    (sum, item) => sum + (Number(item.percent) || 0),
    0
  );

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/65 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 animate-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={t.admin.title}
    >
      <div className="bg-white rounded-2xl max-w-5xl w-full max-h-[92vh] flex flex-col border border-slate-200 shadow-2xl overflow-hidden animate-modal-panel">
        {/* Top Bar */}
        <div className="px-6 py-4 bg-slate-900 text-white flex items-center justify-between gap-4 shrink-0">
          <div>
            <h2 className="text-lg font-bold font-editorial">{t.admin.title}</h2>
            <p className="text-xs text-slate-300 mt-0.5">{t.admin.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-200 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
            <span>{t.admin.close}</span>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 sm:p-8 bg-slate-50">
          {/* Authentication Gate */}
          {!hasEditorAccess ? (
            <div className="max-w-md mx-auto bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-xs space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-800 flex items-center justify-center">
                  <Lock className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900">Вход для сотрудников</h3>
                  <p className="text-xs text-slate-500">ОО «Чашмаи Ҳаёт»</p>
                </div>
              </div>

              <div className="grid grid-cols-2 p-1 bg-slate-100 rounded-xl gap-1">
                <button
                  type="button"
                  onClick={() => setAuthTab('passcode')}
                  className={`py-2 px-3 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                    authTab === 'passcode' ? 'bg-white text-teal-800 shadow-xs' : 'text-slate-600'
                  }`}
                >
                  {t.admin.passcodeTab}
                </button>
                <button
                  type="button"
                  onClick={() => setAuthTab('google')}
                  className={`py-2 px-3 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                    authTab === 'google' ? 'bg-white text-teal-800 shadow-xs' : 'text-slate-600'
                  }`}
                >
                  {t.admin.googleTab}
                </button>
              </div>

              {authTab === 'passcode' ? (
                <form onSubmit={handlePasscodeSubmit} className="space-y-4">
                  <div className="p-3.5 rounded-xl bg-teal-50 border border-teal-200 text-xs text-teal-900 space-y-1">
                    {!hasConfiguredPasscode && (
                      <div className="font-semibold">{t.admin.setupTitle}</div>
                    )}
                    <p>{!hasConfiguredPasscode ? t.admin.setupDesc : t.admin.localModeHint}</p>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      {t.admin.passcodeLabel}
                    </label>
                    <input
                      type="password"
                      value={passcodeInput}
                      onChange={(e) => setPasscodeInput(e.target.value)}
                      required
                      minLength={6}
                      placeholder="••••••"
                      autoComplete="current-password"
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700"
                    />
                  </div>
                  {(loginError || authError) && (
                    <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-800">
                      {loginError || authError}
                    </div>
                  )}
                  <button
                    type="submit"
                    disabled={loginBusy || verifierLoading}
                    className="w-full py-3 px-4 rounded-xl bg-amber-600 hover:bg-amber-700 disabled:opacity-50 text-white text-sm font-semibold transition-colors cursor-pointer"
                  >
                    {loginBusy
                      ? 'Подключение к облаку Firestore...'
                      : verifierLoading
                        ? 'Проверка настроек...'
                        : !hasConfiguredPasscode
                          ? t.admin.setupBtn
                          : t.admin.loginBtn}
                  </button>
                </form>
              ) : (
                <div className="space-y-4">
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Вход для главного администратора организации через Google-аккаунт (позволяет также изменять командный пароль и удалять записи обращений).
                  </p>
                  {user && !user.isAnonymous && !isAdmin && (
                    <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 space-y-2">
                      <div>
                        Вы вошли как <strong>{user.email}</strong>, но у этого аккаунта нет прав главного администратора Firestore. Вы можете войти во вкладке «{t.admin.passcodeTab}».
                      </div>
                      <button
                        type="button"
                        onClick={() => void signOutUser()}
                        className="underline font-semibold cursor-pointer"
                      >
                        Сменить аккаунт
                      </button>
                    </div>
                  )}
                  {authError && (
                    <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-800">
                      {authError}
                    </div>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      clearAuthError();
                      void signInWithGoogle();
                    }}
                    className="w-full py-3 px-4 rounded-xl bg-teal-800 hover:bg-teal-900 text-white text-sm font-semibold transition-colors cursor-pointer"
                  >
                    {t.admin.googleSignIn}
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-6">
              {/* Toolbar & Sync Banner */}
              <div className="flex flex-wrap items-center justify-between gap-4 bg-white border border-slate-200 rounded-xl p-4">
                <div className="flex items-center gap-2.5 text-xs font-medium text-slate-700">
                  {hasCloudEditorAccess || dataSource === 'firestore' ? (
                    <Cloud className="w-4 h-4 text-teal-700 shrink-0" />
                  ) : (
                    <HardDrive className="w-4 h-4 text-amber-600 shrink-0" />
                  )}
                  <span>{hasCloudEditorAccess ? t.admin.modeCloud : t.admin.modeDemo}</span>
                  {isAdmin && user?.email && (
                    <span className="text-slate-500">· {user.email}</span>
                  )}
                  {isAnonymousEditor && !isAdmin && (
                    <span className="text-teal-800 font-semibold">· Вход по паролю команды</span>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {isAdmin && (
                    <button
                      type="button"
                      onClick={() => setShowRotatePasscode((prev) => !prev)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-teal-800 bg-teal-50 hover:bg-teal-100 rounded-lg cursor-pointer"
                    >
                      <KeyRound className="w-3.5 h-3.5" />
                      <span>Сменить командный пароль</span>
                    </button>
                  )}
                  {!hasCloudEditorAccess && (
                    <button
                      type="button"
                      onClick={() => void signInAnonymouslyEditor()}
                      className="px-3 py-1.5 text-xs font-semibold text-teal-800 bg-teal-50 hover:bg-teal-100 rounded-lg transition-colors cursor-pointer"
                    >
                      Повторить вход в облако
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => void handleSignOut()}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 bg-slate-100 rounded-lg cursor-pointer"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>{t.admin.googleSignOut}</span>
                  </button>
                </div>
              </div>

              {isAdmin && showRotatePasscode && (
                <form
                  onSubmit={handleRotateTeamPasscode}
                  className="bg-white border border-teal-200 rounded-xl p-4 flex flex-wrap items-center gap-3"
                >
                  <label className="text-xs font-semibold text-slate-800">
                    Новый командный пароль (для всех сотрудников):
                  </label>
                  <input
                    type="password"
                    value={newTeamPasscode}
                    onChange={(e) => setNewTeamPasscode(e.target.value)}
                    minLength={6}
                    required
                    placeholder="Минимум 6 символов"
                    className="flex-1 min-w-[200px] px-3 py-1.5 text-xs border border-slate-300 rounded-lg"
                  />
                  <button
                    type="submit"
                    className="px-3.5 py-1.5 text-xs font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-lg cursor-pointer"
                  >
                    Сохранить
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowRotatePasscode(false)}
                    className="px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-100 rounded-lg cursor-pointer"
                  >
                    Отмена
                  </button>
                </form>
              )}

              {statusBanner && (
                <div className="p-3.5 rounded-xl bg-teal-50 border border-teal-200 text-xs font-medium text-teal-900 flex items-center justify-between gap-4">
                  <span>{statusBanner}</span>
                  <button
                    type="button"
                    onClick={() => setStatusBanner(null)}
                    className="text-teal-700 hover:text-teal-950 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              )}

              {/* Compact Bilingual Staff Cheat-Sheet (RU / TJ) */}
              <div className="bg-white border border-teal-200/80 rounded-xl overflow-hidden">
                <button
                  type="button"
                  onClick={() => setGuideOpen((prev) => !prev)}
                  className="w-full px-4 py-3 flex items-center justify-between gap-3 bg-teal-50/70 hover:bg-teal-50 transition-colors text-left cursor-pointer"
                >
                  <div className="flex items-center gap-2 text-xs font-bold text-teal-950">
                    <BookOpen className="w-4 h-4 text-teal-700 shrink-0" />
                    <span>
                      Памятка для сотрудников за 3 шага · Дастури кӯтоҳи корбар (RU / TJ)
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-teal-800 shrink-0">
                    <span>{guideOpen ? 'Свернуть / Пинҳон' : 'Открыть / Кушодан'}</span>
                    {guideOpen ? (
                      <ChevronUp className="w-4 h-4" />
                    ) : (
                      <ChevronDown className="w-4 h-4" />
                    )}
                  </span>
                </button>

                {guideOpen && (
                  <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed text-slate-700 border-t border-teal-100">
                    <div className="space-y-2">
                      <div className="font-bold text-slate-900">По-русски (3 шага):</div>
                      <ol className="space-y-1.5 list-decimal list-inside">
                        <li>
                          <strong>Создайте новость:</strong> нажмите оранжевую кнопку{' '}
                          <span className="font-semibold text-amber-700">«+ Добавить новость»</span>,
                          выберите рубрику и дату.
                        </li>
                        <li>
                          <strong>Загрузите фото:</strong> нажмите{' '}
                          <span className="font-semibold text-teal-800">
                            «Загрузить фото с телефона / ПК»
                          </span>{' '}
                          — снимок сожмётся автоматически, даже при слабом интернете.
                        </li>
                        <li>
                          <strong>Заполните 3 языка:</strong> введите текст на русском, затем нажмите{' '}
                          <span className="font-semibold text-teal-800">
                            «Заполнить пустые поля TJ / EN»
                          </span>{' '}
                          или переключите вкладки «Тоҷикӣ» и «English» для перевода и нажмите{' '}
                          <span className="font-semibold text-teal-800">«Опубликовать новость»</span>.
                        </li>
                      </ol>
                    </div>

                    <div className="space-y-2 md:border-l md:border-slate-200 md:pl-4">
                      <div className="font-bold text-slate-900">Бо забони тоҷикӣ (3 қадам):</div>
                      <ol className="space-y-1.5 list-decimal list-inside">
                        <li>
                          <strong>Хабар созед:</strong> тугмаи норинҷии{' '}
                          <span className="font-semibold text-amber-700">«+ Иловаи хабар»</span>-ро
                          пахш карда, бахш ва санаро интихоб намоед.
                        </li>
                        <li>
                          <strong>Акс гузоред:</strong> тугмаи{' '}
                          <span className="font-semibold text-teal-800">
                            «Загрузить фото с телефона / ПК»
                          </span>
                          -ро пахш кунед — акс аз телефон худкор фишурда (камҳаҷм) мешавад.
                        </li>
                        <li>
                          <strong>Ба 3 забон пур кунед:</strong> матнро нависед, тугмаи пуркунии худкорро
                          пахш кунед ё варақаҳои{' '}
                          <span className="font-semibold text-teal-800">«Тоҷикӣ» / «English»</span>
                          -ро таҳрир карда,{' '}
                          <span className="font-semibold text-teal-800">«Нашри хабар»</span>-ро пахш
                          намоед.
                        </li>
                      </ol>
                    </div>
                  </div>
                )}
              </div>

              {/* Two-Level Role Switcher (Editor vs Administrator) */}
              <div className="bg-white border border-slate-200 rounded-2xl p-3 sm:p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 text-xs">
                  <div className="w-8 h-8 rounded-lg bg-teal-50 text-teal-800 flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="font-bold text-slate-900">
                      {workspaceRole === 'admin'
                        ? t.admin.roleAdminLabel
                        : t.admin.roleEditorLabel}
                    </div>
                    <div className="text-slate-500">
                      {workspaceRole === 'admin'
                        ? t.admin.roleAdminDesc
                        : t.admin.roleEditorDesc}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 p-1 bg-slate-100 rounded-xl gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => setWorkspaceRole('editor')}
                    className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                      workspaceRole === 'editor'
                        ? 'bg-white text-teal-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {t.admin.roleEditorLabel}
                  </button>
                  <button
                    type="button"
                    onClick={() => setWorkspaceRole('admin')}
                    className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                      workspaceRole === 'admin'
                        ? 'bg-teal-800 text-white shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {t.admin.roleAdminLabel}
                  </button>
                </div>
              </div>

              {/* Sub-navigation + Actions */}
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 rounded-xl">
                  <button
                    type="button"
                    onClick={() => setActiveTab('news')}
                    className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                      activeTab === 'news' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                    }`}
                  >
                    {t.admin.tabNews} ({newsList.length})
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('feedback')}
                    className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                      activeTab === 'feedback'
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600'
                    }`}
                  >
                    {t.admin.tabFeedback} ({feedbackList.length})
                  </button>

                  {workspaceRole === 'admin' && (
                    <>
                      <button
                        type="button"
                        onClick={() => setActiveTab('metrics')}
                        className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                          activeTab === 'metrics'
                            ? 'bg-white text-slate-900 shadow-xs'
                            : 'text-slate-600'
                        }`}
                      >
                        {t.admin.tabMetrics}
                      </button>
                      <button
                        type="button"
                        onClick={() => setActiveTab('certificates')}
                        className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                          activeTab === 'certificates'
                            ? 'bg-white text-slate-900 shadow-xs'
                            : 'text-slate-600'
                        }`}
                      >
                        {t.admin.tabCertificates} ({certificatesList.length})
                      </button>
                      <button
                        type="button"
                        onClick={() => setActiveTab('team')}
                        className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                          activeTab === 'team' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                        }`}
                      >
                        {t.admin.tabTeam} ({teamList.length})
                      </button>
                      <button
                        type="button"
                        onClick={() => setActiveTab('partners')}
                        className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                          activeTab === 'partners'
                            ? 'bg-white text-slate-900 shadow-xs'
                            : 'text-slate-600'
                        }`}
                      >
                        {t.admin.tabPartners} ({partnersList.length})
                      </button>
                      <button
                        type="button"
                        onClick={() => setActiveTab('settings')}
                        className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                          activeTab === 'settings'
                            ? 'bg-white text-slate-900 shadow-xs'
                            : 'text-slate-600'
                        }`}
                      >
                        {t.admin.tabSettings}
                      </button>
                    </>
                  )}
                </div>

                {activeTab === 'news' && (
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={openNewForm}
                      className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-amber-600 hover:bg-amber-700 rounded-lg transition-colors cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                      <span>{t.admin.addNewsBtn}</span>
                    </button>

                    {hasCloudEditorAccess && (
                      <button
                        type="button"
                        onClick={() => void handleSeedCloud()}
                        className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-teal-800 bg-white border border-teal-200 hover:bg-teal-50 rounded-lg cursor-pointer"
                      >
                        <Cloud className="w-3.5 h-3.5" />
                        <span>{t.admin.seedCloudBtn}</span>
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={handleExportJson}
                      className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>{t.admin.exportJson}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => jsonImportRef.current?.click()}
                      className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg cursor-pointer"
                    >
                      <Upload className="w-3.5 h-3.5" />
                      <span>{t.admin.importJson}</span>
                    </button>
                    <input
                      ref={jsonImportRef}
                      type="file"
                      accept="application/json"
                      onChange={handleImportJson}
                      className="hidden"
                    />
                  </div>
                )}

                {workspaceRole === 'admin' && activeTab === 'team' && (
                  <button
                    type="button"
                    onClick={openNewTeamForm}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-amber-600 hover:bg-amber-700 rounded-lg transition-colors cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    <span>+ Добавить сотрудника</span>
                  </button>
                )}

                {workspaceRole === 'admin' && activeTab === 'partners' && (
                  <button
                    type="button"
                    onClick={openNewPartnerForm}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-amber-600 hover:bg-amber-700 rounded-lg transition-colors cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    <span>+ Добавить партнёра</span>
                  </button>
                )}

                {workspaceRole === 'admin' && activeTab === 'certificates' && (
                  <button
                    type="button"
                    onClick={openNewCertForm}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-amber-600 hover:bg-amber-700 rounded-lg transition-colors cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    <span>+ Добавить сертификат</span>
                  </button>
                )}
              </div>

              {/* News Editor Form */}
              {activeTab === 'news' && showForm && (
                <form
                  onSubmit={handleSaveNews}
                  className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-5 shadow-xs"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200">
                    <h3 className="text-base font-bold text-slate-900">
                      {editingId ? t.admin.editNewsTitle : t.admin.newNewsTitle}
                    </h3>
                    <button
                      type="button"
                      onClick={handleCopyRuToEmpty}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-teal-800 bg-teal-50 hover:bg-teal-100 rounded-lg transition-colors cursor-pointer"
                    >
                      <Globe className="w-3.5 h-3.5" />
                      <span>{t.admin.copyRuBtn}</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Рубрика / Категория
                      </label>
                      <select
                        value={form.category}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, category: e.target.value as NewsCategory }))
                        }
                        className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white"
                      >
                        {Object.entries(t.news.categories).map(([key, label]) => (
                          <option key={key} value={key}>
                            {label}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Дата публикации
                      </label>
                      <input
                        type="date"
                        value={form.date}
                        onChange={(e) => setForm((prev) => ({ ...prev, date: e.target.value }))}
                        required
                        className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                      />
                    </div>

                    <div className="flex items-end pb-1">
                      <label className="inline-flex items-center gap-2 text-sm font-medium text-slate-700 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={form.published}
                          onChange={(e) =>
                            setForm((prev) => ({ ...prev, published: e.target.checked }))
                          }
                          className="w-4 h-4 accent-teal-700"
                        />
                        <span>Опубликовать на сайте</span>
                      </label>
                    </div>
                  </div>

                  {/* Photo upload + preview */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-center p-4 bg-slate-50 rounded-xl border border-slate-200">
                    <div className="h-28 w-full rounded-lg overflow-hidden bg-slate-200">
                      <ResilientImage
                        src={form.imageUrl}
                        alt="Preview"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="sm:col-span-2 space-y-2.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => fileInputRef.current?.click()}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-lg cursor-pointer"
                        >
                          <ImageIcon className="w-3.5 h-3.5" />
                          <span>Загрузить фото с телефона / ПК</span>
                        </button>
                        <input
                          ref={fileInputRef}
                          type="file"
                          accept="image/*"
                          onChange={handleImageUpload}
                          className="hidden"
                        />
                      </div>
                      <input
                        type="text"
                        value={form.imageUrl}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, imageUrl: e.target.value }))
                        }
                        placeholder="Или вставьте прямую ссылку URL на изображение..."
                        className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-lg"
                      />
                    </div>
                  </div>

                  {/* Language tabs for Title / Excerpt / Content */}
                  <div className="space-y-4">
                    <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg w-fit">
                      {(['ru', 'tj', 'en'] as Language[]).map((code) => (
                        <button
                          key={code}
                          type="button"
                          onClick={() => setFormLangTab(code)}
                          className={`px-3 py-1 text-xs font-semibold rounded-md cursor-pointer ${
                            formLangTab === code
                              ? 'bg-white text-teal-800 shadow-xs'
                              : 'text-slate-600'
                          }`}
                        >
                          {code === 'ru' ? 'Русский' : code === 'tj' ? 'Тоҷикӣ' : 'English'}
                        </button>
                      ))}
                    </div>

                    {formLangTab === 'ru' && (
                      <div className="space-y-3">
                        <input
                          type="text"
                          required
                          value={form.titleRu}
                          onChange={(e) => setForm((p) => ({ ...p, titleRu: e.target.value }))}
                          placeholder="Заголовок новости (RU) *"
                          maxLength={200}
                          className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-xl"
                        />
                        <textarea
                          rows={2}
                          required
                          value={form.excerptRu}
                          onChange={(e) => setForm((p) => ({ ...p, excerptRu: e.target.value }))}
                          placeholder="Краткий анонс (RU) *"
                          maxLength={600}
                          className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-xl"
                        />
                        <textarea
                          rows={5}
                          required
                          value={form.contentRu}
                          onChange={(e) => setForm((p) => ({ ...p, contentRu: e.target.value }))}
                          placeholder="Полный текст новости (RU) *"
                          maxLength={12000}
                          className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-xl"
                        />
                      </div>
                    )}

                    {formLangTab === 'tj' && (
                      <div className="space-y-3">
                        <input
                          type="text"
                          value={form.titleTj}
                          onChange={(e) => setForm((p) => ({ ...p, titleTj: e.target.value }))}
                          placeholder="Сарлавҳаи хабар (TJ) — агар холӣ монад, худкор пур мешавад"
                          maxLength={200}
                          className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-xl"
                        />
                        <textarea
                          rows={2}
                          value={form.excerptTj}
                          onChange={(e) => setForm((p) => ({ ...p, excerptTj: e.target.value }))}
                          placeholder="Матни мухтасар (TJ)"
                          maxLength={600}
                          className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-xl"
                        />
                        <textarea
                          rows={5}
                          value={form.contentTj}
                          onChange={(e) => setForm((p) => ({ ...p, contentTj: e.target.value }))}
                          placeholder="Матни пурраи хабар (TJ)"
                          maxLength={12000}
                          className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-xl"
                        />
                      </div>
                    )}

                    {formLangTab === 'en' && (
                      <div className="space-y-3">
                        <input
                          type="text"
                          value={form.titleEn}
                          onChange={(e) => setForm((p) => ({ ...p, titleEn: e.target.value }))}
                          placeholder="Headline (EN)"
                          maxLength={200}
                          className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-xl"
                        />
                        <textarea
                          rows={2}
                          value={form.excerptEn}
                          onChange={(e) => setForm((p) => ({ ...p, excerptEn: e.target.value }))}
                          placeholder="Short summary (EN)"
                          maxLength={600}
                          className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-xl"
                        />
                        <textarea
                          rows={5}
                          value={form.contentEn}
                          onChange={(e) => setForm((p) => ({ ...p, contentEn: e.target.value }))}
                          placeholder="Full article body (EN)"
                          maxLength={12000}
                          className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-xl"
                        />
                      </div>
                    )}
                  </div>

                  <div className="flex items-center justify-end gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => {
                        setShowForm(false);
                        setEditingId(null);
                      }}
                      className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-lg cursor-pointer"
                    >
                      {t.admin.cancelBtn}
                    </button>
                    <button
                      type="submit"
                      disabled={saving}
                      className="px-5 py-2.5 text-xs font-semibold text-white bg-teal-700 hover:bg-teal-800 disabled:opacity-50 rounded-lg cursor-pointer"
                    >
                      {t.admin.saveBtn}
                    </button>
                  </div>
                </form>
              )}

              {/* News List */}
              {activeTab === 'news' && (
                <div className="space-y-3">
                  {newsList.map((item) => (
                    <div
                      key={item.id}
                      className="bg-white border border-slate-200 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <div className="flex items-center gap-4 min-w-0">
                        <div className="w-16 h-16 rounded-lg overflow-hidden bg-slate-100 shrink-0">
                          <ResilientImage
                            src={item.imageUrl}
                            alt={getLocalizedTitle(item)}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="min-w-0">
                          <div className="text-xs text-slate-500 flex items-center gap-2 mb-1">
                            <span className="font-semibold text-teal-800">
                              {t.news.categories[item.category]}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span className="font-mono tabular-nums">{item.date}</span>
                            {!item.published && (
                              <>
                                <span aria-hidden="true">·</span>
                                <span className="text-amber-700 font-semibold">Черновик</span>
                              </>
                            )}
                          </div>
                          <h4 className="text-sm font-bold text-slate-900 truncate">
                            {getLocalizedTitle(item)}
                          </h4>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => openEditForm(item)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg cursor-pointer"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                          <span>Редактировать</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => void handleDeleteNews(item.id)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-rose-700 bg-rose-50 hover:bg-rose-100 rounded-lg cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Удалить</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Team & Leadership Form & List */}
              {activeTab === 'team' && (
                <div className="space-y-5">
                  {showTeamForm && (
                    <form
                      onSubmit={handleSaveTeamMember}
                      className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-5 shadow-xs"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200">
                        <h3 className="text-base font-bold text-slate-900">
                          {editingTeamId ? 'Редактировать сотрудника' : 'Добавить сотрудника в команду'}
                        </h3>
                        <button
                          type="button"
                          onClick={handleCopyTeamRuToEmpty}
                          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-teal-800 bg-teal-50 hover:bg-teal-100 rounded-lg transition-colors cursor-pointer"
                        >
                          <Globe className="w-3.5 h-3.5" />
                          <span>{t.admin.copyRuBtn}</span>
                        </button>
                      </div>

                      {/* Photo Upload + Avatar Preview */}
                      <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center p-4 bg-slate-50 rounded-xl border border-slate-200">
                        <div className="sm:col-span-3 flex flex-col items-center justify-center bg-white border border-slate-200 rounded-xl p-4 gap-2">
                          <TeamAvatar
                            photoUrl={teamForm.photoUrl}
                            name={teamForm.nameRu || 'Сотрудник'}
                            initials={teamForm.initials || 'ЧҲ'}
                            size="lg"
                          />
                          <span className="text-[11px] font-mono text-slate-500">Превью фото</span>
                        </div>

                        <div className="sm:col-span-9 space-y-3">
                          <div className="flex flex-wrap items-center gap-2">
                            <button
                              type="button"
                              onClick={() => teamPhotoInputRef.current?.click()}
                              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-lg cursor-pointer"
                            >
                              <ImageIcon className="w-3.5 h-3.5" />
                              <span>Загрузить фото с телефона / ПК (автосжатие)</span>
                            </button>
                            {teamForm.photoUrl && (
                              <button
                                type="button"
                                onClick={() => setTeamForm((p) => ({ ...p, photoUrl: '' }))}
                                className="px-3 py-2 text-xs font-medium text-rose-700 bg-rose-50 hover:bg-rose-100 rounded-lg cursor-pointer"
                              >
                                Удалить фото
                              </button>
                            )}
                            <input
                              ref={teamPhotoInputRef}
                              type="file"
                              accept="image/*"
                              onChange={handleTeamPhotoUpload}
                              className="hidden"
                            />
                          </div>

                          <input
                            type="text"
                            value={teamForm.photoUrl}
                            onChange={(e) =>
                              setTeamForm((p) => ({ ...p, photoUrl: e.target.value }))
                            }
                            placeholder="Или вставьте ссылку на фото (если пусто — отображаются инициалы на градиенте)"
                            className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-lg"
                          />
                        </div>
                      </div>

                      {/* Department, Sort Order, Contacts */}
                      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                        <div className="sm:col-span-2">
                          <label className="block text-xs font-semibold text-slate-700 mb-1">
                            Отдел / Направление *
                          </label>
                          <select
                            value={teamForm.department}
                            onChange={(e) =>
                              setTeamForm((p) => ({
                                ...p,
                                department: e.target.value as TeamDepartment,
                              }))
                            }
                            className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white"
                          >
                            {TEAM_DEPARTMENT_OPTIONS.map((opt) => (
                              <option key={opt.value} value={opt.value}>
                                {opt.label}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label className="block text-xs font-semibold text-slate-700 mb-1">
                            Порядок (1 = сверху) *
                          </label>
                          <input
                            type="number"
                            min={1}
                            max={999}
                            required
                            value={teamForm.sortOrder}
                            onChange={(e) =>
                              setTeamForm((p) => ({
                                ...p,
                                sortOrder: Number(e.target.value) || 1,
                              }))
                            }
                            className="w-full px-3 py-2 text-sm font-mono tabular-nums border border-slate-300 rounded-lg"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-semibold text-slate-700 mb-1">
                            Инициалы (напр. БР)
                          </label>
                          <input
                            type="text"
                            maxLength={6}
                            value={teamForm.initials}
                            onChange={(e) =>
                              setTeamForm((p) => ({
                                ...p,
                                initials: e.target.value.toUpperCase(),
                              }))
                            }
                            placeholder="Авто"
                            className="w-full px-3 py-2 text-sm font-mono uppercase border border-slate-300 rounded-lg"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-semibold text-slate-700 mb-1">
                            Рабочий Email (опционально)
                          </label>
                          <input
                            type="email"
                            maxLength={160}
                            value={teamForm.contactEmail}
                            onChange={(e) =>
                              setTeamForm((p) => ({ ...p, contactEmail: e.target.value }))
                            }
                            placeholder="name@chashmaihayot.tj"
                            className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-slate-700 mb-1">
                            Рабочий телефон (опционально)
                          </label>
                          <input
                            type="tel"
                            maxLength={40}
                            value={teamForm.contactPhone}
                            onChange={(e) =>
                              setTeamForm((p) => ({ ...p, contactPhone: e.target.value }))
                            }
                            placeholder="+992 92 ..."
                            className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                          />
                        </div>
                      </div>

                      {/* Language Tabs for Name, Role, Bio, Quote */}
                      <div className="space-y-4">
                        <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg w-fit">
                          {(['ru', 'tj', 'en'] as Language[]).map((code) => (
                            <button
                              key={code}
                              type="button"
                              onClick={() => setTeamLangTab(code)}
                              className={`px-3 py-1 text-xs font-semibold rounded-md cursor-pointer ${
                                teamLangTab === code
                                  ? 'bg-white text-teal-800 shadow-xs'
                                  : 'text-slate-600'
                              }`}
                            >
                              {code === 'ru' ? 'Русский' : code === 'tj' ? 'Тоҷикӣ' : 'English'}
                            </button>
                          ))}
                        </div>

                        {teamLangTab === 'ru' && (
                          <div className="space-y-3">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                              <input
                                type="text"
                                required
                                minLength={2}
                                maxLength={160}
                                value={teamForm.nameRu}
                                onChange={(e) =>
                                  setTeamForm((p) => ({ ...p, nameRu: e.target.value }))
                                }
                                placeholder="ФИО сотрудника (RU) *"
                                className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-xl"
                              />
                              <input
                                type="text"
                                required
                                minLength={2}
                                maxLength={160}
                                value={teamForm.roleRu}
                                onChange={(e) =>
                                  setTeamForm((p) => ({ ...p, roleRu: e.target.value }))
                                }
                                placeholder="Должность (RU) *"
                                className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-xl"
                              />
                            </div>
                            <textarea
                              rows={3}
                              required
                              minLength={10}
                              maxLength={3000}
                              value={teamForm.bioRu}
                              onChange={(e) =>
                                setTeamForm((p) => ({ ...p, bioRu: e.target.value }))
                              }
                              placeholder="Краткая биография и зона ответственности (RU) *"
                              className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-xl"
                            />
                            <input
                              type="text"
                              maxLength={600}
                              value={teamForm.quoteRu}
                              onChange={(e) =>
                                setTeamForm((p) => ({ ...p, quoteRu: e.target.value }))
                              }
                              placeholder="Цитата о миссии НПО (RU, опционально)"
                              className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-xl"
                            />
                          </div>
                        )}

                        {teamLangTab === 'tj' && (
                          <div className="space-y-3">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                              <input
                                type="text"
                                maxLength={160}
                                value={teamForm.nameTj}
                                onChange={(e) =>
                                  setTeamForm((p) => ({ ...p, nameTj: e.target.value }))
                                }
                                placeholder="Ному насаб (TJ)"
                                className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-xl"
                              />
                              <input
                                type="text"
                                maxLength={160}
                                value={teamForm.roleTj}
                                onChange={(e) =>
                                  setTeamForm((p) => ({ ...p, roleTj: e.target.value }))
                                }
                                placeholder="Вазифа (TJ)"
                                className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-xl"
                              />
                            </div>
                            <textarea
                              rows={3}
                              maxLength={3000}
                              value={teamForm.bioTj}
                              onChange={(e) =>
                                setTeamForm((p) => ({ ...p, bioTj: e.target.value }))
                              }
                              placeholder="Маълумоти мухтасар ва самти масъулият (TJ)"
                              className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-xl"
                            />
                            <input
                              type="text"
                              maxLength={600}
                              value={teamForm.quoteTj}
                              onChange={(e) =>
                                setTeamForm((p) => ({ ...p, quoteTj: e.target.value }))
                              }
                              placeholder="Иқтибос дар бораи рисолати ТҶ (TJ)"
                              className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-xl"
                            />
                          </div>
                        )}

                        {teamLangTab === 'en' && (
                          <div className="space-y-3">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                              <input
                                type="text"
                                maxLength={160}
                                value={teamForm.nameEn}
                                onChange={(e) =>
                                  setTeamForm((p) => ({ ...p, nameEn: e.target.value }))
                                }
                                placeholder="Full Name (EN)"
                                className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-xl"
                              />
                              <input
                                type="text"
                                maxLength={160}
                                value={teamForm.roleEn}
                                onChange={(e) =>
                                  setTeamForm((p) => ({ ...p, roleEn: e.target.value }))
                                }
                                placeholder="Title / Position (EN)"
                                className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-xl"
                              />
                            </div>
                            <textarea
                              rows={3}
                              maxLength={3000}
                              value={teamForm.bioEn}
                              onChange={(e) =>
                                setTeamForm((p) => ({ ...p, bioEn: e.target.value }))
                              }
                              placeholder="Short biography and responsibilities (EN)"
                              className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-xl"
                            />
                            <input
                              type="text"
                              maxLength={600}
                              value={teamForm.quoteEn}
                              onChange={(e) =>
                                setTeamForm((p) => ({ ...p, quoteEn: e.target.value }))
                              }
                              placeholder="Mission quote (EN, optional)"
                              className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-xl"
                            />
                          </div>
                        )}
                      </div>

                      <div className="flex items-center justify-end gap-3 pt-2">
                        <button
                          type="button"
                          onClick={() => {
                            setShowTeamForm(false);
                            setEditingTeamId(null);
                          }}
                          className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-lg cursor-pointer"
                        >
                          {t.admin.cancelBtn}
                        </button>
                        <button
                          type="submit"
                          disabled={teamSaving}
                          className="px-5 py-2.5 text-xs font-semibold text-white bg-teal-700 hover:bg-teal-800 disabled:opacity-50 rounded-lg cursor-pointer"
                        >
                          {teamSaving ? 'Сохранение...' : 'Сохранить сотрудника'}
                        </button>
                      </div>
                    </form>
                  )}

                  <div className="space-y-3">
                    {teamList.map((member) => (
                      <div
                        key={member.id}
                        className="bg-white border border-slate-200 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                      >
                        <div className="flex items-center gap-4 min-w-0">
                          <TeamAvatar
                            photoUrl={member.photoUrl}
                            name={getLocalizedTeamName(member)}
                            initials={member.initials}
                            size="sm"
                          />
                          <div className="min-w-0 space-y-0.5">
                            <div className="text-xs text-slate-500 flex flex-wrap items-center gap-2">
                              <span className="font-mono font-bold text-teal-800 tabular-nums">
                                #{member.sortOrder}
                              </span>
                              <span aria-hidden="true">·</span>
                              <span className="font-semibold text-teal-800">
                                {TEAM_DEPARTMENT_LABELS[lang][member.department]}
                              </span>
                            </div>
                            <h4 className="text-sm font-bold text-slate-900 truncate">
                              {getLocalizedTeamName(member)}
                            </h4>
                            <p className="text-xs text-slate-600 truncate">
                              {getLocalizedTeamRole(member)}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={() => openEditTeamForm(member)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg cursor-pointer"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                            <span>Редактировать</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => void handleDeleteTeamMember(member.id)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-rose-700 bg-rose-50 hover:bg-rose-100 rounded-lg cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>Удалить</span>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Partners Form & List */}
              {activeTab === 'partners' && (
                <div className="space-y-5">
                  {showPartnerForm && (
                    <form
                      onSubmit={handleSavePartner}
                      className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-5 shadow-xs"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200">
                        <h3 className="text-base font-bold text-slate-900">
                          {editingPartnerId ? 'Редактировать партнёра' : 'Добавить партнёра / донора'}
                        </h3>
                        <button
                          type="button"
                          onClick={() => {
                            setShowPartnerForm(false);
                            setEditingPartnerId(null);
                          }}
                          className="text-xs font-semibold text-slate-500 hover:text-slate-900 cursor-pointer"
                        >
                          Закрыть
                        </button>
                      </div>

                      {/* Logo Preview & Upload */}
                      <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center p-4 bg-slate-50 rounded-xl border border-slate-200">
                        <div className="sm:col-span-3 flex flex-col items-center justify-center bg-white border border-slate-200 rounded-xl p-4 gap-2">
                          <PartnerLogo
                            emblemKey={partnerForm.emblemKey}
                            logoUrl={partnerForm.logoUrl}
                            shortCode={partnerForm.shortCode || 'LOGO'}
                            name={partnerForm.nameRu || 'Партнёр'}
                            active
                          />
                          <span className="text-[11px] font-mono text-slate-500">Превью логотипа</span>
                        </div>

                        <div className="sm:col-span-9 space-y-3">
                          <div className="flex flex-wrap items-center gap-2">
                            <button
                              type="button"
                              onClick={() => partnerLogoInputRef.current?.click()}
                              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-lg cursor-pointer"
                            >
                              <ImageIcon className="w-3.5 h-3.5" />
                              <span>Загрузить логотип (PNG / SVG / JPG)</span>
                            </button>
                            {partnerForm.logoUrl && (
                              <button
                                type="button"
                                onClick={() => setPartnerForm((p) => ({ ...p, logoUrl: '' }))}
                                className="px-3 py-2 text-xs font-medium text-rose-700 bg-rose-50 hover:bg-rose-100 rounded-lg cursor-pointer"
                              >
                                Убрать файл
                              </button>
                            )}
                            <input
                              ref={partnerLogoInputRef}
                              type="file"
                              accept="image/png,image/jpeg,image/webp,image/svg+xml"
                              onChange={handlePartnerLogoUpload}
                              className="hidden"
                            />
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <div>
                              <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                                Векторная эмблема (если файл не загружен)
                              </label>
                              <select
                                value={partnerForm.emblemKey}
                                onChange={(e) =>
                                  setPartnerForm((p) => ({
                                    ...p,
                                    emblemKey: e.target.value as PartnerEmblemKey,
                                  }))
                                }
                                className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-lg"
                              >
                                {PARTNER_EMBLEM_OPTIONS.map((opt) => (
                                  <option key={opt.value} value={opt.value}>
                                    {opt.label}
                                  </option>
                                ))}
                              </select>
                            </div>
                            <div>
                              <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                                Или прямая ссылка (URL) на логотип
                              </label>
                              <input
                                type="text"
                                value={partnerForm.logoUrl}
                                onChange={(e) =>
                                  setPartnerForm((p) => ({ ...p, logoUrl: e.target.value }))
                                }
                                placeholder="https://.../logo.svg"
                                className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-lg"
                              />
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div>
                          <label className="block text-xs font-semibold text-slate-700 mb-1">
                            Название (RU) *
                          </label>
                          <input
                            type="text"
                            required
                            minLength={2}
                            maxLength={180}
                            value={partnerForm.nameRu}
                            onChange={(e) =>
                              setPartnerForm((p) => ({ ...p, nameRu: e.target.value }))
                            }
                            placeholder="Например: ЮНИСЕФ Таджикистан"
                            className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-slate-700 mb-1">
                            Название (TJ)
                          </label>
                          <input
                            type="text"
                            maxLength={180}
                            value={partnerForm.nameTj}
                            onChange={(e) =>
                              setPartnerForm((p) => ({ ...p, nameTj: e.target.value }))
                            }
                            placeholder="Худкор аз RU пур мешавад"
                            className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-slate-700 mb-1">
                            Название (EN)
                          </label>
                          <input
                            type="text"
                            maxLength={180}
                            value={partnerForm.nameEn}
                            onChange={(e) =>
                              setPartnerForm((p) => ({ ...p, nameEn: e.target.value }))
                            }
                            placeholder="Auto-filled from RU if empty"
                            className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div>
                          <label className="block text-xs font-semibold text-slate-700 mb-1">
                            Короткий код / Аббревиатура *
                          </label>
                          <input
                            type="text"
                            required
                            maxLength={24}
                            value={partnerForm.shortCode}
                            onChange={(e) =>
                              setPartnerForm((p) => ({ ...p, shortCode: e.target.value }))
                            }
                            placeholder="UNICEF / USAID / EU"
                            className="w-full px-3 py-2 text-sm font-mono uppercase border border-slate-300 rounded-lg"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-semibold text-slate-700 mb-1">
                            Категория партнёра
                          </label>
                          <select
                            value={partnerForm.category}
                            onChange={(e) =>
                              setPartnerForm((p) => ({
                                ...p,
                                category: e.target.value as PartnerItem['category'],
                              }))
                            }
                            className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white"
                          >
                            {PARTNER_CATEGORY_OPTIONS.map((opt) => (
                              <option key={opt.value} value={opt.value}>
                                {opt.label}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label className="block text-xs font-semibold text-slate-700 mb-1">
                            Официальный сайт (ссылка)
                          </label>
                          <input
                            type="text"
                            maxLength={300}
                            value={partnerForm.websiteUrl}
                            onChange={(e) =>
                              setPartnerForm((p) => ({ ...p, websiteUrl: e.target.value }))
                            }
                            placeholder="https://www.unicef.org"
                            className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                          />
                        </div>
                      </div>

                      <div className="flex items-center justify-end gap-3 pt-2">
                        <button
                          type="button"
                          onClick={() => {
                            setShowPartnerForm(false);
                            setEditingPartnerId(null);
                          }}
                          className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-lg cursor-pointer"
                        >
                          {t.admin.cancelBtn}
                        </button>
                        <button
                          type="submit"
                          disabled={partnerSaving}
                          className="px-5 py-2.5 text-xs font-semibold text-white bg-teal-700 hover:bg-teal-800 disabled:opacity-50 rounded-lg cursor-pointer"
                        >
                          {partnerSaving ? 'Сохранение...' : 'Сохранить партнёра'}
                        </button>
                      </div>
                    </form>
                  )}

                  <div className="space-y-3">
                    {partnersList.map((partner) => (
                      <div
                        key={partner.id}
                        className="bg-white border border-slate-200 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                      >
                        <div className="flex items-center gap-4 min-w-0">
                          <div className="bg-slate-50 border border-slate-200 rounded-xl p-2 shrink-0">
                            <PartnerLogo
                              emblemKey={partner.emblemKey}
                              logoUrl={partner.logoUrl}
                              shortCode={partner.shortCode}
                              name={getLocalizedPartnerName(partner)}
                              active
                            />
                          </div>
                          <div className="min-w-0 space-y-0.5">
                            <div className="text-xs font-mono font-semibold text-teal-800 flex flex-wrap items-center gap-2">
                              <span>{partner.shortCode}</span>
                              {partner.websiteUrl && (
                                <a
                                  href={partner.websiteUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 text-slate-500 hover:text-teal-800 font-sans font-normal underline"
                                >
                                  <span>{partner.websiteUrl.replace(/^https?:\/\//, '')}</span>
                                  <ExternalLink className="w-3 h-3" />
                                </a>
                              )}
                            </div>
                            <h4 className="text-sm font-bold text-slate-900 truncate">
                              {getLocalizedPartnerName(partner)}
                            </h4>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={() => openEditPartnerForm(partner)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg cursor-pointer"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                            <span>Редактировать</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => void handleDeletePartner(partner.id)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-rose-700 bg-rose-50 hover:bg-rose-100 rounded-lg cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>Удалить</span>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Metrics & Interactive Charts Tab (Level 2 Admin) */}
              {workspaceRole === 'admin' && activeTab === 'metrics' && (
                <form onSubmit={(e) => void handleSaveSiteConfig(e)} className="space-y-6">
                  {/* Headline Beneficiaries KPI */}
                  <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-2">
                        <BarChart3 className="w-5 h-5 text-teal-800" />
                        <h3 className="text-base font-bold text-slate-900">
                          Ключевой счётчик бенефициаров и графики прозрачности
                        </h3>
                      </div>
                      <button
                        type="submit"
                        disabled={configSaving}
                        className="px-5 py-2 text-xs font-semibold text-white bg-teal-700 hover:bg-teal-800 disabled:opacity-50 rounded-lg cursor-pointer"
                      >
                        {configSaving ? 'Сохранение...' : 'Сохранить показатели и графики'}
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-end">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Отображаемое число бенефициаров на главной (например: 2 500+)
                        </label>
                        <input
                          type="text"
                          required
                          maxLength={40}
                          value={configDraft.beneficiariesCount}
                          onChange={(e) =>
                            setConfigDraft((prev) => ({
                              ...prev,
                              beneficiariesCount: e.target.value,
                            }))
                          }
                          className="w-full px-3 py-2 text-sm font-bold border border-slate-300 rounded-lg"
                        />
                      </div>
                      <div className="text-xs text-slate-500 leading-relaxed">
                        Рекомендуемый реалистичный диапазон организации: от 1 000 до 3 000 бенефициаров. Значение мгновенно обновляется в шапке и в разделе прозрачности.
                      </div>
                    </div>
                  </div>

                  {/* Yearly Reach Bar Chart CRUD */}
                  <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className="text-sm font-bold text-slate-900">
                        1. Динамика охвата по годам (Столбчатый график)
                      </h4>
                      {configDraft.yearlyReach.length < 12 && (
                        <button
                          type="button"
                          onClick={() =>
                            setConfigDraft((prev) => ({
                              ...prev,
                              yearlyReach: [
                                ...prev.yearlyReach,
                                {
                                  year: String(2021 + prev.yearlyReach.length),
                                  count: 2500,
                                },
                              ],
                            }))
                          }
                          className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-teal-800 bg-teal-50 hover:bg-teal-100 rounded-lg cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          <span>Добавить год</span>
                        </button>
                      )}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                      {configDraft.yearlyReach.map((pt, idx) => (
                        <div
                          key={`${idx}-${pt.year}`}
                          className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-end gap-2"
                        >
                          <div className="flex-1 min-w-0">
                            <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                              Год
                            </label>
                            <input
                              type="text"
                              maxLength={16}
                              value={pt.year}
                              onChange={(e) =>
                                setConfigDraft((prev) => ({
                                  ...prev,
                                  yearlyReach: prev.yearlyReach.map((row, i) =>
                                    i === idx ? { ...row, year: e.target.value } : row
                                  ),
                                }))
                              }
                              className="w-full px-2.5 py-1.5 text-xs border border-slate-300 rounded-lg bg-white"
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                              Человек
                            </label>
                            <input
                              type="number"
                              min={0}
                              max={100000}
                              value={pt.count}
                              onChange={(e) =>
                                setConfigDraft((prev) => ({
                                  ...prev,
                                  yearlyReach: prev.yearlyReach.map((row, i) =>
                                    i === idx ? { ...row, count: Number(e.target.value) || 0 } : row
                                  ),
                                }))
                              }
                              className="w-full px-2.5 py-1.5 text-xs border border-slate-300 rounded-lg bg-white"
                            />
                          </div>
                          {configDraft.yearlyReach.length > 1 && (
                            <button
                              type="button"
                              onClick={() =>
                                setConfigDraft((prev) => ({
                                  ...prev,
                                  yearlyReach: prev.yearlyReach.filter((_, i) => i !== idx),
                                }))
                              }
                              className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg cursor-pointer"
                              title="Удалить год"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Aid Categories Donut Chart CRUD */}
                  <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <h4 className="text-sm font-bold text-slate-900">
                          2. Направления помощи (Круговая диаграмма)
                        </h4>
                        <p className="text-xs text-slate-500">
                          Сумма процентов:{' '}
                          <span
                            className={`font-bold ${
                              aidPercentSum === 100 ? 'text-teal-700' : 'text-amber-700'
                            }`}
                          >
                            {aidPercentSum}%
                          </span>{' '}
                          (рекомендуется 100%)
                        </p>
                      </div>
                      {configDraft.aidCategories.length < 10 && (
                        <button
                          type="button"
                          onClick={() =>
                            setConfigDraft((prev) => ({
                              ...prev,
                              aidCategories: [
                                ...prev.aidCategories,
                                {
                                  id: `cat-${Date.now()}`,
                                  percent: 10,
                                  count: 250,
                                  color: CHART_COLOR_PRESETS[prev.aidCategories.length % CHART_COLOR_PRESETS.length],
                                  label: {
                                    ru: 'Новое направление',
                                    tj: 'Самти нав',
                                    en: 'New Program Direction',
                                  },
                                },
                              ],
                            }))
                          }
                          className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-teal-800 bg-teal-50 hover:bg-teal-100 rounded-lg cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          <span>Добавить сектор</span>
                        </button>
                      )}
                    </div>

                    <div className="space-y-3">
                      {configDraft.aidCategories.map((cat, idx) => (
                        <div
                          key={cat.id}
                          className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-3"
                        >
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                            <div>
                              <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                                Название (RU)
                              </label>
                              <input
                                type="text"
                                maxLength={160}
                                value={cat.label.ru}
                                onChange={(e) =>
                                  setConfigDraft((prev) => ({
                                    ...prev,
                                    aidCategories: prev.aidCategories.map((item, i) =>
                                      i === idx
                                        ? { ...item, label: { ...item.label, ru: e.target.value } }
                                        : item
                                    ),
                                  }))
                                }
                                className="w-full px-2.5 py-1.5 text-xs border border-slate-300 rounded-lg bg-white"
                              />
                            </div>
                            <div>
                              <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                                Ном (TJ)
                              </label>
                              <input
                                type="text"
                                maxLength={160}
                                value={cat.label.tj}
                                onChange={(e) =>
                                  setConfigDraft((prev) => ({
                                    ...prev,
                                    aidCategories: prev.aidCategories.map((item, i) =>
                                      i === idx
                                        ? { ...item, label: { ...item.label, tj: e.target.value } }
                                        : item
                                    ),
                                  }))
                                }
                                className="w-full px-2.5 py-1.5 text-xs border border-slate-300 rounded-lg bg-white"
                              />
                            </div>
                            <div>
                              <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                                Label (EN)
                              </label>
                              <input
                                type="text"
                                maxLength={160}
                                value={cat.label.en}
                                onChange={(e) =>
                                  setConfigDraft((prev) => ({
                                    ...prev,
                                    aidCategories: prev.aidCategories.map((item, i) =>
                                      i === idx
                                        ? { ...item, label: { ...item.label, en: e.target.value } }
                                        : item
                                    ),
                                  }))
                                }
                                className="w-full px-2.5 py-1.5 text-xs border border-slate-300 rounded-lg bg-white"
                              />
                            </div>
                          </div>

                          <div className="flex flex-wrap items-end gap-3">
                            <div className="w-28">
                              <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                                Доля (%)
                              </label>
                              <input
                                type="number"
                                min={0}
                                max={100}
                                value={cat.percent}
                                onChange={(e) =>
                                  setConfigDraft((prev) => ({
                                    ...prev,
                                    aidCategories: prev.aidCategories.map((item, i) =>
                                      i === idx
                                        ? { ...item, percent: Math.min(100, Math.max(0, Number(e.target.value) || 0)) }
                                        : item
                                    ),
                                  }))
                                }
                                className="w-full px-2.5 py-1.5 text-xs border border-slate-300 rounded-lg bg-white"
                              />
                            </div>
                            <div className="w-32">
                              <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                                Кол-во человек
                              </label>
                              <input
                                type="number"
                                min={0}
                                max={100000}
                                value={cat.count}
                                onChange={(e) =>
                                  setConfigDraft((prev) => ({
                                    ...prev,
                                    aidCategories: prev.aidCategories.map((item, i) =>
                                      i === idx
                                        ? { ...item, count: Math.max(0, Number(e.target.value) || 0) }
                                        : item
                                    ),
                                  }))
                                }
                                className="w-full px-2.5 py-1.5 text-xs border border-slate-300 rounded-lg bg-white"
                              />
                            </div>
                            <div>
                              <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                                Цвет
                              </label>
                              <input
                                type="color"
                                value={cat.color}
                                onChange={(e) =>
                                  setConfigDraft((prev) => ({
                                    ...prev,
                                    aidCategories: prev.aidCategories.map((item, i) =>
                                      i === idx ? { ...item, color: e.target.value } : item
                                    ),
                                  }))
                                }
                                className="h-8 w-12 rounded border border-slate-300 bg-white cursor-pointer"
                              />
                            </div>
                            {configDraft.aidCategories.length > 1 && (
                              <button
                                type="button"
                                onClick={() =>
                                  setConfigDraft((prev) => ({
                                    ...prev,
                                    aidCategories: prev.aidCategories.filter((_, i) => i !== idx),
                                  }))
                                }
                                className="ml-auto inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-rose-700 bg-rose-50 hover:bg-rose-100 rounded-lg cursor-pointer"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                                <span>Удалить</span>
                              </button>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* District Distribution Horizontal Bars CRUD */}
                  <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className="text-sm font-bold text-slate-900">
                        3. География по городам и районам (Карта Согдийской области и диаграмма)
                      </h4>
                      {configDraft.districtDistribution.length < 14 && (
                        <button
                          type="button"
                          onClick={() =>
                            setConfigDraft((prev) => ({
                              ...prev,
                              districtDistribution: [
                                ...prev.districtDistribution,
                                {
                                  id: `dist-${Date.now()}`,
                                  count: 150,
                                  color: CHART_COLOR_PRESETS[prev.districtDistribution.length % CHART_COLOR_PRESETS.length],
                                  label: {
                                    ru: 'Новый район',
                                    tj: 'Ноҳияи нав',
                                    en: 'New District',
                                  },
                                  program: {
                                    ru: 'Правовые и просветительские консультации для жителей района.',
                                    tj: 'Машваратҳои ҳуқуқӣ ва маърифатӣ барои сокинони ноҳия.',
                                    en: 'Legal aid and community outreach programs in this district.',
                                  },
                                },
                              ],
                            }))
                          }
                          className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-teal-800 bg-teal-50 hover:bg-teal-100 rounded-lg cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          <span>Добавить район</span>
                        </button>
                      )}
                    </div>

                    <div className="space-y-3">
                      {configDraft.districtDistribution.map((dist, idx) => (
                        <div
                          key={dist.id}
                          className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-3"
                        >
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                            <div>
                              <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                                Район / кластер (RU)
                              </label>
                              <input
                                type="text"
                                maxLength={160}
                                value={dist.label.ru}
                                onChange={(e) =>
                                  setConfigDraft((prev) => ({
                                    ...prev,
                                    districtDistribution: prev.districtDistribution.map((item, i) =>
                                      i === idx
                                        ? { ...item, label: { ...item.label, ru: e.target.value } }
                                        : item
                                    ),
                                  }))
                                }
                                className="w-full px-2.5 py-1.5 text-xs border border-slate-300 rounded-lg bg-white"
                              />
                            </div>
                            <div>
                              <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                                Ноҳия (TJ)
                              </label>
                              <input
                                type="text"
                                maxLength={160}
                                value={dist.label.tj}
                                onChange={(e) =>
                                  setConfigDraft((prev) => ({
                                    ...prev,
                                    districtDistribution: prev.districtDistribution.map((item, i) =>
                                      i === idx
                                        ? { ...item, label: { ...item.label, tj: e.target.value } }
                                        : item
                                    ),
                                  }))
                                }
                                className="w-full px-2.5 py-1.5 text-xs border border-slate-300 rounded-lg bg-white"
                              />
                            </div>
                            <div>
                              <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                                District (EN)
                              </label>
                              <input
                                type="text"
                                maxLength={160}
                                value={dist.label.en}
                                onChange={(e) =>
                                  setConfigDraft((prev) => ({
                                    ...prev,
                                    districtDistribution: prev.districtDistribution.map((item, i) =>
                                      i === idx
                                        ? { ...item, label: { ...item.label, en: e.target.value } }
                                        : item
                                    ),
                                  }))
                                }
                                className="w-full px-2.5 py-1.5 text-xs border border-slate-300 rounded-lg bg-white"
                              />
                            </div>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                            <div>
                              <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                                Описание программы (RU)
                              </label>
                              <input
                                type="text"
                                maxLength={400}
                                value={dist.program?.ru || ''}
                                onChange={(e) =>
                                  setConfigDraft((prev) => ({
                                    ...prev,
                                    districtDistribution: prev.districtDistribution.map((item, i) =>
                                      i === idx
                                        ? {
                                            ...item,
                                            program: {
                                              ru: e.target.value,
                                              tj: item.program?.tj || '',
                                              en: item.program?.en || '',
                                            },
                                          }
                                        : item
                                    ),
                                  }))
                                }
                                className="w-full px-2.5 py-1.5 text-xs border border-slate-300 rounded-lg bg-white"
                              />
                            </div>
                            <div>
                              <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                                Тавсифи барнома (TJ)
                              </label>
                              <input
                                type="text"
                                maxLength={400}
                                value={dist.program?.tj || ''}
                                onChange={(e) =>
                                  setConfigDraft((prev) => ({
                                    ...prev,
                                    districtDistribution: prev.districtDistribution.map((item, i) =>
                                      i === idx
                                        ? {
                                            ...item,
                                            program: {
                                              ru: item.program?.ru || '',
                                              tj: e.target.value,
                                              en: item.program?.en || '',
                                            },
                                          }
                                        : item
                                    ),
                                  }))
                                }
                                className="w-full px-2.5 py-1.5 text-xs border border-slate-300 rounded-lg bg-white"
                              />
                            </div>
                            <div>
                              <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                                Program Focus (EN)
                              </label>
                              <input
                                type="text"
                                maxLength={400}
                                value={dist.program?.en || ''}
                                onChange={(e) =>
                                  setConfigDraft((prev) => ({
                                    ...prev,
                                    districtDistribution: prev.districtDistribution.map((item, i) =>
                                      i === idx
                                        ? {
                                            ...item,
                                            program: {
                                              ru: item.program?.ru || '',
                                              tj: item.program?.tj || '',
                                              en: e.target.value,
                                            },
                                          }
                                        : item
                                    ),
                                  }))
                                }
                                className="w-full px-2.5 py-1.5 text-xs border border-slate-300 rounded-lg bg-white"
                              />
                            </div>
                          </div>

                          <div className="flex flex-wrap items-end gap-3">
                            <div className="w-36">
                              <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                                Охват (чел.)
                              </label>
                              <input
                                type="number"
                                min={0}
                                max={100000}
                                value={dist.count}
                                onChange={(e) =>
                                  setConfigDraft((prev) => ({
                                    ...prev,
                                    districtDistribution: prev.districtDistribution.map((item, i) =>
                                      i === idx
                                        ? { ...item, count: Math.max(0, Number(e.target.value) || 0) }
                                        : item
                                    ),
                                  }))
                                }
                                className="w-full px-2.5 py-1.5 text-xs border border-slate-300 rounded-lg bg-white"
                              />
                            </div>
                            <div>
                              <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                                Цвет
                              </label>
                              <input
                                type="color"
                                value={dist.color}
                                onChange={(e) =>
                                  setConfigDraft((prev) => ({
                                    ...prev,
                                    districtDistribution: prev.districtDistribution.map((item, i) =>
                                      i === idx ? { ...item, color: e.target.value } : item
                                    ),
                                  }))
                                }
                                className="h-8 w-12 rounded border border-slate-300 bg-white cursor-pointer"
                              />
                            </div>
                            {configDraft.districtDistribution.length > 1 && (
                              <button
                                type="button"
                                onClick={() =>
                                  setConfigDraft((prev) => ({
                                    ...prev,
                                    districtDistribution: prev.districtDistribution.filter(
                                      (_, i) => i !== idx
                                    ),
                                  }))
                                }
                                className="ml-auto inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-rose-700 bg-rose-50 hover:bg-rose-100 rounded-lg cursor-pointer"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                                <span>Удалить</span>
                              </button>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="pt-2 flex justify-end">
                      <button
                        type="submit"
                        disabled={configSaving}
                        className="px-6 py-2.5 text-xs font-semibold text-white bg-teal-700 hover:bg-teal-800 disabled:opacity-50 rounded-lg cursor-pointer"
                      >
                        {configSaving ? 'Сохранение...' : 'Сохранить показатели и графики'}
                      </button>
                    </div>
                  </div>
                </form>
              )}

              {/* Certificates CRUD Tab (Level 2 Admin) */}
              {workspaceRole === 'admin' && activeTab === 'certificates' && (
                <div className="space-y-4">
                  {showCertForm && (
                    <form
                      onSubmit={handleSaveCertificate}
                      className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-5 shadow-xs"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200">
                        <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                          <Award className="w-4 h-4 text-amber-600" />
                          <span>
                            {editingCertId ? 'Редактировать сертификат' : 'Новый сертификат / награда'}
                          </span>
                        </h3>
                        <button
                          type="button"
                          onClick={handleCopyCertRuToEmpty}
                          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-teal-800 bg-teal-50 hover:bg-teal-100 rounded-lg cursor-pointer"
                        >
                          <Globe className="w-3.5 h-3.5" />
                          <span>Заполнить пустые поля TJ / EN</span>
                        </button>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-center p-4 bg-slate-50 rounded-xl border border-slate-200">
                        <div className="h-40 w-full rounded-xl overflow-hidden bg-white border border-slate-200">
                          {certForm.imageUrl ? (
                            <OrientedCertificateImage
                              src={certForm.imageUrl}
                              alt="Certificate preview"
                              rotation={certForm.rotation}
                              className="w-full h-full"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-xs text-slate-400">
                              Скан не загружен
                            </div>
                          )}
                        </div>

                        <div className="sm:col-span-2 space-y-3">
                          <div className="flex flex-wrap items-center gap-2">
                            <button
                              type="button"
                              onClick={() => certImageInputRef.current?.click()}
                              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-teal-800 bg-white border border-teal-300 hover:bg-teal-50 rounded-lg cursor-pointer"
                            >
                              <ImageIcon className="w-4 h-4" />
                              <span>Загрузить фото / скан сертификата</span>
                            </button>
                            <input
                              ref={certImageInputRef}
                              type="file"
                              accept="image/*"
                              onChange={handleCertImageUpload}
                              className="hidden"
                            />
                          </div>

                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-xs font-semibold text-slate-700 inline-flex items-center gap-1">
                              <RotateCw className="w-3.5 h-3.5" />
                              <span>Поворот скана:</span>
                            </span>
                            {([0, 90, 180, 270] as const).map((deg) => (
                              <button
                                key={deg}
                                type="button"
                                onClick={() => setCertForm((prev) => ({ ...prev, rotation: deg }))}
                                className={`px-2.5 py-1 text-xs font-semibold rounded-lg border cursor-pointer ${
                                  certForm.rotation === deg
                                    ? 'bg-teal-800 text-white border-teal-800'
                                    : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
                                }`}
                              >
                                {deg}°
                              </button>
                            ))}
                          </div>

                          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                            <div>
                              <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                                Год
                              </label>
                              <input
                                type="text"
                                required
                                maxLength={24}
                                value={certForm.year}
                                onChange={(e) =>
                                  setCertForm((prev) => ({ ...prev, year: e.target.value }))
                                }
                                className="w-full px-2.5 py-1.5 text-xs border border-slate-300 rounded-lg bg-white"
                              />
                            </div>
                            <div>
                              <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                                Порядок показа
                              </label>
                              <input
                                type="number"
                                min={1}
                                max={999}
                                value={certForm.sortOrder}
                                onChange={(e) =>
                                  setCertForm((prev) => ({
                                    ...prev,
                                    sortOrder: Number(e.target.value) || 1,
                                  }))
                                }
                                className="w-full px-2.5 py-1.5 text-xs border border-slate-300 rounded-lg bg-white"
                              />
                            </div>
                            <div className="col-span-2">
                              <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                                URL / путь изображения (если без загрузки)
                              </label>
                              <input
                                type="text"
                                value={certForm.imageUrl}
                                onChange={(e) =>
                                  setCertForm((prev) => ({ ...prev, imageUrl: e.target.value }))
                                }
                                placeholder="./assets/..."
                                className="w-full px-2.5 py-1.5 text-xs border border-slate-300 rounded-lg bg-white"
                              />
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-xl w-fit">
                        {(['ru', 'tj', 'en'] as Language[]).map((code) => (
                          <button
                            key={code}
                            type="button"
                            onClick={() => setCertLangTab(code)}
                            className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg cursor-pointer ${
                              certLangTab === code
                                ? 'bg-white text-teal-800 shadow-xs'
                                : 'text-slate-600'
                            }`}
                          >
                            {code === 'ru' ? 'Русский' : code === 'tj' ? 'Тоҷикӣ' : 'English'}
                          </button>
                        ))}
                      </div>

                      <div className="space-y-3">
                        <div>
                          <label className="block text-xs font-semibold text-slate-700 mb-1">
                            Название сертификата ({certLangTab.toUpperCase()})
                          </label>
                          <input
                            type="text"
                            required={certLangTab === 'ru'}
                            maxLength={240}
                            value={certForm.title[certLangTab]}
                            onChange={(e) =>
                              setCertForm((prev) => ({
                                ...prev,
                                title: { ...prev.title, [certLangTab]: e.target.value },
                              }))
                            }
                            className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-slate-700 mb-1">
                            Организация-эмитент ({certLangTab.toUpperCase()})
                          </label>
                          <input
                            type="text"
                            required={certLangTab === 'ru'}
                            maxLength={240}
                            value={certForm.issuer[certLangTab]}
                            onChange={(e) =>
                              setCertForm((prev) => ({
                                ...prev,
                                issuer: { ...prev.issuer, [certLangTab]: e.target.value },
                              }))
                            }
                            className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-slate-700 mb-1">
                            Описание ({certLangTab.toUpperCase()})
                          </label>
                          <textarea
                            rows={3}
                            required={certLangTab === 'ru'}
                            maxLength={2000}
                            value={certForm.description[certLangTab]}
                            onChange={(e) =>
                              setCertForm((prev) => ({
                                ...prev,
                                description: { ...prev.description, [certLangTab]: e.target.value },
                              }))
                            }
                            className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                          />
                        </div>
                      </div>

                      <div className="flex items-center justify-end gap-3 pt-2">
                        <button
                          type="button"
                          onClick={() => {
                            setShowCertForm(false);
                            setEditingCertId(null);
                          }}
                          className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-lg cursor-pointer"
                        >
                          {t.admin.cancelBtn}
                        </button>
                        <button
                          type="submit"
                          disabled={certSaving}
                          className="px-5 py-2.5 text-xs font-semibold text-white bg-teal-700 hover:bg-teal-800 disabled:opacity-50 rounded-lg cursor-pointer"
                        >
                          {certSaving ? 'Сохранение...' : 'Сохранить сертификат'}
                        </button>
                      </div>
                    </form>
                  )}

                  <div className="space-y-3">
                    {certificatesList.map((cert) => (
                      <div
                        key={cert.id}
                        className="bg-white border border-slate-200 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                      >
                        <div className="flex items-center gap-4 min-w-0">
                          <div className="w-20 h-16 rounded-lg overflow-hidden border border-slate-200 shrink-0 bg-stone-50">
                            <OrientedCertificateImage
                              src={cert.imageUrl}
                              alt={cert.title[lang] || cert.title.ru}
                              rotation={cert.rotation}
                              className="w-full h-full"
                            />
                          </div>
                          <div className="min-w-0 space-y-0.5">
                            <div className="text-xs font-semibold text-amber-700">
                              {cert.year} · #{cert.sortOrder ?? 1}
                            </div>
                            <h4 className="text-sm font-bold text-slate-900 truncate">
                              {cert.title[lang] || cert.title.ru}
                            </h4>
                            <div className="text-xs text-slate-500 truncate">
                              {cert.issuer[lang] || cert.issuer.ru}
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={() => openEditCertForm(cert)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg cursor-pointer"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                            <span>Редактировать</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => void handleDeleteCertificate(cert.id)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-rose-700 bg-rose-50 hover:bg-rose-100 rounded-lg cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>Удалить</span>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Settings: PSEA Officers, Contacts & Hero/About Copy (Level 2 Admin) */}
              {workspaceRole === 'admin' && activeTab === 'settings' && (
                <form onSubmit={(e) => void handleSaveSiteConfig(e)} className="space-y-6">
                  <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-5">
                    <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200">
                      <div className="flex items-center gap-2">
                        <Sliders className="w-5 h-5 text-teal-800" />
                        <h3 className="text-base font-bold text-slate-900">
                          Настройки ПСЭН, контактов и ключевых текстов сайта
                        </h3>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={handleResetSiteConfig}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg cursor-pointer"
                        >
                          <RotateCcw className="w-3.5 h-3.5" />
                          <span>Сбросить к исходным текстам</span>
                        </button>
                        <button
                          type="submit"
                          disabled={configSaving}
                          className="px-5 py-2 text-xs font-semibold text-white bg-teal-700 hover:bg-teal-800 disabled:opacity-50 rounded-lg cursor-pointer"
                        >
                          {configSaving ? 'Сохранение...' : 'Сохранить настройки'}
                        </button>
                      </div>
                    </div>

                    {/* Language Switch for Localized Fields */}
                    <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-xl w-fit">
                      {(['ru', 'tj', 'en'] as Language[]).map((code) => (
                        <button
                          key={code}
                          type="button"
                          onClick={() => setConfigLangTab(code)}
                          className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg cursor-pointer ${
                            configLangTab === code
                              ? 'bg-white text-teal-800 shadow-xs'
                              : 'text-slate-600'
                          }`}
                        >
                          {code === 'ru' ? 'Русский' : code === 'tj' ? 'Тоҷикӣ' : 'English'}
                        </button>
                      ))}
                    </div>

                    {/* Section A: PSEA Focal Points */}
                    <div className="p-4 rounded-xl bg-amber-50/60 border border-amber-200/80 space-y-3">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-amber-900">
                        Канал конфиденциальных сообщений и ПСЭН (Whistleblowing)
                      </h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        <div>
                          <label className="block text-xs font-semibold text-slate-700 mb-1">
                            Ответственные за ПСЭН ({configLangTab.toUpperCase()})
                          </label>
                          <input
                            type="text"
                            maxLength={240}
                            value={configDraft.pseaOfficers[configLangTab]}
                            onChange={(e) =>
                              setConfigDraft((prev) => ({
                                ...prev,
                                pseaOfficers: {
                                  ...prev.pseaOfficers,
                                  [configLangTab]: e.target.value,
                                },
                              }))
                            }
                            className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-slate-700 mb-1">
                            Конфиденциальный E-mail ПСЭН
                          </label>
                          <input
                            type="email"
                            maxLength={160}
                            value={configDraft.pseaEmail}
                            onChange={(e) =>
                              setConfigDraft((prev) => ({ ...prev, pseaEmail: e.target.value }))
                            }
                            className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Физический ящик обращений ({configLangTab.toUpperCase()})
                        </label>
                        <input
                          type="text"
                          maxLength={300}
                          value={configDraft.pseaDropbox[configLangTab]}
                          onChange={(e) =>
                            setConfigDraft((prev) => ({
                              ...prev,
                              pseaDropbox: {
                                ...prev.pseaDropbox,
                                [configLangTab]: e.target.value,
                              },
                            }))
                          }
                          className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white"
                        />
                      </div>
                    </div>

                    {/* Section B: Public Contacts */}
                    <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                        Официальные контакты и график работы
                      </h4>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                        <div>
                          <label className="block text-xs font-semibold text-slate-700 mb-1">
                            Телефон 1 (основной)
                          </label>
                          <input
                            type="text"
                            maxLength={40}
                            value={configDraft.contactPhone1}
                            onChange={(e) =>
                              setConfigDraft((prev) => ({ ...prev, contactPhone1: e.target.value }))
                            }
                            className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-slate-700 mb-1">
                            Телефон 2 (дополнительный)
                          </label>
                          <input
                            type="text"
                            maxLength={40}
                            value={configDraft.contactPhone2}
                            onChange={(e) =>
                              setConfigDraft((prev) => ({ ...prev, contactPhone2: e.target.value }))
                            }
                            className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-slate-700 mb-1">
                            Основной E-mail организации
                          </label>
                          <input
                            type="email"
                            maxLength={160}
                            value={configDraft.contactEmail}
                            onChange={(e) =>
                              setConfigDraft((prev) => ({ ...prev, contactEmail: e.target.value }))
                            }
                            className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white"
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        <div>
                          <label className="block text-xs font-semibold text-slate-700 mb-1">
                            Адрес офиса ({configLangTab.toUpperCase()})
                          </label>
                          <input
                            type="text"
                            maxLength={300}
                            value={configDraft.contactAddress[configLangTab]}
                            onChange={(e) =>
                              setConfigDraft((prev) => ({
                                ...prev,
                                contactAddress: {
                                  ...prev.contactAddress,
                                  [configLangTab]: e.target.value,
                                },
                              }))
                            }
                            className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-slate-700 mb-1">
                            График работы ({configLangTab.toUpperCase()})
                          </label>
                          <input
                            type="text"
                            maxLength={180}
                            value={configDraft.workingHours[configLangTab]}
                            onChange={(e) =>
                              setConfigDraft((prev) => ({
                                ...prev,
                                workingHours: {
                                  ...prev.workingHours,
                                  [configLangTab]: e.target.value,
                                },
                              }))
                            }
                            className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Section C: Hero & About Lead Texts */}
                    <div className="p-4 rounded-xl bg-teal-50/50 border border-teal-200/80 space-y-3">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-teal-900">
                        Ключевые заголовки «Главная» и «О нас» ({configLangTab.toUpperCase()})
                      </h4>
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Главный заголовок (Hero Title · {configLangTab.toUpperCase()})
                        </label>
                        <input
                          type="text"
                          maxLength={300}
                          value={configDraft.heroTitle[configLangTab]}
                          onChange={(e) =>
                            setConfigDraft((prev) => ({
                              ...prev,
                              heroTitle: { ...prev.heroTitle, [configLangTab]: e.target.value },
                            }))
                          }
                          className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Подзаголовок миссии (Hero Subtitle · {configLangTab.toUpperCase()})
                        </label>
                        <textarea
                          rows={2}
                          maxLength={1000}
                          value={configDraft.heroSubtitle[configLangTab]}
                          onChange={(e) =>
                            setConfigDraft((prev) => ({
                              ...prev,
                              heroSubtitle: {
                                ...prev.heroSubtitle,
                                [configLangTab]: e.target.value,
                              },
                            }))
                          }
                          className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Вводный текст раздела «О нас» (About Lead · {configLangTab.toUpperCase()})
                        </label>
                        <textarea
                          rows={2}
                          maxLength={1000}
                          value={configDraft.aboutLead[configLangTab]}
                          onChange={(e) =>
                            setConfigDraft((prev) => ({
                              ...prev,
                              aboutLead: { ...prev.aboutLead, [configLangTab]: e.target.value },
                            }))
                          }
                          className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white"
                        />
                      </div>
                    </div>

                    {/* Section D: Smart Assistant Greeting & Base FAQ */}
                    <div className="p-4 rounded-xl bg-amber-50/45 border border-amber-200/85 space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <h4 className="text-xs font-bold uppercase tracking-wider text-amber-950">
                            Умный чат-бот: приветствие и база ответов ({configLangTab.toUpperCase()})
                          </h4>
                          <p className="text-[11px] text-slate-600 mt-0.5">
                            Редактируйте стартовое приветствие и быстрые ответы FAQ для ассистента на сайте.
                          </p>
                        </div>
                        {(configDraft.botFaq?.length ?? 0) < 12 && (
                          <button
                            type="button"
                            onClick={() => {
                              const newItem: BotFaqItem = {
                                id: `faq-${Date.now()}`,
                                keywords: 'помощь, вопрос, info',
                                question: {
                                  ru: 'Новый вопрос для ассистента',
                                  tj: 'Саволи нав барои ёвар',
                                  en: 'New assistant FAQ question',
                                },
                                answer: {
                                  ru: 'Подробный ответ организации (отредактируйте этот текст).',
                                  tj: 'Посухи муфассали ташкилот (ин матнро таҳрир кунед).',
                                  en: 'Detailed organization response (please customize this text).',
                                },
                              };
                              setConfigDraft((prev) => ({
                                ...prev,
                                botFaq: [...(prev.botFaq || []), newItem],
                              }));
                            }}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-teal-900 bg-white border border-teal-300 hover:bg-teal-50 rounded-lg cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                            <span>Добавить ответ FAQ</span>
                          </button>
                        )}
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Приветственное сообщение бота (Greeting · {configLangTab.toUpperCase()})
                        </label>
                        <textarea
                          rows={3}
                          minLength={5}
                          maxLength={1000}
                          value={
                            configDraft.botGreeting?.[configLangTab] ??
                            DEFAULT_SITE_CONFIG.botGreeting?.[configLangTab] ??
                            ''
                          }
                          onChange={(e) =>
                            setConfigDraft((prev) => ({
                              ...prev,
                              botGreeting: {
                                ru: prev.botGreeting?.ru ?? DEFAULT_SITE_CONFIG.botGreeting?.ru ?? '',
                                tj: prev.botGreeting?.tj ?? DEFAULT_SITE_CONFIG.botGreeting?.tj ?? '',
                                en: prev.botGreeting?.en ?? DEFAULT_SITE_CONFIG.botGreeting?.en ?? '',
                                [configLangTab]: e.target.value,
                              },
                            }))
                          }
                          className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white"
                        />
                      </div>

                      <div className="space-y-3">
                        {(configDraft.botFaq || []).map((faqItem, idx) => (
                          <div
                            key={faqItem.id}
                            className="p-3.5 rounded-xl bg-white border border-slate-200 space-y-2.5"
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-[11px] font-bold uppercase tracking-wider text-teal-900">
                                Вопрос FAQ #{idx + 1}
                              </span>
                              <button
                                type="button"
                                onClick={() =>
                                  setConfigDraft((prev) => ({
                                    ...prev,
                                    botFaq: (prev.botFaq || []).filter((it) => it.id !== faqItem.id),
                                  }))
                                }
                                className="inline-flex items-center gap-1 px-2 py-1 text-[11px] font-semibold text-rose-700 hover:bg-rose-50 rounded-md cursor-pointer"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                                <span>Удалить</span>
                              </button>
                            </div>

                            <div>
                              <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                                Ключевые слова (через запятую, RU/TJ/EN)
                              </label>
                              <input
                                type="text"
                                maxLength={240}
                                value={faqItem.keywords}
                                onChange={(e) =>
                                  setConfigDraft((prev) => ({
                                    ...prev,
                                    botFaq: (prev.botFaq || []).map((it) =>
                                      it.id === faqItem.id ? { ...it, keywords: e.target.value } : it
                                    ),
                                  }))
                                }
                                className="w-full px-2.5 py-1.5 text-xs border border-slate-300 rounded-lg bg-slate-50"
                                placeholder="цена, бесплатно, ройгон, cost, free"
                              />
                            </div>

                            <div>
                              <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                                Заголовок вопроса ({configLangTab.toUpperCase()})
                              </label>
                              <input
                                type="text"
                                minLength={2}
                                maxLength={240}
                                value={faqItem.question[configLangTab]}
                                onChange={(e) =>
                                  setConfigDraft((prev) => ({
                                    ...prev,
                                    botFaq: (prev.botFaq || []).map((it) =>
                                      it.id === faqItem.id
                                        ? {
                                            ...it,
                                            question: {
                                              ...it.question,
                                              [configLangTab]: e.target.value,
                                            },
                                          }
                                        : it
                                    ),
                                  }))
                                }
                                className="w-full px-2.5 py-1.5 text-xs border border-slate-300 rounded-lg bg-white"
                              />
                            </div>

                            <div>
                              <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                                Ответ ассистента ({configLangTab.toUpperCase()})
                              </label>
                              <textarea
                                rows={2}
                                minLength={2}
                                maxLength={1500}
                                value={faqItem.answer[configLangTab]}
                                onChange={(e) =>
                                  setConfigDraft((prev) => ({
                                    ...prev,
                                    botFaq: (prev.botFaq || []).map((it) =>
                                      it.id === faqItem.id
                                        ? {
                                            ...it,
                                            answer: {
                                              ...it.answer,
                                              [configLangTab]: e.target.value,
                                            },
                                          }
                                        : it
                                    ),
                                  }))
                                }
                                className="w-full px-2.5 py-1.5 text-xs border border-slate-300 rounded-lg bg-white"
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="flex justify-end">
                      <button
                        type="submit"
                        disabled={configSaving}
                        className="px-6 py-2.5 text-xs font-semibold text-white bg-teal-700 hover:bg-teal-800 disabled:opacity-50 rounded-lg cursor-pointer"
                      >
                        {configSaving ? 'Сохранение...' : 'Сохранить настройки'}
                      </button>
                    </div>
                  </div>
                </form>
              )}

              {/* Feedback & Anonymous Reports Tab */}
              {activeTab === 'feedback' && (
                <div className="space-y-3">
                  {feedbackList.length === 0 ? (
                    <div className="bg-white border border-slate-200 rounded-xl p-8 text-center text-sm text-slate-500">
                      Обращений пока нет. Новые сообщения и анонимные отчёты PSEA появятся здесь.
                    </div>
                  ) : (
                    feedbackList.map((fb) => (
                      <div
                        key={fb.id}
                        className="bg-white border border-slate-200 rounded-xl p-5 space-y-2.5"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <div className="text-xs text-slate-500 flex flex-wrap items-center gap-2">
                            <span className="font-semibold text-teal-800">
                              {fb.isAnonymous
                                ? 'Анонимная жалоба (PSEA)'
                                : fb.type === 'partner_inquiry'
                                  ? 'Партнёрство / Поддержка'
                                  : fb.type === 'volunteer'
                                    ? 'Волонтёрство'
                                    : 'Обращение гражданина'}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>{fb.topic}</span>
                            {!fb.isAnonymous && fb.name && (
                              <>
                                <span aria-hidden="true">·</span>
                                <span>
                                  {fb.name} ({fb.phone || fb.email || '—'})
                                </span>
                              </>
                            )}
                          </div>

                          {hasCloudEditorAccess && (
                            <select
                              value={fb.status}
                              onChange={(e) =>
                                void updateFeedbackStatus(
                                  fb.id,
                                  e.target.value as 'new' | 'reviewed' | 'resolved'
                                )
                              }
                              className="px-2.5 py-1 text-xs font-medium border border-slate-300 rounded-lg bg-slate-50"
                            >
                              <option value="new">Новое</option>
                              <option value="reviewed">В работе</option>
                              <option value="resolved">Решено</option>
                            </select>
                          )}
                        </div>
                        <p className="text-sm text-slate-800 leading-relaxed whitespace-pre-wrap">
                          {fb.message}
                        </p>
                      </div>
                    ))
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
