/**
 * Central configuration for PO "Chashmai Hayot" web portal.
 * - Cloud synchronization defaults to Firebase Firestore (configured via firebase-applet-config.json).
 * - Optional Supabase REST settings below allow static GitHub Pages deployments to sync with Supabase
 *   if Firebase is not used. Leave blank to run with Firestore / localStorage demo mode.
 */
export const APP_CONFIG = {
  ORGANIZATION_NAME: 'ОО «Чашмаи Ҳаёт»',
  DEFAULT_LANGUAGE: 'ru' as const,
  BOOTSTRAP_ADMIN_EMAIL: 'abdulloevhasan965@gmail.com',

  // Optional Supabase REST integration for static GitHub Pages deployments
  SUPABASE_URL: '',
  SUPABASE_ANON_KEY: '',
  SUPABASE_NEWS_TABLE: 'news',
};
