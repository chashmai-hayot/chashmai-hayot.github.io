// Phase 0 Payload-First Security Test Specification for Firestore Rules
// Verifies the "Dirty Dozen" adversarial payloads against firestore.rules

export const DIRTY_DOZEN_CASES = [
  { name: 'Unauthenticated news write', path: '/news/news-1', op: 'create', expected: 'PERMISSION_DENIED' },
  { name: 'Unverified admin email spoof', path: '/news/news-2', op: 'create', expected: 'PERMISSION_DENIED' },
  { name: 'Shadow field injection on news', path: '/news/news-3', op: 'create', expected: 'PERMISSION_DENIED' },
  { name: 'Oversized path ID poisoning', path: `/news/${'a'.repeat(140)}`, op: 'create', expected: 'PERMISSION_DENIED' },
  { name: 'Cross-user PII feedback read', path: '/feedback/fb-other', op: 'get', expected: 'PERMISSION_DENIED' },
  { name: 'Blanket feedback list scraping', path: '/feedback', op: 'list', expected: 'PERMISSION_DENIED' },
  { name: 'Feedback initial status spoofing', path: '/feedback/fb-1', op: 'create', expected: 'PERMISSION_DENIED' },
  { name: 'Immutable authorUid tamper', path: '/feedback/fb-1', op: 'update', expected: 'PERMISSION_DENIED' },
  { name: 'User self-assigned editor role', path: '/users/user-1', op: 'create', expected: 'PERMISSION_DENIED' },
  { name: 'User role escalation on update', path: '/users/user-1', op: 'update', expected: 'PERMISSION_DENIED' },
  { name: 'Client timestamp spoofing', path: '/news/news-4', op: 'create', expected: 'PERMISSION_DENIED' },
  { name: 'Unauthorized admin record write', path: '/admins/attacker', op: 'create', expected: 'PERMISSION_DENIED' },
] as const;
