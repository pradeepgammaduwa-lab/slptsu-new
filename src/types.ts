export interface Leader {
  id: string;
  roleEn: string;
  roleSi: string;
  name: string;
  photoUrl?: string;
}

export interface HistoryEra {
  id: string;
  periodLabel: string;
  periodSi: string;
  titleEn: string;
  titleSi: string;
  organizationName: string;
  locationNote?: string;
  summarySi: string;
  summaryEn: string;
  membershipScope: string;
}

export interface ObjectiveItem {
  number: string;
  titleSi: string;
  titleEn: string;
  descriptionSi: string;
  descriptionEn: string;
}

export interface BenefitItem {
  id: string;
  titleEn: string;
  titleSi: string;
  amount: string;
  typeNote: string;
  conditions: string;
}

export interface DivituraBenefit {
  id: string;
  titleEn: string;
  titleSi: string;
  amountHighlight?: string;
  description: string;
}

export type NewsCategory =
  | 'Union News'
  | 'Official Announcements'
  | 'Meetings'
  | 'Training Programmes'
  | 'Elections'
  | 'Member Welfare'
  | 'Important Circulars';

export type PublishStatus = 'published' | 'draft' | 'scheduled';

export type TranslationStatus =
  | 'Pending'
  | 'Machine Translated'
  | 'Reviewed'
  | 'Approved';

export type NoticeCategoryType =
  | 'Official Announcement'
  | 'General Notice'
  | 'Administrative Message';

export interface TranslationWorkflowFields {
  sourceLanguage?: LanguageCode;
  translationStatus?: TranslationStatus;
  machineTranslatedLangs?: LanguageCode[];
  translationReviewedBy?: string;
  translationApprovedBy?: string;
  translationUpdatedAt?: string;
}

export interface NewsArticle extends TranslationWorkflowFields {
  id: string;
  title: string;
  titleSi?: string;
  titleTa?: string;
  date: string;
  category: NewsCategory;
  imageUrl: string;
  excerpt: string;
  excerptSi?: string;
  excerptTa?: string;
  content: string;
  contentSi?: string;
  contentTa?: string;
  status?: PublishStatus;
  scheduledFor?: string;
  isDemo: boolean;
}

export type PublicationCategory =
  | 'Constitution of the Union'
  | 'Membership Application'
  | 'Circulars'
  | 'Official Documents'
  | 'Official Letters'
  | 'Union Publications'
  | 'Training Materials'
  | 'Welfare Documents'
  | 'Other Publications';

export interface PublicationItem {
  id: string;
  title: string;
  titleSi?: string;
  category: PublicationCategory;
  date: string;
  fileFormat: string;
  fileSize: string;
  description: string;
  isDemo: boolean;
  customBlobUrl?: string;
  customFileName?: string;
}

export interface ContactInfo {
  organizationNameEn: string;
  organizationNameSi: string;
  officeAddress: string;
  telephone: string;
  email: string;
  facebookUrl: string;
  whatsappContact: string;
}

/* ---------------- PHASE 2: ADMIN DASHBOARD & MEMBER PORTAL TYPES ---------------- */

export type AdminRole =
  | 'SUPER_ADMIN'
  | 'ADMIN'
  | 'WELFARE_OFFICER'
  | 'EDITOR'
  | 'VIEWER';

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: AdminRole;
  title: string;
  active: boolean;
  lastActive: string;
}

export type MembershipStatus = 'Active' | 'Pending' | 'Suspended' | 'Retired';

export interface MemberRecord {
  id: string;
  membershipId: string;
  fullName: string;
  nameWithInitials: string;
  nicNumber: string;
  employeeNumber: string;
  designation: string;
  serviceGrade: string;
  workplace: string;
  district: string;
  dateOfBirth: string;
  dateOfAppointment: string;
  dateOfJoiningUnion: string;
  telephone: string;
  email: string;
  residentialAddress: string;
  membershipStatus: MembershipStatus;
  portalAccountEnabled: boolean;
  employmentChangeRequest?: string;
}

export type ApplicationStatus = 'Pending' | 'Approved' | 'Rejected';

export interface MembershipApplicationRecord {
  id: string;
  referenceNo: string;
  fullName: string;
  nameWithInitials: string;
  nicNumber: string;
  employeeNumber: string;
  seniorityNumber: string;
  designation: string;
  serviceGrade: string;
  dateOfAppointment: string;
  dateOfBirth: string;
  workplace: string;
  district: string;
  telephone: string;
  email: string;
  submittedAt: string;
  status: ApplicationStatus;
  assignedMembershipId?: string;
  rejectionReason?: string;
  reviewedBy?: string;
  reviewedAt?: string;
}

export type LanguageCode = 'si' | 'ta' | 'en';

export interface SystemSettingsConfig extends ContactInfo {
  organizationNameTa: string;
  defaultLanguage: LanguageCode;
  membershipIdPrefix: string;
  requireCentralApproval: boolean;
  allowPublicApplications: boolean;
  autoTranslationApproved: boolean;
  newsCategories: NewsCategory[];
  documentCategories: PublicationCategory[];
}

export type AnnouncementPriority = 'Urgent' | 'High' | 'Normal';

export interface AnnouncementItem extends TranslationWorkflowFields {
  id: string;
  title: string;
  titleSi?: string;
  titleTa?: string;
  description: string;
  descriptionSi?: string;
  descriptionTa?: string;
  noticeType?: NoticeCategoryType;
  audience?: 'public' | 'members';
  publishDate: string;
  expiryDate: string;
  priority: AnnouncementPriority;
  published: boolean;
  attachmentName?: string;
  attachmentBlobUrl?: string;
  isDemo: boolean;
}

export type UnionEventType =
  | 'General Meeting'
  | 'Annual Meeting'
  | 'Training Programme'
  | 'Workshop'
  | 'Union Election'
  | 'Welfare Event';

export interface UnionEvent extends TranslationWorkflowFields {
  id: string;
  title: string;
  titleSi?: string;
  titleTa?: string;
  eventType: UnionEventType;
  date: string;
  venue: string;
  description: string;
  descriptionSi?: string;
  descriptionTa?: string;
  imageUrl: string;
  published: boolean;
  isDemo: boolean;
}

export type FinancialAssistanceCategory =
  | 'Death Assistance – Rs. 150,000'
  | 'Full Disability Assistance – Rs. 50,000'
  | 'Hospitalization Assistance – Rs. 5,000'
  | 'Disease/Disability Assistance – Rs. 50,000'
  | 'Marriage Assistance – Rs. 50,000 loan'
  | "Children's Special Education Assistance – Rs. 50,000 grant"
  | 'Divitura Medium-Term Loan – Rs. 50,000'
  | 'Divitura Immediate Loan – Rs. 25,000';

export type WelfareRequestStatus =
  | 'Submitted'
  | 'Under Review'
  | 'Approved'
  | 'Rejected'
  | 'Completed';

export interface WelfareRequest {
  id: string;
  referenceNumber: string;
  memberId: string;
  membershipId: string;
  memberName: string;
  workplace: string;
  category: FinancialAssistanceCategory;
  amountStated: string;
  description: string;
  contactPhone: string;
  contactEmail: string;
  supportingDocName?: string;
  supportingDocBlobUrl?: string;
  submittedAt: string;
  status: WelfareRequestStatus;
  adminNotes?: string;
  reviewedBy?: string;
  updatedAt?: string;
}

export interface AuditLogEntry {
  id: string;
  timestamp: string;
  actorName: string;
  actorRole: AdminRole | 'MEMBER';
  action: string;
  target: string;
  details: string;
}

export type AccountRequestStatus = 'PENDING' | 'APPROVED' | 'REJECTED';

export type IdentificationMethod = 'membershipId' | 'nicNumber';

export interface MemberAccountRequest {
  id: string;
  fullName: string;
  identificationMethod: IdentificationMethod;
  membershipId?: string;
  nicNumber?: string;
  email: string;
  workplace: string;
  telephone: string;
  status: AccountRequestStatus;
  submittedAt: string;
  adminNotes?: string;
  reviewedBy?: string;
  reviewedAt?: string;
}
