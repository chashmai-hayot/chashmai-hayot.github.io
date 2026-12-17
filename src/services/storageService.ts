import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import { APP_CONFIG } from '../config';
import {
  DEFAULT_SITE_CONFIG,
  INITIAL_PARTNERS,
  INITIAL_SEED_NEWS,
  INITIAL_TEAM_MEMBERS,
  INSTITUTIONAL_CERTIFICATES,
} from '../data/ngoData';
import { auth, db, handleFirestoreError, OperationType } from '../firebase';
import type {
  AidCategorySlice,
  BotFaqItem,
  CertificateItem,
  DistrictReachItem,
  FeedbackSubmission,
  Language,
  NewsArticle,
  NewsCategory,
  PartnerEmblemKey,
  PartnerItem,
  SiteConfigData,
  TeamDepartment,
  TeamMemberItem,
  YearlyReachPoint,
} from '../types';

const LOCAL_NEWS_KEY = 'chashmai_hayot_news_v1';
const LOCAL_FEEDBACK_KEY = 'chashmai_hayot_feedback_v1';
const LOCAL_PARTNERS_KEY = 'chashmai_hayot_partners_v1';
const LOCAL_TEAM_KEY = 'chashmai_hayot_team_v1';
const LOCAL_CERTIFICATES_KEY = 'chashmai_hayot_certificates_v1';
const LOCAL_SITE_CONFIG_KEY = 'chashmai_hayot_site_config_v1';

const VALID_CATEGORIES: NewsCategory[] = ['projects', 'women_rights', 'migration', 'education', 'events'];
const VALID_PARTNER_CATEGORIES: PartnerItem['category'][] = [
  'international',
  'donor',
  'state',
  'civil_society',
];
const VALID_EMBLEMS: PartnerEmblemKey[] = [
  'un',
  'iom',
  'osce',
  'undp',
  'eu',
  'usaid',
  'akf',
  'unifem',
  'sughd_gov',
  'women_committee',
  'migration_service',
  'dca',
  'sdf',
  'tiroz_fidokor',
  'custom',
];

export function sanitizeId(raw: string): string {
  const cleaned = raw.replace(/[^a-zA-Z0-9_-]/g, '-').slice(0, 120);
  return cleaned || `item-${Date.now()}`;
}

export interface TeamPasscodeConfig {
  id: string;
  salt: string;
  hash: string;
  algorithm: 'pbkdf2-sha256' | 'sha256';
}

export function hasSupabaseConfig(): boolean {
  return Boolean(APP_CONFIG.SUPABASE_URL.trim() && APP_CONFIG.SUPABASE_ANON_KEY.trim());
}

export async function fetchTeamPasscodeConfig(): Promise<TeamPasscodeConfig | null> {
  try {
    const snap = await getDoc(doc(db, 'settings', 'editor'));
    if (!snap.exists()) return null;
    const data = snap.data() as Partial<TeamPasscodeConfig>;
    if (!data.salt || !data.hash) return null;
    return {
      id: 'editor',
      salt: data.salt,
      hash: data.hash,
      algorithm: data.algorithm === 'sha256' ? 'sha256' : 'pbkdf2-sha256',
    };
  } catch {
    return null;
  }
}

export async function saveTeamPasscodeConfig(
  record: { salt: string; hash: string; algorithm: 'pbkdf2-sha256' | 'sha256' },
  allowOverwriteAsAdmin: boolean
): Promise<boolean> {
  if (!auth.currentUser) return false;
  const ref = doc(db, 'settings', 'editor');
  const path = 'settings/editor';
  try {
    const existing = await getDoc(ref);
    if (!existing.exists()) {
      await setDoc(ref, {
        id: 'editor',
        salt: record.salt,
        hash: record.hash,
        algorithm: record.algorithm,
        updatedAt: serverTimestamp(),
      });
      return true;
    }
    if (allowOverwriteAsAdmin) {
      await updateDoc(ref, {
        salt: record.salt,
        hash: record.hash,
        algorithm: record.algorithm,
        updatedAt: serverTimestamp(),
      });
      return true;
    }
    return false;
  } catch (error) {
    console.warn('Unable to sync team passcode settings to Firestore:', path, error);
    return false;
  }
}

export function loadLocalNews(): NewsArticle[] {
  try {
    const raw = localStorage.getItem(LOCAL_NEWS_KEY);
    if (!raw) {
      localStorage.setItem(LOCAL_NEWS_KEY, JSON.stringify(INITIAL_SEED_NEWS));
      return INITIAL_SEED_NEWS;
    }
    const parsed = JSON.parse(raw) as unknown;
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed as NewsArticle[];
    }
  } catch {
    // Fallback to initial seed data
  }
  return INITIAL_SEED_NEWS;
}

export function saveLocalNews(items: NewsArticle[]): void {
  try {
    localStorage.setItem(LOCAL_NEWS_KEY, JSON.stringify(items));
  } catch {
    // Ignore storage quota errors
  }
}

export function normalizeArticleForBlueprint(
  input: Partial<NewsArticle> & { id?: string },
  authorUid: string,
  authorName: string
): Omit<NewsArticle, 'createdAt' | 'updatedAt'> {
  const safeId = sanitizeId(input.id || `news-${Date.now()}`);
  const titleRu = (input.titleRu || input.titleTj || input.titleEn || 'Новость организации').trim().slice(0, 200);
  const titleTj = (input.titleTj || titleRu).trim().slice(0, 200);
  const titleEn = (input.titleEn || titleRu).trim().slice(0, 200);

  const excerptRu = (input.excerptRu || input.excerptTj || input.excerptEn || titleRu).trim().slice(0, 600);
  const excerptTj = (input.excerptTj || excerptRu).trim().slice(0, 600);
  const excerptEn = (input.excerptEn || excerptRu).trim().slice(0, 600);

  const contentRu = (input.contentRu || input.contentTj || input.contentEn || excerptRu).trim().slice(0, 12000);
  const contentTj = (input.contentTj || contentRu).trim().slice(0, 12000);
  const contentEn = (input.contentEn || contentRu).trim().slice(0, 12000);

  const category: NewsCategory = VALID_CATEGORIES.includes(input.category as NewsCategory)
    ? (input.category as NewsCategory)
    : 'events';

  const datePattern = /^\d{4}-\d{2}-\d{2}$/;
  const date = input.date && datePattern.test(input.date)
    ? input.date
    : new Date().toISOString().slice(0, 10);

  const imageUrl = (input.imageUrl || './src/assets/images/hero_community_meeting_1795893773186.jpg').slice(
    0,
    350000
  );

  return {
    id: safeId,
    titleRu: titleRu.length >= 3 ? titleRu : `${titleRu} ...`,
    titleTj: titleTj.length >= 3 ? titleTj : `${titleTj} ...`,
    titleEn: titleEn.length >= 3 ? titleEn : `${titleEn} ...`,
    excerptRu: excerptRu.length >= 5 ? excerptRu : `${excerptRu} ...`,
    excerptTj: excerptTj.length >= 5 ? excerptTj : `${excerptTj} ...`,
    excerptEn: excerptEn.length >= 5 ? excerptEn : `${excerptEn} ...`,
    contentRu: contentRu.length >= 10 ? contentRu : `${contentRu} (ОО «Чашмаи Ҳаёт»)`,
    contentTj: contentTj.length >= 10 ? contentTj : `${contentTj} (ТҶ «Чашмаи Ҳаёт»)`,
    contentEn: contentEn.length >= 10 ? contentEn : `${contentEn} (PO Chashmai Hayot)`,
    category,
    date,
    imageUrl,
    authorUid: sanitizeId(authorUid),
    authorName: (authorName || 'Редакция').slice(0, 120),
    published: input.published !== false,
  };
}

export function subscribeToNews(
  isAdmin: boolean,
  onData: (articles: NewsArticle[], source: 'firestore' | 'supabase' | 'local') => void
): () => void {
  if (hasSupabaseConfig()) {
    let active = true;
    const fetchSupabase = async () => {
      try {
        const res = await fetch(
          `${APP_CONFIG.SUPABASE_URL}/rest/v1/${APP_CONFIG.SUPABASE_NEWS_TABLE}?select=*&order=date.desc`,
          {
            headers: {
              apikey: APP_CONFIG.SUPABASE_ANON_KEY,
              Authorization: `Bearer ${APP_CONFIG.SUPABASE_ANON_KEY}`,
            },
          }
        );
        if (res.ok && active) {
          const rows = (await res.json()) as NewsArticle[];
          onData(rows.length > 0 ? rows : loadLocalNews(), 'supabase');
          return;
        }
      } catch {
        // Fallback to local
      }
      if (active) onData(loadLocalNews(), 'local');
    };
    void fetchSupabase();
    return () => {
      active = false;
    };
  }

  const newsRef = collection(db, 'news');
  const q = isAdmin
    ? query(newsRef, orderBy('date', 'desc'))
    : query(newsRef, where('published', '==', true), orderBy('date', 'desc'));

  const unsubscribe = onSnapshot(
    q,
    (snapshot) => {
      if (snapshot.empty) {
        onData(loadLocalNews(), 'local');
        return;
      }
      const list: NewsArticle[] = snapshot.docs.map((docSnap) => docSnap.data() as NewsArticle);
      saveLocalNews(list);
      onData(list, 'firestore');
    },
    (error) => {
      console.warn('Firestore news listener fallback to local cache:', error.message);
      onData(loadLocalNews(), 'local');
    }
  );

  return unsubscribe;
}

export async function saveNewsArticle(
  articleInput: Partial<NewsArticle> & { id?: string },
  isExisting: boolean,
  isAdminCloud: boolean
): Promise<{ savedTo: 'firestore' | 'supabase' | 'local'; article: NewsArticle }> {
  const uid = auth.currentUser?.uid || 'local-editor';
  const authorName = auth.currentUser?.displayName || 'Редакция ОО «Чашмаи Ҳаёт»';
  const normalized = normalizeArticleForBlueprint(articleInput, uid, authorName);

  const currentLocal = loadLocalNews();
  const updatedLocal = isExisting
    ? currentLocal.map((item) => (item.id === normalized.id ? normalized : item))
    : [normalized, ...currentLocal.filter((item) => item.id !== normalized.id)];
  saveLocalNews(updatedLocal);

  if (hasSupabaseConfig()) {
    const method = isExisting ? 'PATCH' : 'POST';
    const url = isExisting
      ? `${APP_CONFIG.SUPABASE_URL}/rest/v1/${APP_CONFIG.SUPABASE_NEWS_TABLE}?id=eq.${encodeURIComponent(normalized.id)}`
      : `${APP_CONFIG.SUPABASE_URL}/rest/v1/${APP_CONFIG.SUPABASE_NEWS_TABLE}`;
    const res = await fetch(url, {
      method,
      headers: {
        'Content-Type': 'application/json',
        apikey: APP_CONFIG.SUPABASE_ANON_KEY,
        Authorization: `Bearer ${APP_CONFIG.SUPABASE_ANON_KEY}`,
        Prefer: 'return=representation',
      },
      body: JSON.stringify(normalized),
    });
    if (res.ok) {
      return { savedTo: 'supabase', article: normalized };
    }
  }

  if (isAdminCloud && auth.currentUser) {
    const docPath = `news/${normalized.id}`;
    const docRef = doc(db, 'news', normalized.id);
    try {
      if (isExisting) {
        const existingSnap = await getDocs(
          query(collection(db, 'news'), where('id', '==', normalized.id))
        );
        if (!existingSnap.empty) {
          await updateDoc(docRef, {
            titleRu: normalized.titleRu,
            titleTj: normalized.titleTj,
            titleEn: normalized.titleEn,
            excerptRu: normalized.excerptRu,
            excerptTj: normalized.excerptTj,
            excerptEn: normalized.excerptEn,
            contentRu: normalized.contentRu,
            contentTj: normalized.contentTj,
            contentEn: normalized.contentEn,
            category: normalized.category,
            date: normalized.date,
            imageUrl: normalized.imageUrl,
            published: normalized.published,
            updatedAt: serverTimestamp(),
          });
          return { savedTo: 'firestore', article: normalized };
        }
      }

      await setDoc(docRef, {
        ...normalized,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      return { savedTo: 'firestore', article: normalized };
    } catch (error) {
      handleFirestoreError(error, isExisting ? OperationType.UPDATE : OperationType.CREATE, docPath);
    }
  }

  return { savedTo: 'local', article: normalized };
}

export async function deleteNewsArticle(
  id: string,
  isAdminCloud: boolean
): Promise<'firestore' | 'supabase' | 'local'> {
  const safeId = sanitizeId(id);
  const filtered = loadLocalNews().filter((item) => item.id !== safeId);
  saveLocalNews(filtered);

  if (hasSupabaseConfig()) {
    const res = await fetch(
      `${APP_CONFIG.SUPABASE_URL}/rest/v1/${APP_CONFIG.SUPABASE_NEWS_TABLE}?id=eq.${encodeURIComponent(safeId)}`,
      {
        method: 'DELETE',
        headers: {
          apikey: APP_CONFIG.SUPABASE_ANON_KEY,
          Authorization: `Bearer ${APP_CONFIG.SUPABASE_ANON_KEY}`,
        },
      }
    );
    if (res.ok) return 'supabase';
  }

  if (isAdminCloud && auth.currentUser) {
    const path = `news/${safeId}`;
    try {
      await deleteDoc(doc(db, 'news', safeId));
      return 'firestore';
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, path);
    }
  }

  return 'local';
}

export async function seedCloudNews(articles: NewsArticle[]): Promise<number> {
  if (!auth.currentUser) {
    throw new Error('Сначала войдите в панель редактора (по паролю команды или через Google).');
  }
  let count = 0;
  for (const item of articles) {
    const normalized = normalizeArticleForBlueprint(
      item,
      auth.currentUser.uid,
      auth.currentUser.displayName || 'ОО «Чашмаи Ҳаёт»'
    );
    const path = `news/${normalized.id}`;
    const docRef = doc(db, 'news', normalized.id);
    try {
      const existingSnap = await getDoc(docRef);
      if (existingSnap.exists()) {
        await updateDoc(docRef, {
          titleRu: normalized.titleRu,
          titleTj: normalized.titleTj,
          titleEn: normalized.titleEn,
          excerptRu: normalized.excerptRu,
          excerptTj: normalized.excerptTj,
          excerptEn: normalized.excerptEn,
          contentRu: normalized.contentRu,
          contentTj: normalized.contentTj,
          contentEn: normalized.contentEn,
          category: normalized.category,
          date: normalized.date,
          imageUrl: normalized.imageUrl,
          published: normalized.published,
          updatedAt: serverTimestamp(),
        });
      } else {
        await setDoc(docRef, {
          ...normalized,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }
      count += 1;
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, path);
    }
  }
  return count;
}

export async function submitFeedback(payload: {
  type: 'contact' | 'volunteer' | 'anonymous_report' | 'partner_inquiry';
  name: string;
  email: string;
  phone: string;
  topic: string;
  message: string;
  isAnonymous: boolean;
}): Promise<{ id: string; storedIn: 'firestore' | 'local' }> {
  const id = sanitizeId(`fb-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`);
  const isVerifiedSignedIn = Boolean(auth.currentUser && auth.currentUser.emailVerified);
  const authorUid = payload.isAnonymous || !isVerifiedSignedIn ? 'anonymous' : auth.currentUser!.uid;

  const sanitized: FeedbackSubmission = {
    id,
    type: payload.type,
    name: payload.isAnonymous ? 'Анонимно' : payload.name.trim().slice(0, 120),
    email: payload.isAnonymous ? '' : payload.email.trim().slice(0, 160),
    phone: payload.isAnonymous ? '' : payload.phone.trim().slice(0, 40),
    topic: payload.topic.trim().slice(0, 120),
    message: payload.message.trim().slice(0, 4000),
    isAnonymous: payload.isAnonymous,
    status: 'new',
    authorUid,
  };

  // Local cache backup
  try {
    const existingRaw = localStorage.getItem(LOCAL_FEEDBACK_KEY);
    const list = existingRaw ? (JSON.parse(existingRaw) as FeedbackSubmission[]) : [];
    localStorage.setItem(LOCAL_FEEDBACK_KEY, JSON.stringify([sanitized, ...list].slice(0, 50)));
  } catch {
    // Ignore quota issues
  }

  // Write directly to Firestore closed collection /feedback (works both for signed-in users and anonymous PSEA whistleblowers!)
  const path = `feedback/${id}`;
  try {
    await setDoc(doc(db, 'feedback', id), {
      ...sanitized,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return { id, storedIn: 'firestore' };
  } catch (error) {
    console.warn('Firestore feedback write fallback to localStorage:', error);
    return { id, storedIn: 'local' };
  }
}

export function subscribeToFeedback(
  isAdmin: boolean,
  userUid: string | null,
  onData: (items: FeedbackSubmission[]) => void
): () => void {
  if (!userUid) {
    try {
      const raw = localStorage.getItem(LOCAL_FEEDBACK_KEY);
      onData(raw ? (JSON.parse(raw) as FeedbackSubmission[]) : []);
    } catch {
      onData([]);
    }
    return () => {};
  }

  const fbRef = collection(db, 'feedback');
  const q = isAdmin
    ? query(fbRef, orderBy('createdAt', 'desc'))
    : query(fbRef, where('authorUid', '==', userUid), orderBy('createdAt', 'desc'));

  return onSnapshot(
    q,
    (snap) => {
      const items = snap.docs.map((d) => d.data() as FeedbackSubmission);
      onData(items);
    },
    (error) => {
      console.warn('Feedback listener fallback:', error.message);
      try {
        const raw = localStorage.getItem(LOCAL_FEEDBACK_KEY);
        onData(raw ? (JSON.parse(raw) as FeedbackSubmission[]) : []);
      } catch {
        onData([]);
      }
    }
  );
}

export async function updateFeedbackStatus(
  id: string,
  status: 'new' | 'reviewed' | 'resolved'
): Promise<void> {
  const safeId = sanitizeId(id);
  const path = `feedback/${safeId}`;
  try {
    await updateDoc(doc(db, 'feedback', safeId), {
      status,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export function compressImageFile(file: File, maxWidth = 1000, quality = 0.72): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Failed to read image file'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Invalid image format'));
      img.onload = () => {
        const scale = Math.min(1, maxWidth / Math.max(img.width, 1));
        const width = Math.round(img.width * scale);
        const height = Math.round(img.height * scale);
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Canvas context unavailable'));
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        const dataUrl = canvas.toDataURL('image/jpeg', quality);
        resolve(dataUrl);
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

export function sanitizePartnerWebsiteUrl(raw?: string): string {
  const trimmed = (raw || '').trim().slice(0, 300);
  if (!trimmed) return '';
  if (trimmed.startsWith('https://') || trimmed.startsWith('http://')) {
    return trimmed;
  }
  return `https://${trimmed}`.slice(0, 300);
}

export function processPartnerLogoFile(file: File): Promise<string> {
  if (file.type === 'image/svg+xml' || file.name.toLowerCase().endsWith('.svg')) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error('Failed to read SVG logo'));
      reader.onload = () => {
        const rawSvg = String(reader.result || '').trim();
        if (!rawSvg.toLowerCase().includes('<svg')) {
          reject(new Error('Invalid SVG file'));
          return;
        }
        // Strip script tags and inline event handlers before encoding as data URI for <img>
        const cleaned = rawSvg
          .replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, '')
          .replace(/\son[a-z]+\s*=\s*(['"])[\s\S]*?\1/gi, '');
        const encoded = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(cleaned)}`;
        if (encoded.length > 340000) {
          reject(new Error('SVG file is too large (max ~250KB).'));
          return;
        }
        resolve(encoded);
      };
      reader.readAsText(file);
    });
  }

  const preserveAlpha = file.type === 'image/png' || file.type === 'image/webp';
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Failed to read logo file'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Invalid image format'));
      img.onload = () => {
        const maxDim = 420;
        const scale = Math.min(1, maxDim / Math.max(img.width, img.height, 1));
        const width = Math.max(1, Math.round(img.width * scale));
        const height = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Canvas context unavailable'));
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        const dataUrl = preserveAlpha
          ? canvas.toDataURL('image/png')
          : canvas.toDataURL('image/jpeg', 0.82);
        resolve(dataUrl);
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

export function loadLocalPartners(): PartnerItem[] {
  try {
    const raw = localStorage.getItem(LOCAL_PARTNERS_KEY);
    if (!raw) {
      localStorage.setItem(LOCAL_PARTNERS_KEY, JSON.stringify(INITIAL_PARTNERS));
      return INITIAL_PARTNERS;
    }
    const parsed = JSON.parse(raw) as unknown;
    if (Array.isArray(parsed) && parsed.length > 0) {
      return (parsed as PartnerItem[]).sort((a, b) => (a.sortOrder ?? 99) - (b.sortOrder ?? 99));
    }
  } catch {
    // Fallback to starter partners
  }
  return INITIAL_PARTNERS;
}

export function saveLocalPartners(items: PartnerItem[]): void {
  try {
    localStorage.setItem(LOCAL_PARTNERS_KEY, JSON.stringify(items));
  } catch {
    // Ignore storage quota errors
  }
}

function normalizePartnerForBlueprint(
  input: Partial<PartnerItem> & { id?: string },
  fallbackSortOrder: number
): Omit<PartnerItem, 'createdAt' | 'updatedAt'> {
  const safeId = sanitizeId(input.id || `partner-${Date.now()}`);
  const nameRu = (input.nameRu || input.nameTj || input.nameEn || 'Партнёр организации')
    .trim()
    .slice(0, 180);
  const nameTj = (input.nameTj || nameRu).trim().slice(0, 180);
  const nameEn = (input.nameEn || nameRu).trim().slice(0, 180);
  const shortCode = (input.shortCode || nameEn.slice(0, 10) || 'PARTNER')
    .trim()
    .toUpperCase()
    .slice(0, 24);
  const category: PartnerItem['category'] = VALID_PARTNER_CATEGORIES.includes(
    input.category as PartnerItem['category']
  )
    ? (input.category as PartnerItem['category'])
    : 'international';
  const emblemKey: PartnerEmblemKey = VALID_EMBLEMS.includes(input.emblemKey as PartnerEmblemKey)
    ? (input.emblemKey as PartnerEmblemKey)
    : 'custom';
  const logoUrl = (input.logoUrl || '').slice(0, 350000);
  const websiteUrl = sanitizePartnerWebsiteUrl(input.websiteUrl);

  return {
    id: safeId,
    nameRu: nameRu.length >= 2 ? nameRu : `${nameRu} ..`,
    nameTj: nameTj.length >= 2 ? nameTj : `${nameTj} ..`,
    nameEn: nameEn.length >= 2 ? nameEn : `${nameEn} ..`,
    shortCode: shortCode || 'PARTNER',
    category,
    emblemKey,
    logoUrl,
    websiteUrl,
    sortOrder: typeof input.sortOrder === 'number' ? input.sortOrder : fallbackSortOrder,
  };
}

export function subscribeToPartners(
  onData: (partners: PartnerItem[], source: 'firestore' | 'local') => void
): () => void {
  const partnersRef = collection(db, 'partners');
  const q = query(partnersRef, orderBy('sortOrder', 'asc'));

  return onSnapshot(
    q,
    (snapshot) => {
      if (snapshot.empty) {
        onData(loadLocalPartners(), 'local');
        return;
      }
      const list = snapshot.docs.map((docSnap) => docSnap.data() as PartnerItem);
      saveLocalPartners(list);
      onData(list, 'firestore');
    },
    (error) => {
      console.warn('Firestore partners listener fallback to local cache:', error.message);
      onData(loadLocalPartners(), 'local');
    }
  );
}

async function ensureStarterPartnersSeededInFirestore(baseList: PartnerItem[]): Promise<void> {
  const existingSnap = await getDocs(collection(db, 'partners'));
  if (!existingSnap.empty) return;

  for (let i = 0; i < baseList.length; i += 1) {
    const normalized = normalizePartnerForBlueprint(baseList[i], i + 1);
    await setDoc(doc(db, 'partners', normalized.id), {
      ...normalized,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  }
}

export async function savePartnerItem(
  partnerInput: Partial<PartnerItem> & { id?: string },
  isCloudEditor: boolean
): Promise<{ savedTo: 'firestore' | 'local'; partner: PartnerItem }> {
  const currentLocal = loadLocalPartners();
  const normalized = normalizePartnerForBlueprint(partnerInput, currentLocal.length + 1);

  const existsLocally = currentLocal.some((item) => item.id === normalized.id);
  const updatedLocal = existsLocally
    ? currentLocal.map((item) => (item.id === normalized.id ? normalized : item))
    : [...currentLocal, normalized];
  saveLocalPartners(updatedLocal);

  if (isCloudEditor && auth.currentUser) {
    const docPath = `partners/${normalized.id}`;
    try {
      await ensureStarterPartnersSeededInFirestore(currentLocal);
      const docRef = doc(db, 'partners', normalized.id);
      const existingDoc = await getDoc(docRef);
      if (existingDoc.exists()) {
        await updateDoc(docRef, {
          nameRu: normalized.nameRu,
          nameTj: normalized.nameTj,
          nameEn: normalized.nameEn,
          shortCode: normalized.shortCode,
          category: normalized.category,
          emblemKey: normalized.emblemKey,
          logoUrl: normalized.logoUrl || '',
          websiteUrl: normalized.websiteUrl || '',
          sortOrder: normalized.sortOrder,
          updatedAt: serverTimestamp(),
        });
      } else {
        await setDoc(docRef, {
          ...normalized,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }
      return { savedTo: 'firestore', partner: normalized };
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, docPath);
    }
  }

  return { savedTo: 'local', partner: normalized };
}

export async function deletePartnerItem(
  id: string,
  isCloudEditor: boolean
): Promise<'firestore' | 'local'> {
  const safeId = sanitizeId(id);
  const currentLocal = loadLocalPartners();
  const filtered = currentLocal.filter((item) => item.id !== safeId);
  saveLocalPartners(filtered);

  if (isCloudEditor && auth.currentUser) {
    const path = `partners/${safeId}`;
    try {
      await ensureStarterPartnersSeededInFirestore(currentLocal);
      await deleteDoc(doc(db, 'partners', safeId));
      return 'firestore';
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, path);
    }
  }

  return 'local';
}

const VALID_TEAM_DEPARTMENTS: TeamDepartment[] = [
  'leadership',
  'legal',
  'projects',
  'finance',
  'it',
  'programs',
  'volunteers',
];

export function computeInitialsFromName(name: string): string {
  const words = name
    .trim()
    .split(/\s+/)
    .filter((w) => w.length > 0);
  if (words.length === 0) return 'ЧҲ';
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return `${words[0][0] || ''}${words[1][0] || ''}`.toUpperCase().slice(0, 6);
}

export function processTeamPhotoFile(file: File): Promise<string> {
  return compressImageFile(file, 560, 0.8);
}

export function loadLocalTeamMembers(): TeamMemberItem[] {
  try {
    const raw = localStorage.getItem(LOCAL_TEAM_KEY);
    if (!raw) {
      localStorage.setItem(LOCAL_TEAM_KEY, JSON.stringify(INITIAL_TEAM_MEMBERS));
      return INITIAL_TEAM_MEMBERS;
    }
    const parsed = JSON.parse(raw) as unknown;
    if (Array.isArray(parsed) && parsed.length > 0) {
      return (parsed as TeamMemberItem[]).sort((a, b) => (a.sortOrder ?? 99) - (b.sortOrder ?? 99));
    }
  } catch {
    // Fallback to initial team list
  }
  return INITIAL_TEAM_MEMBERS;
}

export function saveLocalTeamMembers(items: TeamMemberItem[]): void {
  try {
    const sorted = [...items].sort((a, b) => (a.sortOrder ?? 99) - (b.sortOrder ?? 99));
    localStorage.setItem(LOCAL_TEAM_KEY, JSON.stringify(sorted));
  } catch {
    // Ignore quota errors
  }
}

function normalizeTeamMemberForBlueprint(
  input: Partial<TeamMemberItem> & { id?: string },
  fallbackSortOrder: number
): Omit<TeamMemberItem, 'createdAt' | 'updatedAt'> {
  const safeId = sanitizeId(input.id || `team-${Date.now()}`);
  const nameRu = (input.nameRu || input.nameTj || input.nameEn || 'Сотрудник организации')
    .trim()
    .slice(0, 160);
  const nameTj = (input.nameTj || nameRu).trim().slice(0, 160);
  const nameEn = (input.nameEn || nameRu).trim().slice(0, 160);

  const roleRu = (input.roleRu || input.roleTj || input.roleEn || 'Специалист').trim().slice(0, 160);
  const roleTj = (input.roleTj || roleRu).trim().slice(0, 160);
  const roleEn = (input.roleEn || roleRu).trim().slice(0, 160);

  const department: TeamDepartment = VALID_TEAM_DEPARTMENTS.includes(
    input.department as TeamDepartment
  )
    ? (input.department as TeamDepartment)
    : 'programs';

  const bioRuRaw = (input.bioRu || input.bioTj || input.bioEn || roleRu).trim();
  const bioRu = (bioRuRaw.length >= 10 ? bioRuRaw : `${bioRuRaw} · ОО «Чашмаи Ҳаёт»`).slice(0, 3000);
  const bioTjRaw = (input.bioTj || bioRu).trim();
  const bioTj = (bioTjRaw.length >= 10 ? bioTjRaw : `${bioTjRaw} · ТҶ «Чашмаи Ҳаёт»`).slice(0, 3000);
  const bioEnRaw = (input.bioEn || bioRu).trim();
  const bioEn = (bioEnRaw.length >= 10 ? bioEnRaw : `${bioEnRaw} · PO Chashmai Hayot`).slice(0, 3000);

  const quoteRu = (input.quoteRu || '').trim().slice(0, 600);
  const quoteTj = (input.quoteTj || quoteRu).trim().slice(0, 600);
  const quoteEn = (input.quoteEn || quoteRu).trim().slice(0, 600);

  const contactEmail = (input.contactEmail || '').trim().slice(0, 160);
  const contactPhone = (input.contactPhone || '').trim().slice(0, 40);
  const photoUrl = (input.photoUrl || '').trim().slice(0, 350000);
  const initials = (input.initials || computeInitialsFromName(nameRu))
    .trim()
    .toUpperCase()
    .slice(0, 6);
  const sortOrder =
    typeof input.sortOrder === 'number' && Number.isFinite(input.sortOrder)
      ? Math.max(1, Math.min(999, Math.round(input.sortOrder)))
      : fallbackSortOrder;

  return {
    id: safeId,
    nameRu: nameRu.length >= 2 ? nameRu : `${nameRu} ..`,
    nameTj: nameTj.length >= 2 ? nameTj : `${nameTj} ..`,
    nameEn: nameEn.length >= 2 ? nameEn : `${nameEn} ..`,
    roleRu: roleRu.length >= 2 ? roleRu : `${roleRu} ..`,
    roleTj: roleTj.length >= 2 ? roleTj : `${roleTj} ..`,
    roleEn: roleEn.length >= 2 ? roleEn : `${roleEn} ..`,
    department,
    bioRu,
    bioTj,
    bioEn,
    quoteRu,
    quoteTj,
    quoteEn,
    contactEmail,
    contactPhone,
    photoUrl,
    initials: initials || 'ЧҲ',
    sortOrder,
  };
}

export function subscribeToTeamMembers(
  onData: (members: TeamMemberItem[], source: 'firestore' | 'local') => void
): () => void {
  const teamRef = collection(db, 'team');
  const q = query(teamRef, orderBy('sortOrder', 'asc'));

  return onSnapshot(
    q,
    (snapshot) => {
      if (snapshot.empty) {
        onData(loadLocalTeamMembers(), 'local');
        return;
      }
      const list = snapshot.docs.map((docSnap) => docSnap.data() as TeamMemberItem);
      saveLocalTeamMembers(list);
      onData(list, 'firestore');
    },
    (error) => {
      console.warn('Firestore team listener fallback to local cache:', error.message);
      onData(loadLocalTeamMembers(), 'local');
    }
  );
}

async function ensureStarterTeamSeededInFirestore(baseList: TeamMemberItem[]): Promise<void> {
  const existingSnap = await getDocs(collection(db, 'team'));
  if (!existingSnap.empty) return;

  for (let i = 0; i < baseList.length; i += 1) {
    const normalized = normalizeTeamMemberForBlueprint(baseList[i], i + 1);
    await setDoc(doc(db, 'team', normalized.id), {
      ...normalized,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  }
}

export async function saveTeamMemberItem(
  memberInput: Partial<TeamMemberItem> & { id?: string },
  isCloudEditor: boolean
): Promise<{ savedTo: 'firestore' | 'local'; member: TeamMemberItem }> {
  const currentLocal = loadLocalTeamMembers();
  const normalized = normalizeTeamMemberForBlueprint(memberInput, currentLocal.length + 1);

  const existsLocally = currentLocal.some((item) => item.id === normalized.id);
  const updatedLocal = (
    existsLocally
      ? currentLocal.map((item) => (item.id === normalized.id ? normalized : item))
      : [...currentLocal, normalized]
  ).sort((a, b) => (a.sortOrder ?? 99) - (b.sortOrder ?? 99));
  saveLocalTeamMembers(updatedLocal);

  if (isCloudEditor && auth.currentUser) {
    const docPath = `team/${normalized.id}`;
    try {
      await ensureStarterTeamSeededInFirestore(currentLocal);
      const docRef = doc(db, 'team', normalized.id);
      const existingDoc = await getDoc(docRef);
      if (existingDoc.exists()) {
        await updateDoc(docRef, {
          nameRu: normalized.nameRu,
          nameTj: normalized.nameTj,
          nameEn: normalized.nameEn,
          roleRu: normalized.roleRu,
          roleTj: normalized.roleTj,
          roleEn: normalized.roleEn,
          department: normalized.department,
          bioRu: normalized.bioRu,
          bioTj: normalized.bioTj,
          bioEn: normalized.bioEn,
          quoteRu: normalized.quoteRu,
          quoteTj: normalized.quoteTj,
          quoteEn: normalized.quoteEn,
          contactEmail: normalized.contactEmail,
          contactPhone: normalized.contactPhone,
          photoUrl: normalized.photoUrl,
          initials: normalized.initials,
          sortOrder: normalized.sortOrder,
          updatedAt: serverTimestamp(),
        });
      } else {
        await setDoc(docRef, {
          ...normalized,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }
      return { savedTo: 'firestore', member: normalized };
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, docPath);
    }
  }

  return { savedTo: 'local', member: normalized };
}

export async function deleteTeamMemberItem(
  id: string,
  isCloudEditor: boolean
): Promise<'firestore' | 'local'> {
  const safeId = sanitizeId(id);
  const currentLocal = loadLocalTeamMembers();
  const filtered = currentLocal.filter((item) => item.id !== safeId);
  saveLocalTeamMembers(filtered);

  if (isCloudEditor && auth.currentUser) {
    const path = `team/${safeId}`;
    try {
      await ensureStarterTeamSeededInFirestore(currentLocal);
      await deleteDoc(doc(db, 'team', safeId));
      return 'firestore';
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, path);
    }
  }

  return 'local';
}

// ============================================================================
// CERTIFICATES (Public Read · Editor/Admin Cloud & Local Persistence)
// ============================================================================

export async function processCertificateImageFile(file: File): Promise<string> {
  const firstPass = await compressImageFile(file, 1000, 0.78);
  if (firstPass.length <= 340000) return firstPass;
  const secondPass = await compressImageFile(file, 780, 0.65);
  return secondPass.slice(0, 350000);
}

function normalizeLocalizedRecord(
  input: Partial<Record<Language, string>> | undefined,
  fallback: Record<Language, string>,
  minLen: number,
  maxLen: number
): Record<Language, string> {
  const ruRaw = (input?.ru ?? input?.tj ?? input?.en ?? fallback.ru).trim();
  const ru = (ruRaw.length >= minLen ? ruRaw : fallback.ru).slice(0, maxLen);
  const tjRaw = (input?.tj ?? ru).trim();
  const tj = (tjRaw.length >= minLen ? tjRaw : ru).slice(0, maxLen);
  const enRaw = (input?.en ?? ru).trim();
  const en = (enRaw.length >= minLen ? enRaw : ru).slice(0, maxLen);
  return { ru, tj, en };
}

export function loadLocalCertificates(): CertificateItem[] {
  try {
    const raw = localStorage.getItem(LOCAL_CERTIFICATES_KEY);
    if (!raw) {
      localStorage.setItem(LOCAL_CERTIFICATES_KEY, JSON.stringify(INSTITUTIONAL_CERTIFICATES));
      return INSTITUTIONAL_CERTIFICATES;
    }
    const parsed = JSON.parse(raw) as unknown;
    if (Array.isArray(parsed) && parsed.length > 0) {
      return (parsed as CertificateItem[]).sort((a, b) => (a.sortOrder ?? 99) - (b.sortOrder ?? 99));
    }
  } catch {
    // Fallback to starter certificates
  }
  return INSTITUTIONAL_CERTIFICATES;
}

export function saveLocalCertificates(items: CertificateItem[]): void {
  try {
    const sorted = [...items].sort((a, b) => (a.sortOrder ?? 99) - (b.sortOrder ?? 99));
    localStorage.setItem(LOCAL_CERTIFICATES_KEY, JSON.stringify(sorted));
  } catch {
    // Ignore storage quota issues
  }
}

function normalizeCertificateForBlueprint(
  input: Partial<CertificateItem> & { id?: string },
  fallbackSortOrder: number
): Omit<CertificateItem, 'createdAt' | 'updatedAt'> {
  const safeId = sanitizeId(input.id || `cert-${Date.now()}`);
  const yearRaw = (input.year || String(new Date().getFullYear())).trim();
  const year = (yearRaw.length >= 2 ? yearRaw : '2025').slice(0, 24);
  const imageUrl = (input.imageUrl || '').trim().slice(0, 350000);
  const validRotations: Array<0 | 90 | 180 | 270> = [0, 90, 180, 270];
  const rotation: 0 | 90 | 180 | 270 = validRotations.includes(input.rotation as 0 | 90 | 180 | 270)
    ? (input.rotation as 0 | 90 | 180 | 270)
    : 0;
  const sortOrder =
    typeof input.sortOrder === 'number' && Number.isFinite(input.sortOrder)
      ? Math.max(1, Math.min(999, Math.round(input.sortOrder)))
      : fallbackSortOrder;

  const issuer = normalizeLocalizedRecord(
    input.issuer,
    {
      ru: 'ОО «Чашмаи Ҳаёт»',
      tj: 'ТҶ «Чашмаи Ҳаёт»',
      en: 'PO Chashmai Hayot',
    },
    2,
    240
  );
  const title = normalizeLocalizedRecord(
    input.title,
    {
      ru: 'Сертификат партнёрства',
      tj: 'Шаҳодатномаи шарикӣ',
      en: 'Certificate of Partnership',
    },
    2,
    240
  );
  const description = normalizeLocalizedRecord(
    input.description,
    {
      ru: 'Документ подтверждён в архиве ОО «Чашмаи Ҳаёт».',
      tj: 'Ҳуҷҷат дар бойгонии ТҶ «Чашмаи Ҳаёт» тасдиқ шудааст.',
      en: 'Verified institutional document of PO Chashmai Hayot.',
    },
    2,
    2000
  );

  return {
    id: safeId,
    year,
    imageUrl,
    rotation,
    sortOrder,
    issuer,
    title,
    description,
  };
}

export function subscribeToCertificates(
  onData: (certs: CertificateItem[], source: 'firestore' | 'local') => void
): () => void {
  const certsRef = collection(db, 'certificates');
  const q = query(certsRef, orderBy('sortOrder', 'asc'));

  return onSnapshot(
    q,
    (snapshot) => {
      if (snapshot.empty) {
        onData(loadLocalCertificates(), 'local');
        return;
      }
      const list = snapshot.docs.map((docSnap) => docSnap.data() as CertificateItem);
      saveLocalCertificates(list);
      onData(list, 'firestore');
    },
    (error) => {
      console.warn('Firestore certificates listener fallback to local cache:', error.message);
      onData(loadLocalCertificates(), 'local');
    }
  );
}

async function ensureStarterCertificatesSeededInFirestore(baseList: CertificateItem[]): Promise<void> {
  const existingSnap = await getDocs(collection(db, 'certificates'));
  if (!existingSnap.empty) return;

  for (let i = 0; i < baseList.length; i += 1) {
    const normalized = normalizeCertificateForBlueprint(baseList[i], i + 1);
    await setDoc(doc(db, 'certificates', normalized.id), {
      ...normalized,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  }
}

export async function saveCertificateItem(
  certInput: Partial<CertificateItem> & { id?: string },
  isCloudEditor: boolean
): Promise<{ savedTo: 'firestore' | 'local'; certificate: CertificateItem }> {
  const currentLocal = loadLocalCertificates();
  const normalized = normalizeCertificateForBlueprint(certInput, currentLocal.length + 1);

  const existsLocally = currentLocal.some((item) => item.id === normalized.id);
  const updatedLocal = (
    existsLocally
      ? currentLocal.map((item) => (item.id === normalized.id ? normalized : item))
      : [...currentLocal, normalized]
  ).sort((a, b) => (a.sortOrder ?? 99) - (b.sortOrder ?? 99));
  saveLocalCertificates(updatedLocal);

  if (isCloudEditor && auth.currentUser) {
    const docPath = `certificates/${normalized.id}`;
    try {
      await ensureStarterCertificatesSeededInFirestore(currentLocal);
      const docRef = doc(db, 'certificates', normalized.id);
      const existingDoc = await getDoc(docRef);
      if (existingDoc.exists()) {
        await updateDoc(docRef, {
          year: normalized.year,
          imageUrl: normalized.imageUrl,
          rotation: normalized.rotation,
          sortOrder: normalized.sortOrder,
          issuer: normalized.issuer,
          title: normalized.title,
          description: normalized.description,
          updatedAt: serverTimestamp(),
        });
      } else {
        await setDoc(docRef, {
          ...normalized,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }
      return { savedTo: 'firestore', certificate: normalized };
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, docPath);
    }
  }

  return { savedTo: 'local', certificate: normalized };
}

export async function deleteCertificateItem(
  id: string,
  isCloudEditor: boolean
): Promise<'firestore' | 'local'> {
  const safeId = sanitizeId(id);
  const currentLocal = loadLocalCertificates();
  const filtered = currentLocal.filter((item) => item.id !== safeId);
  saveLocalCertificates(filtered);

  if (isCloudEditor && auth.currentUser) {
    const path = `certificates/${safeId}`;
    try {
      await ensureStarterCertificatesSeededInFirestore(currentLocal);
      await deleteDoc(doc(db, 'certificates', safeId));
      return 'firestore';
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, path);
    }
  }

  return 'local';
}

// ============================================================================
// SITE CONFIGURATION (Metrics, Charts, PSEA Focal Points, Contacts, Copy)
// ============================================================================

export function normalizeSiteConfigForBlueprint(
  input?: Partial<SiteConfigData> | null
): Omit<SiteConfigData, 'updatedAt'> {
  const base = DEFAULT_SITE_CONFIG;
  const src = input || {};

  const beneficiariesRaw = (src.beneficiariesCount ?? base.beneficiariesCount).trim();
  const beneficiariesCount = (beneficiariesRaw || base.beneficiariesCount).slice(0, 40);

  const yearlySource =
    Array.isArray(src.yearlyReach) && src.yearlyReach.length > 0 ? src.yearlyReach : base.yearlyReach;
  const yearlyReach: YearlyReachPoint[] = yearlySource.slice(0, 12).map((row, idx) => ({
    year: String(row.year || `202${idx + 1}`).trim().slice(0, 16) || `202${idx + 1}`,
    count: Math.max(0, Math.round(Number(row.count) || 0)),
  }));

  const categoriesSource =
    Array.isArray(src.aidCategories) && src.aidCategories.length > 0
      ? src.aidCategories
      : base.aidCategories;
  const aidCategories: AidCategorySlice[] = categoriesSource.slice(0, 10).map((item, idx) => ({
    id: sanitizeId(item.id || `cat-${idx + 1}`).slice(0, 64),
    percent: Math.max(0, Math.min(100, Math.round(Number(item.percent) || 0))),
    count: Math.max(0, Math.round(Number(item.count) || 0)),
    color: (item.color || '#0D5C54').trim().slice(0, 24),
    label: normalizeLocalizedRecord(
      item.label,
      base.aidCategories[idx % base.aidCategories.length].label,
      1,
      160
    ),
  }));

  const districtsSource =
    Array.isArray(src.districtDistribution) && src.districtDistribution.length > 0
      ? src.districtDistribution
      : base.districtDistribution;
  const defaultDistrictProgram = {
    ru: 'Правовая, психологическая и информационная поддержка семей в целевом районе.',
    tj: 'Кӯмаки ҳуқуқӣ, равонӣ ва иттилоотӣ ба оилаҳо дар ноҳияи мақсаднок.',
    en: 'Legal, psychosocial, and community outreach programs in this target district.',
  };

  const districtDistribution: DistrictReachItem[] = districtsSource.slice(0, 14).map((item, idx) => {
    const matchedDefault =
      base.districtDistribution.find((d) => d.id === item.id) ||
      base.districtDistribution[idx % base.districtDistribution.length];
    return {
      id: sanitizeId(item.id || `dist-${idx + 1}`).slice(0, 64),
      count: Math.max(0, Math.round(Number(item.count) || 0)),
      color: (item.color || '#0D5C54').trim().slice(0, 24),
      label: normalizeLocalizedRecord(item.label, matchedDefault.label, 1, 160),
      program: normalizeLocalizedRecord(
        item.program,
        matchedDefault.program || defaultDistrictProgram,
        2,
        400
      ),
    };
  });

  const pseaOfficers = normalizeLocalizedRecord(src.pseaOfficers, base.pseaOfficers, 2, 240);
  const pseaEmailRaw = (src.pseaEmail ?? base.pseaEmail).trim();
  const pseaEmail = (pseaEmailRaw.length >= 3 ? pseaEmailRaw : base.pseaEmail).slice(0, 160);
  const pseaDropbox = normalizeLocalizedRecord(src.pseaDropbox, base.pseaDropbox, 2, 300);

  const phone1Raw = (src.contactPhone1 ?? base.contactPhone1).trim();
  const contactPhone1 = (phone1Raw.length >= 3 ? phone1Raw : base.contactPhone1).slice(0, 40);
  const contactPhone2 = (src.contactPhone2 ?? base.contactPhone2).trim().slice(0, 40);
  const emailRaw = (src.contactEmail ?? base.contactEmail).trim();
  const contactEmail = (emailRaw.length >= 3 ? emailRaw : base.contactEmail).slice(0, 160);
  const contactAddress = normalizeLocalizedRecord(src.contactAddress, base.contactAddress, 2, 300);
  const workingHours = normalizeLocalizedRecord(src.workingHours, base.workingHours, 2, 180);

  const heroTitle = normalizeLocalizedRecord(src.heroTitle, base.heroTitle, 3, 300);
  const heroSubtitle = normalizeLocalizedRecord(src.heroSubtitle, base.heroSubtitle, 5, 1000);
  const aboutLead = normalizeLocalizedRecord(src.aboutLead, base.aboutLead, 5, 1000);

  const botGreeting = normalizeLocalizedRecord(
    src.botGreeting,
    base.botGreeting || base.heroSubtitle,
    5,
    1000
  );

  const baseFaq = base.botFaq || [];
  const faqSource = Array.isArray(src.botFaq) ? src.botFaq : baseFaq;
  const fallbackFaqQuestion = { ru: 'Вопрос', tj: 'Савол', en: 'Question' };
  const fallbackFaqAnswer = { ru: 'Подробности у специалиста.', tj: 'Маълумоти бештар аз мутахассис.', en: 'Details available from our team.' };

  const botFaq: BotFaqItem[] = faqSource.slice(0, 12).map((item, idx) => {
    const matchedDef = baseFaq.find((d) => d.id === item.id) || baseFaq[idx % Math.max(1, baseFaq.length)];
    return {
      id: sanitizeId(item.id || `faq-${idx + 1}`).slice(0, 64),
      keywords: String(item.keywords ?? matchedDef?.keywords ?? '')
        .trim()
        .slice(0, 240),
      question: normalizeLocalizedRecord(
        item.question,
        matchedDef?.question || fallbackFaqQuestion,
        2,
        240
      ),
      answer: normalizeLocalizedRecord(
        item.answer,
        matchedDef?.answer || fallbackFaqAnswer,
        2,
        1500
      ),
    };
  });

  return {
    id: 'main',
    beneficiariesCount,
    yearlyReach,
    aidCategories,
    districtDistribution,
    pseaOfficers,
    pseaEmail,
    pseaDropbox,
    contactPhone1,
    contactPhone2,
    contactEmail,
    contactAddress,
    workingHours,
    heroTitle,
    heroSubtitle,
    aboutLead,
    botGreeting,
    botFaq,
  };
}

export function loadLocalSiteConfig(): SiteConfigData {
  try {
    const raw = localStorage.getItem(LOCAL_SITE_CONFIG_KEY);
    if (!raw) {
      localStorage.setItem(LOCAL_SITE_CONFIG_KEY, JSON.stringify(DEFAULT_SITE_CONFIG));
      return DEFAULT_SITE_CONFIG;
    }
    const parsed = JSON.parse(raw) as Partial<SiteConfigData>;
    return normalizeSiteConfigForBlueprint(parsed);
  } catch {
    return DEFAULT_SITE_CONFIG;
  }
}

export function saveLocalSiteConfig(config: SiteConfigData): void {
  try {
    const normalized = normalizeSiteConfigForBlueprint(config);
    localStorage.setItem(LOCAL_SITE_CONFIG_KEY, JSON.stringify(normalized));
  } catch {
    // Ignore storage quota issues
  }
}

export function resetLocalSiteConfig(): SiteConfigData {
  saveLocalSiteConfig(DEFAULT_SITE_CONFIG);
  return DEFAULT_SITE_CONFIG;
}

export function subscribeToSiteConfig(
  onData: (config: SiteConfigData, source: 'firestore' | 'local') => void
): () => void {
  const ref = doc(db, 'siteConfig', 'main');
  return onSnapshot(
    ref,
    (snapshot) => {
      if (!snapshot.exists()) {
        onData(loadLocalSiteConfig(), 'local');
        return;
      }
      const normalized = normalizeSiteConfigForBlueprint(snapshot.data() as Partial<SiteConfigData>);
      saveLocalSiteConfig(normalized);
      onData(normalized, 'firestore');
    },
    (error) => {
      console.warn('Firestore siteConfig listener fallback to local cache:', error.message);
      onData(loadLocalSiteConfig(), 'local');
    }
  );
}

export async function saveSiteConfig(
  configInput: Partial<SiteConfigData>,
  isCloudEditor: boolean
): Promise<{ savedTo: 'firestore' | 'local'; config: SiteConfigData }> {
  const normalized = normalizeSiteConfigForBlueprint(configInput);
  saveLocalSiteConfig(normalized);

  if (isCloudEditor && auth.currentUser) {
    const path = 'siteConfig/main';
    try {
      const docRef = doc(db, 'siteConfig', 'main');
      const existingSnap = await getDoc(docRef);
      if (existingSnap.exists()) {
        await updateDoc(docRef, {
          beneficiariesCount: normalized.beneficiariesCount,
          yearlyReach: normalized.yearlyReach,
          aidCategories: normalized.aidCategories,
          districtDistribution: normalized.districtDistribution,
          pseaOfficers: normalized.pseaOfficers,
          pseaEmail: normalized.pseaEmail,
          pseaDropbox: normalized.pseaDropbox,
          contactPhone1: normalized.contactPhone1,
          contactPhone2: normalized.contactPhone2,
          contactEmail: normalized.contactEmail,
          contactAddress: normalized.contactAddress,
          workingHours: normalized.workingHours,
          heroTitle: normalized.heroTitle,
          heroSubtitle: normalized.heroSubtitle,
          aboutLead: normalized.aboutLead,
          botGreeting: normalized.botGreeting,
          botFaq: normalized.botFaq,
          updatedAt: serverTimestamp(),
        });
      } else {
        await setDoc(docRef, {
          ...normalized,
          updatedAt: serverTimestamp(),
        });
      }
      return { savedTo: 'firestore', config: normalized };
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, path);
    }
  }

  return { savedTo: 'local', config: normalized };
}

