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
import { INITIAL_SEED_NEWS } from '../data/ngoData';
import { auth, db, handleFirestoreError, OperationType } from '../firebase';
import type { FeedbackSubmission, NewsArticle, NewsCategory } from '../types';

const LOCAL_NEWS_KEY = 'chashmai_hayot_news_v1';
const LOCAL_FEEDBACK_KEY = 'chashmai_hayot_feedback_v1';

const VALID_CATEGORIES: NewsCategory[] = ['projects', 'women_rights', 'migration', 'education', 'events'];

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
