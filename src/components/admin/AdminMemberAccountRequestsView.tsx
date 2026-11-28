import { useState } from 'react';
import {
  UserCheck,
  Search,
  CheckCircle2,
  XCircle,
  Clock,
  ShieldCheck,
  AlertCircle,
  FileText,
} from 'lucide-react';
import { usePortal } from '../../context/PortalContext';
import { useLanguage } from '../../context/LanguageContext';
import type { MemberAccountRequest } from '../../types';

export function AdminMemberAccountRequestsView() {
  const { memberAccountRequests, approveMemberAccountRequest, rejectMemberAccountRequest } =
    usePortal();
  const { lang } = useLanguage();

  const [filterStatus, setFilterStatus] = useState<'ALL' | 'PENDING' | 'APPROVED' | 'REJECTED'>('PENDING');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedReq, setSelectedReq] = useState<MemberAccountRequest | null>(null);
  const [adminNotes, setAdminNotes] = useState('');
  const [actionError, setActionError] = useState<string | null>(null);

  const filteredRequests = memberAccountRequests.filter((req) => {
    const matchesStatus = filterStatus === 'ALL' || req.status === filterStatus;
    const matchesSearch =
      req.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (req.membershipId && req.membershipId.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (req.nicNumber && req.nicNumber.toLowerCase().includes(searchTerm.toLowerCase())) ||
      req.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      req.workplace.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const handleApprove = (reqId: string) => {
    setActionError(null);
    const res = approveMemberAccountRequest(reqId, adminNotes);
    if (res.ok) {
      setSelectedReq(null);
      setAdminNotes('');
    } else {
      setActionError(res.message);
    }
  };

  const handleReject = (reqId: string) => {
    if (!adminNotes.trim()) {
      setActionError(
        lang === 'si'
          ? 'ප්‍රතික්ෂේප කිරීමට හේතුවක් (Notes) ඇතුළත් කරන්න.'
          : lang === 'ta'
            ? 'நிராகரிப்புக்கான காரணத்தை உள்ளிடவும்.'
            : 'Please provide a reason / note for rejection.'
      );
      return;
    }
    setActionError(null);
    const res = rejectMemberAccountRequest(reqId, adminNotes);
    if (res.ok) {
      setSelectedReq(null);
      setAdminNotes('');
    } else {
      setActionError(res.message);
    }
  };

  const pendingCount = memberAccountRequests.filter((r) => r.status === 'PENDING').length;

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-white border border-neutral-200 rounded-sm p-6 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="inline-flex items-center justify-center bg-[#B51224] text-white text-[11px] font-bold px-2.5 py-0.5 rounded-sm">
              Central Administration
            </span>
            <span className="text-xs text-neutral-500">
              {pendingCount} Pending Account Request{pendingCount !== 1 ? 's' : ''}
            </span>
          </div>
          <h1 className="text-2xl font-bold text-[#222222]">
            {lang === 'si'
              ? 'සාමාජික ගිණුම් ඉල්ලුම්පත් (Member Account Requests)'
              : lang === 'ta'
                ? 'உறுப்பினர் கணக்கு கோரிக்கைகள்'
                : 'Member Account Registration Requests'}
          </h1>
          <p className="text-xs text-neutral-600 mt-1">
            {lang === 'si'
              ? 'සාමාජික අංකය හෝ NIC මඟින් ඉදිරිපත් කළ නව ගිණුම් ලියාපදිංචි ඉල්ලුම්පත් තහවුරු කර අනුමත කිරීම.'
              : 'Review, verify membership IDs or NIC numbers, and approve or reject new member portal registration requests.'}
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
          <div className="relative flex-1 md:w-64">
            <Search className="absolute left-3 top-2.5 w-4 h-4 text-neutral-400" aria-hidden="true" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder={
                lang === 'si' ? 'නම, අංකය, NIC හෝ විද්‍යුත් තැපෑල...' : 'Search name, ID, NIC, email...'
              }
              className="w-full pl-9 pr-3 py-2 text-xs border border-neutral-300 rounded-sm focus:outline-none focus:border-[#B51224]"
            />
          </div>

          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value as any)}
            aria-label="Filter Requests by Status"
            className="px-3 py-2 text-xs border border-neutral-300 rounded-sm bg-white focus:outline-none focus:border-[#B51224]"
          >
            <option value="ALL">All Requests</option>
            <option value="PENDING">Pending Approval</option>
            <option value="APPROVED">Approved</option>
            <option value="REJECTED">Rejected</option>
          </select>
        </div>
      </div>

      {actionError && (
        <div className="flex items-start gap-2 p-3 bg-red-50 border border-red-200 rounded-sm text-xs text-red-900">
          <AlertCircle className="w-4 h-4 text-red-700 shrink-0 mt-0.5" />
          <span>{actionError}</span>
        </div>
      )}

      {/* Requests Table */}
      <div className="bg-white border border-neutral-200 rounded-sm overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-neutral-100 text-[#222222] font-semibold border-b border-neutral-200">
                <th className="py-3 px-4">Identifier / Name</th>
                <th className="py-3 px-4">Email / Phone</th>
                <th className="py-3 px-4">Workplace</th>
                <th className="py-3 px-4">Submitted At</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-200">
              {filteredRequests.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-neutral-500">
                    No account requests found matching the current filter.
                  </td>
                </tr>
              ) : (
                filteredRequests.map((req) => {
                  const isPending = req.status === 'PENDING';
                  const isApproved = req.status === 'APPROVED';
                  const identifierDisplay =
                    req.identificationMethod === 'nicNumber'
                      ? `NIC: ${req.nicNumber || 'N/A'}`
                      : req.membershipId || 'N/A';

                  return (
                    <tr key={req.id} className="hover:bg-neutral-50/85 transition-colors">
                      <td className="py-3 px-4">
                        <div className="font-bold text-[#222222]">{req.fullName}</div>
                        <div className="font-mono text-[11px] text-[#B51224]">{identifierDisplay}</div>
                      </td>
                      <td className="py-3 px-4">
                        <div className="text-neutral-800">{req.email}</div>
                        <div className="text-neutral-500 text-[11px]">{req.telephone || 'N/A'}</div>
                      </td>
                      <td className="py-3 px-4 text-neutral-700">{req.workplace || 'Not specified'}</td>
                      <td className="py-3 px-4 text-neutral-500 text-[11px] tabular-nums">
                        {req.submittedAt}
                      </td>
                      <td className="py-3 px-4">
                        <span
                          className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                            isApproved
                              ? 'bg-emerald-100 text-emerald-800'
                              : isPending
                                ? 'bg-amber-100 text-amber-800'
                                : 'bg-red-100 text-red-800'
                          }`}
                        >
                          {isApproved ? (
                            <CheckCircle2 className="w-3 h-3" />
                          ) : isPending ? (
                            <Clock className="w-3 h-3" />
                          ) : (
                            <XCircle className="w-3 h-3" />
                          )}
                          <span>{req.status}</span>
                        </span>
                      </td>
                      <td className="py-3 px-4 text-right">
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedReq(req);
                            setAdminNotes(req.adminNotes || '');
                            setActionError(null);
                          }}
                          className="inline-flex items-center gap-1 bg-[#800D1B] hover:bg-[#B51224] text-white text-[11px] font-semibold py-1.5 px-3 rounded-sm transition-colors cursor-pointer"
                        >
                          <FileText className="w-3.5 h-3.5" />
                          <span>Review</span>
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Review Modal */}
      {selectedReq && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div className="bg-white border border-neutral-300 rounded-sm w-full max-w-xl overflow-hidden shadow-xl animate-in fade-in zoom-in duration-150">
            <div className="bg-[#800D1B] text-white px-6 py-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-white/90" />
                <h3 className="text-base font-bold">Review Account Registration Request</h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedReq(null)}
                className="text-white/80 hover:text-white text-lg font-bold cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="p-6 space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-4 bg-neutral-50 p-4 border border-neutral-200 rounded-sm">
                <div>
                  <span className="block text-neutral-500 font-medium">Applicant Name</span>
                  <span className="font-bold text-[#222222] text-sm">{selectedReq.fullName}</span>
                </div>
                <div>
                  <span className="block text-neutral-500 font-medium">
                    {selectedReq.identificationMethod === 'nicNumber' ? 'NIC Number' : 'Membership Number'}
                  </span>
                  <span className="font-mono font-bold text-[#B51224] text-sm">
                    {selectedReq.identificationMethod === 'nicNumber' ? selectedReq.nicNumber : selectedReq.membershipId}
                  </span>
                </div>
                <div>
                  <span className="block text-neutral-500 font-medium">Email Address</span>
                  <span className="text-[#222222]">{selectedReq.email}</span>
                </div>
                <div>
                  <span className="block text-neutral-500 font-medium">Contact Phone</span>
                  <span className="text-[#222222]">{selectedReq.telephone || 'N/A'}</span>
                </div>
                <div className="col-span-2">
                  <span className="block text-neutral-500 font-medium">Workplace / Post Office</span>
                  <span className="text-[#222222]">{selectedReq.workplace || 'N/A'}</span>
                </div>
                <div>
                  <span className="block text-neutral-500 font-medium">Submission Timestamp</span>
                  <span className="text-neutral-700 tabular-nums">{selectedReq.submittedAt}</span>
                </div>
                <div>
                  <span className="block text-neutral-500 font-medium">Current Status</span>
                  <span className="font-bold text-[#800D1B]">{selectedReq.status}</span>
                </div>
              </div>

              <div>
                <label className="block font-semibold text-[#222222] mb-1">
                  Admin Review Notes / Rejection Reason
                </label>
                <textarea
                  rows={3}
                  value={adminNotes}
                  onChange={(e) => setAdminNotes(e.target.value)}
                  placeholder="Enter approval notes or reason if rejecting..."
                  className="w-full px-3 py-2 text-xs border border-neutral-300 rounded-sm focus:outline-none focus:border-[#B51224]"
                />
              </div>

              {selectedReq.reviewedBy && (
                <div className="p-2.5 bg-neutral-100 rounded-sm text-[11px] text-neutral-600">
                  Reviewed by: <span className="font-semibold">{selectedReq.reviewedBy}</span> at{' '}
                  <span className="tabular-nums">{selectedReq.reviewedAt}</span>
                </div>
              )}

              {actionError && (
                <div className="p-2.5 bg-red-50 border border-red-200 rounded-sm text-red-900">
                  {actionError}
                </div>
              )}

              <div className="pt-2 flex items-center justify-end gap-3 border-t border-neutral-200">
                <button
                  type="button"
                  onClick={() => setSelectedReq(null)}
                  className="px-4 py-2 border border-neutral-300 rounded-sm font-semibold text-neutral-700 hover:bg-neutral-100 cursor-pointer"
                >
                  Close
                </button>

                {selectedReq.status === 'PENDING' && (
                  <>
                    <button
                      type="button"
                      onClick={() => handleReject(selectedReq.id)}
                      className="inline-flex items-center gap-1.5 bg-red-700 hover:bg-red-800 text-white font-semibold py-2 px-4 rounded-sm transition-colors cursor-pointer"
                    >
                      <XCircle className="w-4 h-4" />
                      <span>Reject Request</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleApprove(selectedReq.id)}
                      className="inline-flex items-center gap-1.5 bg-emerald-700 hover:bg-emerald-800 text-white font-semibold py-2 px-4 rounded-sm transition-colors cursor-pointer"
                    >
                      <UserCheck className="w-4 h-4" />
                      <span>Approve & Activate Account</span>
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
