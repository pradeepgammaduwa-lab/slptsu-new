import { useState, type FormEvent } from 'react';
import {
  IdCard,
  HeartHandshake,
  FolderOpen,
  Megaphone,
  CalendarDays,
  Newspaper,
  Lock,
  CheckCircle2,
  Printer,
} from 'lucide-react';
import { usePortal } from '../../context/PortalContext';
import { useLanguage } from '../../context/LanguageContext';
import { getLocalizedText } from '../../i18n/translations';
import { maskNic } from '../../utils/security';
import { UnionLogo } from '../UnionLogo';
import type { MemberSectionId } from './MemberDashboardLayout';

/* ---------------------- B1: MEMBER DASHBOARD OVERVIEW ---------------------- */
export function MemberOverviewView({
  onSelectSection,
}: {
  onSelectSection: (section: MemberSectionId) => void;
}) {
  const { currentMember, articles, announcements, events, welfareRequests } = usePortal();
  const { lang, t } = useLanguage();
  if (!currentMember) return null;

  const isApproved = (status?: string) => !status || status === 'Approved';
  const publishedNews = articles
    .filter((a) => (a.status ?? 'published') === 'published' && isApproved(a.translationStatus))
    .slice(0, 3);
  const publishedAnnouncements = announcements
    .filter((a) => a.published && isApproved(a.translationStatus))
    .slice(0, 3);
  const upcomingEvents = events
    .filter((e) => e.published && isApproved(e.translationStatus))
    .slice(0, 2);
  const myWelfare = welfareRequests.filter((w) => w.memberId === currentMember.id);

  return (
    <div className="space-y-6">
      {/* Welcome Identity Header */}
      <div className="bg-gradient-to-r from-[#B51224] via-[#800D1B] to-[#222222] text-white rounded-sm p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-white/75 mb-1">
            ආයුබෝවන් · Welcome to SLPTSU Member Portal
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            {currentMember.fullName}
          </h2>
          <p className="text-xs sm:text-sm text-white/85 mt-1">
            {currentMember.designation} · {currentMember.workplace}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 bg-white/10 border border-white/15 rounded-sm px-5 py-3.5 shrink-0">
          <div>
            <span className="text-[11px] text-white/70 block">Membership ID</span>
            <span className="font-mono text-sm sm:text-base font-bold text-white">
              {currentMember.membershipId}
            </span>
          </div>
          <div className="h-8 w-px bg-white/20" aria-hidden="true" />
          <div>
            <span className="text-[11px] text-white/70 block">Status</span>
            <span className="text-sm font-bold text-emerald-300">
              {currentMember.membershipStatus}
            </span>
          </div>
        </div>
      </div>

      {/* Quick Access Buttons */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          { label: 'Digital Membership Card', icon: IdCard, target: 'membership' as const },
          { label: 'Apply for Assistance', icon: HeartHandshake, target: 'apply' as const },
          { label: 'Union Documents', icon: FolderOpen, target: 'documents' as const },
          { label: 'Welfare Benefits', icon: Megaphone, target: 'welfare' as const },
        ].map((btn) => {
          const Icon = btn.icon;
          return (
            <button
              key={btn.label}
              type="button"
              onClick={() => onSelectSection(btn.target)}
              className="bg-white border border-neutral-200 hover:border-[#B51224] rounded-sm p-4 text-left flex items-center gap-3 transition-colors cursor-pointer"
            >
              <Icon className="w-5 h-5 text-[#B51224] shrink-0" aria-hidden="true" />
              <span className="text-xs sm:text-sm font-semibold text-[#222222] leading-snug">
                {btn.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* Dashboard Grid: Announcements + Events + Welfare Status */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Latest News & Announcements */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-white border border-neutral-200 rounded-sm overflow-hidden">
            <div className="px-5 py-3.5 border-b border-neutral-200 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Megaphone className="w-4 h-4 text-[#B51224]" />
                <h3 className="text-sm font-bold text-[#222222]">Important Announcements</h3>
              </div>
              <button
                type="button"
                onClick={() => onSelectSection('announcements')}
                className="text-xs font-semibold text-[#B51224] hover:underline cursor-pointer"
              >
                View All
              </button>
            </div>
            <div className="divide-y divide-neutral-100">
              {publishedAnnouncements.map((ann) => {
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
                const badge =
                  ann.noticeType === 'Administrative Message'
                    ? t.common.adminMessage
                    : ann.noticeType === 'General Notice'
                      ? t.common.generalNotice
                      : t.common.officialAnnouncement;
                return (
                  <div key={ann.id} className="p-4">
                    <p className="text-[11px] font-semibold text-[#800D1B]">
                      {badge} · {ann.priority} Priority · {ann.publishDate}
                    </p>
                    <p className="text-sm font-bold text-[#222222] mt-0.5">{locTitle.text}</p>
                    <p className="text-xs text-neutral-600 mt-1 line-clamp-2">{locDesc.text}</p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="bg-white border border-neutral-200 rounded-sm overflow-hidden">
            <div className="px-5 py-3.5 border-b border-neutral-200 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Newspaper className="w-4 h-4 text-[#B51224]" />
                <h3 className="text-sm font-bold text-[#222222]">Latest Union News</h3>
              </div>
              <button
                type="button"
                onClick={() => onSelectSection('news')}
                className="text-xs font-semibold text-[#B51224] hover:underline cursor-pointer"
              >
                View All
              </button>
            </div>
            <div className="divide-y divide-neutral-100">
              {publishedNews.map((art) => {
                const locTitle = getLocalizedText(lang, {
                  si: art.titleSi,
                  ta: art.titleTa,
                  en: art.title,
                });
                const locExcerpt = getLocalizedText(lang, {
                  si: art.excerptSi || art.contentSi,
                  ta: art.excerptTa || art.contentTa,
                  en: art.excerpt,
                });
                return (
                  <div key={art.id} className="p-4">
                    <p className="text-[11px] text-neutral-500">
                      <span className="font-semibold text-[#B51224]">{art.category}</span> ·{' '}
                      <span className="font-mono">{art.date}</span>
                    </p>
                    <p className="text-sm font-bold text-[#222222] mt-0.5">{locTitle.text}</p>
                    <p className="text-xs text-neutral-600 mt-1 line-clamp-2">{locExcerpt.text}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Column: My Welfare Applications + Upcoming Events */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white border border-neutral-200 rounded-sm overflow-hidden">
            <div className="px-5 py-3.5 border-b border-neutral-200 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <HeartHandshake className="w-4 h-4 text-[#B51224]" />
                <h3 className="text-sm font-bold text-[#222222]">My Welfare Requests</h3>
              </div>
              <button
                type="button"
                onClick={() => onSelectSection('apply')}
                className="text-xs font-semibold text-[#B51224] hover:underline cursor-pointer"
              >
                Apply / Track
              </button>
            </div>
            <div className="divide-y divide-neutral-100">
              {myWelfare.length === 0 ? (
                <div className="p-5 text-xs text-neutral-500">
                  No welfare or financial assistance requests submitted yet.
                </div>
              ) : (
                myWelfare.map((w) => (
                  <div key={w.id} className="p-4 text-xs">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono font-semibold text-[#222222]">
                        {w.referenceNumber}
                      </span>
                      <span
                        className={`font-bold ${
                          w.status === 'Approved' || w.status === 'Completed'
                            ? 'text-emerald-700'
                            : w.status === 'Rejected'
                            ? 'text-red-700'
                            : 'text-amber-700'
                        }`}
                      >
                        {w.status}
                      </span>
                    </div>
                    <p className="font-semibold text-[#222222] mt-1">{w.category}</p>
                    {w.adminNotes && (
                      <p className="text-neutral-600 mt-1">Committee Note: {w.adminNotes}</p>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="bg-white border border-neutral-200 rounded-sm overflow-hidden">
            <div className="px-5 py-3.5 border-b border-neutral-200 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <CalendarDays className="w-4 h-4 text-[#B51224]" />
                <h3 className="text-sm font-bold text-[#222222]">Upcoming Union Events</h3>
              </div>
              <button
                type="button"
                onClick={() => onSelectSection('events')}
                className="text-xs font-semibold text-[#B51224] hover:underline cursor-pointer"
              >
                All Events
              </button>
            </div>
            <div className="divide-y divide-neutral-100">
              {upcomingEvents.map((evt) => {
                const locTitle = getLocalizedText(lang, {
                  si: evt.titleSi,
                  ta: evt.titleTa,
                  en: evt.title,
                });
                return (
                  <div key={evt.id} className="p-4 text-xs">
                    <p className="font-mono text-[#B51224] font-semibold">
                      {evt.date} · {evt.eventType}
                    </p>
                    <p className="text-sm font-bold text-[#222222] mt-0.5">{locTitle.text}</p>
                    <p className="text-neutral-600 mt-1">{evt.venue}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------------- B2: MY PROFILE (LIMITED SELF-SERVICE) ---------------------- */
export function MemberProfileView() {
  const { currentMember, updateMemberOwnContact } = usePortal();
  if (!currentMember) return null;

  const [telephone, setTelephone] = useState(currentMember.telephone);
  const [email, setEmail] = useState(currentMember.email);
  const [residentialAddress, setResidentialAddress] = useState(currentMember.residentialAddress);
  const [employmentChangeNote, setEmploymentChangeNote] = useState(
    currentMember.employmentChangeRequest || '',
  );
  const [saved, setSaved] = useState(false);

  const handleSave = (e: FormEvent) => {
    e.preventDefault();
    updateMemberOwnContact({
      telephone,
      email,
      residentialAddress,
      employmentChangeRequest: employmentChangeNote,
    });
    setSaved(true);
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h2 className="text-xl font-bold text-[#222222]">My Profile</h2>
        <p className="text-xs text-neutral-500 mt-0.5">
          View your official service record and update permitted personal contact details
        </p>
      </div>

      {/* Locked Official Employment Record */}
      <div className="bg-white border border-neutral-200 rounded-sm p-6">
        <div className="flex items-center gap-2 text-xs font-semibold text-[#800D1B] mb-4">
          <Lock className="w-4 h-4" />
          <span>
            Official Union &amp; Employment Information (Read-Only — Changes Require Administrator Approval)
          </span>
        </div>

        <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
          <div>
            <dt className="text-neutral-500">Membership ID (Locked)</dt>
            <dd className="font-mono font-bold text-[#B51224] mt-0.5">{currentMember.membershipId}</dd>
          </div>
          <div>
            <dt className="text-neutral-500">Membership Status (Locked)</dt>
            <dd className="font-bold text-emerald-700 mt-0.5">{currentMember.membershipStatus}</dd>
          </div>
          <div>
            <dt className="text-neutral-500">Full Name</dt>
            <dd className="font-semibold text-[#222222] mt-0.5">{currentMember.fullName}</dd>
          </div>
          <div>
            <dt className="text-neutral-500">NIC Number (Protected)</dt>
            <dd className="font-mono text-[#222222] mt-0.5">{maskNic(currentMember.nicNumber)}</dd>
          </div>
          <div>
            <dt className="text-neutral-500">Employee Number</dt>
            <dd className="font-mono text-[#222222] mt-0.5">{currentMember.employeeNumber}</dd>
          </div>
          <div>
            <dt className="text-neutral-500">Designation &amp; Grade</dt>
            <dd className="font-semibold text-[#222222] mt-0.5">
              {currentMember.designation} ({currentMember.serviceGrade})
            </dd>
          </div>
          <div>
            <dt className="text-neutral-500">Workplace</dt>
            <dd className="font-semibold text-[#222222] mt-0.5">{currentMember.workplace}</dd>
          </div>
          <div>
            <dt className="text-neutral-500">District</dt>
            <dd className="font-semibold text-[#222222] mt-0.5">{currentMember.district}</dd>
          </div>
          <div>
            <dt className="text-neutral-500">Date of Joining Union</dt>
            <dd className="font-mono text-[#222222] mt-0.5">{currentMember.dateOfJoiningUnion}</dd>
          </div>
        </dl>
      </div>

      {/* Permitted Contact Self-Update Form */}
      <form onSubmit={handleSave} className="bg-white border border-neutral-200 rounded-sm p-6 space-y-4 text-xs">
        <h3 className="text-sm font-bold text-[#222222]">Update Permitted Contact Details</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block font-semibold text-[#222222] mb-1">Telephone Number</label>
            <input
              type="text"
              value={telephone}
              onChange={(e) => {
                setTelephone(e.target.value);
                setSaved(false);
              }}
              className="w-full px-3 py-2 border border-neutral-300 rounded-sm"
            />
          </div>
          <div>
            <label className="block font-semibold text-[#222222] mb-1">Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setSaved(false);
              }}
              className="w-full px-3 py-2 border border-neutral-300 rounded-sm"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="block font-semibold text-[#222222] mb-1">Residential Address</label>
            <input
              type="text"
              value={residentialAddress}
              onChange={(e) => {
                setResidentialAddress(e.target.value);
                setSaved(false);
              }}
              className="w-full px-3 py-2 border border-neutral-300 rounded-sm"
            />
          </div>
          <div className="sm:col-span-2 pt-2 border-t border-neutral-100">
            <label className="block font-semibold text-[#222222] mb-1">
              Request Official Employment / Transfer Update (Submitted for Administrator Approval)
            </label>
            <textarea
              rows={2}
              value={employmentChangeNote}
              onChange={(e) => {
                setEmploymentChangeNote(e.target.value);
                setSaved(false);
              }}
              placeholder="Optional: Note any recent transfer, workplace change, or promotion for admin verification..."
              className="w-full px-3 py-2 border border-neutral-300 rounded-sm"
            />
          </div>
        </div>

        <div className="flex items-center justify-between gap-3 pt-2">
          {saved ? (
            <span className="inline-flex items-center gap-1.5 text-emerald-700 font-semibold">
              <CheckCircle2 className="w-4 h-4" />
              Contact information updated.
            </span>
          ) : (
            <span className="text-neutral-500">
              Membership ID and Membership Status cannot be modified by members.
            </span>
          )}
          <button
            type="submit"
            className="bg-[#B51224] hover:bg-[#800D1B] text-white font-semibold px-5 py-2.5 rounded-sm cursor-pointer"
          >
            Save Contact Changes
          </button>
        </div>
      </form>
    </div>
  );
}

/* ---------------------- B3: MY MEMBERSHIP + DIGITAL CARD ---------------------- */
export function MemberMembershipView() {
  const { currentMember } = usePortal();
  if (!currentMember) return null;

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-[#222222]">My Membership &amp; Digital Card</h2>
          <p className="text-xs text-neutral-500 mt-0.5">
            Official SLPTSU membership summary and digital identification card
          </p>
        </div>
        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex items-center gap-1.5 bg-[#222222] hover:bg-[#B51224] text-white text-xs font-semibold px-4 py-2 rounded-sm cursor-pointer no-print"
        >
          <Printer className="w-4 h-4" />
          <span>Print Card View</span>
        </button>
      </div>

      {/* Institutional Digital Membership Card (Official Union Emblem — NO fabricated signature) */}
      <div className="max-w-lg bg-gradient-to-br from-[#B51224] via-[#800D1B] to-[#222222] text-white rounded-sm p-6 sm:p-7 shadow-md border border-[#800D1B]">
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-white/20">
          <div className="flex items-start gap-3.5">
            <UnionLogo size="lg" variant="dark" className="h-14 w-14 shrink-0" />
            <div>
              <span className="inline-block bg-white text-[#B51224] font-display font-extrabold tracking-wider text-xs px-2 py-0.5 rounded-xs">
                SLPTSU
              </span>
              <p className="text-xs font-bold text-white mt-1.5 leading-snug">
                Sri Lanka Postal and Telecommunication Service Union
              </p>
              <p className="text-[11px] text-white/80 mt-0.5">
                ශ්‍රී ලංකා තැපැල් හා විදුලි සංදේශ සේවා සංගමය
              </p>
            </div>
          </div>
          <span className="text-[10px] font-mono uppercase tracking-widest text-white/75 text-right shrink-0">
            Digital Member Card
          </span>
        </div>

        <div className="pt-5 space-y-4">
          <div>
            <span className="text-[10px] uppercase tracking-wider text-white/65 block">
              Member Name
            </span>
            <p className="text-lg font-extrabold tracking-tight text-white">
              {currentMember.fullName}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 pt-2 border-t border-white/15">
            <div>
              <span className="text-[10px] uppercase tracking-wider text-white/65 block">
                Membership ID
              </span>
              <p className="font-mono text-sm font-bold text-white mt-0.5">
                {currentMember.membershipId}
              </p>
            </div>
            <div>
              <span className="text-[10px] uppercase tracking-wider text-white/65 block">
                Membership Status
              </span>
              <p className="text-sm font-bold text-emerald-300 mt-0.5">
                {currentMember.membershipStatus}
              </p>
            </div>
          </div>

          <p className="text-[10px] text-white/65 pt-2 border-t border-white/10">
            Colombo 01, Sri Lanka · Digital identification summary (official physical authentication
            is issued solely by union headquarters).
          </p>
        </div>
      </div>

      {/* Membership Details Record */}
      <div className="bg-white border border-neutral-200 rounded-sm p-6">
        <h3 className="text-sm font-bold text-[#222222] mb-4">Official Membership Record</h3>
        <dl className="divide-y divide-neutral-100 text-xs">
          {[
            ['Membership Number', currentMember.membershipId],
            ['Full Name', currentMember.fullName],
            ['Designation', currentMember.designation],
            ['Service Grade', currentMember.serviceGrade],
            ['Workplace', currentMember.workplace],
            ['Date of Joining', currentMember.dateOfJoiningUnion],
            ['Membership Status', currentMember.membershipStatus],
          ].map(([label, val]) => (
            <div key={label} className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
              <dt className="text-neutral-500 font-medium">{label}</dt>
              <dd className="font-semibold text-[#222222] font-mono sm:font-sans">{val}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
