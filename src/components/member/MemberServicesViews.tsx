import { useState, type ChangeEvent, type FormEvent } from 'react';
import {
  Check,
  Download,
  FileText,
  Calendar,
  MapPin,
  CheckCircle2,
  Lock,
  Info,
  Mail,
} from 'lucide-react';
import { usePortal } from '../../context/PortalContext';
import { useLanguage } from '../../context/LanguageContext';
import { getLocalizedText } from '../../i18n/translations';
import {
  requestPasswordReset,
  requestEmailVerification,
} from '../../services/firebaseAuthService';
import { FINANCIAL_ASSISTANCE_SCHEDULE } from '../../data/portalDemoData';
import type { FinancialAssistanceCategory, WelfareRequest } from '../../types';
import { validateUploadFile } from '../../utils/security';
import { downloadPublicationPlaceholder } from '../../utils/documentGenerator';
import { SafeImage } from '../SafeImage';

/* ---------------------- B4: UNION NEWS (WITH MARK AS READ) ---------------------- */
export function MemberNewsView() {
  const { articles, readNotificationIds, markNotificationRead } = usePortal();
  const { lang, t } = useLanguage();
  const published = articles.filter(
    (a) =>
      (a.status ?? 'published') === 'published' &&
      (!a.translationStatus || a.translationStatus === 'Approved')
  );

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-xl font-bold text-[#222222]">{t.member.sidebar.news}</h2>
        <p className="text-xs text-neutral-500 mt-0.5">{t.sections.newsHeading}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {published.map((art) => {
          const isRead = readNotificationIds.includes(art.id);
          const locTitle = getLocalizedText(lang, {
            si: art.titleSi,
            ta: art.titleTa,
            en: art.title,
          });
          const locContent = getLocalizedText(lang, {
            si: art.contentSi,
            ta: art.contentTa,
            en: art.content,
          });
          return (
            <article key={art.id} className="bg-white border border-neutral-200 rounded-sm overflow-hidden flex flex-col justify-between">
              <div>
                <div className="aspect-[16/9] bg-neutral-100 border-b border-neutral-200">
                  <SafeImage src={art.imageUrl} alt={locTitle.text} className="w-full h-full object-cover" />
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between gap-2 text-[11px] text-neutral-500 mb-2">
                    <span>
                      <strong className="text-[#B51224]">{art.category}</strong> ·{' '}
                      <span className="font-mono">{art.date}</span>
                    </span>
                    <span className={isRead ? 'text-neutral-400' : 'text-emerald-700 font-semibold'}>
                      {isRead ? 'Read' : 'Unread'}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-[#222222] leading-snug">{locTitle.text}</h3>
                  <p className="text-xs text-neutral-600 mt-2 leading-relaxed">{locContent.text}</p>
                </div>
              </div>
              <div className="px-5 py-3 border-t border-neutral-100 flex justify-end">
                <button
                  type="button"
                  disabled={isRead}
                  onClick={() => markNotificationRead(art.id)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#B51224] disabled:text-neutral-400 cursor-pointer disabled:cursor-default"
                >
                  <Check className="w-3.5 h-3.5" />
                  <span>{isRead ? 'Marked as Read' : 'Mark as Read'}</span>
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}

/* ---------------------- B4: ANNOUNCEMENTS (WITH MARK AS READ) ---------------------- */
export function MemberAnnouncementsView() {
  const { announcements, readNotificationIds, markNotificationRead } = usePortal();
  const { lang, t } = useLanguage();
  const published = announcements.filter(
    (a) => a.published && (!a.translationStatus || a.translationStatus === 'Approved')
  );

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-xl font-bold text-[#222222]">{t.sections.announcementsHeading}</h2>
        <p className="text-xs text-neutral-500 mt-0.5">
          Approved trilingual Official Announcements, General Notices &amp; Administrative Messages
          issued by SLPTSU Union Headquarters
        </p>
      </div>

      <div className="space-y-3">
        {published.map((ann) => {
          const isRead = readNotificationIds.includes(ann.id);
          const locTitle = getLocalizedText(lang, {
            si: ann.titleSi,
            ta: ann.titleTa,
            en: ann.title,
          });
          const locDesc = getLocalizedText(lang, {
            si: ann.descriptionSi,
            ta: ann.descriptionTa,
            en: ann.description,
          });
          const typeLabel =
            ann.noticeType === 'Administrative Message'
              ? t.common.adminMessage
              : ann.noticeType === 'General Notice'
                ? t.common.generalNotice
                : t.common.officialAnnouncement;
          return (
            <div key={ann.id} className="bg-white border border-neutral-200 rounded-sm p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-[11px] text-neutral-500">
                  <span
                    className={`px-1.5 py-0.5 font-semibold rounded-xs border ${
                      ann.noticeType === 'Administrative Message'
                        ? 'bg-[#B51224]/10 text-[#800D1B] border-[#B51224]/30'
                        : 'bg-neutral-100 text-[#222222] border-neutral-300'
                    }`}
                  >
                    {typeLabel}
                  </span>
                  <span className="font-bold text-[#B51224]">{ann.priority} Priority</span>
                  <span>·</span>
                  <span className="font-mono">Published: {ann.publishDate}</span>
                  <span>·</span>
                  <span className="font-mono">Valid until: {ann.expiryDate}</span>
                </div>
                <h3 className="text-sm font-bold text-[#222222] mt-1">{locTitle.text}</h3>
                <p className="text-xs text-neutral-600 mt-1.5 leading-relaxed whitespace-pre-line">
                  {locDesc.text}
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {ann.attachmentBlobUrl && (
                  <a
                    href={ann.attachmentBlobUrl}
                    download={ann.attachmentName || 'announcement.pdf'}
                    className="inline-flex items-center gap-1 px-3 py-1.5 bg-[#222222] text-white text-xs font-semibold rounded-sm"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>PDF</span>
                  </a>
                )}
                <button
                  type="button"
                  disabled={isRead}
                  onClick={() => markNotificationRead(ann.id)}
                  className="inline-flex items-center gap-1 px-3 py-1.5 border border-neutral-300 text-xs font-semibold rounded-sm text-[#222222] disabled:text-neutral-400 cursor-pointer disabled:cursor-default"
                >
                  <Check className="w-3.5 h-3.5" />
                  <span>{isRead ? 'Read' : 'Mark Read'}</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ---------------------- B4: EVENTS ---------------------- */
export function MemberEventsView() {
  const { events } = usePortal();
  const { lang, t } = useLanguage();
  const published = events.filter(
    (e) => e.published && (!e.translationStatus || e.translationStatus === 'Approved')
  );

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-xl font-bold text-[#222222]">{t.sections.eventsHeading}</h2>
        <p className="text-xs text-neutral-500 mt-0.5">
          Upcoming meetings, workshops, elections, and member welfare events
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {published.map((evt) => {
          const locTitle = getLocalizedText(lang, {
            si: evt.titleSi,
            ta: evt.titleTa,
            en: evt.title,
          });
          const locDesc = getLocalizedText(lang, {
            si: evt.descriptionSi,
            ta: evt.descriptionTa,
            en: evt.description,
          });
          return (
            <div key={evt.id} className="bg-white border border-neutral-200 rounded-sm overflow-hidden">
              <div className="aspect-[16/9] bg-neutral-100 border-b border-neutral-200">
                <SafeImage src={evt.imageUrl} alt={locTitle.text} className="w-full h-full object-cover" />
              </div>
              <div className="p-5">
                <p className="text-[11px] font-semibold text-[#B51224]">{evt.eventType}</p>
                <h3 className="text-base font-bold text-[#222222] mt-1">{locTitle.text}</h3>
                <div className="flex flex-wrap gap-3 mt-2.5 text-xs text-neutral-600">
                  <span className="inline-flex items-center gap-1 font-mono"><Calendar className="w-3.5 h-3.5 text-[#B51224]" />{evt.date}</span>
                  <span className="inline-flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-[#B51224]" />{evt.venue}</span>
                </div>
                <p className="text-xs text-neutral-600 mt-2.5 leading-relaxed">{locDesc.text}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ---------------------- B5: WELFARE BENEFITS SCHEDULE ---------------------- */
export function MemberWelfareBenefitsView({ onApplyClick }: { onApplyClick: () => void }) {
  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-[#222222]">Official Welfare Benefits &amp; Divitura Fund</h2>
          <p className="text-xs text-neutral-500 mt-0.5">
            Current stated benefit amounts and eligibility rules for SLPTSU members
          </p>
        </div>
        <button
          type="button"
          onClick={onApplyClick}
          className="bg-[#B51224] hover:bg-[#800D1B] text-white text-xs font-semibold px-4 py-2.5 rounded-sm cursor-pointer shrink-0"
        >
          Apply for Assistance
        </button>
      </div>

      <div className="flex items-start gap-2.5 p-4 bg-white border border-neutral-300 rounded-sm text-xs text-neutral-700">
        <Info className="w-4 h-4 text-[#B51224] shrink-0 mt-0.5" />
        <span>
          All union welfare grants and Divitura Welfare Fund loans are strictly subject to official
          union rules, eligibility verification, supporting documentation, and Welfare Committee
          approval.
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {FINANCIAL_ASSISTANCE_SCHEDULE.map((item) => (
          <div key={item.category} className="bg-white border border-neutral-200 rounded-sm p-5">
            <p className="text-[11px] font-semibold text-[#800D1B]">{item.fundSource}</p>
            <h3 className="text-sm font-bold text-[#222222] mt-1">{item.category}</h3>
            <p className="font-mono text-lg font-bold text-[#B51224] tabular-nums mt-1.5">
              {item.amount}
            </p>
            <p className="text-xs text-neutral-600 mt-2 leading-relaxed">{item.ruleSummary}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------------------- B6: APPLY FOR ASSISTANCE & STATUS TRACKER ---------------------- */
export function MemberApplyAssistanceView() {
  const { currentMember, welfareRequests, submitWelfareRequest } = usePortal();
  if (!currentMember) return null;

  const [selectedCategory, setSelectedCategory] = useState<FinancialAssistanceCategory>(
    FINANCIAL_ASSISTANCE_SCHEDULE[2].category,
  );
  const [description, setDescription] = useState('');
  const [contactPhone, setContactPhone] = useState(currentMember.telephone);
  const [contactEmail, setContactEmail] = useState(currentMember.email);
  const [docFile, setDocFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<WelfareRequest | null>(null);

  const myRequests = welfareRequests.filter((w) => w.memberId === currentMember.id);

  const handleFile = (e: ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0] || null;
    if (!f) {
      setDocFile(null);
      return;
    }
    const check = validateUploadFile(f, 'supporting');
    if (!check.valid) {
      setFileError(check.error || 'Unsupported file.');
      setDocFile(null);
      return;
    }
    setFileError(null);
    setDocFile(f);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!description.trim()) return;
    const matched = FINANCIAL_ASSISTANCE_SCHEDULE.find((i) => i.category === selectedCategory);
    const created = submitWelfareRequest({
      category: selectedCategory,
      amountStated: matched?.amount || 'As per union schedule',
      description,
      contactPhone,
      contactEmail,
      supportingDocName: docFile?.name,
      supportingDocBlobUrl: docFile ? URL.createObjectURL(docFile) : undefined,
    });
    if (created) {
      setConfirmation(created);
      setDescription('');
      setDocFile(null);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-[#222222]">Apply for Welfare &amp; Financial Assistance</h2>
        <p className="text-xs text-neutral-500 mt-0.5">
          Submit a verified request directly to the Welfare Officer queue and track committee decisions live
        </p>
      </div>

      {confirmation && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-sm flex items-start gap-3 text-xs text-emerald-900">
          <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
          <div>
            <p className="font-bold">
              Application Submitted — Reference Number: {confirmation.referenceNumber}
            </p>
            <p className="mt-1">
              Your request for <strong>{confirmation.category}</strong> is now in status{' '}
              <strong>Submitted</strong> and visible in the Admin Welfare Management queue for
              committee review.
            </p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <form onSubmit={handleSubmit} className="lg:col-span-6 bg-white border border-neutral-200 rounded-sm p-6 space-y-4 text-xs">
          <h3 className="text-sm font-bold text-[#222222]">New Assistance Request Form</h3>

          <div className="p-3 bg-[#F5F5F5] border border-neutral-200 rounded-sm grid grid-cols-2 gap-2">
            <div>
              <span className="text-neutral-500 block">Member Name</span>
              <span className="font-semibold text-[#222222]">{currentMember.fullName}</span>
            </div>
            <div>
              <span className="text-neutral-500 block">Membership ID</span>
              <span className="font-mono font-semibold text-[#800D1B]">{currentMember.membershipId}</span>
            </div>
          </div>

          <div>
            <label className="block font-semibold text-[#222222] mb-1">Assistance Category *</label>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value as FinancialAssistanceCategory)}
              className="w-full px-3 py-2 border border-neutral-300 rounded-sm bg-white"
            >
              {FINANCIAL_ASSISTANCE_SCHEDULE.map((item) => (
                <option key={item.category} value={item.category}>
                  {item.category}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block font-semibold text-[#222222] mb-1">Description of Request *</label>
            <textarea
              rows={4}
              required
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Explain the qualifying circumstances, dates, and supporting documentation..."
              className="w-full px-3 py-2 border border-neutral-300 rounded-sm"
            />
          </div>

          <div>
            <label className="block font-semibold text-[#222222] mb-1">
              Supporting Document Upload (PDF / JPG / PNG ≤ 5MB)
            </label>
            <input
              type="file"
              accept="application/pdf,.pdf,image/jpeg,image/png,image/webp"
              onChange={handleFile}
              className="w-full text-xs"
            />
            {fileError && <p className="text-red-700 mt-1">{fileError}</p>}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold text-[#222222] mb-1">Contact Telephone *</label>
              <input
                type="text"
                required
                value={contactPhone}
                onChange={(e) => setContactPhone(e.target.value)}
                className="w-full px-3 py-2 border border-neutral-300 rounded-sm"
              />
            </div>
            <div>
              <label className="block font-semibold text-[#222222] mb-1">Contact Email *</label>
              <input
                type="email"
                required
                value={contactEmail}
                onChange={(e) => setContactEmail(e.target.value)}
                className="w-full px-3 py-2 border border-neutral-300 rounded-sm"
              />
            </div>
          </div>

          <p className="text-[11px] text-neutral-500">
            All requests enter with status &ldquo;Submitted&rdquo; and require authorized Welfare
            Officer / Committee review. Members cannot approve their own requests.
          </p>

          <button
            type="submit"
            className="w-full bg-[#B51224] hover:bg-[#800D1B] text-white font-semibold py-2.5 px-4 rounded-sm cursor-pointer"
          >
            Submit Welfare Assistance Application
          </button>
        </form>

        {/* Personal Status Tracker */}
        <div className="lg:col-span-6 bg-white border border-neutral-200 rounded-sm overflow-hidden">
          <div className="px-5 py-3.5 bg-[#222222] text-white flex items-center justify-between">
            <span className="text-xs font-semibold">My Application Status Tracker</span>
            <span className="font-mono text-xs text-white/70">{myRequests.length} request(s)</span>
          </div>
          <div className="divide-y divide-neutral-200">
            {myRequests.length === 0 ? (
              <div className="p-6 text-xs text-neutral-500">
                You have not submitted any assistance requests yet.
              </div>
            ) : (
              myRequests.map((req) => (
                <div key={req.id} className="p-4 text-xs space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono font-bold text-[#222222]">{req.referenceNumber}</span>
                    <span
                      className={`font-bold ${
                        req.status === 'Approved' || req.status === 'Completed'
                          ? 'text-emerald-700'
                          : req.status === 'Rejected'
                          ? 'text-red-700'
                          : 'text-amber-700'
                      }`}
                    >
                      {req.status}
                    </span>
                  </div>
                  <p className="font-semibold text-[#800D1B]">{req.category}</p>
                  <p className="text-neutral-600">{req.description}</p>
                  <p className="font-mono text-[11px] text-neutral-500">
                    Submitted: {req.submittedAt}
                    {req.updatedAt ? ` · Last Updated: ${req.updatedAt}` : ''}
                  </p>
                  {req.adminNotes && (
                    <div className="p-2.5 bg-[#F5F5F5] border border-neutral-200 rounded-sm text-neutral-700">
                      <span className="font-semibold text-[#222222]">Committee Note: </span>
                      {req.adminNotes}
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------------- B7: AUTHORIZED UNION DOCUMENTS ---------------------- */
export function MemberDocumentsView() {
  const { publications } = usePortal();

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-xl font-bold text-[#222222]">Authorized Union Documents</h2>
        <p className="text-xs text-neutral-500 mt-0.5">
          Download union constitution, circulars, welfare guides, and training PDFs
        </p>
      </div>

      <div className="bg-white border border-neutral-200 rounded-sm divide-y divide-neutral-200">
        {publications.map((doc) => (
          <div key={doc.id} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-start gap-3">
              <FileText className="w-4 h-4 text-[#B51224] mt-1 shrink-0" />
              <div>
                <p className="text-[11px] text-neutral-500">
                  <span className="font-semibold text-[#800D1B]">{doc.category}</span> ·{' '}
                  <span className="font-mono">{doc.date}</span> · {doc.fileFormat}
                </p>
                <p className="text-sm font-bold text-[#222222]">{doc.title}</p>
                <p className="text-xs text-neutral-600 mt-0.5">{doc.description}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => downloadPublicationPlaceholder(doc)}
              className="inline-flex items-center gap-1.5 bg-[#B51224] hover:bg-[#800D1B] text-white text-xs font-semibold px-3.5 py-2 rounded-sm shrink-0 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download</span>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------------------- CONTACT UNION & CHANGE PASSWORD ---------------------- */
export function MemberContactUnionView() {
  const { contact } = usePortal();
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleSend = (e: FormEvent) => {
    e.preventDefault();
    setSent(true);
    setSubject('');
    setMessage('');
  };

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h2 className="text-xl font-bold text-[#222222]">Contact Union Headquarters</h2>
        <p className="text-xs text-neutral-500 mt-0.5">
          Direct inquiry channel to SLPTSU Secretariat, Colombo 01
        </p>
      </div>

      <div className="bg-white border border-neutral-200 rounded-sm p-5 text-xs space-y-1.5">
        <div className="flex items-center gap-2 font-bold text-[#222222] text-sm">
          <Mail className="w-4 h-4 text-[#B51224]" />
          <span>{contact.organizationNameEn}</span>
        </div>
        <p className="text-neutral-700">{contact.officeAddress}</p>
        {contact.telephone && <p className="text-neutral-700">Telephone: {contact.telephone}</p>}
        {contact.email && <p className="text-neutral-700">Email: {contact.email}</p>}
      </div>

      <form onSubmit={handleSend} className="bg-white border border-neutral-200 rounded-sm p-6 space-y-4 text-xs">
        <div>
          <label className="block font-semibold mb-1">Subject *</label>
          <input type="text" required value={subject} onChange={(e) => setSubject(e.target.value)} className="w-full px-3 py-2 border border-neutral-300 rounded-sm" />
        </div>
        <div>
          <label className="block font-semibold mb-1">Message to Union Secretariat *</label>
          <textarea rows={4} required value={message} onChange={(e) => setMessage(e.target.value)} className="w-full px-3 py-2 border border-neutral-300 rounded-sm" />
        </div>
        <button type="submit" className="bg-[#B51224] hover:bg-[#800D1B] text-white font-semibold px-5 py-2.5 rounded-sm cursor-pointer">
          Send Member Inquiry (Demo)
        </button>
        {sent && (
          <p className="text-emerald-700 font-semibold">
            Demo inquiry recorded in preview. Production delivery requires connected Firebase/email backend.
          </p>
        )}
      </form>
    </div>
  );
}

export function MemberChangePasswordView() {
  const { currentMember, firebaseUser, isLiveMemberSession } = usePortal();
  const { t } = useLanguage();
  const [busy, setBusy] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const handleSendReset = async () => {
    if (!currentMember?.email) {
      setStatusMessage('No registered email address is attached to this member profile.');
      return;
    }
    setBusy(true);
    const res = await requestPasswordReset(currentMember.email);
    setBusy(false);
    setStatusMessage(res.message);
  };

  const handleVerifyEmail = async () => {
    setBusy(true);
    const res = await requestEmailVerification();
    setBusy(false);
    setStatusMessage(res.message);
  };

  return (
    <div className="space-y-5 max-w-2xl">
      <div>
        <h2 className="text-xl font-bold text-[#222222]">{t.member.security.title}</h2>
        <p className="text-xs text-neutral-500 mt-0.5">{t.member.security.subtitle}</p>
      </div>

      <div className="flex items-start gap-2.5 p-4 bg-[#F5F5F5] border border-neutral-300 rounded-sm text-xs text-neutral-700">
        <Lock className="w-4 h-4 text-[#B51224] shrink-0 mt-0.5" />
        <div className="space-y-1">
          <p className="font-semibold text-[#222222]">{t.member.security.dualLoginNote}</p>
          <p>
            Passwords are managed exclusively through Firebase Authentication (secure email reset
            link). Plaintext passwords are never stored, logged, or displayed in the interface.
          </p>
        </div>
      </div>

      <div className="bg-white border border-neutral-200 rounded-sm p-6 space-y-4 text-xs">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pb-4 border-b border-neutral-200">
          <div>
            <p className="text-neutral-500">Membership Number</p>
            <p className="font-mono font-bold text-[#222222] mt-0.5">
              {currentMember?.membershipId}
            </p>
          </div>
          <div>
            <p className="text-neutral-500">Registered Email</p>
            <p className="font-mono font-semibold text-[#222222] mt-0.5">
              {currentMember?.email || 'Not configured'}
            </p>
          </div>
          <div>
            <p className="text-neutral-500">{t.member.security.activeSessionLabel}</p>
            <p className="font-semibold text-[#800D1B] mt-0.5">
              {isLiveMemberSession ? t.common.liveFirebaseTag : t.common.demoTag}
            </p>
          </div>
          <div>
            <p className="text-neutral-500">Email Verification</p>
            <p className="font-semibold mt-0.5 text-[#222222]">
              {firebaseUser?.emailVerified
                ? t.member.security.emailVerifiedBadge
                : t.member.security.emailUnverifiedBadge}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            disabled={busy}
            onClick={handleSendReset}
            className="bg-[#B51224] hover:bg-[#800D1B] text-white font-semibold px-4 py-2.5 rounded-sm cursor-pointer disabled:opacity-60"
          >
            {t.member.security.sendResetEmailBtn}
          </button>

          {isLiveMemberSession && firebaseUser && !firebaseUser.emailVerified && (
            <button
              type="button"
              disabled={busy}
              onClick={handleVerifyEmail}
              className="bg-[#222222] hover:bg-neutral-800 text-white font-semibold px-4 py-2.5 rounded-sm cursor-pointer disabled:opacity-60"
            >
              {t.member.security.verifyEmailBtn}
            </button>
          )}
        </div>

        {statusMessage && (
          <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-sm text-emerald-900 font-medium">
            {statusMessage}
          </div>
        )}
      </div>
    </div>
  );
}
