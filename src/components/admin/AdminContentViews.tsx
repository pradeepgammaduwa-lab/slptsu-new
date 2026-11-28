import { useState, type ChangeEvent, type FormEvent } from 'react';
import {
  Plus,
  Pencil,
  Trash2,
  Upload,
  Eye,
  EyeOff,
  Calendar,
  MapPin,
  FileText,
  X,
  ShieldAlert,
  Lock,
} from 'lucide-react';
import { usePortal } from '../../context/PortalContext';
import { NEWS_CATEGORIES, UNION_IMAGES } from '../../data/unionData';
import type {
  AnnouncementItem,
  AnnouncementPriority,
  NewsArticle,
  NewsCategory,
  NoticeCategoryType,
  PublicationCategory,
  PublishStatus,
  UnionEvent,
  UnionEventType,
} from '../../types';
import { hasPermission, validateUploadFile } from '../../utils/security';
import { downloadPublicationPlaceholder } from '../../utils/documentGenerator';
import { SafeImage } from '../SafeImage';
import {
  TranslationStatusBadge,
  TranslationWorkflowPanel,
  type TranslationWorkflowState,
  type TrilingualDraftFields,
} from './TranslationWorkflowPanel';

const EVENT_TYPES: UnionEventType[] = [
  'General Meeting',
  'Annual Meeting',
  'Training Programme',
  'Workshop',
  'Union Election',
  'Welfare Event',
];

const NOTICE_TYPES: NoticeCategoryType[] = [
  'Official Announcement',
  'General Notice',
  'Administrative Message',
];

const DOC_CATEGORIES: PublicationCategory[] = [
  'Constitution of the Union',
  'Membership Application',
  'Circulars',
  'Official Letters',
  'Training Materials',
  'Welfare Documents',
  'Other Publications',
];

const IMAGE_PRESETS = [
  { label: 'Delegates Conference Hall', url: UNION_IMAGES.meeting },
  { label: 'Training & Workshop Seminar', url: UNION_IMAGES.workshop },
  { label: 'Colombo Postal Heritage', url: UNION_IMAGES.postbox },
  { label: 'Executive Discussion', url: UNION_IMAGES.about },
];

const EMPTY_TRILINGUAL: TrilingualDraftFields = {
  titleSi: '',
  titleTa: '',
  titleEn: '',
  bodySi: '',
  bodyTa: '',
  bodyEn: '',
  excerptSi: '',
  excerptTa: '',
  excerptEn: '',
};

const DEFAULT_WORKFLOW: TranslationWorkflowState = {
  sourceLanguage: 'si',
  translationStatus: 'Pending',
  machineTranslatedLangs: [],
};

function resolvePrimaryText(fields: { en: string; si: string; ta: string }): string {
  return fields.en.trim() || fields.si.trim() || fields.ta.trim();
}

/* ---------------------- A4: NEWS MANAGEMENT ---------------------- */
export function AdminNewsView() {
  const {
    articles,
    currentAdmin,
    systemSettings,
    addArticle,
    updateArticle,
    deleteArticle,
  } = usePortal();
  const canManage = hasPermission(currentAdmin?.role, 'manage_news');

  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<NewsArticle | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  const [category, setCategory] = useState<NewsCategory>('Union News');
  const [status, setStatus] = useState<PublishStatus>('draft');
  const [scheduledFor, setScheduledFor] = useState('');
  const [imageUrl, setImageUrl] = useState<string>(UNION_IMAGES.meeting);
  const [fields, setFields] = useState<TrilingualDraftFields>(EMPTY_TRILINGUAL);
  const [workflow, setWorkflow] = useState<TranslationWorkflowState>(DEFAULT_WORKFLOW);

  const openCreate = () => {
    setEditing(null);
    setCategory('Union News');
    setStatus('draft');
    setScheduledFor('');
    setImageUrl(UNION_IMAGES.meeting);
    setFields(EMPTY_TRILINGUAL);
    setWorkflow(DEFAULT_WORKFLOW);
    setUploadError(null);
    setFormError(null);
    setModalOpen(true);
  };

  const openEdit = (article: NewsArticle) => {
    setEditing(article);
    setCategory(article.category);
    setStatus(article.status ?? 'published');
    setScheduledFor(article.scheduledFor || '');
    setImageUrl(article.imageUrl);
    setFields({
      titleEn: article.title,
      titleSi: article.titleSi || '',
      titleTa: article.titleTa || '',
      excerptEn: article.excerpt,
      excerptSi: article.excerptSi || '',
      excerptTa: article.excerptTa || '',
      bodyEn: article.content,
      bodySi: article.contentSi || '',
      bodyTa: article.contentTa || '',
    });
    setWorkflow({
      sourceLanguage: article.sourceLanguage || 'si',
      translationStatus: article.translationStatus || 'Approved',
      machineTranslatedLangs: article.machineTranslatedLangs || [],
      translationReviewedBy: article.translationReviewedBy,
      translationApprovedBy: article.translationApprovedBy,
      translationUpdatedAt: article.translationUpdatedAt,
    });
    setUploadError(null);
    setFormError(null);
    setModalOpen(true);
  };

  const handleImageFile = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const check = validateUploadFile(file, 'image');
    if (!check.valid) {
      setUploadError(check.error || 'Invalid image file.');
      return;
    }
    setUploadError(null);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') setImageUrl(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleSave = (e: FormEvent) => {
    e.preventDefault();
    if (!canManage) return;
    setFormError(null);

    const primaryTitle = resolvePrimaryText({
      en: fields.titleEn,
      si: fields.titleSi,
      ta: fields.titleTa,
    });
    const primaryBody = resolvePrimaryText({
      en: fields.bodyEn,
      si: fields.bodySi,
      ta: fields.bodyTa,
    });

    if (!primaryTitle || !primaryBody) {
      setFormError('Enter at least a title and body in your selected original language.');
      return;
    }

    if (status === 'published' && workflow.translationStatus !== 'Approved') {
      setFormError(
        'Unapproved or machine-generated translations cannot be published. Review and Approve translations first, or save as Draft.'
      );
      return;
    }

    const primaryExcerpt =
      resolvePrimaryText({
        en: fields.excerptEn || '',
        si: fields.excerptSi || '',
        ta: fields.excerptTa || '',
      }) || primaryBody.slice(0, 180);

    const today = new Date().toISOString().slice(0, 10);
    const payload: NewsArticle = {
      id: editing ? editing.id : `news-${Date.now()}`,
      title: primaryTitle,
      titleSi: fields.titleSi.trim() || undefined,
      titleTa: fields.titleTa.trim() || undefined,
      category,
      date: editing ? editing.date : today,
      imageUrl,
      excerpt: primaryExcerpt,
      excerptSi: fields.excerptSi?.trim() || undefined,
      excerptTa: fields.excerptTa?.trim() || undefined,
      content: primaryBody,
      contentSi: fields.bodySi.trim() || undefined,
      contentTa: fields.bodyTa.trim() || undefined,
      status,
      scheduledFor: status === 'scheduled' ? scheduledFor : undefined,
      sourceLanguage: workflow.sourceLanguage,
      translationStatus: workflow.translationStatus,
      machineTranslatedLangs: workflow.machineTranslatedLangs,
      translationReviewedBy: workflow.translationReviewedBy,
      translationApprovedBy: workflow.translationApprovedBy,
      translationUpdatedAt: workflow.translationUpdatedAt,
      isDemo: false,
    };

    if (editing) updateArticle(payload);
    else addArticle(payload);
    setModalOpen(false);
  };

  const canPublishNow = workflow.translationStatus === 'Approved';

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-[#222222]">News Management</h2>
          <p className="text-xs text-neutral-500 mt-0.5">
            Create trilingual articles with automatic translation, side-by-side editorial review,
            and mandatory approval prior to publishing
          </p>
        </div>
        {canManage && (
          <button
            type="button"
            onClick={openCreate}
            className="inline-flex items-center gap-1.5 bg-[#B51224] hover:bg-[#800D1B] text-white text-xs font-semibold px-4 py-2 rounded-sm cursor-pointer shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>Create News Article</span>
          </button>
        )}
      </div>

      {!canManage && (
        <div className="flex items-center gap-2 p-3 bg-neutral-100 border border-neutral-300 rounded-sm text-xs text-neutral-700">
          <ShieldAlert className="w-4 h-4 text-[#800D1B] shrink-0" />
          <span>Publishing or editing news requires Super Admin, Admin, or Editor permissions.</span>
        </div>
      )}

      <div className="bg-white border border-neutral-200 rounded-sm divide-y divide-neutral-200">
        {articles.map((art) => (
          <div
            key={art.id}
            className="p-4 flex flex-col md:flex-row md:items-center justify-between gap-4"
          >
            <div className="flex items-start gap-4">
              <div className="w-24 h-16 rounded-sm overflow-hidden border border-neutral-200 shrink-0 bg-neutral-100">
                <SafeImage
                  src={art.imageUrl}
                  alt={art.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2 text-[11px] text-neutral-500">
                  <span className="font-semibold text-[#800D1B]">{art.category}</span>
                  <span>·</span>
                  <span className="font-mono">{art.date}</span>
                  <span>·</span>
                  <span
                    className={`font-semibold uppercase ${
                      (art.status ?? 'published') === 'published'
                        ? 'text-emerald-700'
                        : art.status === 'scheduled'
                          ? 'text-amber-700'
                          : 'text-neutral-600'
                    }`}
                  >
                    {art.status ?? 'published'}
                    {art.status === 'scheduled' && art.scheduledFor
                      ? ` (${art.scheduledFor})`
                      : ''}
                  </span>
                  <TranslationStatusBadge status={art.translationStatus} />
                </div>
                <h3 className="text-sm font-bold text-[#222222] mt-1">{art.title}</h3>
                {art.titleSi && <p className="text-xs text-neutral-600">{art.titleSi}</p>}
                {art.titleTa && <p className="text-xs text-neutral-600">{art.titleTa}</p>}
              </div>
            </div>

            {canManage && (
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => openEdit(art)}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium border border-neutral-300 rounded-sm hover:border-[#222222] cursor-pointer"
                >
                  <Pencil className="w-3.5 h-3.5" />
                  <span>Review / Edit</span>
                </button>
                <button
                  type="button"
                  onClick={() => deleteArticle(art.id)}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium border border-[#B51224]/30 text-[#B51224] rounded-sm hover:bg-[#B51224]/5 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Delete</span>
                </button>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Trilingual News Editor & Translation Review Modal */}
      {modalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-black/55 flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-sm max-w-5xl w-full max-h-[92vh] flex flex-col border border-neutral-200 shadow-2xl overflow-hidden">
            <div className="px-6 py-4 bg-[#F5F5F5] border-b border-neutral-200 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <h3 className="text-base font-bold text-[#222222]">
                  {editing ? 'Edit & Review News Article' : 'Create Multilingual News Article'}
                </h3>
                <TranslationStatusBadge status={workflow.translationStatus} />
              </div>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="p-1 text-neutral-500 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="p-6 overflow-y-auto space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block font-semibold mb-1">Category *</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as NewsCategory)}
                    className="w-full px-3 py-2 border border-neutral-300 rounded-sm bg-white"
                  >
                    {NEWS_CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block font-semibold mb-1">Publication Status *</label>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value as PublishStatus)}
                    className="w-full px-3 py-2 border border-neutral-300 rounded-sm bg-white"
                  >
                    <option value="draft">Save as Draft (Unpublished)</option>
                    <option value="published" disabled={!canPublishNow}>
                      Publish Approved Multilingual Article{!canPublishNow ? ' (Approve First)' : ''}
                    </option>
                    <option value="scheduled" disabled={!canPublishNow}>
                      Schedule Publication{!canPublishNow ? ' (Approve First)' : ''}
                    </option>
                  </select>
                </div>
                {status === 'scheduled' && (
                  <div>
                    <label className="block font-semibold mb-1">Schedule Date *</label>
                    <input
                      type="date"
                      required
                      value={scheduledFor}
                      onChange={(e) => setScheduledFor(e.target.value)}
                      className="w-full px-3 py-2 border border-neutral-300 rounded-sm"
                    />
                  </div>
                )}
              </div>

              <TranslationWorkflowPanel
                contentType="news"
                includeExcerpt
                fields={fields}
                workflow={workflow}
                autoTranslationApproved={systemSettings.autoTranslationApproved}
                adminName={currentAdmin?.name || 'Central Admin'}
                onFieldsChange={setFields}
                onWorkflowChange={(next) => {
                  setWorkflow(next);
                  if (next.translationStatus !== 'Approved' && status === 'published') {
                    setStatus('draft');
                  }
                }}
                bodyLabel="Full Article Body"
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold mb-1">Featured Image Preset</label>
                  <select
                    value={IMAGE_PRESETS.some((p) => p.url === imageUrl) ? imageUrl : ''}
                    onChange={(e) => e.target.value && setImageUrl(e.target.value)}
                    className="w-full px-3 py-2 border border-neutral-300 rounded-sm bg-white"
                  >
                    <option value="">Custom Uploaded Image</option>
                    {IMAGE_PRESETS.map((p) => (
                      <option key={p.label} value={p.url}>
                        {p.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block font-semibold mb-1">
                    Or Upload Image (JPG/PNG/WebP ≤ 2MB)
                  </label>
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    onChange={handleImageFile}
                    className="w-full text-xs"
                  />
                  {uploadError && <p className="text-red-700 mt-1">{uploadError}</p>}
                </div>
              </div>

              {formError && (
                <div className="p-3 bg-red-50 border border-red-200 rounded-sm text-red-800 font-medium">
                  {formError}
                </div>
              )}

              <div className="flex flex-wrap items-center justify-end gap-2 pt-3 border-t border-neutral-200">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 border border-neutral-300 rounded-sm font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#B51224] hover:bg-[#800D1B] text-white rounded-sm font-semibold cursor-pointer"
                >
                  {status === 'published'
                    ? editing
                      ? 'Update & Publish Article'
                      : 'Publish Approved Article'
                    : editing
                      ? 'Save Draft Changes'
                      : 'Save Draft'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

/* ---------------------- A5: ANNOUNCEMENTS, GENERAL NOTICES & ADMIN MESSAGES ---------------------- */
export function AdminAnnouncementsView() {
  const {
    announcements,
    currentAdmin,
    systemSettings,
    addAnnouncement,
    updateAnnouncement,
    toggleAnnouncementPublish,
    deleteAnnouncement,
  } = usePortal();
  const canManage = hasPermission(currentAdmin?.role, 'manage_announcements');

  const [filterType, setFilterType] = useState<'All' | NoticeCategoryType>('All');
  const [editing, setEditing] = useState<AnnouncementItem | null>(null);
  const [noticeType, setNoticeType] = useState<NoticeCategoryType>('Official Announcement');
  const [audience, setAudience] = useState<'public' | 'members'>('public');
  const [fields, setFields] = useState<TrilingualDraftFields>(EMPTY_TRILINGUAL);
  const [workflow, setWorkflow] = useState<TranslationWorkflowState>(DEFAULT_WORKFLOW);
  const [publishDate, setPublishDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [expiryDate, setExpiryDate] = useState('');
  const [priority, setPriority] = useState<AnnouncementPriority>('High');
  const [pdfFile, setPdfFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  const resetForm = () => {
    setEditing(null);
    setNoticeType('Official Announcement');
    setAudience('public');
    setFields(EMPTY_TRILINGUAL);
    setWorkflow(DEFAULT_WORKFLOW);
    setPublishDate(new Date().toISOString().slice(0, 10));
    setExpiryDate('');
    setPriority('High');
    setPdfFile(null);
    setFileError(null);
    setFormError(null);
  };

  const startEdit = (item: AnnouncementItem) => {
    setEditing(item);
    setNoticeType(item.noticeType || 'Official Announcement');
    setAudience(item.audience || (item.noticeType === 'Administrative Message' ? 'members' : 'public'));
    setFields({
      titleEn: item.title,
      titleSi: item.titleSi || '',
      titleTa: item.titleTa || '',
      bodyEn: item.description,
      bodySi: item.descriptionSi || '',
      bodyTa: item.descriptionTa || '',
    });
    setWorkflow({
      sourceLanguage: item.sourceLanguage || 'si',
      translationStatus: item.translationStatus || 'Approved',
      machineTranslatedLangs: item.machineTranslatedLangs || [],
      translationReviewedBy: item.translationReviewedBy,
      translationApprovedBy: item.translationApprovedBy,
      translationUpdatedAt: item.translationUpdatedAt,
    });
    setPublishDate(item.publishDate);
    setExpiryDate(item.expiryDate);
    setPriority(item.priority);
    setPdfFile(null);
    setFormError(null);
  };

  const handleNoticeTypeChange = (nextType: NoticeCategoryType) => {
    setNoticeType(nextType);
    if (nextType === 'Administrative Message') {
      setAudience('members');
    } else {
      setAudience('public');
    }
  };

  const handleFile = (e: ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0] || null;
    if (!f) {
      setPdfFile(null);
      return;
    }
    const res = validateUploadFile(f, 'pdf');
    if (!res.valid) {
      setFileError(res.error || 'Invalid PDF');
      setPdfFile(null);
      return;
    }
    setFileError(null);
    setPdfFile(f);
  };

  const saveNotice = (publishIntent: boolean) => {
    setFormError(null);
    const primaryTitle = resolvePrimaryText({
      en: fields.titleEn,
      si: fields.titleSi,
      ta: fields.titleTa,
    });
    const primaryDesc = resolvePrimaryText({
      en: fields.bodyEn,
      si: fields.bodySi,
      ta: fields.bodyTa,
    });
    if (!canManage || !primaryTitle || !primaryDesc) {
      setFormError('Enter both Title and Message/Description in your selected original language.');
      return;
    }

    if (publishIntent && workflow.translationStatus !== 'Approved') {
      setFormError(
        'Cannot publish while translation status is not Approved. Review & Approve translations first, or Save as Draft.'
      );
      return;
    }

    const payload: AnnouncementItem = {
      id: editing ? editing.id : `ann-${Date.now()}`,
      title: primaryTitle,
      titleSi: fields.titleSi.trim() || undefined,
      titleTa: fields.titleTa.trim() || undefined,
      description: primaryDesc,
      descriptionSi: fields.bodySi.trim() || undefined,
      descriptionTa: fields.bodyTa.trim() || undefined,
      noticeType,
      audience,
      publishDate,
      expiryDate: expiryDate || '2027-01-31',
      priority,
      published: publishIntent && workflow.translationStatus === 'Approved',
      attachmentName: pdfFile?.name || editing?.attachmentName,
      attachmentBlobUrl: pdfFile ? URL.createObjectURL(pdfFile) : editing?.attachmentBlobUrl,
      sourceLanguage: workflow.sourceLanguage,
      translationStatus: workflow.translationStatus,
      machineTranslatedLangs: workflow.machineTranslatedLangs,
      translationReviewedBy: workflow.translationReviewedBy,
      translationApprovedBy: workflow.translationApprovedBy,
      translationUpdatedAt: workflow.translationUpdatedAt,
      isDemo: false,
    };

    if (editing) updateAnnouncement(payload);
    else addAnnouncement(payload);
    resetForm();
  };

  const translationContentType =
    noticeType === 'Administrative Message'
      ? 'admin_message'
      : noticeType === 'General Notice'
        ? 'general_notice'
        : 'announcement';

  const filteredList =
    filterType === 'All'
      ? announcements
      : announcements.filter((a) => (a.noticeType || 'Official Announcement') === filterType);

  const canPublish = workflow.translationStatus === 'Approved';

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-[#222222]">
          Announcements, General Notices &amp; Administrative Messages
        </h2>
        <p className="text-xs text-neutral-500 mt-0.5">
          Publish approved trilingual Official Announcements, General Notices (Public &amp; Members),
          and Union Headquarters Administrative Messages (Member Portal)
        </p>
      </div>

      {canManage && (
        <div className="bg-white border border-neutral-200 rounded-sm p-5 space-y-4 text-xs">
          <div className="flex items-center justify-between gap-2 pb-2 border-b border-neutral-200">
            <h3 className="text-sm font-bold text-[#222222]">
              {editing ? `Review & Edit: ${editing.title}` : 'Create Trilingual Notice / Message'}
            </h3>
            {editing && (
              <button
                type="button"
                onClick={resetForm}
                className="text-xs font-semibold text-neutral-600 hover:text-[#B51224] cursor-pointer"
              >
                Cancel Edit
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            <div>
              <label className="block font-semibold mb-1">Notice Type *</label>
              <select
                value={noticeType}
                onChange={(e) => handleNoticeTypeChange(e.target.value as NoticeCategoryType)}
                className="w-full px-3 py-2 border border-neutral-300 rounded-sm bg-white"
              >
                {NOTICE_TYPES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block font-semibold mb-1">Target Audience *</label>
              <select
                value={audience}
                onChange={(e) => setAudience(e.target.value as 'public' | 'members')}
                className="w-full px-3 py-2 border border-neutral-300 rounded-sm bg-white"
              >
                <option value="public">Public Website &amp; Member Portal</option>
                <option value="members">Member Portal Only (Admin Message)</option>
              </select>
            </div>
            <div>
              <label className="block font-semibold mb-1">Priority Level</label>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value as AnnouncementPriority)}
                className="w-full px-3 py-2 border border-neutral-300 rounded-sm bg-white"
              >
                <option value="Urgent">Urgent</option>
                <option value="High">High</option>
                <option value="Normal">Normal</option>
              </select>
            </div>
            <div>
              <label className="block font-semibold mb-1">Publication Date</label>
              <input
                type="date"
                value={publishDate}
                onChange={(e) => setPublishDate(e.target.value)}
                className="w-full px-3 py-2 border border-neutral-300 rounded-sm"
              />
            </div>
            <div>
              <label className="block font-semibold mb-1">Expiry Date</label>
              <input
                type="date"
                value={expiryDate}
                onChange={(e) => setExpiryDate(e.target.value)}
                className="w-full px-3 py-2 border border-neutral-300 rounded-sm"
              />
            </div>
          </div>

          <TranslationWorkflowPanel
            contentType={translationContentType}
            fields={fields}
            workflow={workflow}
            autoTranslationApproved={systemSettings.autoTranslationApproved}
            adminName={currentAdmin?.name || 'Central Admin'}
            onFieldsChange={setFields}
            onWorkflowChange={setWorkflow}
            bodyLabel="Notice / Message Body"
          />

          {formError && (
            <div className="p-3 bg-red-50 border border-red-200 rounded-sm text-red-800 font-medium">
              {formError}
            </div>
          )}

          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pt-2 border-t border-neutral-100">
            <div>
              <label className="block font-semibold mb-1">Attachment PDF (≤ 5MB)</label>
              <input
                type="file"
                accept="application/pdf,.pdf"
                onChange={handleFile}
                className="w-full text-xs"
              />
              {fileError && <p className="text-red-700 mt-1">{fileError}</p>}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => saveNotice(false)}
                className="px-4 py-2 border border-neutral-300 hover:border-[#222222] text-[#222222] font-semibold rounded-sm cursor-pointer"
              >
                {editing ? 'Save Draft Changes' : 'Save as Draft'}
              </button>
              <button
                type="button"
                disabled={!canPublish}
                onClick={() => saveNotice(true)}
                className="inline-flex items-center gap-1.5 bg-[#B51224] hover:bg-[#800D1B] disabled:bg-neutral-300 disabled:text-neutral-600 text-white font-semibold px-4 py-2 rounded-sm cursor-pointer disabled:cursor-not-allowed"
              >
                {canPublish ? <Plus className="w-4 h-4" /> : <Lock className="w-3.5 h-3.5" />}
                <span>
                  {editing ? 'Update & Publish Approved' : `Publish Approved ${noticeType}`}
                </span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Notice Type Filter */}
      <div className="flex flex-wrap items-center gap-1.5">
        {(['All', ...NOTICE_TYPES] as const).map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setFilterType(t)}
            className={`px-3 py-1.5 text-xs font-semibold rounded-sm cursor-pointer ${
              filterType === t
                ? 'bg-[#B51224] text-white'
                : 'bg-white border border-neutral-200 text-neutral-700 hover:border-[#B51224]/50'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="bg-white border border-neutral-200 rounded-sm divide-y divide-neutral-200">
        {filteredList.map((ann) => {
          const isApproved = !ann.translationStatus || ann.translationStatus === 'Approved';
          return (
            <div
              key={ann.id}
              className="p-4 flex flex-col md:flex-row md:items-center justify-between gap-4"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2 text-[11px] text-neutral-500">
                  <span className="font-bold text-[#222222]">
                    {ann.noticeType || 'Official Announcement'}
                  </span>
                  <span>·</span>
                  <span
                    className={`font-bold ${
                      ann.priority === 'Urgent'
                        ? 'text-[#B51224]'
                        : ann.priority === 'High'
                          ? 'text-amber-700'
                          : 'text-neutral-700'
                    }`}
                  >
                    {ann.priority} Priority
                  </span>
                  <span>·</span>
                  <span className="font-mono">
                    {ann.audience === 'members' ? 'Members Only' : 'Public & Members'}
                  </span>
                  <span>·</span>
                  <span className="font-mono">{ann.publishDate}</span>
                  <span>·</span>
                  <span
                    className={
                      ann.published
                        ? 'text-emerald-700 font-semibold'
                        : 'text-neutral-500 font-semibold'
                    }
                  >
                    {ann.published ? 'Published' : 'Draft'}
                  </span>
                  <TranslationStatusBadge status={ann.translationStatus} />
                </div>
                <h3 className="text-sm font-bold text-[#222222] mt-1">{ann.title}</h3>
                {ann.titleSi && <p className="text-xs text-neutral-600">{ann.titleSi}</p>}
                {ann.titleTa && <p className="text-xs text-neutral-600">{ann.titleTa}</p>}
                <p className="text-xs text-neutral-600 mt-1">{ann.description}</p>
                {ann.attachmentName && (
                  <p className="text-[11px] font-mono text-[#800D1B] mt-1">
                    Attachment: {ann.attachmentName}
                  </p>
                )}
              </div>

              {canManage && (
                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => startEdit(ann)}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium border border-neutral-300 rounded-sm hover:border-[#222222] cursor-pointer"
                  >
                    <Pencil className="w-3.5 h-3.5" />
                    <span>Review / Edit</span>
                  </button>
                  <button
                    type="button"
                    disabled={!ann.published && !isApproved}
                    title={
                      !ann.published && !isApproved
                        ? 'Approve translations in Review / Edit before publishing'
                        : undefined
                    }
                    onClick={() => toggleAnnouncementPublish(ann.id)}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium border border-neutral-300 rounded-sm cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {ann.published ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                    <span>{ann.published ? 'Unpublish' : 'Publish'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteAnnouncement(ann.id)}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium border border-[#B51224]/30 text-[#B51224] rounded-sm cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Delete</span>
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ---------------------- A6: EVENTS MANAGEMENT ---------------------- */
export function AdminEventsView() {
  const {
    events,
    currentAdmin,
    systemSettings,
    addEvent,
    updateEvent,
    toggleEventPublish,
    deleteEvent,
  } = usePortal();
  const canManage = hasPermission(currentAdmin?.role, 'manage_events');

  const [editing, setEditing] = useState<UnionEvent | null>(null);
  const [fields, setFields] = useState<TrilingualDraftFields>(EMPTY_TRILINGUAL);
  const [workflow, setWorkflow] = useState<TranslationWorkflowState>(DEFAULT_WORKFLOW);
  const [eventType, setEventType] = useState<UnionEventType>('General Meeting');
  const [date, setDate] = useState('');
  const [venue, setVenue] = useState('');
  const [imageUrl, setImageUrl] = useState<string>(UNION_IMAGES.meeting);
  const [formError, setFormError] = useState<string | null>(null);

  const resetForm = () => {
    setEditing(null);
    setFields(EMPTY_TRILINGUAL);
    setWorkflow(DEFAULT_WORKFLOW);
    setEventType('General Meeting');
    setDate('');
    setVenue('');
    setImageUrl(UNION_IMAGES.meeting);
    setFormError(null);
  };

  const startEdit = (evt: UnionEvent) => {
    setEditing(evt);
    setFields({
      titleEn: evt.title,
      titleSi: evt.titleSi || '',
      titleTa: evt.titleTa || '',
      bodyEn: evt.description,
      bodySi: evt.descriptionSi || '',
      bodyTa: evt.descriptionTa || '',
    });
    setWorkflow({
      sourceLanguage: evt.sourceLanguage || 'si',
      translationStatus: evt.translationStatus || 'Approved',
      machineTranslatedLangs: evt.machineTranslatedLangs || [],
      translationReviewedBy: evt.translationReviewedBy,
      translationApprovedBy: evt.translationApprovedBy,
      translationUpdatedAt: evt.translationUpdatedAt,
    });
    setEventType(evt.eventType);
    setDate(evt.date);
    setVenue(evt.venue);
    setImageUrl(evt.imageUrl);
    setFormError(null);
  };

  const saveEvent = (publishIntent: boolean) => {
    setFormError(null);
    const primaryTitle = resolvePrimaryText({
      en: fields.titleEn,
      si: fields.titleSi,
      ta: fields.titleTa,
    });
    const primaryDesc = resolvePrimaryText({
      en: fields.bodyEn,
      si: fields.bodySi,
      ta: fields.bodyTa,
    });
    if (!canManage || !primaryTitle || !date || !venue.trim()) {
      setFormError('Enter Event Title, Event Date, and Venue before saving.');
      return;
    }

    if (publishIntent && workflow.translationStatus !== 'Approved') {
      setFormError(
        'Cannot publish an event before translations are reviewed and Approved. Approve translations or Save as Draft.'
      );
      return;
    }

    const payload: UnionEvent = {
      id: editing ? editing.id : `evt-${Date.now()}`,
      title: primaryTitle,
      titleSi: fields.titleSi.trim() || undefined,
      titleTa: fields.titleTa.trim() || undefined,
      eventType,
      date,
      venue: venue.trim(),
      description: primaryDesc || primaryTitle,
      descriptionSi: fields.bodySi.trim() || undefined,
      descriptionTa: fields.bodyTa.trim() || undefined,
      imageUrl,
      published: publishIntent && workflow.translationStatus === 'Approved',
      sourceLanguage: workflow.sourceLanguage,
      translationStatus: workflow.translationStatus,
      machineTranslatedLangs: workflow.machineTranslatedLangs,
      translationReviewedBy: workflow.translationReviewedBy,
      translationApprovedBy: workflow.translationApprovedBy,
      translationUpdatedAt: workflow.translationUpdatedAt,
      isDemo: false,
    };

    if (editing) updateEvent(payload);
    else addEvent(payload);
    resetForm();
  };

  const canPublish = workflow.translationStatus === 'Approved';

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-[#222222]">Events Management (Si / Ta / En)</h2>
        <p className="text-xs text-neutral-500 mt-0.5">
          Schedule trilingual meetings, training programmes, elections, and welfare events with
          automatic translation and review approval
        </p>
      </div>

      {canManage && (
        <div className="bg-white border border-neutral-200 rounded-sm p-5 space-y-4 text-xs">
          <div className="flex items-center justify-between gap-2 pb-2 border-b border-neutral-200">
            <h3 className="text-sm font-bold text-[#222222]">
              {editing ? `Review & Edit Event: ${editing.title}` : 'Create Trilingual Union Event'}
            </h3>
            {editing && (
              <button
                type="button"
                onClick={resetForm}
                className="text-xs font-semibold text-neutral-600 hover:text-[#B51224] cursor-pointer"
              >
                Cancel Edit
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
            <div>
              <label className="block font-semibold mb-1">Event Type *</label>
              <select
                value={eventType}
                onChange={(e) => setEventType(e.target.value as UnionEventType)}
                className="w-full px-3 py-2 border border-neutral-300 rounded-sm bg-white"
              >
                {EVENT_TYPES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block font-semibold mb-1">Event Date *</label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full px-3 py-2 border border-neutral-300 rounded-sm"
              />
            </div>
            <div>
              <label className="block font-semibold mb-1">Venue *</label>
              <input
                type="text"
                value={venue}
                onChange={(e) => setVenue(e.target.value)}
                placeholder="e.g. Colombo 01 Auditorium"
                className="w-full px-3 py-2 border border-neutral-300 rounded-sm"
              />
            </div>
            <div>
              <label className="block font-semibold mb-1">Event Image</label>
              <select
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                className="w-full px-3 py-2 border border-neutral-300 rounded-sm bg-white"
              >
                {IMAGE_PRESETS.map((p) => (
                  <option key={p.label} value={p.url}>
                    {p.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <TranslationWorkflowPanel
            contentType="event"
            fields={fields}
            workflow={workflow}
            autoTranslationApproved={systemSettings.autoTranslationApproved}
            adminName={currentAdmin?.name || 'Central Admin'}
            onFieldsChange={setFields}
            onWorkflowChange={setWorkflow}
            bodyLabel="Event Description"
          />

          {formError && (
            <div className="p-3 bg-red-50 border border-red-200 rounded-sm text-red-800 font-medium">
              {formError}
            </div>
          )}

          <div className="flex flex-wrap justify-end gap-2">
            <button
              type="button"
              onClick={() => saveEvent(false)}
              className="px-4 py-2 border border-neutral-300 hover:border-[#222222] text-[#222222] font-semibold rounded-sm cursor-pointer"
            >
              {editing ? 'Save Draft Changes' : 'Save as Draft'}
            </button>
            <button
              type="button"
              disabled={!canPublish}
              onClick={() => saveEvent(true)}
              className="inline-flex items-center gap-1.5 bg-[#B51224] hover:bg-[#800D1B] disabled:bg-neutral-300 disabled:text-neutral-600 text-white font-semibold px-4 py-2 rounded-sm cursor-pointer disabled:cursor-not-allowed"
            >
              {canPublish ? <Plus className="w-4 h-4" /> : <Lock className="w-3.5 h-3.5" />}
              <span>{editing ? 'Update & Publish Event' : 'Publish Approved Event'}</span>
            </button>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {events.map((evt) => {
          const isApproved = !evt.translationStatus || evt.translationStatus === 'Approved';
          return (
            <div
              key={evt.id}
              className="bg-white border border-neutral-200 rounded-sm overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="aspect-[16/9] bg-neutral-100 border-b border-neutral-200">
                  <SafeImage
                    src={evt.imageUrl}
                    alt={evt.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-4">
                  <div className="flex flex-wrap items-center gap-2 text-[11px] text-neutral-500">
                    <span className="font-semibold text-[#B51224]">{evt.eventType}</span>
                    <span>·</span>
                    <span
                      className={evt.published ? 'text-emerald-700 font-semibold' : 'text-neutral-500'}
                    >
                      {evt.published ? 'Published' : 'Draft'}
                    </span>
                    <TranslationStatusBadge status={evt.translationStatus} />
                  </div>
                  <h3 className="text-sm font-bold text-[#222222] mt-1">{evt.title}</h3>
                  {evt.titleSi && <p className="text-xs text-neutral-600">{evt.titleSi}</p>}
                  {evt.titleTa && <p className="text-xs text-neutral-600">{evt.titleTa}</p>}
                  <div className="flex flex-wrap gap-3 mt-2 text-xs text-neutral-600">
                    <span className="inline-flex items-center gap-1 font-mono">
                      <Calendar className="w-3.5 h-3.5 text-[#B51224]" />
                      {evt.date}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-[#B51224]" />
                      {evt.venue}
                    </span>
                  </div>
                  <p className="text-xs text-neutral-600 mt-2">{evt.description}</p>
                </div>
              </div>
              {canManage && (
                <div className="px-4 py-3 border-t border-neutral-100 flex flex-wrap items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => startEdit(evt)}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs border border-neutral-300 rounded-sm cursor-pointer"
                  >
                    <Pencil className="w-3.5 h-3.5" />
                    <span>Review / Edit</span>
                  </button>
                  <button
                    type="button"
                    disabled={!evt.published && !isApproved}
                    title={
                      !evt.published && !isApproved
                        ? 'Approve translations before publishing'
                        : undefined
                    }
                    onClick={() => toggleEventPublish(evt.id)}
                    className="px-2.5 py-1.5 text-xs border border-neutral-300 rounded-sm cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {evt.published ? 'Unpublish' : 'Publish'}
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteEvent(evt.id)}
                    className="px-2.5 py-1.5 text-xs border border-[#B51224]/30 text-[#B51224] rounded-sm cursor-pointer"
                  >
                    Delete
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ---------------------- A7: DOCUMENT MANAGEMENT ---------------------- */
export function AdminDocumentsView() {
  const { publications, currentAdmin, addPublication, deletePublication } = usePortal();
  const canManage = hasPermission(currentAdmin?.role, 'manage_documents');

  const [title, setTitle] = useState('');
  const [titleSi, setTitleSi] = useState('');
  const [category, setCategory] = useState<PublicationCategory>('Circulars');
  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [description, setDescription] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);

  const handleFile = (e: ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0] || null;
    if (!selected) {
      setFile(null);
      return;
    }
    const res = validateUploadFile(selected, 'pdf');
    if (!res.valid) {
      setFileError(res.error || 'Only PDF files up to 5MB are allowed.');
      setFile(null);
      return;
    }
    setFileError(null);
    setFile(selected);
    if (!title) setTitle(selected.name.replace(/\.pdf$/i, ''));
  };

  const handleUpload = (e: FormEvent) => {
    e.preventDefault();
    if (!canManage || !title.trim()) return;
    addPublication({
      id: `doc-${Date.now()}`,
      title: title.trim(),
      titleSi: titleSi.trim() || undefined,
      category,
      date,
      fileFormat: 'PDF',
      fileSize: file ? `${Math.max(1, Math.round(file.size / 1024))} KB` : 'PDF Placeholder',
      description: description.trim() || 'Uploaded via Admin Document Centre (session preview).',
      isDemo: false,
      customBlobUrl: file ? URL.createObjectURL(file) : undefined,
      customFileName: file?.name,
    });
    setTitle('');
    setTitleSi('');
    setDescription('');
    setFile(null);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-[#222222]">Document Management</h2>
        <p className="text-xs text-neutral-500 mt-0.5">
          Upload and categorize official union PDFs (≤ 5MB validated) shared with the Public
          Website &amp; Member Portal
        </p>
      </div>

      {canManage && (
        <form
          onSubmit={handleUpload}
          className="bg-white border border-neutral-200 rounded-sm p-5 grid grid-cols-1 md:grid-cols-2 gap-4 text-xs"
        >
          <div>
            <label className="block font-semibold mb-1">PDF File (≤ 5MB)</label>
            <input
              type="file"
              accept="application/pdf,.pdf"
              onChange={handleFile}
              className="w-full text-xs"
            />
            {fileError && <p className="text-red-700 mt-1">{fileError}</p>}
          </div>
          <div>
            <label className="block font-semibold mb-1">Category *</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as PublicationCategory)}
              className="w-full px-3 py-2 border border-neutral-300 rounded-sm bg-white"
            >
              {DOC_CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block font-semibold mb-1">Document Title *</label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-3 py-2 border border-neutral-300 rounded-sm"
            />
          </div>
          <div>
            <label className="block font-semibold mb-1">Publication Date *</label>
            <input
              type="date"
              required
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full px-3 py-2 border border-neutral-300 rounded-sm"
            />
          </div>
          <div className="md:col-span-2">
            <label className="block font-semibold mb-1">Description</label>
            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-3 py-2 border border-neutral-300 rounded-sm"
            />
          </div>
          <div className="md:col-span-2 flex justify-end">
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 bg-[#B51224] hover:bg-[#800D1B] text-white font-semibold px-4 py-2 rounded-sm cursor-pointer"
            >
              <Upload className="w-4 h-4" />
              <span>Upload Document</span>
            </button>
          </div>
        </form>
      )}

      <div className="bg-white border border-neutral-200 rounded-sm divide-y divide-neutral-200">
        {publications.map((doc) => (
          <div
            key={doc.id}
            className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
          >
            <div className="flex items-start gap-3">
              <FileText className="w-4 h-4 text-[#B51224] mt-1 shrink-0" />
              <div>
                <p className="text-[11px] text-neutral-500">
                  <span className="font-semibold text-[#800D1B]">{doc.category}</span> ·{' '}
                  <span className="font-mono">{doc.date}</span> · {doc.fileFormat} ({doc.fileSize})
                </p>
                <p className="text-sm font-bold text-[#222222]">{doc.title}</p>
                <p className="text-xs text-neutral-600">{doc.description}</p>
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => downloadPublicationPlaceholder(doc)}
                className="px-3 py-1.5 text-xs font-semibold bg-[#222222] text-white rounded-sm cursor-pointer"
              >
                Download
              </button>
              {canManage && (
                <button
                  type="button"
                  onClick={() => deletePublication(doc.id)}
                  className="p-1.5 text-[#B51224] border border-[#B51224]/30 rounded-sm cursor-pointer"
                  aria-label={`Delete ${doc.title}`}
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
