import { useState, type FormEvent } from 'react';
import {
  Download,
  FileText,
  Mail,
  ShieldCheck,
  CheckCircle2,
  Printer,
  X,
} from 'lucide-react';
import { MEMBERSHIP_REQUIREMENTS } from '../data/unionData';
import {
  downloadMembershipApplicationPlaceholder,
  type DraftApplicationData,
} from '../utils/documentGenerator';

const SERVICE_GRADES = [
  'Sub Postmaster',
  'Postmaster (Grade III / II / I)',
  'Supra Grade / Class I Officer',
  'Superintendent / Investigating Inspector',
  'Deputy Postmaster General',
  'Other Eligible Postal Department Grade',
];

export function MembershipSection() {
  const [formState, setFormState] = useState<DraftApplicationData & { declaration: boolean }>({
    fullName: '',
    designation: '',
    serviceGrade: '',
    workplace: '',
    district: '',
    declaration: false,
  });
  const [preparedSuccess, setPreparedSuccess] = useState(false);
  const [showPreviewModal, setShowPreviewModal] = useState(false);

  const handlePrepareForm = (e: FormEvent) => {
    e.preventDefault();
    setPreparedSuccess(true);
    downloadMembershipApplicationPlaceholder(formState);
  };

  return (
    <section id="membership" className="py-20 lg:py-24 bg-white border-b border-neutral-200/80">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="max-w-3xl mb-12">
          <p className="text-xs font-semibold tracking-widest uppercase text-[#B51224] mb-3">
            Membership Registration
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#222222] tracking-tight mb-4">
            අදම SLPTSU සාමාජිකත්වය ලබාගන්න
          </h2>
          <p className="text-[15px] text-neutral-600 leading-relaxed">
            Eligible officers from Sub Postmasters up to Deputy Postmasters General in the Sri Lanka
            Postal Department may apply for membership by submitting the signed official application
            form to union headquarters in Colombo 01.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Procedure, Address & 7 Required Details */}
          <div className="lg:col-span-6 space-y-6">
            {/* Official Postal Submission Address */}
            <div className="bg-[#F5F5F5] border border-neutral-200 rounded-sm p-6">
              <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-wider text-[#B51224] mb-3">
                <Mail className="w-4 h-4" aria-hidden="true" />
                <span>Application Submission Address · අයදුම්පත එවිය යුතු ලිපිනය</span>
              </div>
              <address className="not-italic text-sm sm:text-base font-semibold text-[#222222] leading-relaxed">
                The General Secretary / Treasurer,
                <br />
                Sri Lanka Postal and Telecommunication Service Union,
                <br />
                Colombo 01,
                <br />
                Sri Lanka.
              </address>
              <div className="mt-5 pt-5 border-t border-neutral-200 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => downloadMembershipApplicationPlaceholder()}
                  className="inline-flex items-center gap-2 bg-[#B51224] hover:bg-[#800D1B] text-white text-xs sm:text-sm font-semibold px-4 py-2.5 rounded-sm transition-colors cursor-pointer"
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  <span>Download Application Form (Placeholder)</span>
                </button>
                <button
                  type="button"
                  onClick={() => setShowPreviewModal(true)}
                  className="inline-flex items-center gap-2 bg-white hover:bg-neutral-50 text-[#222222] border border-neutral-300 text-xs sm:text-sm font-semibold px-4 py-2.5 rounded-sm transition-colors cursor-pointer"
                >
                  <FileText className="w-4 h-4 text-[#B51224]" aria-hidden="true" />
                  <span>Preview Printable Form</span>
                </button>
              </div>
              <p className="text-xs text-neutral-500 mt-3">
                Note: This downloadable template is an interim placeholder that can be replaced with
                the official union PDF document via Admin Mode.
              </p>
            </div>

            {/* Required Application Details Checklist (1-7) */}
            <div className="bg-white border border-neutral-200 rounded-sm p-6">
              <h3 className="text-base font-bold text-[#222222] mb-1">
                Required Application Details · අයදුම්පතෙහි ඇතුළත් විය යුතු තොරතුරු
              </h3>
              <p className="text-xs text-neutral-500 mb-5">
                Please ensure all seven required items are accurately completed on your physical
                application before posting.
              </p>

              <ol className="divide-y divide-neutral-100">
                {MEMBERSHIP_REQUIREMENTS.map((req) => (
                  <li key={req.index} className="py-3 flex items-start gap-3.5">
                    <span className="font-mono text-xs font-bold text-[#B51224] tabular-nums pt-0.5 shrink-0">
                      {req.index}
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-[#222222] leading-snug">
                        {req.en}
                      </p>
                      <p className="text-xs text-neutral-600 mt-0.5">{req.si}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {/* Right Column: Privacy-Safe Application Preparation Form */}
          <div id="membership-application" className="lg:col-span-6">
            <div className="bg-white border border-neutral-200 rounded-sm p-6 sm:p-8">
              <h3 className="text-xl font-bold text-[#222222] mb-1">
                Prepare Your Printable Membership Form
              </h3>
              <p className="text-xs text-neutral-600 mb-5 leading-relaxed">
                Pre-fill basic non-sensitive service details below to generate a clean, printable
                application placeholder ready for offline completion and signature.
              </p>

              {/* Explicit Security & Privacy Protection Notice */}
              <div className="flex items-start gap-3 p-4 bg-[#F5F5F5] border border-neutral-300 rounded-sm mb-6">
                <ShieldCheck className="w-5 h-5 text-[#B51224] shrink-0 mt-0.5" aria-hidden="true" />
                <div className="text-xs text-neutral-700 leading-relaxed">
                  <p className="font-semibold text-[#222222] mb-1">
                    Data Protection Notice — Sensitive Identity Fields Not Collected Online
                  </p>
                  <p>
                    To safeguard member privacy, this portal does <strong>not</strong> collect or
                    store sensitive identity information (NIC number, Date of Birth, Seniority
                    Number, or Salary Slip copies) online without a secured backend and
                    administrator authorization. Complete those fields offline on the printed form
                    before mailing to Colombo 01.
                  </p>
                </div>
              </div>

              <form onSubmit={handlePrepareForm} className="space-y-4">
                <div>
                  <label
                    htmlFor="member-fullname"
                    className="block text-xs font-semibold text-[#222222] mb-1.5"
                  >
                    Full Name / සම්පූර්ණ නම *
                  </label>
                  <input
                    id="member-fullname"
                    type="text"
                    required
                    placeholder="Enter officer's full name"
                    value={formState.fullName}
                    onChange={(e) =>
                      setFormState((prev) => ({ ...prev, fullName: e.target.value }))
                    }
                    className="w-full px-3.5 py-2.5 text-sm border border-neutral-300 rounded-sm focus:outline-none focus:border-[#B51224]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="member-grade"
                      className="block text-xs font-semibold text-[#222222] mb-1.5"
                    >
                      Current Service Grade / සේවා ශ්‍රේණිය *
                    </label>
                    <select
                      id="member-grade"
                      required
                      value={formState.serviceGrade}
                      onChange={(e) =>
                        setFormState((prev) => ({ ...prev, serviceGrade: e.target.value }))
                      }
                      className="w-full px-3.5 py-2.5 text-sm border border-neutral-300 rounded-sm bg-white focus:outline-none focus:border-[#B51224]"
                    >
                      <option value="">Select eligible grade</option>
                      {SERVICE_GRADES.map((grade) => (
                        <option key={grade} value={grade}>
                          {grade}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="member-designation"
                      className="block text-xs font-semibold text-[#222222] mb-1.5"
                    >
                      Designation / තනතුර *
                    </label>
                    <input
                      id="member-designation"
                      type="text"
                      required
                      placeholder="e.g. Postmaster"
                      value={formState.designation}
                      onChange={(e) =>
                        setFormState((prev) => ({ ...prev, designation: e.target.value }))
                      }
                      className="w-full px-3.5 py-2.5 text-sm border border-neutral-300 rounded-sm focus:outline-none focus:border-[#B51224]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="member-workplace"
                      className="block text-xs font-semibold text-[#222222] mb-1.5"
                    >
                      Workplace / Post Office / සේවා ස්ථානය *
                    </label>
                    <input
                      id="member-workplace"
                      type="text"
                      required
                      placeholder="Post office or branch name"
                      value={formState.workplace}
                      onChange={(e) =>
                        setFormState((prev) => ({ ...prev, workplace: e.target.value }))
                      }
                      className="w-full px-3.5 py-2.5 text-sm border border-neutral-300 rounded-sm focus:outline-none focus:border-[#B51224]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="member-district"
                      className="block text-xs font-semibold text-[#222222] mb-1.5"
                    >
                      Postal District / දිස්ත්‍රික්කය
                    </label>
                    <input
                      id="member-district"
                      type="text"
                      placeholder="e.g. Colombo, Kandy, Galle"
                      value={formState.district}
                      onChange={(e) =>
                        setFormState((prev) => ({ ...prev, district: e.target.value }))
                      }
                      className="w-full px-3.5 py-2.5 text-sm border border-neutral-300 rounded-sm focus:outline-none focus:border-[#B51224]"
                    />
                  </div>
                </div>

                {/* Offline-Only Fields Indicator */}
                <div className="p-3.5 bg-neutral-50 border border-dashed border-neutral-300 rounded-sm text-xs text-neutral-600">
                  <span className="font-semibold text-[#222222] block mb-1">
                    Completed Offline on Printed Copy Only:
                  </span>
                  Date of Appointment · Seniority Number · Date of Birth · National Identity Card
                  Number · Service Number &amp; Salary Slip Attachment · Applicant&apos;s Signature &amp;
                  Date
                </div>

                <label className="flex items-start gap-2.5 pt-1 cursor-pointer">
                  <input
                    type="checkbox"
                    required
                    checked={formState.declaration}
                    onChange={(e) =>
                      setFormState((prev) => ({ ...prev, declaration: e.target.checked }))
                    }
                    className="mt-1 accent-[#B51224]"
                  />
                  <span className="text-xs text-neutral-600 leading-relaxed">
                    I understand this tool generates a local printable placeholder form on my
                    device and does not transmit personal data to a remote server.
                  </span>
                </label>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#B51224] hover:bg-[#800D1B] text-white text-sm font-semibold py-3 px-5 rounded-sm transition-colors cursor-pointer"
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  <span>Generate &amp; Download Pre-Filled Form</span>
                </button>

                {preparedSuccess && (
                  <div className="flex items-start gap-2.5 p-3.5 bg-emerald-50 border border-emerald-200 rounded-sm text-xs text-emerald-900">
                    <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold">Printable placeholder form downloaded.</p>
                      <p className="mt-0.5">
                        Open the downloaded file in your browser to print, fill in the remaining
                        confidential service details by hand, sign, and post to The General
                        Secretary / Treasurer, SLPTSU, Colombo 01.
                      </p>
                    </div>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Printable Application Preview Modal */}
      {showPreviewModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="app-preview-title"
          className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-sm max-w-2xl w-full max-h-[88vh] flex flex-col border border-neutral-200 shadow-2xl overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 border-b border-neutral-200 bg-[#F5F5F5]">
              <div>
                <h3 id="app-preview-title" className="text-base font-bold text-[#222222]">
                  Official Membership Application Form — Printable Placeholder
                </h3>
                <p className="text-xs text-neutral-500">
                  Replaceable with official union PDF · Colombo 01 submission format
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowPreviewModal(false)}
                aria-label="Close application form preview"
                className="p-2 text-neutral-500 hover:text-[#222222] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-5 text-sm">
              <div className="border-b-2 border-[#B51224] pb-4">
                <p className="text-xs font-bold tracking-wider text-[#B51224] uppercase">
                  SLPTSU · Placeholder Application Template
                </p>
                <p className="text-lg font-extrabold text-[#222222] mt-1">
                  Sri Lanka Postal and Telecommunication Service Union
                </p>
                <p className="text-sm text-neutral-600">
                  ශ්‍රී ලංකා තැපැල් හා විදුලි සංදේශ සේවා සංගමය
                </p>
              </div>

              <div className="p-4 bg-[#F5F5F5] border border-neutral-200 text-xs leading-relaxed">
                <strong>Postal Submission Address:</strong>
                <br />
                The General Secretary / Treasurer, Sri Lanka Postal and Telecommunication Service
                Union, Colombo 01, Sri Lanka.
              </div>

              <div className="space-y-3">
                {MEMBERSHIP_REQUIREMENTS.map((req) => (
                  <div key={req.index} className="pb-2 border-b border-dotted border-neutral-300">
                    <p className="text-xs font-semibold text-[#222222]">
                      {req.index}. {req.en}
                    </p>
                    <p className="text-[11px] text-neutral-500">{req.si}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="px-6 py-4 border-t border-neutral-200 bg-neutral-50 flex flex-wrap items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => downloadMembershipApplicationPlaceholder(formState)}
                className="inline-flex items-center gap-2 bg-[#B51224] hover:bg-[#800D1B] text-white text-xs font-semibold px-4 py-2.5 rounded-sm cursor-pointer"
              >
                <Printer className="w-4 h-4" />
                <span>Download Printable Form</span>
              </button>
              <button
                type="button"
                onClick={() => setShowPreviewModal(false)}
                className="text-xs font-semibold text-neutral-700 hover:text-[#222222] px-4 py-2.5 border border-neutral-300 rounded-sm bg-white cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
