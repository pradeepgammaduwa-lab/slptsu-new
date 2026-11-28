import { useState } from 'react';
import { CheckCircle2, XCircle, Eye, X, ShieldAlert } from 'lucide-react';
import { usePortal } from '../../context/PortalContext';
import type { ApplicationStatus, MembershipApplicationRecord } from '../../types';
import { hasPermission, maskNic } from '../../utils/security';

export function AdminApplicationsView() {
  const {
    applications,
    currentAdmin,
    members,
    systemSettings,
    approveApplication,
    rejectApplication,
  } = usePortal();
  const canManage = hasPermission(currentAdmin?.role, 'manage_applications');

  const [statusFilter, setStatusFilter] = useState<'All' | ApplicationStatus>('All');
  const [selectedApp, setSelectedApp] = useState<MembershipApplicationRecord | null>(null);
  const [membershipIdInput, setMembershipIdInput] = useState('');
  const [rejectionInput, setRejectionInput] = useState('');
  const [feedback, setFeedback] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  const filtered =
    statusFilter === 'All'
      ? applications
      : applications.filter((a) => a.status === statusFilter);

  const openReview = (app: MembershipApplicationRecord) => {
    setSelectedApp(app);
    const prefix = systemSettings.membershipIdPrefix || 'SLPTSU';
    setMembershipIdInput(
      app.assignedMembershipId ||
        `${prefix}-2026-${String(450 + members.length).padStart(4, '0')}`,
    );
    setRejectionInput(app.rejectionReason || '');
    setFeedback(null);
  };

  const handleApprove = () => {
    if (!selectedApp || !canManage) return;
    const res = approveApplication(selectedApp.id, membershipIdInput);
    if (!res.ok) {
      setFeedback({ type: 'err', text: res.error || 'Could not approve application.' });
      return;
    }
    setFeedback({
      type: 'ok',
      text: `Approved ${selectedApp.fullName} (Membership Number: ${membershipIdInput.trim().toUpperCase()}). ${res.passwordSetupNotice || ''}`,
    });
    setSelectedApp(null);
  };

  const handleReject = () => {
    if (!selectedApp || !canManage) return;
    if (!rejectionInput.trim()) {
      setFeedback({ type: 'err', text: 'Please enter a rejection reason before rejecting.' });
      return;
    }
    rejectApplication(selectedApp.id, rejectionInput);
    setFeedback({
      type: 'ok',
      text: `Application ${selectedApp.referenceNo} marked as Rejected.`,
    });
    setSelectedApp(null);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-[#222222]">Membership Applications</h2>
          <p className="text-xs text-neutral-500 mt-0.5">
            Review incoming applications, assign official Membership IDs, and provision Member Portal access
          </p>
        </div>

        <div className="flex items-center gap-1.5">
          {(['All', 'Pending', 'Approved', 'Rejected'] as const).map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setStatusFilter(st)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-sm cursor-pointer ${
                statusFilter === st
                  ? 'bg-[#B51224] text-white'
                  : 'bg-white text-neutral-700 border border-neutral-200 hover:border-[#B51224]/50'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {!canManage && (
        <div className="flex items-center gap-2 p-3 bg-neutral-100 border border-neutral-300 rounded-sm text-xs text-neutral-700">
          <ShieldAlert className="w-4 h-4 text-[#800D1B] shrink-0" />
          <span>Review actions require Admin or Super Admin permissions.</span>
        </div>
      )}

      {feedback && (
        <div
          className={`p-3.5 rounded-sm border text-xs font-medium ${
            feedback.type === 'ok'
              ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
              : 'bg-red-50 border-red-200 text-red-900'
          }`}
        >
          {feedback.text}
        </div>
      )}

      <div className="bg-white border border-neutral-200 rounded-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-neutral-50 border-b border-neutral-200 text-[11px] font-semibold text-neutral-600 uppercase tracking-wider">
                <th className="py-3 px-4">Ref No.</th>
                <th className="py-3 px-4">Applicant</th>
                <th className="py-3 px-4">Grade &amp; Workplace</th>
                <th className="py-3 px-4">Submitted</th>
                <th className="py-3 px-4">Status / Assigned ID</th>
                <th className="py-3 px-4 text-right">Review</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-200 text-xs">
              {filtered.map((app) => (
                <tr key={app.id} className="hover:bg-neutral-50/70">
                  <td className="py-3 px-4 font-mono font-semibold text-[#222222] whitespace-nowrap">
                    {app.referenceNo}
                  </td>
                  <td className="py-3 px-4">
                    <span className="font-semibold text-[#222222] block">{app.fullName}</span>
                    <span className="text-neutral-500 font-mono">
                      NIC: {maskNic(app.nicNumber)} · {app.employeeNumber}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <span className="text-[#222222] font-medium block">{app.serviceGrade}</span>
                    <span className="text-neutral-500">
                      {app.workplace} ({app.district})
                    </span>
                  </td>
                  <td className="py-3 px-4 font-mono text-neutral-600 whitespace-nowrap">
                    {app.submittedAt}
                  </td>
                  <td className="py-3 px-4">
                    <span
                      className={`font-semibold block ${
                        app.status === 'Approved'
                          ? 'text-emerald-700'
                          : app.status === 'Rejected'
                          ? 'text-red-700'
                          : 'text-amber-700'
                      }`}
                    >
                      {app.status}
                    </span>
                    {app.assignedMembershipId && (
                      <span className="font-mono text-[11px] text-[#800D1B]">
                        ID: {app.assignedMembershipId}
                      </span>
                    )}
                    {app.rejectionReason && (
                      <span className="text-[11px] text-neutral-500 block">
                        Reason: {app.rejectionReason}
                      </span>
                    )}
                  </td>
                  <td className="py-3 px-4 text-right">
                    <button
                      type="button"
                      onClick={() => openReview(app)}
                      className="inline-flex items-center gap-1.5 bg-[#222222] hover:bg-[#B51224] text-white text-xs font-semibold px-3 py-1.5 rounded-sm transition-colors cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>{app.status === 'Pending' && canManage ? 'Review' : 'Details'}</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Application Review Modal */}
      {selectedApp && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-black/55 flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-sm max-w-2xl w-full max-h-[90vh] flex flex-col border border-neutral-200 shadow-2xl overflow-hidden">
            <div className="px-6 py-4 bg-[#222222] text-white flex items-center justify-between">
              <div>
                <p className="font-mono text-xs text-white/75">{selectedApp.referenceNo}</p>
                <h3 className="text-base font-bold">Application Review — {selectedApp.fullName}</h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedApp(null)}
                aria-label="Close application review"
                className="p-1 text-white/80 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-5 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-[#F5F5F5] p-4 rounded-sm border border-neutral-200">
                <div>
                  <span className="text-neutral-500 block">Full Name / Initials</span>
                  <span className="font-semibold text-[#222222]">
                    {selectedApp.fullName} ({selectedApp.nameWithInitials})
                  </span>
                </div>
                <div>
                  <span className="text-neutral-500 block">Service Grade &amp; Designation</span>
                  <span className="font-semibold text-[#222222]">
                    {selectedApp.serviceGrade} · {selectedApp.designation}
                  </span>
                </div>
                <div>
                  <span className="text-neutral-500 block">Employee / Seniority No.</span>
                  <span className="font-mono text-[#222222]">
                    {selectedApp.employeeNumber} · {selectedApp.seniorityNumber}
                  </span>
                </div>
                <div>
                  <span className="text-neutral-500 block">NIC (Protected)</span>
                  <span className="font-mono text-[#222222]">{maskNic(selectedApp.nicNumber)}</span>
                </div>
                <div>
                  <span className="text-neutral-500 block">Workplace &amp; District</span>
                  <span className="font-semibold text-[#222222]">
                    {selectedApp.workplace} ({selectedApp.district})
                  </span>
                </div>
                <div>
                  <span className="text-neutral-500 block">Appointment Date / DOB</span>
                  <span className="font-mono text-[#222222]">
                    {selectedApp.dateOfAppointment} · {selectedApp.dateOfBirth}
                  </span>
                </div>
              </div>

              {selectedApp.status === 'Pending' && canManage ? (
                <div className="space-y-4">
                  <div className="p-4 border border-emerald-200 bg-emerald-50/50 rounded-sm space-y-3">
                    <p className="font-bold text-emerald-900">
                      Approve &amp; Provision Member Account
                    </p>
                    <div>
                      <label className="block font-semibold text-[#222222] mb-1">
                        Assign Official Membership ID *
                      </label>
                      <input
                        type="text"
                        value={membershipIdInput}
                        onChange={(e) => setMembershipIdInput(e.target.value)}
                        className="w-full px-3 py-2 font-mono text-xs border border-neutral-300 rounded-sm bg-white"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={handleApprove}
                      className="inline-flex items-center gap-1.5 bg-emerald-700 hover:bg-emerald-800 text-white font-semibold px-4 py-2 rounded-sm cursor-pointer"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Approve Application &amp; Enable Member Portal</span>
                    </button>
                  </div>

                  <div className="p-4 border border-red-200 bg-red-50/40 rounded-sm space-y-3">
                    <p className="font-bold text-red-900">Reject Application</p>
                    <div>
                      <label className="block font-semibold text-[#222222] mb-1">
                        Rejection Reason (Required)
                      </label>
                      <textarea
                        rows={2}
                        value={rejectionInput}
                        onChange={(e) => setRejectionInput(e.target.value)}
                        placeholder="State missing documentation or eligibility reason..."
                        className="w-full px-3 py-2 text-xs border border-neutral-300 rounded-sm bg-white"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={handleReject}
                      className="inline-flex items-center gap-1.5 bg-[#B51224] hover:bg-[#800D1B] text-white font-semibold px-4 py-2 rounded-sm cursor-pointer"
                    >
                      <XCircle className="w-4 h-4" />
                      <span>Reject Application</span>
                    </button>
                  </div>
                </div>
              ) : (
                <div className="p-4 bg-neutral-50 border border-neutral-200 rounded-sm">
                  <p className="font-semibold text-[#222222]">
                    Current Status: {selectedApp.status}
                  </p>
                  {selectedApp.assignedMembershipId && (
                    <p className="mt-1 text-emerald-800 font-mono">
                      Assigned Membership ID: {selectedApp.assignedMembershipId}
                    </p>
                  )}
                  {selectedApp.rejectionReason && (
                    <p className="mt-1 text-red-800">Reason: {selectedApp.rejectionReason}</p>
                  )}
                  {selectedApp.reviewedBy && (
                    <p className="mt-1 text-neutral-500">
                      Reviewed by {selectedApp.reviewedBy} on {selectedApp.reviewedAt}
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
