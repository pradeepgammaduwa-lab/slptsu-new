import { useState, type FormEvent } from 'react';
import {
  Search,
  Plus,
  Download,
  Eye,
  Pencil,
  X,
  EyeOff,
  ShieldAlert,
} from 'lucide-react';
import { usePortal } from '../../context/PortalContext';
import { SRI_LANKA_DISTRICTS } from '../../data/portalDemoData';
import type { MemberRecord, MembershipStatus } from '../../types';
import { exportMembersToCsv, hasPermission, maskNic } from '../../utils/security';

const STATUS_OPTIONS: MembershipStatus[] = ['Active', 'Pending', 'Suspended', 'Retired'];

const EMPTY_MEMBER: Omit<MemberRecord, 'id'> = {
  membershipId: '',
  fullName: '',
  nameWithInitials: '',
  nicNumber: '',
  employeeNumber: '',
  designation: '',
  serviceGrade: '',
  workplace: '',
  district: 'Colombo',
  dateOfBirth: '',
  dateOfAppointment: '',
  dateOfJoiningUnion: new Date().toISOString().slice(0, 10),
  telephone: '',
  email: '',
  residentialAddress: '',
  membershipStatus: 'Active',
  portalAccountEnabled: true,
};

export function AdminMembersView() {
  const { members, currentAdmin, addMember, updateMember, logAuditAction } = usePortal();
  const canManage = hasPermission(currentAdmin?.role, 'manage_members');
  const canExport = hasPermission(currentAdmin?.role, 'export_members');

  const [search, setSearch] = useState('');
  const [districtFilter, setDistrictFilter] = useState('All');
  const [designationFilter, setDesignationFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState<'All' | MembershipStatus>('All');

  const [viewingMember, setViewingMember] = useState<MemberRecord | null>(null);
  const [revealNic, setRevealNic] = useState(false);

  const [formOpen, setFormOpen] = useState(false);
  const [editingMemberId, setEditingMemberId] = useState<string | null>(null);
  const [draft, setDraft] = useState<Omit<MemberRecord, 'id'>>(EMPTY_MEMBER);

  const uniqueDistricts = Array.from(new Set(members.map((m) => m.district))).sort();
  const uniqueDesignations = Array.from(new Set(members.map((m) => m.designation))).sort();

  const filtered = members.filter((m) => {
    const q = search.trim().toLowerCase();
    const matchesSearch =
      !q ||
      m.membershipId.toLowerCase().includes(q) ||
      m.fullName.toLowerCase().includes(q) ||
      m.nameWithInitials.toLowerCase().includes(q) ||
      m.employeeNumber.toLowerCase().includes(q) ||
      m.workplace.toLowerCase().includes(q);
    const matchesDistrict = districtFilter === 'All' || m.district === districtFilter;
    const matchesDesignation =
      designationFilter === 'All' || m.designation === designationFilter;
    const matchesStatus = statusFilter === 'All' || m.membershipStatus === statusFilter;
    return matchesSearch && matchesDistrict && matchesDesignation && matchesStatus;
  });

  const openAdd = () => {
    setEditingMemberId(null);
    setDraft({
      ...EMPTY_MEMBER,
      membershipId: `SLPTSU-2026-${String(420 + members.length).padStart(4, '0')}`,
    });
    setFormOpen(true);
  };

  const openEdit = (m: MemberRecord) => {
    setEditingMemberId(m.id);
    const { id: _ignored, ...rest } = m;
    setDraft(rest);
    setFormOpen(true);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!canManage) return;
    if (editingMemberId) {
      updateMember({ id: editingMemberId, ...draft });
    } else {
      addMember(draft);
    }
    setFormOpen(false);
  };

  const handleExportCsv = () => {
    if (!canExport) return;
    const includeFullNic = currentAdmin?.role === 'SUPER_ADMIN';
    exportMembersToCsv(filtered, includeFullNic);
    logAuditAction(
      'MEMBER_REPORT_EXPORTED',
      `${filtered.length} records`,
      `Exported authorized member CSV (full NIC: ${String(includeFullNic)}).`,
    );
  };

  return (
    <div className="space-y-5">
      {/* Header & Primary Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-[#222222]">Member Management</h2>
          <p className="text-xs text-neutral-500 mt-0.5">
            Authorized registry of SLPTSU officers · NIC numbers masked by default for data protection
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {canExport && (
            <button
              type="button"
              onClick={handleExportCsv}
              className="inline-flex items-center gap-1.5 bg-white hover:bg-neutral-50 text-[#222222] border border-neutral-300 text-xs font-semibold px-3.5 py-2 rounded-sm cursor-pointer"
            >
              <Download className="w-3.5 h-3.5 text-[#B51224]" aria-hidden="true" />
              <span>Export CSV ({filtered.length})</span>
            </button>
          )}
          {canManage && (
            <button
              type="button"
              onClick={openAdd}
              className="inline-flex items-center gap-1.5 bg-[#B51224] hover:bg-[#800D1B] text-white text-xs font-semibold px-4 py-2 rounded-sm cursor-pointer"
            >
              <Plus className="w-4 h-4" aria-hidden="true" />
              <span>Add Member</span>
            </button>
          )}
        </div>
      </div>

      {!canManage && (
        <div className="flex items-center gap-2 p-3 bg-neutral-100 border border-neutral-300 rounded-sm text-xs text-neutral-700">
          <ShieldAlert className="w-4 h-4 text-[#800D1B] shrink-0" />
          <span>
            Your current role has read-only or restricted access. Adding or editing member records
            requires Admin or Super Admin privileges.
          </span>
        </div>
      )}

      {/* Search & Filter Toolbar */}
      <div className="bg-white border border-neutral-200 rounded-sm p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="relative">
          <Search
            className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search ID, name, employee no..."
            className="w-full pl-9 pr-3 py-2 text-xs border border-neutral-300 rounded-sm focus:outline-none focus:border-[#B51224]"
          />
        </div>

        <select
          aria-label="Filter by district"
          value={districtFilter}
          onChange={(e) => setDistrictFilter(e.target.value)}
          className="px-3 py-2 text-xs border border-neutral-300 rounded-sm bg-white focus:outline-none focus:border-[#B51224]"
        >
          <option value="All">All Districts</option>
          {uniqueDistricts.map((d) => (
            <option key={d} value={d}>
              {d}
            </option>
          ))}
        </select>

        <select
          aria-label="Filter by designation"
          value={designationFilter}
          onChange={(e) => setDesignationFilter(e.target.value)}
          className="px-3 py-2 text-xs border border-neutral-300 rounded-sm bg-white focus:outline-none focus:border-[#B51224]"
        >
          <option value="All">All Designations</option>
          {uniqueDesignations.map((d) => (
            <option key={d} value={d}>
              {d}
            </option>
          ))}
        </select>

        <select
          aria-label="Filter by membership status"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as 'All' | MembershipStatus)}
          className="px-3 py-2 text-xs border border-neutral-300 rounded-sm bg-white focus:outline-none focus:border-[#B51224]"
        >
          <option value="All">All Statuses</option>
          {STATUS_OPTIONS.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>

      {/* High-Density Member Data Table */}
      <div className="bg-white border border-neutral-200 rounded-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-neutral-50 border-b border-neutral-200 text-[11px] font-semibold text-neutral-600 uppercase tracking-wider">
                <th className="py-3 px-4">Membership ID</th>
                <th className="py-3 px-4">Officer Name</th>
                <th className="py-3 px-4">NIC (Protected)</th>
                <th className="py-3 px-4">Designation &amp; Grade</th>
                <th className="py-3 px-4">Workplace / District</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-200 text-xs">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-8 text-center text-neutral-500">
                    No members matched the active search or filter criteria.
                  </td>
                </tr>
              ) : (
                filtered.map((m) => (
                  <tr key={m.id} className="hover:bg-neutral-50/80">
                    <td className="py-3 px-4 font-mono font-semibold text-[#800D1B] whitespace-nowrap">
                      {m.membershipId}
                    </td>
                    <td className="py-3 px-4">
                      <span className="font-semibold text-[#222222] block">{m.fullName}</span>
                      <span className="text-neutral-500">{m.employeeNumber}</span>
                    </td>
                    <td className="py-3 px-4 font-mono text-neutral-600 whitespace-nowrap">
                      {maskNic(m.nicNumber)}
                    </td>
                    <td className="py-3 px-4">
                      <span className="font-medium text-[#222222] block">{m.designation}</span>
                      <span className="text-neutral-500">{m.serviceGrade}</span>
                    </td>
                    <td className="py-3 px-4">
                      <span className="text-[#222222] block">{m.workplace}</span>
                      <span className="text-neutral-500">{m.district}</span>
                    </td>
                    <td className="py-3 px-4 whitespace-nowrap font-semibold">
                      <span
                        className={
                          m.membershipStatus === 'Active'
                            ? 'text-emerald-700'
                            : m.membershipStatus === 'Pending'
                            ? 'text-amber-700'
                            : 'text-neutral-600'
                        }
                      >
                        {m.membershipStatus}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => {
                            setRevealNic(false);
                            setViewingMember(m);
                          }}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 border border-neutral-200 hover:border-[#222222] rounded-sm text-neutral-700 cursor-pointer"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>View</span>
                        </button>
                        {canManage && (
                          <button
                            type="button"
                            onClick={() => openEdit(m)}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 border border-neutral-200 hover:border-[#B51224] text-[#800D1B] rounded-sm cursor-pointer"
                          >
                            <Pencil className="w-3.5 h-3.5" />
                            <span>Edit</span>
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* View Member Profile Drawer / Modal */}
      {viewingMember && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-black/55 flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-sm max-w-2xl w-full max-h-[90vh] flex flex-col border border-neutral-200 shadow-2xl overflow-hidden">
            <div className="px-6 py-4 bg-[#222222] text-white flex items-center justify-between">
              <div>
                <p className="font-mono text-xs text-white/75">{viewingMember.membershipId}</p>
                <h3 className="text-base font-bold">{viewingMember.fullName}</h3>
              </div>
              <button
                type="button"
                onClick={() => setViewingMember(null)}
                aria-label="Close member profile"
                className="p-1 text-white/80 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <span className="text-neutral-500 block">Name with Initials</span>
                <span className="font-semibold text-[#222222]">{viewingMember.nameWithInitials}</span>
              </div>
              <div>
                <span className="text-neutral-500 block">Membership Status</span>
                <span className="font-semibold text-[#B51224]">{viewingMember.membershipStatus}</span>
              </div>
              <div>
                <span className="text-neutral-500 block">NIC Number (Restricted)</span>
                <div className="flex items-center gap-2 mt-0.5">
                  <span className="font-mono font-semibold text-[#222222]">
                    {revealNic ? viewingMember.nicNumber : maskNic(viewingMember.nicNumber)}
                  </span>
                  {canManage && (
                    <button
                      type="button"
                      onClick={() => {
                        if (!revealNic) {
                          logAuditAction(
                            'NIC_VIEWED',
                            viewingMember.membershipId,
                            `Authorized reveal of NIC for ${viewingMember.fullName}.`,
                          );
                        }
                        setRevealNic((prev) => !prev);
                      }}
                      className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#B51224] hover:underline cursor-pointer"
                    >
                      {revealNic ? <EyeOff className="w-3 h-3" /> : <Eye className="w-3 h-3" />}
                      <span>{revealNic ? 'Hide' : 'Reveal'}</span>
                    </button>
                  )}
                </div>
              </div>
              <div>
                <span className="text-neutral-500 block">Employee Number</span>
                <span className="font-mono font-semibold text-[#222222]">
                  {viewingMember.employeeNumber}
                </span>
              </div>
              <div>
                <span className="text-neutral-500 block">Designation</span>
                <span className="font-semibold text-[#222222]">{viewingMember.designation}</span>
              </div>
              <div>
                <span className="text-neutral-500 block">Service Grade</span>
                <span className="font-semibold text-[#222222]">{viewingMember.serviceGrade}</span>
              </div>
              <div>
                <span className="text-neutral-500 block">Workplace</span>
                <span className="font-semibold text-[#222222]">{viewingMember.workplace}</span>
              </div>
              <div>
                <span className="text-neutral-500 block">District</span>
                <span className="font-semibold text-[#222222]">{viewingMember.district}</span>
              </div>
              <div>
                <span className="text-neutral-500 block">Date of Birth</span>
                <span className="font-mono text-[#222222]">{viewingMember.dateOfBirth}</span>
              </div>
              <div>
                <span className="text-neutral-500 block">Date of Appointment</span>
                <span className="font-mono text-[#222222]">{viewingMember.dateOfAppointment}</span>
              </div>
              <div>
                <span className="text-neutral-500 block">Date of Joining Union</span>
                <span className="font-mono text-[#222222]">{viewingMember.dateOfJoiningUnion}</span>
              </div>
              <div>
                <span className="text-neutral-500 block">Telephone</span>
                <span className="font-semibold text-[#222222]">{viewingMember.telephone}</span>
              </div>
              <div className="sm:col-span-2">
                <span className="text-neutral-500 block">Email Address</span>
                <span className="font-semibold text-[#222222]">{viewingMember.email}</span>
              </div>
              {viewingMember.employmentChangeRequest && (
                <div className="sm:col-span-2 p-3 bg-amber-50 border border-amber-200 rounded-sm">
                  <span className="font-semibold text-amber-900 block">
                    Member-Submitted Employment Update Request (Awaiting Admin Review):
                  </span>
                  <span className="text-amber-800">{viewingMember.employmentChangeRequest}</span>
                </div>
              )}
            </div>

            <div className="px-6 py-3.5 bg-neutral-50 border-t border-neutral-200 flex justify-end">
              <button
                type="button"
                onClick={() => setViewingMember(null)}
                className="px-4 py-2 text-xs font-semibold bg-[#222222] text-white rounded-sm cursor-pointer"
              >
                Close Profile
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add / Edit Member Modal */}
      {formOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-black/55 flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-sm max-w-2xl w-full max-h-[90vh] flex flex-col border border-neutral-200 shadow-2xl overflow-hidden">
            <div className="px-6 py-4 bg-[#F5F5F5] border-b border-neutral-200 flex items-center justify-between">
              <h3 className="text-base font-bold text-[#222222]">
                {editingMemberId ? 'Edit Member Record' : 'Add Registered Member'}
              </h3>
              <button
                type="button"
                onClick={() => setFormOpen(false)}
                aria-label="Close member form"
                className="p-1 text-neutral-500 hover:text-[#222222] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 overflow-y-auto grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <label className="block font-semibold text-[#222222] mb-1">Membership ID *</label>
                <input
                  type="text"
                  required
                  value={draft.membershipId}
                  onChange={(e) => setDraft((p) => ({ ...p, membershipId: e.target.value }))}
                  className="w-full px-3 py-2 border border-neutral-300 rounded-sm"
                />
              </div>
              <div>
                <label className="block font-semibold text-[#222222] mb-1">Membership Status *</label>
                <select
                  value={draft.membershipStatus}
                  onChange={(e) =>
                    setDraft((p) => ({ ...p, membershipStatus: e.target.value as MembershipStatus }))
                  }
                  className="w-full px-3 py-2 border border-neutral-300 rounded-sm bg-white"
                >
                  {STATUS_OPTIONS.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block font-semibold text-[#222222] mb-1">Full Name *</label>
                <input
                  type="text"
                  required
                  value={draft.fullName}
                  onChange={(e) => setDraft((p) => ({ ...p, fullName: e.target.value }))}
                  className="w-full px-3 py-2 border border-neutral-300 rounded-sm"
                />
              </div>
              <div>
                <label className="block font-semibold text-[#222222] mb-1">Name with Initials *</label>
                <input
                  type="text"
                  required
                  value={draft.nameWithInitials}
                  onChange={(e) => setDraft((p) => ({ ...p, nameWithInitials: e.target.value }))}
                  className="w-full px-3 py-2 border border-neutral-300 rounded-sm"
                />
              </div>
              <div>
                <label className="block font-semibold text-[#222222] mb-1">NIC Number *</label>
                <input
                  type="text"
                  required
                  value={draft.nicNumber}
                  onChange={(e) => setDraft((p) => ({ ...p, nicNumber: e.target.value }))}
                  className="w-full px-3 py-2 border border-neutral-300 rounded-sm font-mono"
                />
              </div>
              <div>
                <label className="block font-semibold text-[#222222] mb-1">Employee Number *</label>
                <input
                  type="text"
                  required
                  value={draft.employeeNumber}
                  onChange={(e) => setDraft((p) => ({ ...p, employeeNumber: e.target.value }))}
                  className="w-full px-3 py-2 border border-neutral-300 rounded-sm font-mono"
                />
              </div>
              <div>
                <label className="block font-semibold text-[#222222] mb-1">Designation *</label>
                <input
                  type="text"
                  required
                  value={draft.designation}
                  onChange={(e) => setDraft((p) => ({ ...p, designation: e.target.value }))}
                  className="w-full px-3 py-2 border border-neutral-300 rounded-sm"
                />
              </div>
              <div>
                <label className="block font-semibold text-[#222222] mb-1">Service Grade *</label>
                <input
                  type="text"
                  required
                  value={draft.serviceGrade}
                  onChange={(e) => setDraft((p) => ({ ...p, serviceGrade: e.target.value }))}
                  className="w-full px-3 py-2 border border-neutral-300 rounded-sm"
                />
              </div>
              <div>
                <label className="block font-semibold text-[#222222] mb-1">Workplace *</label>
                <input
                  type="text"
                  required
                  value={draft.workplace}
                  onChange={(e) => setDraft((p) => ({ ...p, workplace: e.target.value }))}
                  className="w-full px-3 py-2 border border-neutral-300 rounded-sm"
                />
              </div>
              <div>
                <label className="block font-semibold text-[#222222] mb-1">District *</label>
                <select
                  value={draft.district}
                  onChange={(e) => setDraft((p) => ({ ...p, district: e.target.value }))}
                  className="w-full px-3 py-2 border border-neutral-300 rounded-sm bg-white"
                >
                  {SRI_LANKA_DISTRICTS.map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block font-semibold text-[#222222] mb-1">Date of Birth</label>
                <input
                  type="date"
                  value={draft.dateOfBirth}
                  onChange={(e) => setDraft((p) => ({ ...p, dateOfBirth: e.target.value }))}
                  className="w-full px-3 py-2 border border-neutral-300 rounded-sm"
                />
              </div>
              <div>
                <label className="block font-semibold text-[#222222] mb-1">Date of Appointment</label>
                <input
                  type="date"
                  value={draft.dateOfAppointment}
                  onChange={(e) => setDraft((p) => ({ ...p, dateOfAppointment: e.target.value }))}
                  className="w-full px-3 py-2 border border-neutral-300 rounded-sm"
                />
              </div>
              <div>
                <label className="block font-semibold text-[#222222] mb-1">Date of Joining Union</label>
                <input
                  type="date"
                  value={draft.dateOfJoiningUnion}
                  onChange={(e) => setDraft((p) => ({ ...p, dateOfJoiningUnion: e.target.value }))}
                  className="w-full px-3 py-2 border border-neutral-300 rounded-sm"
                />
              </div>
              <div>
                <label className="block font-semibold text-[#222222] mb-1">Telephone Number</label>
                <input
                  type="text"
                  value={draft.telephone}
                  onChange={(e) => setDraft((p) => ({ ...p, telephone: e.target.value }))}
                  className="w-full px-3 py-2 border border-neutral-300 rounded-sm"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block font-semibold text-[#222222] mb-1">Email Address</label>
                <input
                  type="email"
                  value={draft.email}
                  onChange={(e) => setDraft((p) => ({ ...p, email: e.target.value }))}
                  className="w-full px-3 py-2 border border-neutral-300 rounded-sm"
                />
              </div>
              <div className="sm:col-span-2 flex items-center justify-end gap-3 pt-3 border-t border-neutral-200">
                <button
                  type="button"
                  onClick={() => setFormOpen(false)}
                  className="px-4 py-2 font-semibold border border-neutral-300 rounded-sm text-neutral-700 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 font-semibold bg-[#B51224] hover:bg-[#800D1B] text-white rounded-sm cursor-pointer"
                >
                  {editingMemberId ? 'Save Member Changes' : 'Register Member'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
