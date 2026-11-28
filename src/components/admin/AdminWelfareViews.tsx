import { useState } from 'react';
import { Eye, X, ShieldAlert, Info } from 'lucide-react';
import { usePortal } from '../../context/PortalContext';
import { FINANCIAL_ASSISTANCE_SCHEDULE } from '../../data/portalDemoData';
import type { WelfareRequest, WelfareRequestStatus } from '../../types';
import { hasPermission } from '../../utils/security';

const STATUSES: WelfareRequestStatus[] = [
  'Submitted',
  'Under Review',
  'Approved',
  'Rejected',
  'Completed',
];

/* ---------------------- A8: WELFARE MANAGEMENT ---------------------- */
export function AdminWelfareView() {
  const { welfareRequests, currentAdmin, updateWelfareRequestStatus } = usePortal();
  const canManage = hasPermission(currentAdmin?.role, 'manage_welfare');

  const [statusFilter, setStatusFilter] = useState<'All' | WelfareRequestStatus>('All');
  const [selected, setSelected] = useState<WelfareRequest | null>(null);
  const [nextStatus, setNextStatus] = useState<WelfareRequestStatus>('Under Review');
  const [notes, setNotes] = useState('');

  const filtered =
    statusFilter === 'All'
      ? welfareRequests
      : welfareRequests.filter((w) => w.status === statusFilter);

  const openReview = (req: WelfareRequest) => {
    setSelected(req);
    setNextStatus(req.status);
    setNotes(req.adminNotes || '');
  };

  const handleUpdate = () => {
    if (!selected || !canManage) return;
    updateWelfareRequestStatus(selected.id, nextStatus, notes);
    setSelected(null);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-[#222222]">Welfare Management</h2>
          <p className="text-xs text-neutral-500 mt-0.5">
            Review member welfare requests, record administrative notes, and update status (visible immediately in Member Portal)
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {(['All', ...STATUSES] as const).map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setStatusFilter(st)}
              className={`px-2.5 py-1.5 text-xs font-semibold rounded-sm cursor-pointer ${
                statusFilter === st
                  ? 'bg-[#B51224] text-white'
                  : 'bg-white text-neutral-700 border border-neutral-200'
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
          <span>Updating welfare decisions requires Welfare Officer or Super Admin privileges.</span>
        </div>
      )}

      <div className="bg-white border border-neutral-200 rounded-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-neutral-50 border-b border-neutral-200 text-[11px] font-semibold text-neutral-600 uppercase tracking-wider">
                <th className="py-3 px-4">Reference</th>
                <th className="py-3 px-4">Member</th>
                <th className="py-3 px-4">Assistance Category</th>
                <th className="py-3 px-4">Submitted</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-200 text-xs">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-neutral-500">
                    No welfare requests found in this status.
                  </td>
                </tr>
              ) : (
                filtered.map((req) => (
                  <tr key={req.id} className="hover:bg-neutral-50/80">
                    <td className="py-3 px-4 font-mono font-semibold text-[#222222] whitespace-nowrap">
                      {req.referenceNumber}
                    </td>
                    <td className="py-3 px-4">
                      <span className="font-semibold text-[#222222] block">{req.memberName}</span>
                      <span className="font-mono text-neutral-500">{req.membershipId}</span>
                    </td>
                    <td className="py-3 px-4">
                      <span className="font-medium text-[#222222] block">{req.category}</span>
                      <span className="text-neutral-500">{req.workplace}</span>
                    </td>
                    <td className="py-3 px-4 font-mono text-neutral-600 whitespace-nowrap">
                      {req.submittedAt}
                    </td>
                    <td className="py-3 px-4 font-semibold whitespace-nowrap">
                      <span
                        className={
                          req.status === 'Approved' || req.status === 'Completed'
                            ? 'text-emerald-700'
                            : req.status === 'Rejected'
                            ? 'text-red-700'
                            : 'text-amber-700'
                        }
                      >
                        {req.status}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right">
                      <button
                        type="button"
                        onClick={() => openReview(req)}
                        className="inline-flex items-center gap-1 bg-[#222222] hover:bg-[#B51224] text-white px-3 py-1.5 rounded-sm font-semibold cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>{canManage ? 'Review' : 'View'}</span>
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Review Modal */}
      {selected && (
        <div role="dialog" aria-modal="true" className="fixed inset-0 z-50 bg-black/55 flex items-center justify-center p-4">
          <div className="bg-white rounded-sm max-w-xl w-full max-h-[90vh] flex flex-col border border-neutral-200 shadow-2xl overflow-hidden">
            <div className="px-6 py-4 bg-[#222222] text-white flex items-center justify-between">
              <div>
                <p className="font-mono text-xs text-white/75">{selected.referenceNumber}</p>
                <h3 className="text-base font-bold">{selected.category}</h3>
              </div>
              <button type="button" onClick={() => setSelected(null)} className="p-1 text-white/80 cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-3 p-4 bg-[#F5F5F5] border border-neutral-200 rounded-sm">
                <div>
                  <span className="text-neutral-500 block">Applicant</span>
                  <span className="font-semibold text-[#222222]">{selected.memberName}</span>
                </div>
                <div>
                  <span className="text-neutral-500 block">Membership ID</span>
                  <span className="font-mono font-semibold text-[#800D1B]">{selected.membershipId}</span>
                </div>
                <div>
                  <span className="text-neutral-500 block">Workplace</span>
                  <span className="font-semibold text-[#222222]">{selected.workplace}</span>
                </div>
                <div>
                  <span className="text-neutral-500 block">Stated Benefit</span>
                  <span className="font-mono font-semibold text-[#222222]">{selected.amountStated}</span>
                </div>
                <div className="col-span-2">
                  <span className="text-neutral-500 block">Request Description</span>
                  <p className="text-[#222222] mt-0.5 leading-relaxed">{selected.description}</p>
                </div>
                {selected.supportingDocName && (
                  <div className="col-span-2">
                    <span className="text-neutral-500 block">Supporting Document</span>
                    <span className="font-mono text-[#800D1B]">{selected.supportingDocName}</span>
                  </div>
                )}
              </div>

              {canManage ? (
                <div className="space-y-3 pt-2">
                  <div>
                    <label className="block font-semibold text-[#222222] mb-1">
                      Manual Decision Status (No Auto-Approval)
                    </label>
                    <select
                      value={nextStatus}
                      onChange={(e) => setNextStatus(e.target.value as WelfareRequestStatus)}
                      className="w-full px-3 py-2 border border-neutral-300 rounded-sm bg-white"
                    >
                      {STATUSES.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block font-semibold text-[#222222] mb-1">
                      Administrative Notes / Committee Verification Remarks
                    </label>
                    <textarea
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Record rule verification, eligibility confirmation, or reason for rejection..."
                      className="w-full px-3 py-2 border border-neutral-300 rounded-sm"
                    />
                  </div>
                  <div className="flex justify-end gap-2 pt-2">
                    <button type="button" onClick={() => setSelected(null)} className="px-4 py-2 border border-neutral-300 rounded-sm font-semibold cursor-pointer">
                      Cancel
                    </button>
                    <button type="button" onClick={handleUpdate} className="px-5 py-2 bg-[#B51224] hover:bg-[#800D1B] text-white rounded-sm font-semibold cursor-pointer">
                      Save Decision
                    </button>
                  </div>
                </div>
              ) : (
                <div className="p-3 bg-neutral-50 border border-neutral-200 rounded-sm">
                  <p className="font-semibold">Status: {selected.status}</p>
                  {selected.adminNotes && <p className="mt-1 text-neutral-600">Notes: {selected.adminNotes}</p>}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ---------------------- A9: FINANCIAL ASSISTANCE ---------------------- */
export function AdminFinancialAssistanceView({
  onOpenWelfareQueue,
}: {
  onOpenWelfareQueue: () => void;
}) {
  const { welfareRequests } = usePortal();

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-[#222222]">Financial Assistance Schedule &amp; Governance</h2>
          <p className="text-xs text-neutral-500 mt-0.5">
            Official SLPTSU benefit &amp; Divitura Welfare Fund assistance categories · All disbursements require manual committee approval
          </p>
        </div>
        <button
          type="button"
          onClick={onOpenWelfareQueue}
          className="bg-[#B51224] hover:bg-[#800D1B] text-white text-xs font-semibold px-4 py-2 rounded-sm cursor-pointer shrink-0"
        >
          Open Active Review Queue ({welfareRequests.length})
        </button>
      </div>

      <div className="flex items-start gap-2.5 p-4 bg-white border border-neutral-300 rounded-sm text-xs text-neutral-700">
        <Info className="w-4 h-4 text-[#B51224] shrink-0 mt-0.5" />
        <span>
          <strong>Strict Manual Approval Policy:</strong> All financial assistance grants and
          Divitura loans are strictly subject to official union rules, supporting verification, and
          authorized Welfare Committee approval. No payments are automatically approved.
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {FINANCIAL_ASSISTANCE_SCHEDULE.map((item) => {
          const count = welfareRequests.filter((w) => w.category === item.category).length;
          return (
            <div
              key={item.category}
              className="bg-white border border-neutral-200 rounded-sm p-5 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-[11px] text-neutral-500 mb-2">
                  <span className="font-semibold text-[#800D1B]">{item.fundSource}</span>
                  <span className="font-mono tabular-nums">{count} active claim(s)</span>
                </div>
                <h3 className="text-sm font-bold text-[#222222]">{item.category}</h3>
                <p className="font-mono text-lg font-bold text-[#B51224] tabular-nums mt-1.5">
                  {item.amount}
                </p>
                <p className="text-xs text-neutral-600 mt-2 leading-relaxed">{item.ruleSummary}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
