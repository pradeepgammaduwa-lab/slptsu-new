import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import {
  INITIAL_CONTACT_INFO,
  INITIAL_LEADERS,
  INITIAL_NEWS,
  INITIAL_PUBLICATIONS,
} from '../data/unionData';
import {
  INITIAL_ADMIN_USERS,
  INITIAL_ANNOUNCEMENTS,
  INITIAL_APPLICATIONS,
  INITIAL_AUDIT_LOGS,
  INITIAL_EVENTS,
  INITIAL_MEMBERS,
  INITIAL_WELFARE_REQUESTS,
  INITIAL_MEMBER_ACCOUNT_REQUESTS,
} from '../data/portalDemoData';
import type {
  AdminRole,
  AdminUser,
  AnnouncementItem,
  AuditLogEntry,
  ContactInfo,
  FinancialAssistanceCategory,
  Leader,
  MemberRecord,
  MembershipApplicationRecord,
  MemberAccountRequest,
  NewsArticle,
  NewsCategory,
  PublicationCategory,
  PublicationItem,
  SystemSettingsConfig,
  UnionEvent,
  WelfareRequest,
  WelfareRequestStatus,
} from '../types';
import { hasPermission } from '../utils/security';
import { auth, isFirebaseConfigured, testFirestoreConnection } from '../firebase';
import {
  signInWithMembershipOrEmail,
  signInWithGoogleCentralAdmin,
  signOutFirebase,
  normalizeMembershipNumber,
  type DualLoginResult,
} from '../services/firebaseAuthService';
import {
  fetchPublicCollections,
  fetchUserRoleDoc,
  fetchAdminCollections,
  fetchMemberOwnData,
  createMembershipApplicationInFirestore,
  saveNewsInFirestore,
  deleteNewsInFirestore,
  saveAnnouncementInFirestore,
  deleteAnnouncementInFirestore,
  saveEventInFirestore,
  deleteEventInFirestore,
  saveDocumentInFirestore,
  deleteDocumentInFirestore,
  saveMemberInFirestore,
  updateMemberContactInFirestore,
  createWelfareRequestInFirestore,
  updateWelfareStatusInFirestore,
  saveSystemSettingsInFirestore,
  appendAuditLogInFirestore,
} from '../services/firestoreService';

const DEFAULT_NEWS_CATEGORIES: NewsCategory[] = [
  'Union News',
  'Official Announcements',
  'Meetings',
  'Training Programmes',
  'Elections',
  'Member Welfare',
  'Important Circulars',
];

const DEFAULT_DOCUMENT_CATEGORIES: PublicationCategory[] = [
  'Constitution of the Union',
  'Membership Application',
  'Circulars',
  'Official Documents',
  'Official Letters',
  'Union Publications',
  'Training Materials',
  'Welfare Documents',
  'Other Publications',
];

const INITIAL_SYSTEM_SETTINGS: SystemSettingsConfig = {
  ...INITIAL_CONTACT_INFO,
  organizationNameTa: 'இலங்கை அஞ்சல் மற்றும் தொலைத்தொடர்பு சேவை சங்கம்',
  defaultLanguage: 'si',
  membershipIdPrefix: 'SLPTSU',
  requireCentralApproval: true,
  allowPublicApplications: true,
  autoTranslationApproved: true,
  newsCategories: DEFAULT_NEWS_CATEGORIES,
  documentCategories: DEFAULT_DOCUMENT_CATEGORIES,
};

const BOOTSTRAPPED_SUPER_ADMIN_EMAIL = 'pradeepgammaduwa@gmail.com';

interface PortalContextValue {
  /* Firebase Status */
  firebaseConfigured: boolean;
  firebaseConnected: boolean;
  firebaseUser: User | null;
  isLiveAdminSession: boolean;
  isLiveMemberSession: boolean;
  authLoading: boolean;

  /* Public & Shared Content */
  leaders: Leader[];
  articles: NewsArticle[];
  announcements: AnnouncementItem[];
  events: UnionEvent[];
  publications: PublicationItem[];
  contact: ContactInfo;
  systemSettings: SystemSettingsConfig;

  /* Admin & Member Protected Records (In-Memory Only — Never localStorage) */
  adminUsers: AdminUser[];
  members: MemberRecord[];
  applications: MembershipApplicationRecord[];
  welfareRequests: WelfareRequest[];
  auditLogs: AuditLogEntry[];

  /* Auth Sessions */
  currentAdmin: AdminUser | null;
  currentMember: MemberRecord | null;
  readNotificationIds: string[];

  /* Auth Actions (Live Firebase + Clearly Identified Demo Mode) */
  loginAdminFirebase: (email: string, password: string) => Promise<DualLoginResult>;
  loginAdminGoogle: () => Promise<DualLoginResult>;
  loginAdminDemo: (adminId: string) => void;
  logoutAdmin: () => void;
  loginMemberFirebase: (identifier: string, password: string) => Promise<DualLoginResult>;
  loginMemberDemo: (memberId: string) => void;
  logoutMember: () => void;

  /* Content Mutations */
  updateLeader: (updated: Leader) => void;
  updateContact: (updated: ContactInfo) => void;
  updateSystemSettings: (updated: SystemSettingsConfig) => void;
  addArticle: (article: NewsArticle) => void;
  updateArticle: (article: NewsArticle) => void;
  deleteArticle: (id: string) => void;
  addAnnouncement: (item: AnnouncementItem) => void;
  updateAnnouncement: (item: AnnouncementItem) => void;
  toggleAnnouncementPublish: (id: string) => void;
  deleteAnnouncement: (id: string) => void;
  addEvent: (event: UnionEvent) => void;
  updateEvent: (event: UnionEvent) => void;
  toggleEventPublish: (id: string) => void;
  deleteEvent: (id: string) => void;
  addPublication: (item: PublicationItem) => void;
  deletePublication: (id: string) => void;

  /* Member & Application Workflows */
  addMember: (member: Omit<MemberRecord, 'id'>) => void;
  updateMember: (member: MemberRecord) => void;
  approveApplication: (
    appId: string,
    assignedMembershipId: string
  ) => { ok: boolean; error?: string; passwordSetupNotice?: string };
  rejectApplication: (appId: string, reason: string) => void;
  submitPublicApplicationDemo: (
    app: Omit<MembershipApplicationRecord, 'id' | 'referenceNo' | 'submittedAt' | 'status'>
  ) => string;

  /* Welfare & Financial Assistance Workflows */
  submitWelfareRequest: (payload: {
    category: FinancialAssistanceCategory;
    amountStated: string;
    description: string;
    contactPhone: string;
    contactEmail: string;
    supportingDocName?: string;
    supportingDocBlobUrl?: string;
  }) => WelfareRequest | null;
  updateWelfareRequestStatus: (
    requestId: string,
    status: WelfareRequestStatus,
    adminNotes: string
  ) => void;

  /* Member Self-Service (Limited Contact Fields Only) */
  updateMemberOwnContact: (payload: {
    telephone: string;
    email: string;
    residentialAddress: string;
    employmentChangeRequest?: string;
  }) => void;
  markNotificationRead: (id: string) => void;

  /* Central Admin Role Management (SUPER_ADMIN Only) */
  addAdminUser: (user: Omit<AdminUser, 'id' | 'lastActive'>) => boolean;
  updateAdminUserRole: (userId: string, newRole: AdminRole, active: boolean) => boolean;
  memberAccountRequests: MemberAccountRequest[];
  submitMemberAccountRequest: (
    payload: Omit<MemberAccountRequest, 'id' | 'status' | 'submittedAt'>
  ) => { ok: boolean; message: string };
  approveMemberAccountRequest: (
    requestId: string,
    adminNotes?: string
  ) => { ok: boolean; message: string };
  rejectMemberAccountRequest: (
    requestId: string,
    adminNotes: string
  ) => { ok: boolean; message: string };
  logAuditAction: (action: string, target: string, details: string) => void;
  resetAllDemoData: () => void;
}

const PortalContext = createContext<PortalContextValue | null>(null);

function nowTimestamp(): string {
  const d = new Date();
  return `${d.toISOString().slice(0, 10)} ${d.toTimeString().slice(0, 5)}`;
}

const CENTRAL_ADMIN_ROLES: AdminRole[] = [
  'SUPER_ADMIN',
  'ADMIN',
  'WELFARE_OFFICER',
  'EDITOR',
  'VIEWER',
];

export function PortalProvider({ children }: { children: ReactNode }) {
  const [firebaseConnected, setFirebaseConnected] = useState<boolean>(false);
  const [firebaseUser, setFirebaseUser] = useState<User | null>(null);
  const [authLoading, setAuthLoading] = useState<boolean>(isFirebaseConfigured);
  const [isLiveAdminSession, setIsLiveAdminSession] = useState<boolean>(false);
  const [isLiveMemberSession, setIsLiveMemberSession] = useState<boolean>(false);

  const [leaders, setLeaders] = useState<Leader[]>(INITIAL_LEADERS);
  const [articles, setArticles] = useState<NewsArticle[]>(
    INITIAL_NEWS.map((a) => ({ ...a, status: a.status ?? 'published' }))
  );
  const [announcements, setAnnouncements] = useState<AnnouncementItem[]>(INITIAL_ANNOUNCEMENTS);
  const [events, setEvents] = useState<UnionEvent[]>(INITIAL_EVENTS);
  const [publications, setPublications] = useState<PublicationItem[]>(INITIAL_PUBLICATIONS);
  const [systemSettings, setSystemSettings] = useState<SystemSettingsConfig>(
    INITIAL_SYSTEM_SETTINGS
  );

  const [adminUsers, setAdminUsers] = useState<AdminUser[]>(INITIAL_ADMIN_USERS);
  const [members, setMembers] = useState<MemberRecord[]>(INITIAL_MEMBERS);
  const [applications, setApplications] =
    useState<MembershipApplicationRecord[]>(INITIAL_APPLICATIONS);
  const [welfareRequests, setWelfareRequests] =
    useState<WelfareRequest[]>(INITIAL_WELFARE_REQUESTS);
  const [memberAccountRequests, setMemberAccountRequests] = useState<MemberAccountRequest[]>(
    INITIAL_MEMBER_ACCOUNT_REQUESTS
  );
  const [auditLogs, setAuditLogs] = useState<AuditLogEntry[]>(INITIAL_AUDIT_LOGS);

  const [currentAdmin, setCurrentAdmin] = useState<AdminUser | null>(null);
  const [currentMemberId, setCurrentMemberId] = useState<string | null>(null);
  const [liveMemberRecord, setLiveMemberRecord] = useState<MemberRecord | null>(null);
  const [readNotificationIds, setReadNotificationIds] = useState<string[]>([]);

  const contact: ContactInfo = {
    organizationNameEn: systemSettings.organizationNameEn,
    organizationNameSi: systemSettings.organizationNameSi,
    officeAddress: systemSettings.officeAddress,
    telephone: systemSettings.telephone,
    email: systemSettings.email,
    facebookUrl: systemSettings.facebookUrl,
    whatsappContact: systemSettings.whatsappContact,
  };

  const currentMember = isLiveMemberSession
    ? liveMemberRecord
    : currentMemberId
      ? members.find((m) => m.id === currentMemberId) ?? null
      : null;

  /* Initial Firebase Connectivity & Public Collection Hydration */
  useEffect(() => {
    let active = true;
    if (!isFirebaseConfigured) {
      setAuthLoading(false);
      return;
    }

    void testFirestoreConnection().then((ok) => {
      if (active) setFirebaseConnected(ok);
    });

    void fetchPublicCollections().then((data) => {
      if (!active || !data) return;
      if (data.news.length > 0) setArticles(data.news);
      if (data.announcements.length > 0) setAnnouncements(data.announcements);
      if (data.events.length > 0) setEvents(data.events);
      if (data.documents.length > 0) setPublications(data.documents);
      if (data.settings) {
        setSystemSettings((prev) => ({ ...prev, ...data.settings }));
      }
    });

    return () => {
      active = false;
    };
  }, []);

  /* Firebase Auth State Synchronization */
  useEffect(() => {
    if (!isFirebaseConfigured || !auth) {
      setAuthLoading(false);
      return;
    }

    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setFirebaseUser(user);
      if (!user) {
        setIsLiveAdminSession(false);
        setIsLiveMemberSession(false);
        setLiveMemberRecord(null);
        setAuthLoading(false);
        return;
      }

      try {
        const emailLower = (user.email || '').toLowerCase();
        const roleDoc = await fetchUserRoleDoc(user.uid).catch(() => null);

        const isBootstrappedSuper =
          user.emailVerified && emailLower === BOOTSTRAPPED_SUPER_ADMIN_EMAIL;

        const resolvedRole = isBootstrappedSuper
          ? 'SUPER_ADMIN'
          : (roleDoc?.role as AdminRole | 'MEMBER' | undefined);

        if (
          resolvedRole &&
          CENTRAL_ADMIN_ROLES.includes(resolvedRole as AdminRole) &&
          (isBootstrappedSuper || roleDoc?.active)
        ) {
          const liveAdmin: AdminUser = {
            id: user.uid,
            name: roleDoc?.displayName || user.displayName || 'Central Administrator',
            email: user.email || '',
            role: resolvedRole as AdminRole,
            title:
              roleDoc?.title ||
              (resolvedRole === 'SUPER_ADMIN'
                ? 'Union Headquarters Super Administrator'
                : 'Union Headquarters Administrator'),
            active: true,
            lastActive: nowTimestamp(),
          };
          setCurrentAdmin(liveAdmin);
          setIsLiveAdminSession(true);
          setIsLiveMemberSession(false);

          const adminData = await fetchAdminCollections().catch(() => null);
          if (adminData) {
            if (adminData.members.length > 0) setMembers(adminData.members);
            if (adminData.applications.length > 0) setApplications(adminData.applications);
            if (adminData.welfareRequests.length > 0)
              setWelfareRequests(adminData.welfareRequests);
            if (adminData.auditLogs.length > 0) setAuditLogs(adminData.auditLogs);
            if (adminData.adminUsers.length > 0) setAdminUsers(adminData.adminUsers);
          }
        } else {
          // Member account resolution
          const memberData = await fetchMemberOwnData(user.uid).catch(() => ({
            member: null,
            welfareRequests: [],
          }));
          if (memberData.member) {
            setLiveMemberRecord(memberData.member);
            setIsLiveMemberSession(true);
            setIsLiveAdminSession(false);
            if (memberData.welfareRequests.length > 0) {
              setWelfareRequests(memberData.welfareRequests);
            }
          }
        }
      } finally {
        setAuthLoading(false);
      }
    });

    return () => unsubscribe();
  }, []);

  const appendAudit = (
    actorName: string,
    actorRole: AdminRole | 'MEMBER',
    action: string,
    target: string,
    details: string
  ) => {
    const entry: AuditLogEntry = {
      id: `aud-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      timestamp: nowTimestamp(),
      actorName,
      actorRole,
      action,
      target,
      details,
    };
    setAuditLogs((prev) => [entry, ...prev]);
    if (firebaseUser && (isLiveAdminSession || isLiveMemberSession)) {
      void appendAuditLogInFirestore(firebaseUser.uid, entry);
    }
  };

  const logAuditAction = (action: string, target: string, details: string) => {
    if (currentAdmin) {
      appendAudit(currentAdmin.name, currentAdmin.role, action, target, details);
    }
  };

  const loginAdminFirebase = async (
    email: string,
    password: string
  ): Promise<DualLoginResult> => {
    const res = await signInWithMembershipOrEmail(email, password);
    if (!res.ok || !res.user) return res;

    const emailLower = (res.user.email || '').toLowerCase();
    const roleDoc = await fetchUserRoleDoc(res.user.uid).catch(() => null);
    const isBootstrappedSuper =
      res.user.emailVerified && emailLower === BOOTSTRAPPED_SUPER_ADMIN_EMAIL;
    const role = isBootstrappedSuper ? 'SUPER_ADMIN' : roleDoc?.role;

    if (!role || !CENTRAL_ADMIN_ROLES.includes(role as AdminRole)) {
      await signOutFirebase();
      return {
        ok: false,
        errorCode: 'INVALID_CREDENTIALS',
        message: 'This account is not authorized for SLPTSU Central Administration.',
      };
    }

    return res;
  };

  const loginAdminGoogle = async (): Promise<DualLoginResult> => {
    const res = await signInWithGoogleCentralAdmin();
    if (!res.ok || !res.user) return res;

    const emailLower = (res.user.email || '').toLowerCase();
    const roleDoc = await fetchUserRoleDoc(res.user.uid).catch(() => null);
    const isBootstrappedSuper =
      res.user.emailVerified && emailLower === BOOTSTRAPPED_SUPER_ADMIN_EMAIL;
    const role = isBootstrappedSuper ? 'SUPER_ADMIN' : roleDoc?.role;

    if (!role || !CENTRAL_ADMIN_ROLES.includes(role as AdminRole)) {
      await signOutFirebase();
      return {
        ok: false,
        errorCode: 'INVALID_CREDENTIALS',
        message:
          'This Google account does not hold an authorized SLPTSU Central Administration role.',
      };
    }

    return res;
  };

  const loginAdminDemo = (adminId: string) => {
    const found = adminUsers.find((u) => u.id === adminId && u.active);
    if (!found) return;
    setIsLiveAdminSession(false);
    setCurrentAdmin(found);
    appendAudit(
      found.name,
      found.role,
      'ADMIN_LOGIN_DEMO',
      found.email,
      'Started in-memory Central Admin preview session.'
    );
  };

  const logoutAdmin = () => {
    if (currentAdmin) {
      appendAudit(
        currentAdmin.name,
        currentAdmin.role,
        'ADMIN_LOGOUT',
        currentAdmin.email,
        'Ended administrator session.'
      );
    }
    if (isLiveAdminSession) {
      void signOutFirebase();
    }
    setIsLiveAdminSession(false);
    setCurrentAdmin(null);
  };

  const loginMemberFirebase = async (
    identifier: string,
    password: string
  ): Promise<DualLoginResult> => {
    const res = await signInWithMembershipOrEmail(identifier, password);
    if (!res.ok || !res.user) return res;

    const memberData = await fetchMemberOwnData(res.user.uid).catch(() => ({
      member: null,
      welfareRequests: [],
    }));

    if (!memberData.member) {
      await signOutFirebase();
      return {
        ok: false,
        errorCode: 'INVALID_CREDENTIALS',
        message:
          'No active SLPTSU member profile is linked to this account yet. Contact Union Headquarters.',
      };
    }

    setLiveMemberRecord(memberData.member);
    setIsLiveMemberSession(true);
    return res;
  };

  const loginMemberDemo = (memberId: string) => {
    const found = members.find((m) => m.id === memberId && m.portalAccountEnabled);
    if (!found) return;
    setIsLiveMemberSession(false);
    setCurrentMemberId(found.id);
  };

  const logoutMember = () => {
    if (isLiveMemberSession) {
      void signOutFirebase();
    }
    setIsLiveMemberSession(false);
    setLiveMemberRecord(null);
    setCurrentMemberId(null);
  };

  const updateLeader = (updated: Leader) => {
    setLeaders((prev) => prev.map((item) => (item.id === updated.id ? updated : item)));
    if (currentAdmin) {
      appendAudit(
        currentAdmin.name,
        currentAdmin.role,
        'LEADERSHIP_UPDATED',
        updated.roleEn,
        `Updated leadership profile for ${updated.name}.`
      );
    }
  };

  const updateContact = (updated: ContactInfo) => {
    const nextSettings: SystemSettingsConfig = { ...systemSettings, ...updated };
    setSystemSettings(nextSettings);
    if (isLiveAdminSession) {
      void saveSystemSettingsInFirestore(nextSettings).catch(() => {});
    }
    if (currentAdmin) {
      appendAudit(
        currentAdmin.name,
        currentAdmin.role,
        'WEBSITE_CONTACT_UPDATED',
        'Contact Directory',
        'Updated official contact fields.'
      );
    }
  };

  const updateSystemSettings = (updated: SystemSettingsConfig) => {
    if (currentAdmin && !hasPermission(currentAdmin.role, 'manage_settings')) return;
    setSystemSettings(updated);
    if (isLiveAdminSession) {
      void saveSystemSettingsInFirestore(updated).catch(() => {});
    }
    if (currentAdmin) {
      appendAudit(
        currentAdmin.name,
        currentAdmin.role,
        'CENTRAL_SETTINGS_UPDATED',
        'systemSettings/central',
        `Updated central settings (defaultLanguage=${updated.defaultLanguage}, prefix=${updated.membershipIdPrefix}).`
      );
    }
  };

  const addArticle = (article: NewsArticle) => {
    if (currentAdmin && !hasPermission(currentAdmin.role, 'manage_news')) return;
    const isApproved = !article.translationStatus || article.translationStatus === 'Approved';
    const safeStatus =
      article.status === 'published' && !isApproved ? 'draft' : (article.status ?? 'draft');
    const normalized: NewsArticle = { ...article, status: safeStatus };
    setArticles((prev) => [normalized, ...prev]);
    if (isLiveAdminSession) {
      void saveNewsInFirestore(normalized).catch(() => {});
    }
    if (currentAdmin) {
      appendAudit(
        currentAdmin.name,
        currentAdmin.role,
        'NEWS_CREATED',
        normalized.title,
        `Created article (status=${normalized.status}, translation=${normalized.translationStatus ?? 'Approved'}).`
      );
    }
  };

  const updateArticle = (article: NewsArticle) => {
    if (currentAdmin && !hasPermission(currentAdmin.role, 'manage_news')) return;
    const isApproved = !article.translationStatus || article.translationStatus === 'Approved';
    const safeStatus =
      article.status === 'published' && !isApproved ? 'draft' : (article.status ?? 'draft');
    const normalized: NewsArticle = { ...article, status: safeStatus };
    setArticles((prev) => prev.map((a) => (a.id === normalized.id ? normalized : a)));
    if (isLiveAdminSession) {
      void saveNewsInFirestore(normalized).catch(() => {});
    }
    if (currentAdmin) {
      appendAudit(
        currentAdmin.name,
        currentAdmin.role,
        'NEWS_UPDATED',
        normalized.title,
        `Updated article (status=${normalized.status}, translation=${normalized.translationStatus ?? 'Approved'}).`
      );
    }
  };

  const deleteArticle = (id: string) => {
    if (currentAdmin && !hasPermission(currentAdmin.role, 'manage_news')) return;
    setArticles((prev) => prev.filter((a) => a.id !== id));
    if (isLiveAdminSession) {
      void deleteNewsInFirestore(id).catch(() => {});
    }
    if (currentAdmin) {
      appendAudit(currentAdmin.name, currentAdmin.role, 'NEWS_DELETED', id, 'Removed news article.');
    }
  };

  const addAnnouncement = (item: AnnouncementItem) => {
    if (currentAdmin && !hasPermission(currentAdmin.role, 'manage_announcements')) return;
    const isApproved = !item.translationStatus || item.translationStatus === 'Approved';
    const normalized: AnnouncementItem = {
      ...item,
      published: item.published && isApproved,
    };
    setAnnouncements((prev) => [normalized, ...prev]);
    if (isLiveAdminSession) {
      void saveAnnouncementInFirestore(normalized).catch(() => {});
    }
    if (currentAdmin) {
      appendAudit(
        currentAdmin.name,
        currentAdmin.role,
        'ANNOUNCEMENT_CREATED',
        normalized.title,
        `Type: ${normalized.noticeType ?? 'Official Announcement'}, Priority: ${normalized.priority}, Published: ${normalized.published}, Translation: ${normalized.translationStatus ?? 'Approved'}.`
      );
    }
  };

  const updateAnnouncement = (item: AnnouncementItem) => {
    if (currentAdmin && !hasPermission(currentAdmin.role, 'manage_announcements')) return;
    const isApproved = !item.translationStatus || item.translationStatus === 'Approved';
    const normalized: AnnouncementItem = {
      ...item,
      published: item.published && isApproved,
    };
    setAnnouncements((prev) => prev.map((a) => (a.id === normalized.id ? normalized : a)));
    if (isLiveAdminSession) {
      void saveAnnouncementInFirestore(normalized).catch(() => {});
    }
    if (currentAdmin) {
      appendAudit(
        currentAdmin.name,
        currentAdmin.role,
        'ANNOUNCEMENT_UPDATED',
        normalized.title,
        `Updated ${normalized.noticeType ?? 'Official Announcement'} (published=${normalized.published}, translation=${normalized.translationStatus ?? 'Approved'}).`
      );
    }
  };

  const toggleAnnouncementPublish = (id: string) => {
    if (currentAdmin && !hasPermission(currentAdmin.role, 'manage_announcements')) return;
    setAnnouncements((prev) =>
      prev.map((a) => {
        if (a.id !== id) return a;
        const nextPublished = !a.published;
        const isApproved = !a.translationStatus || a.translationStatus === 'Approved';
        if (nextPublished && !isApproved) return a;
        const next = { ...a, published: nextPublished };
        if (isLiveAdminSession) void saveAnnouncementInFirestore(next).catch(() => {});
        return next;
      })
    );
    if (currentAdmin) {
      appendAudit(
        currentAdmin.name,
        currentAdmin.role,
        'ANNOUNCEMENT_TOGGLED',
        id,
        'Changed announcement publish status.'
      );
    }
  };

  const deleteAnnouncement = (id: string) => {
    if (currentAdmin && !hasPermission(currentAdmin.role, 'manage_announcements')) return;
    setAnnouncements((prev) => prev.filter((a) => a.id !== id));
    if (isLiveAdminSession) {
      void deleteAnnouncementInFirestore(id).catch(() => {});
    }
    if (currentAdmin) {
      appendAudit(
        currentAdmin.name,
        currentAdmin.role,
        'ANNOUNCEMENT_DELETED',
        id,
        'Removed announcement.'
      );
    }
  };

  const addEvent = (event: UnionEvent) => {
    if (currentAdmin && !hasPermission(currentAdmin.role, 'manage_events')) return;
    const isApproved = !event.translationStatus || event.translationStatus === 'Approved';
    const normalized: UnionEvent = {
      ...event,
      published: event.published && isApproved,
    };
    setEvents((prev) => [normalized, ...prev]);
    if (isLiveAdminSession) {
      void saveEventInFirestore(normalized).catch(() => {});
    }
    if (currentAdmin) {
      appendAudit(
        currentAdmin.name,
        currentAdmin.role,
        'EVENT_CREATED',
        normalized.title,
        `${normalized.eventType} on ${normalized.date} at ${normalized.venue} (translation=${normalized.translationStatus ?? 'Approved'}).`
      );
    }
  };

  const updateEvent = (event: UnionEvent) => {
    if (currentAdmin && !hasPermission(currentAdmin.role, 'manage_events')) return;
    const isApproved = !event.translationStatus || event.translationStatus === 'Approved';
    const normalized: UnionEvent = {
      ...event,
      published: event.published && isApproved,
    };
    setEvents((prev) => prev.map((e) => (e.id === normalized.id ? normalized : e)));
    if (isLiveAdminSession) {
      void saveEventInFirestore(normalized).catch(() => {});
    }
    if (currentAdmin) {
      appendAudit(
        currentAdmin.name,
        currentAdmin.role,
        'EVENT_UPDATED',
        normalized.title,
        `Updated event (published=${normalized.published}, translation=${normalized.translationStatus ?? 'Approved'}).`
      );
    }
  };

  const toggleEventPublish = (id: string) => {
    if (currentAdmin && !hasPermission(currentAdmin.role, 'manage_events')) return;
    setEvents((prev) =>
      prev.map((e) => {
        if (e.id !== id) return e;
        const nextPublished = !e.published;
        const isApproved = !e.translationStatus || e.translationStatus === 'Approved';
        if (nextPublished && !isApproved) return e;
        const next = { ...e, published: nextPublished };
        if (isLiveAdminSession) void saveEventInFirestore(next).catch(() => {});
        return next;
      })
    );
    if (currentAdmin) {
      appendAudit(
        currentAdmin.name,
        currentAdmin.role,
        'EVENT_TOGGLED',
        id,
        'Changed event visibility.'
      );
    }
  };

  const deleteEvent = (id: string) => {
    if (currentAdmin && !hasPermission(currentAdmin.role, 'manage_events')) return;
    setEvents((prev) => prev.filter((e) => e.id !== id));
    if (isLiveAdminSession) {
      void deleteEventInFirestore(id).catch(() => {});
    }
    if (currentAdmin) {
      appendAudit(currentAdmin.name, currentAdmin.role, 'EVENT_DELETED', id, 'Removed event.');
    }
  };

  const addPublication = (item: PublicationItem) => {
    if (currentAdmin && !hasPermission(currentAdmin.role, 'manage_documents')) return;
    setPublications((prev) => [item, ...prev]);
    if (isLiveAdminSession) {
      void saveDocumentInFirestore(item).catch(() => {});
    }
    if (currentAdmin) {
      appendAudit(
        currentAdmin.name,
        currentAdmin.role,
        'DOCUMENT_UPLOADED',
        item.title,
        `Category: ${item.category}.`
      );
    }
  };

  const deletePublication = (id: string) => {
    if (currentAdmin && !hasPermission(currentAdmin.role, 'manage_documents')) return;
    setPublications((prev) => prev.filter((p) => p.id !== id));
    if (isLiveAdminSession) {
      void deleteDocumentInFirestore(id).catch(() => {});
    }
    if (currentAdmin) {
      appendAudit(
        currentAdmin.name,
        currentAdmin.role,
        'DOCUMENT_DELETED',
        id,
        'Deleted document entry.'
      );
    }
  };

  const addMember = (member: Omit<MemberRecord, 'id'>) => {
    if (!currentAdmin || !hasPermission(currentAdmin.role, 'manage_members')) return;
    const created: MemberRecord = {
      ...member,
      membershipId: normalizeMembershipNumber(member.membershipId),
      id: `mem-${Date.now()}`,
    };
    setMembers((prev) => [created, ...prev]);
    if (isLiveAdminSession) {
      void saveMemberInFirestore(created).catch(() => {});
    }
    appendAudit(
      currentAdmin.name,
      currentAdmin.role,
      'MEMBER_ADDED',
      created.membershipId,
      `Added member record for ${created.fullName}.`
    );
  };

  const updateMember = (member: MemberRecord) => {
    if (!currentAdmin || !hasPermission(currentAdmin.role, 'manage_members')) return;
    const normalized: MemberRecord = {
      ...member,
      membershipId: normalizeMembershipNumber(member.membershipId),
    };
    setMembers((prev) => prev.map((m) => (m.id === normalized.id ? normalized : m)));
    if (isLiveAdminSession) {
      void saveMemberInFirestore(normalized).catch(() => {});
    }
    appendAudit(
      currentAdmin.name,
      currentAdmin.role,
      'MEMBER_UPDATED',
      normalized.membershipId,
      `Updated member profile (${normalized.membershipStatus}).`
    );
  };

  const approveApplication = (
    appId: string,
    assignedMembershipId: string
  ): { ok: boolean; error?: string; passwordSetupNotice?: string } => {
    if (!currentAdmin || !hasPermission(currentAdmin.role, 'manage_applications')) {
      return { ok: false, error: 'Insufficient role permissions.' };
    }
    const cleanId = normalizeMembershipNumber(assignedMembershipId);
    if (!cleanId || !/^[A-Z0-9-]+$/.test(cleanId)) {
      return {
        ok: false,
        error: 'Assign a valid Membership Number using letters, numbers, and hyphens.',
      };
    }
    if (members.some((m) => normalizeMembershipNumber(m.membershipId) === cleanId)) {
      return { ok: false, error: 'Duplicate Membership Number — already assigned.' };
    }

    const targetApp = applications.find((a) => a.id === appId);
    if (!targetApp) return { ok: false, error: 'Application not found.' };

    const today = new Date().toISOString().slice(0, 10);
    setApplications((prev) =>
      prev.map((a) =>
        a.id === appId
          ? {
              ...a,
              status: 'Approved',
              assignedMembershipId: cleanId,
              rejectionReason: undefined,
              reviewedBy: currentAdmin.name,
              reviewedAt: today,
            }
          : a
      )
    );

    const newMember: MemberRecord = {
      id: `mem-${Date.now()}`,
      membershipId: cleanId,
      fullName: targetApp.fullName,
      nameWithInitials: targetApp.nameWithInitials,
      nicNumber: targetApp.nicNumber,
      employeeNumber: targetApp.employeeNumber,
      designation: targetApp.designation,
      serviceGrade: targetApp.serviceGrade,
      workplace: targetApp.workplace,
      district: targetApp.district,
      dateOfBirth: targetApp.dateOfBirth,
      dateOfAppointment: targetApp.dateOfAppointment,
      dateOfJoiningUnion: today,
      telephone: targetApp.telephone,
      email: targetApp.email,
      residentialAddress: `${targetApp.district} District (Update via Member Portal)`,
      membershipStatus: 'Active',
      portalAccountEnabled: true,
    };

    setMembers((prev) => [newMember, ...prev]);
    if (isLiveAdminSession) {
      void saveMemberInFirestore(newMember).catch(() => {});
    }

    appendAudit(
      currentAdmin.name,
      currentAdmin.role,
      'APPLICATION_APPROVED',
      targetApp.referenceNo,
      `Approved ${targetApp.fullName}, assigned unique Membership Number ${cleanId}, queued secure password-setup link.`
    );

    return {
      ok: true,
      passwordSetupNotice:
        'Approved. Member accounts use secure Firebase password-setup links (never default passwords). Deploy Cloud Function approveMembershipApplication for automated UID + membershipIndex provisioning.',
    };
  };

  const rejectApplication = (appId: string, reason: string) => {
    if (!currentAdmin || !hasPermission(currentAdmin.role, 'manage_applications')) return;
    const cleanReason = reason.trim();
    if (!cleanReason) return;
    const targetApp = applications.find((a) => a.id === appId);
    const today = new Date().toISOString().slice(0, 10);
    setApplications((prev) =>
      prev.map((a) =>
        a.id === appId
          ? {
              ...a,
              status: 'Rejected',
              rejectionReason: cleanReason,
              reviewedBy: currentAdmin.name,
              reviewedAt: today,
            }
          : a
      )
    );
    if (targetApp) {
      appendAudit(
        currentAdmin.name,
        currentAdmin.role,
        'APPLICATION_REJECTED',
        targetApp.referenceNo,
        `Rejected application with reason: ${cleanReason}`
      );
    }
  };

  const submitMemberAccountRequest = (
    payload: Omit<MemberAccountRequest, 'id' | 'status' | 'submittedAt'>
  ): { ok: boolean; message: string } => {
    const newReq: MemberAccountRequest = {
      id: `req-${Date.now()}`,
      ...payload,
      status: 'PENDING',
      submittedAt: nowTimestamp(),
    };
    setMemberAccountRequests((prev) => [newReq, ...prev]);
    return { ok: true, message: 'Account registration request submitted successfully.' };
  };

  const approveMemberAccountRequest = (
    requestId: string,
    adminNotes?: string
  ): { ok: boolean; message: string } => {
    if (!currentAdmin) return { ok: false, message: 'Unauthorized' };
    const req = memberAccountRequests.find((r) => r.id === requestId);
    if (!req) return { ok: false, message: 'Request not found' };

    setMemberAccountRequests((prev) =>
      prev.map((r) =>
        r.id === requestId
          ? {
              ...r,
              status: 'APPROVED',
              reviewedBy: currentAdmin.name,
              reviewedAt: nowTimestamp(),
              adminNotes: adminNotes || 'Approved by central administration.',
            }
          : r
      )
    );

    const identifier = req.membershipId || req.nicNumber || 'SLPTSU-MEMBER';
    const existingMember = req.membershipId
      ? members.find((m) => m.membershipId.toLowerCase() === req.membershipId?.toLowerCase())
      : undefined;

    if (existingMember) {
      setMembers((prev) =>
        prev.map((m) =>
          m.id === existingMember.id ? { ...m, portalAccountEnabled: true, email: req.email } : m
        )
      );
    } else {
      const newMember: MemberRecord = {
        id: `mem-${Date.now()}`,
        membershipId: identifier,
        fullName: req.fullName,
        nameWithInitials: req.fullName,
        nicNumber: req.nicNumber || '199500000V',
        employeeNumber: 'EMP-NEW',
        designation: 'Postal Officer',
        serviceGrade: 'Grade III',
        workplace: req.workplace || 'Colombo Central',
        district: 'Colombo',
        dateOfBirth: '1995-01-01',
        dateOfAppointment: '2022-01-01',
        dateOfJoiningUnion: '2023-01-01',
        telephone: req.telephone || '0700000000',
        email: req.email,
        residentialAddress: 'Sri Lanka',
        membershipStatus: 'Active',
        portalAccountEnabled: true,
      };
      setMembers((prev) => [newMember, ...prev]);
    }

    appendAudit(
      currentAdmin.name,
      currentAdmin.role,
      'APPROVE_ACCOUNT_REQUEST',
      identifier,
      `Approved account registration request for ${req.fullName} (${identifier})`
    );

    return { ok: true, message: 'Account approved successfully.' };
  };

  const rejectMemberAccountRequest = (
    requestId: string,
    adminNotes: string
  ): { ok: boolean; message: string } => {
    if (!currentAdmin) return { ok: false, message: 'Unauthorized' };
    const req = memberAccountRequests.find((r) => r.id === requestId);
    if (!req) return { ok: false, message: 'Request not found' };

    const identifier = req.membershipId || req.nicNumber || 'SLPTSU-MEMBER';

    setMemberAccountRequests((prev) =>
      prev.map((r) =>
        r.id === requestId
          ? {
              ...r,
              status: 'REJECTED',
              reviewedBy: currentAdmin.name,
              reviewedAt: nowTimestamp(),
              adminNotes,
            }
          : r
      )
    );

    appendAudit(
      currentAdmin.name,
      currentAdmin.role,
      'REJECT_ACCOUNT_REQUEST',
      identifier,
      `Rejected account registration request for ${req.fullName}: ${adminNotes}`
    );

    return { ok: true, message: 'Account request rejected.' };
  };

  const submitPublicApplicationDemo = (
    app: Omit<MembershipApplicationRecord, 'id' | 'referenceNo' | 'submittedAt' | 'status'>
  ): string => {
    const refNo = `APP-2026-${String(100 + applications.length).padStart(4, '0')}`;
    const entry: MembershipApplicationRecord = {
      ...app,
      id: `app-${Date.now()}`,
      referenceNo: refNo,
      submittedAt: new Date().toISOString().slice(0, 10),
      status: 'Pending',
    };
    setApplications((prev) => [entry, ...prev]);
    if (firebaseConnected) {
      void createMembershipApplicationInFirestore(entry).catch(() => {});
    }
    return refNo;
  };

  const submitWelfareRequest = (payload: {
    category: FinancialAssistanceCategory;
    amountStated: string;
    description: string;
    contactPhone: string;
    contactEmail: string;
    supportingDocName?: string;
    supportingDocBlobUrl?: string;
  }): WelfareRequest | null => {
    if (!currentMember) return null;
    const refNo = `WLF-2026-${String(40 + welfareRequests.length).padStart(4, '0')}`;
    const request: WelfareRequest = {
      id: `wlf-${Date.now()}`,
      referenceNumber: refNo,
      memberId: currentMember.id,
      membershipId: currentMember.membershipId,
      memberName: currentMember.fullName,
      workplace: currentMember.workplace,
      category: payload.category,
      amountStated: payload.amountStated,
      description: payload.description.trim(),
      contactPhone: payload.contactPhone.trim(),
      contactEmail: payload.contactEmail.trim(),
      supportingDocName: payload.supportingDocName,
      supportingDocBlobUrl: payload.supportingDocBlobUrl,
      submittedAt: new Date().toISOString().slice(0, 10),
      status: 'Submitted',
    };
    setWelfareRequests((prev) => [request, ...prev]);
    if (isLiveMemberSession && firebaseUser) {
      void createWelfareRequestInFirestore(firebaseUser.uid, request).catch(() => {});
    }
    appendAudit(
      currentMember.fullName,
      'MEMBER',
      'WELFARE_REQUEST_SUBMITTED',
      refNo,
      `Submitted ${payload.category} request (Status locked to Submitted for committee review).`
    );
    return request;
  };

  const updateWelfareRequestStatus = (
    requestId: string,
    status: WelfareRequestStatus,
    adminNotes: string
  ) => {
    if (!currentAdmin || !hasPermission(currentAdmin.role, 'manage_welfare')) return;
    const today = new Date().toISOString().slice(0, 10);
    const target = welfareRequests.find((w) => w.id === requestId);
    setWelfareRequests((prev) =>
      prev.map((w) =>
        w.id === requestId
          ? {
              ...w,
              status,
              adminNotes: adminNotes.trim() || w.adminNotes,
              reviewedBy: currentAdmin.name,
              updatedAt: today,
            }
          : w
      )
    );
    if (isLiveAdminSession) {
      void updateWelfareStatusInFirestore(
        requestId,
        status,
        adminNotes.trim(),
        currentAdmin.name
      ).catch(() => {});
    }
    if (target) {
      appendAudit(
        currentAdmin.name,
        currentAdmin.role,
        'WELFARE_STATUS_UPDATED',
        target.referenceNumber,
        `Updated status to ${status}. Notes: ${adminNotes.trim() || 'None'}`
      );
    }
  };

  const updateMemberOwnContact = (payload: {
    telephone: string;
    email: string;
    residentialAddress: string;
    employmentChangeRequest?: string;
  }) => {
    if (!currentMember) return;
    if (isLiveMemberSession && firebaseUser) {
      setLiveMemberRecord((prev) =>
        prev
          ? {
              ...prev,
              telephone: payload.telephone.trim(),
              email: payload.email.trim(),
              residentialAddress: payload.residentialAddress.trim(),
              employmentChangeRequest:
                payload.employmentChangeRequest?.trim() || prev.employmentChangeRequest,
            }
          : prev
      );
      void updateMemberContactInFirestore(firebaseUser.uid, payload).catch(() => {});
      return;
    }

    setMembers((prev) =>
      prev.map((m) =>
        m.id === currentMember.id
          ? {
              ...m,
              telephone: payload.telephone.trim(),
              email: payload.email.trim(),
              residentialAddress: payload.residentialAddress.trim(),
              employmentChangeRequest:
                payload.employmentChangeRequest?.trim() || m.employmentChangeRequest,
            }
          : m
      )
    );
  };

  const markNotificationRead = (id: string) => {
    setReadNotificationIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  const addAdminUser = (user: Omit<AdminUser, 'id' | 'lastActive'>): boolean => {
    if (!currentAdmin || !hasPermission(currentAdmin.role, 'manage_users')) return false;
    const created: AdminUser = {
      ...user,
      id: `adm-${Date.now()}`,
      lastActive: 'Pending Firebase Provisioning',
    };
    setAdminUsers((prev) => [...prev, created]);
    appendAudit(
      currentAdmin.name,
      currentAdmin.role,
      'ADMIN_USER_CREATED',
      created.email,
      `Created Union Headquarters administrator ${created.name} with role ${created.role}.`
    );
    return true;
  };

  const updateAdminUserRole = (userId: string, newRole: AdminRole, active: boolean): boolean => {
    if (!currentAdmin || !hasPermission(currentAdmin.role, 'manage_users')) return false;
    const target = adminUsers.find((u) => u.id === userId);
    if (!target) return false;
    setAdminUsers((prev) =>
      prev.map((u) => (u.id === userId ? { ...u, role: newRole, active } : u))
    );
    appendAudit(
      currentAdmin.name,
      currentAdmin.role,
      'ADMIN_ROLE_UPDATED',
      target.email,
      `Changed Union Headquarters role to ${newRole}, active=${String(active)}.`
    );
    return true;
  };

  const resetAllDemoData = () => {
    setLeaders(INITIAL_LEADERS);
    setArticles(INITIAL_NEWS.map((a) => ({ ...a, status: a.status ?? 'published' })));
    setAnnouncements(INITIAL_ANNOUNCEMENTS);
    setEvents(INITIAL_EVENTS);
    setPublications(INITIAL_PUBLICATIONS);
    setSystemSettings(INITIAL_SYSTEM_SETTINGS);
    setAdminUsers(INITIAL_ADMIN_USERS);
    setMembers(INITIAL_MEMBERS);
    setApplications(INITIAL_APPLICATIONS);
    setWelfareRequests(INITIAL_WELFARE_REQUESTS);
    setMemberAccountRequests(INITIAL_MEMBER_ACCOUNT_REQUESTS);
    setAuditLogs(INITIAL_AUDIT_LOGS);
  };

  return (
    <PortalContext.Provider
      value={{
        firebaseConfigured: isFirebaseConfigured,
        firebaseConnected,
        firebaseUser,
        isLiveAdminSession,
        isLiveMemberSession,
        authLoading,
        leaders,
        articles,
        announcements,
        events,
        publications,
        contact,
        systemSettings,
        adminUsers,
        members,
        applications,
        welfareRequests,
        memberAccountRequests,
        auditLogs,
        currentAdmin,
        currentMember,
        readNotificationIds,
        loginAdminFirebase,
        loginAdminGoogle,
        loginAdminDemo,
        logoutAdmin,
        loginMemberFirebase,
        loginMemberDemo,
        logoutMember,
        updateLeader,
        updateContact,
        updateSystemSettings,
        addArticle,
        updateArticle,
        deleteArticle,
        addAnnouncement,
        updateAnnouncement,
        toggleAnnouncementPublish,
        deleteAnnouncement,
        addEvent,
        updateEvent,
        toggleEventPublish,
        deleteEvent,
        addPublication,
        deletePublication,
        addMember,
        updateMember,
        approveApplication,
        rejectApplication,
        submitPublicApplicationDemo,
        submitWelfareRequest,
        updateWelfareRequestStatus,
        submitMemberAccountRequest,
        approveMemberAccountRequest,
        rejectMemberAccountRequest,
        updateMemberOwnContact,
        markNotificationRead,
        addAdminUser,
        updateAdminUserRole,
        logAuditAction,
        resetAllDemoData,
      }}
    >
      {children}
    </PortalContext.Provider>
  );
}

export function usePortal() {
  const ctx = useContext(PortalContext);
  if (!ctx) {
    throw new Error('usePortal must be used within PortalProvider');
  }
  return ctx;
}
