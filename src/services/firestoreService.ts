import {
  collection,
  doc,
  getDoc,
  getDocs,
  setDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  serverTimestamp,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../firebase';
import {
  AdminUser,
  AnnouncementItem,
  AuditLogEntry,
  MemberRecord,
  MembershipApplicationRecord,
  NewsArticle,
  PublicationItem,
  SystemSettingsConfig,
  UnionEvent,
  WelfareRequest,
} from '../types';

function stripUndefined<T extends Record<string, unknown>>(obj: T): Record<string, unknown> {
  const cleaned: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(obj)) {
    if (v !== undefined) {
      cleaned[k] = v;
    }
  }
  return cleaned;
}

export async function fetchUserRoleDoc(uid: string): Promise<{
  role: string;
  active: boolean;
  displayName: string;
  email: string;
  title?: string;
} | null> {
  if (!db) return null;
  const path = `users/${uid}`;
  try {
    const snap = await getDoc(doc(db, 'users', uid));
    if (!snap.exists()) return null;
    return snap.data() as {
      role: string;
      active: boolean;
      displayName: string;
      email: string;
      title?: string;
    };
  } catch (err) {
    handleFirestoreError(err, OperationType.GET, path);
  }
}

export async function fetchPublicCollections(): Promise<{
  news: NewsArticle[];
  announcements: AnnouncementItem[];
  events: UnionEvent[];
  documents: PublicationItem[];
  settings: SystemSettingsConfig | null;
} | null> {
  if (!db) return null;
  try {
    const [newsSnap, annSnap, evSnap, docSnap, settingsSnap] = await Promise.all([
      getDocs(query(collection(db, 'news'), where('status', '==', 'published'))),
      getDocs(query(collection(db, 'announcements'), where('published', '==', true))),
      getDocs(query(collection(db, 'events'), where('published', '==', true))),
      getDocs(collection(db, 'documents')),
      getDoc(doc(db, 'systemSettings', 'central')).catch(() => null),
    ]);

    const news = newsSnap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<NewsArticle, 'id'>) }));
    const announcements = annSnap.docs.map((d) => ({
      id: d.id,
      ...(d.data() as Omit<AnnouncementItem, 'id'>),
    }));
    const events = evSnap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<UnionEvent, 'id'>) }));
    const documents = docSnap.docs.map((d) => ({
      id: d.id,
      ...(d.data() as Omit<PublicationItem, 'id'>),
    }));
    const settings =
      settingsSnap && settingsSnap.exists()
        ? (settingsSnap.data() as SystemSettingsConfig)
        : null;

    return { news, announcements, events, documents, settings };
  } catch {
    return null;
  }
}

export async function fetchMemberOwnData(uid: string): Promise<{
  member: MemberRecord | null;
  welfareRequests: WelfareRequest[];
}> {
  if (!db) return { member: null, welfareRequests: [] };
  try {
    const [memberSnap, welfareSnap] = await Promise.all([
      getDoc(doc(db, 'members', uid)),
      getDocs(query(collection(db, 'welfareApplications'), where('memberUid', '==', uid))),
    ]);

    const member = memberSnap.exists()
      ? ({ id: memberSnap.id, ...(memberSnap.data() as Omit<MemberRecord, 'id'>) } as MemberRecord)
      : null;

    const welfareRequests = welfareSnap.docs.map((d) => {
      const data = d.data() as Record<string, unknown>;
      return {
        id: d.id,
        memberId: String(data.memberUid || uid),
        ...(data as Omit<WelfareRequest, 'id' | 'memberId'>),
      } as WelfareRequest;
    });

    return { member, welfareRequests };
  } catch (err) {
    handleFirestoreError(err, OperationType.GET, `members/${uid}`);
  }
}

export async function fetchAdminCollections(): Promise<{
  members: MemberRecord[];
  applications: MembershipApplicationRecord[];
  welfareRequests: WelfareRequest[];
  auditLogs: AuditLogEntry[];
  adminUsers: AdminUser[];
} | null> {
  if (!db) return null;
  try {
    const [membersSnap, appsSnap, welfareSnap, logsSnap] = await Promise.all([
      getDocs(collection(db, 'members')),
      getDocs(collection(db, 'membershipApplications')),
      getDocs(collection(db, 'welfareApplications')),
      getDocs(collection(db, 'auditLogs')),
    ]);

    let adminUsers: AdminUser[] = [];
    try {
      const usersSnap = await getDocs(collection(db, 'users'));
      adminUsers = usersSnap.docs
        .map((d) => {
          const data = d.data() as Record<string, unknown>;
          return {
            id: d.id,
            name: String(data.displayName || ''),
            email: String(data.email || ''),
            role: data.role as AdminUser['role'],
            title: String(data.title || 'Union Headquarters Staff'),
            active: Boolean(data.active),
            lastActive: 'Verified Firebase Account',
          };
        })
        .filter((u) => u.role && (u.role as string) !== 'MEMBER');
    } catch {
      // Non-SUPER_ADMIN central roles cannot list /users; keep empty
    }

    return {
      members: membersSnap.docs.map((d) => ({
        id: d.id,
        ...(d.data() as Omit<MemberRecord, 'id'>),
      })),
      applications: appsSnap.docs.map((d) => ({
        id: d.id,
        ...(d.data() as Omit<MembershipApplicationRecord, 'id'>),
      })),
      welfareRequests: welfareSnap.docs.map((d) => {
        const data = d.data() as Record<string, unknown>;
        return {
          id: d.id,
          memberId: String(data.memberUid || ''),
          ...(data as Omit<WelfareRequest, 'id' | 'memberId'>),
        } as WelfareRequest;
      }),
      auditLogs: logsSnap.docs.map((d) => ({
        id: d.id,
        ...(d.data() as Omit<AuditLogEntry, 'id'>),
      })),
      adminUsers,
    };
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, 'admin-collections');
  }
}

export async function createMembershipApplicationInFirestore(
  appRecord: MembershipApplicationRecord
): Promise<void> {
  if (!db) return;
  const path = `membershipApplications/${appRecord.id}`;
  try {
    await setDoc(
      doc(db, 'membershipApplications', appRecord.id),
      stripUndefined({
        referenceNo: appRecord.referenceNo,
        fullName: appRecord.fullName,
        nameWithInitials: appRecord.nameWithInitials,
        nicNumber: appRecord.nicNumber,
        employeeNumber: appRecord.employeeNumber,
        seniorityNumber: appRecord.seniorityNumber,
        designation: appRecord.designation,
        serviceGrade: appRecord.serviceGrade,
        dateOfAppointment: appRecord.dateOfAppointment,
        dateOfBirth: appRecord.dateOfBirth,
        workplace: appRecord.workplace,
        district: appRecord.district,
        email: appRecord.email,
        telephone: appRecord.telephone,
        submittedAt: appRecord.submittedAt,
        status: 'Pending',
        createdAt: serverTimestamp(),
      })
    );
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, path);
  }
}

export async function saveNewsInFirestore(article: NewsArticle): Promise<void> {
  if (!db) return;
  const path = `news/${article.id}`;
  try {
    await setDoc(
      doc(db, 'news', article.id),
      stripUndefined({
        title: article.title,
        titleSi: article.titleSi,
        titleTa: article.titleTa,
        category: article.category,
        date: article.date,
        imageUrl: article.imageUrl,
        excerpt: article.excerpt,
        excerptSi: article.excerptSi,
        excerptTa: article.excerptTa,
        content: article.content,
        contentSi: article.contentSi,
        contentTa: article.contentTa,
        status: article.status || 'draft',
        scheduledFor: article.scheduledFor,
        sourceLanguage: article.sourceLanguage,
        translationStatus: article.translationStatus,
        machineTranslatedLangs: article.machineTranslatedLangs,
        translationReviewedBy: article.translationReviewedBy,
        translationApprovedBy: article.translationApprovedBy,
        translationUpdatedAt: article.translationUpdatedAt,
        isDemo: Boolean(article.isDemo),
        updatedAt: serverTimestamp(),
      }),
      { merge: true }
    );
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, path);
  }
}

export async function deleteNewsInFirestore(id: string): Promise<void> {
  if (!db) return;
  const path = `news/${id}`;
  try {
    await deleteDoc(doc(db, 'news', id));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, path);
  }
}

export async function saveAnnouncementInFirestore(item: AnnouncementItem): Promise<void> {
  if (!db) return;
  const path = `announcements/${item.id}`;
  try {
    await setDoc(
      doc(db, 'announcements', item.id),
      stripUndefined({
        title: item.title,
        titleSi: item.titleSi,
        titleTa: item.titleTa,
        description: item.description,
        descriptionSi: item.descriptionSi,
        descriptionTa: item.descriptionTa,
        noticeType: item.noticeType,
        audience: item.audience,
        publishDate: item.publishDate,
        expiryDate: item.expiryDate,
        priority: item.priority,
        published: item.published,
        attachmentName: item.attachmentName,
        sourceLanguage: item.sourceLanguage,
        translationStatus: item.translationStatus,
        machineTranslatedLangs: item.machineTranslatedLangs,
        translationReviewedBy: item.translationReviewedBy,
        translationApprovedBy: item.translationApprovedBy,
        translationUpdatedAt: item.translationUpdatedAt,
        isDemo: Boolean(item.isDemo),
        updatedAt: serverTimestamp(),
      }),
      { merge: true }
    );
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, path);
  }
}

export async function deleteAnnouncementInFirestore(id: string): Promise<void> {
  if (!db) return;
  const path = `announcements/${id}`;
  try {
    await deleteDoc(doc(db, 'announcements', id));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, path);
  }
}

export async function saveEventInFirestore(ev: UnionEvent): Promise<void> {
  if (!db) return;
  const path = `events/${ev.id}`;
  try {
    await setDoc(
      doc(db, 'events', ev.id),
      stripUndefined({
        title: ev.title,
        titleSi: ev.titleSi,
        titleTa: ev.titleTa,
        eventType: ev.eventType,
        date: ev.date,
        venue: ev.venue,
        description: ev.description,
        descriptionSi: ev.descriptionSi,
        descriptionTa: ev.descriptionTa,
        imageUrl: ev.imageUrl,
        published: ev.published,
        sourceLanguage: ev.sourceLanguage,
        translationStatus: ev.translationStatus,
        machineTranslatedLangs: ev.machineTranslatedLangs,
        translationReviewedBy: ev.translationReviewedBy,
        translationApprovedBy: ev.translationApprovedBy,
        translationUpdatedAt: ev.translationUpdatedAt,
        isDemo: Boolean(ev.isDemo),
        updatedAt: serverTimestamp(),
      }),
      { merge: true }
    );
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, path);
  }
}

export async function deleteEventInFirestore(id: string): Promise<void> {
  if (!db) return;
  const path = `events/${id}`;
  try {
    await deleteDoc(doc(db, 'events', id));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, path);
  }
}

export async function saveDocumentInFirestore(item: PublicationItem): Promise<void> {
  if (!db) return;
  const path = `documents/${item.id}`;
  try {
    await setDoc(
      doc(db, 'documents', item.id),
      stripUndefined({
        title: item.title,
        titleSi: item.titleSi,
        category: item.category,
        date: item.date,
        fileFormat: item.fileFormat,
        fileSize: item.fileSize,
        description: item.description,
        storageUrl: item.customBlobUrl?.startsWith('https://') ? item.customBlobUrl : undefined,
        isDemo: Boolean(item.isDemo),
        createdAt: serverTimestamp(),
      }),
      { merge: true }
    );
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, path);
  }
}

export async function deleteDocumentInFirestore(id: string): Promise<void> {
  if (!db) return;
  const path = `documents/${id}`;
  try {
    await deleteDoc(doc(db, 'documents', id));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, path);
  }
}

export async function saveMemberInFirestore(member: MemberRecord): Promise<void> {
  if (!db) return;
  const path = `members/${member.id}`;
  try {
    await setDoc(
      doc(db, 'members', member.id),
      stripUndefined({
        uid: member.id,
        membershipId: member.membershipId,
        fullName: member.fullName,
        nameWithInitials: member.nameWithInitials,
        nicNumber: member.nicNumber,
        employeeNumber: member.employeeNumber,
        designation: member.designation,
        serviceGrade: member.serviceGrade,
        workplace: member.workplace,
        district: member.district,
        dateOfBirth: member.dateOfBirth,
        dateOfAppointment: member.dateOfAppointment,
        dateOfJoiningUnion: member.dateOfJoiningUnion,
        telephone: member.telephone,
        email: member.email,
        residentialAddress: member.residentialAddress,
        membershipStatus: member.membershipStatus,
        portalAccountEnabled: member.portalAccountEnabled,
        employmentChangeRequest: member.employmentChangeRequest,
        updatedAt: serverTimestamp(),
      }),
      { merge: true }
    );
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, path);
  }
}

export async function updateMemberContactInFirestore(
  uid: string,
  updates: {
    telephone: string;
    email: string;
    residentialAddress: string;
    employmentChangeRequest?: string;
  }
): Promise<void> {
  if (!db) return;
  const path = `members/${uid}`;
  try {
    await updateDoc(
      doc(db, 'members', uid),
      stripUndefined({
        telephone: updates.telephone,
        email: updates.email,
        residentialAddress: updates.residentialAddress,
        employmentChangeRequest: updates.employmentChangeRequest,
        updatedAt: serverTimestamp(),
      })
    );
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, path);
  }
}

export async function createWelfareRequestInFirestore(
  uid: string,
  req: WelfareRequest
): Promise<void> {
  if (!db) return;
  const path = `welfareApplications/${req.id}`;
  try {
    await setDoc(
      doc(db, 'welfareApplications', req.id),
      stripUndefined({
        referenceNumber: req.referenceNumber,
        memberUid: uid,
        membershipId: req.membershipId,
        memberName: req.memberName,
        workplace: req.workplace,
        category: req.category,
        amountStated: req.amountStated,
        description: req.description,
        contactPhone: req.contactPhone,
        contactEmail: req.contactEmail,
        supportingDocName: req.supportingDocName,
        submittedAt: req.submittedAt,
        status: 'Submitted',
        createdAt: serverTimestamp(),
      })
    );
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, path);
  }
}

export async function updateWelfareStatusInFirestore(
  id: string,
  status: WelfareRequest['status'],
  adminNotes: string,
  reviewedBy: string
): Promise<void> {
  if (!db) return;
  const path = `welfareApplications/${id}`;
  try {
    await updateDoc(doc(db, 'welfareApplications', id), {
      status,
      adminNotes,
      reviewedBy,
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, path);
  }
}

export async function saveSystemSettingsInFirestore(
  settings: SystemSettingsConfig
): Promise<void> {
  if (!db) return;
  const path = 'systemSettings/central';
  try {
    await setDoc(
      doc(db, 'systemSettings', 'central'),
      stripUndefined({
        ...settings,
        updatedAt: serverTimestamp(),
      }),
      { merge: true }
    );
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, path);
  }
}

export async function appendAuditLogInFirestore(
  actorUid: string,
  entry: AuditLogEntry
): Promise<void> {
  if (!db) return;
  const path = `auditLogs/${entry.id}`;
  try {
    await setDoc(doc(db, 'auditLogs', entry.id), {
      actorUid,
      actorName: entry.actorName,
      actorRole: entry.actorRole,
      action: entry.action,
      target: entry.target,
      details: entry.details,
      timestamp: entry.timestamp,
      createdAt: serverTimestamp(),
    });
  } catch {
    // Non-blocking in case session is unverified; do not crash primary flow
  }
}
