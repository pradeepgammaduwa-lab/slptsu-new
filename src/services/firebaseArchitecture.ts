/**
 * SLPTSU Backend Integration Architecture Blueprint (Firebase-Ready)
 *
 * Current runtime status: DEMO_IN_MEMORY (Firebase is not yet provisioned).
 * Sensitive records (NICs, employee numbers, welfare claims, audit logs, and sessions)
 * are strictly held in React memory only and are NEVER persisted to browser localStorage.
 *
 * When Firebase is configured, bind this architecture to:
 * - Firebase Authentication (Email/Password + Custom Claims for RBAC roles)
 * - Cloud Firestore (Collections listed below with server-enforced Security Rules)
 * - Firebase Storage (Validated PDF/image uploads with owner + role storage rules)
 */

export const BACKEND_STATUS = {
  isFirebaseConfigured: false,
  mode: 'DEMO_PREVIEW' as const,
  storagePolicy: 'Sensitive records kept in memory only (no browser localStorage for PII/sessions).',
};

export const FIRESTORE_COLLECTIONS = {
  adminUsers: 'admin_users',
  members: 'members',
  membershipApplications: 'membership_applications',
  news: 'news_articles',
  announcements: 'announcements',
  events: 'events',
  documents: 'documents',
  welfareRequests: 'welfare_requests',
  auditLogs: 'audit_logs',
  websiteSettings: 'website_settings',
} as const;

export const FIREBASE_STORAGE_PATHS = {
  newsImages: 'public/news_images/{articleId}/{fileName}',
  eventImages: 'public/event_images/{eventId}/{fileName}',
  officialDocuments: 'public/documents/{docId}/{fileName}',
  welfareSupportingDocs: 'private/welfare_requests/{memberUid}/{requestId}/{fileName}',
  leaderPortraits: 'public/leadership/{leaderId}/{fileName}',
} as const;

export const RECOMMENDED_SECURITY_PRINCIPLES = [
  'Enforce Firebase Authentication and custom role claims (SUPER_ADMIN, ADMIN, WELFARE_OFFICER, EDITOR, VIEWER) in Firestore Security Rules — never rely on frontend route guards alone.',
  'Restrict /members/{memberUid} reads so members can only read their own record and update only telephone, email, and residentialAddress.',
  'Block public administrator sign-up; only SUPER_ADMIN via Cloud Function / Admin SDK may provision or alter administrator roles.',
  'Protect /welfare_requests so members can create requests with status == "Submitted" only and cannot self-approve or alter adminNotes.',
  'Enforce Firebase Storage size limits (<= 5MB PDF, <= 2MB images) and MIME type checks at storage.rules level.',
  'Write immutable server-timestamped entries to /audit_logs for every member edit, application approval, welfare status change, and role assignment.',
] as const;
