import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import { Download, Shield, UserPlus, Check, Upload, Trash2, Lock, Languages } from 'lucide-react';
import { usePortal } from '../../context/PortalContext';
import { BACKEND_STATUS, RECOMMENDED_SECURITY_PRINCIPLES } from '../../services/firebaseArchitecture';
import {
  fetchTranslationServiceStatus,
  type TranslationServiceStatus,
} from '../../services/translationService';
import type { AdminRole } from '../../types';
import {
  exportMembersToCsv,
  getRoleLabel,
  hasPermission,
  isSafeHttpUrl,
  validateUploadFile,
} from '../../utils/security';

const ALL_ROLES: AdminRole[] = [
  'SUPER_ADMIN',
  'ADMIN',
  'WELFARE_OFFICER',
  'EDITOR',
  'VIEWER',
];

/* ---------------------- REPORTS & AUDIT LOGS ---------------------- */
export function AdminReportsView() {
  const { members, applications, welfareRequests, auditLogs, currentAdmin, logAuditAction } =
    usePortal();
  const canExport = hasPermission(currentAdmin?.role, 'export_members');

  const handleExport = () => {
    if (!canExport) return;
    exportMembersToCsv(members, currentAdmin?.role === 'SUPER_ADMIN');
    logAuditAction('REPORT_EXPORTED', 'Member Directory CSV', `Exported ${members.length} member records.`);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-[#222222]">Reports &amp; Security Audit Logs</h2>
          <p className="text-xs text-neutral-500 mt-0.5">
            Institutional reporting summaries and chronological audit trail of sensitive administrative operations
          </p>
        </div>
        {canExport && (
          <button
            type="button"
            onClick={handleExport}
            className="inline-flex items-center gap-1.5 bg-[#B51224] hover:bg-[#800D1B] text-white text-xs font-semibold px-4 py-2 rounded-sm cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>Export Authorized Member CSV</span>
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white border border-neutral-200 rounded-sm p-5">
          <p className="text-xs text-neutral-500">Registered / Active Members</p>
          <p className="font-mono text-2xl font-bold text-[#222222] mt-1 tabular-nums">
            {members.length} / {members.filter((m) => m.membershipStatus === 'Active').length}
          </p>
        </div>
        <div className="bg-white border border-neutral-200 rounded-sm p-5">
          <p className="text-xs text-neutral-500">Applications (Pending / Approved)</p>
          <p className="font-mono text-2xl font-bold text-[#222222] mt-1 tabular-nums">
            {applications.filter((a) => a.status === 'Pending').length} /{' '}
            {applications.filter((a) => a.status === 'Approved').length}
          </p>
        </div>
        <div className="bg-white border border-neutral-200 rounded-sm p-5">
          <p className="text-xs text-neutral-500">Welfare Requests (Total / Approved)</p>
          <p className="font-mono text-2xl font-bold text-[#222222] mt-1 tabular-nums">
            {welfareRequests.length} /{' '}
            {welfareRequests.filter((w) => w.status === 'Approved' || w.status === 'Completed').length}
          </p>
        </div>
      </div>

      {/* Audit Logs Table */}
      <div className="bg-white border border-neutral-200 rounded-sm overflow-hidden">
        <div className="px-5 py-3.5 bg-[#222222] text-white flex items-center justify-between">
          <span className="text-xs font-semibold">Administrative Audit Trail (In-Memory Session)</span>
          <span className="font-mono text-xs text-white/70">{auditLogs.length} entries</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-neutral-50 border-b border-neutral-200 text-[11px] font-semibold text-neutral-600 uppercase">
                <th className="py-2.5 px-4">Timestamp</th>
                <th className="py-2.5 px-4">Actor &amp; Role</th>
                <th className="py-2.5 px-4">Action</th>
                <th className="py-2.5 px-4">Target</th>
                <th className="py-2.5 px-4">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-200">
              {auditLogs.map((log) => (
                <tr key={log.id} className="hover:bg-neutral-50/70">
                  <td className="py-2.5 px-4 font-mono text-neutral-500 whitespace-nowrap">
                    {log.timestamp}
                  </td>
                  <td className="py-2.5 px-4">
                    <span className="font-semibold text-[#222222] block">{log.actorName}</span>
                    <span className="font-mono text-[10px] text-[#800D1B]">{log.actorRole}</span>
                  </td>
                  <td className="py-2.5 px-4 font-mono font-semibold text-[#222222] whitespace-nowrap">
                    {log.action}
                  </td>
                  <td className="py-2.5 px-4 font-mono text-neutral-700 whitespace-nowrap">
                    {log.target}
                  </td>
                  <td className="py-2.5 px-4 text-neutral-600">{log.details}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

/* ---------------------- A10: USER MANAGEMENT & RBAC ---------------------- */
export function AdminUsersView() {
  const { adminUsers, currentAdmin, addAdminUser, updateAdminUserRole } = usePortal();
  const isSuperAdmin = currentAdmin?.role === 'SUPER_ADMIN';

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [title, setTitle] = useState('');
  const [role, setRole] = useState<AdminRole>('EDITOR');
  const [notice, setNotice] = useState<string | null>(null);

  const handleCreate = (e: FormEvent) => {
    e.preventDefault();
    if (!isSuperAdmin || !name.trim() || !email.trim()) return;
    const ok = addAdminUser({
      name: name.trim(),
      email: email.trim(),
      title: title.trim() || getRoleLabel(role),
      role,
      active: true,
    });
    if (ok) {
      setNotice(`Added administrator ${name.trim()} (${getRoleLabel(role)}).`);
      setName('');
      setEmail('');
      setTitle('');
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-[#222222]">User Management &amp; Role-Based Access Control</h2>
        <p className="text-xs text-neutral-500 mt-0.5">
          Only SUPER ADMIN accounts may provision or modify administrator roles
        </p>
      </div>

      {!isSuperAdmin && (
        <div className="flex items-center gap-2.5 p-4 bg-amber-50 border border-amber-200 rounded-sm text-xs text-amber-900">
          <Lock className="w-4 h-4 shrink-0" />
          <span>
            Restricted View: You are signed in as <strong>{currentAdmin ? getRoleLabel(currentAdmin.role) : ''}</strong>.
            Only <strong>Super Admin</strong> may create administrators or modify role assignments.
          </span>
        </div>
      )}

      {notice && (
        <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-sm text-xs text-emerald-900 font-medium">
          {notice}
        </div>
      )}

      {/* Role Permission Reference */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 text-xs">
        {[
          { r: 'SUPER ADMIN', desc: 'Full system access & role provisioning.' },
          { r: 'ADMIN', desc: 'Members, applications, news, announcements & events.' },
          { r: 'WELFARE OFFICER', desc: 'Welfare & financial assistance review & reports.' },
          { r: 'EDITOR', desc: 'News, documents, announcements & events.' },
          { r: 'VIEWER', desc: 'Read-only access to authorized dashboard views.' },
        ].map((item) => (
          <div key={item.r} className="bg-white border border-neutral-200 rounded-sm p-3.5">
            <p className="font-mono text-[11px] font-bold text-[#B51224]">{item.r}</p>
            <p className="text-neutral-600 mt-1 leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>

      {isSuperAdmin && (
        <form onSubmit={handleCreate} className="bg-white border border-neutral-200 rounded-sm p-5 grid grid-cols-1 md:grid-cols-4 gap-3 text-xs">
          <div>
            <label className="block font-semibold mb-1">Full Name *</label>
            <input type="text" required value={name} onChange={(e) => setName(e.target.value)} className="w-full px-3 py-2 border border-neutral-300 rounded-sm" />
          </div>
          <div>
            <label className="block font-semibold mb-1">Official Email *</label>
            <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="w-full px-3 py-2 border border-neutral-300 rounded-sm" />
          </div>
          <div>
            <label className="block font-semibold mb-1">Union Title</label>
            <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Assistant Secretary" className="w-full px-3 py-2 border border-neutral-300 rounded-sm" />
          </div>
          <div>
            <label className="block font-semibold mb-1">Assigned Role *</label>
            <select value={role} onChange={(e) => setRole(e.target.value as AdminRole)} className="w-full px-3 py-2 border border-neutral-300 rounded-sm bg-white">
              {ALL_ROLES.map((r) => (
                <option key={r} value={r}>{getRoleLabel(r)}</option>
              ))}
            </select>
          </div>
          <div className="md:col-span-4 flex justify-end">
            <button type="submit" className="inline-flex items-center gap-1.5 bg-[#B51224] hover:bg-[#800D1B] text-white font-semibold px-4 py-2 rounded-sm cursor-pointer">
              <UserPlus className="w-4 h-4" />
              <span>Create Administrator Account (Demo)</span>
            </button>
          </div>
        </form>
      )}

      <div className="bg-white border border-neutral-200 rounded-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-neutral-50 border-b border-neutral-200 text-[11px] font-semibold text-neutral-600 uppercase">
                <th className="py-3 px-4">Administrator</th>
                <th className="py-3 px-4">Email</th>
                <th className="py-3 px-4">Role</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4">Last Active</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-200">
              {adminUsers.map((u) => (
                <tr key={u.id}>
                  <td className="py-3 px-4">
                    <span className="font-semibold text-[#222222] block">{u.name}</span>
                    <span className="text-neutral-500">{u.title}</span>
                  </td>
                  <td className="py-3 px-4 font-mono text-neutral-600">{u.email}</td>
                  <td className="py-3 px-4">
                    {isSuperAdmin ? (
                      <select
                        aria-label={`Change role for ${u.name}`}
                        value={u.role}
                        onChange={(e) =>
                          updateAdminUserRole(u.id, e.target.value as AdminRole, u.active)
                        }
                        className="px-2.5 py-1.5 border border-neutral-300 rounded-sm bg-white font-semibold"
                      >
                        {ALL_ROLES.map((r) => (
                          <option key={r} value={r}>{getRoleLabel(r)}</option>
                        ))}
                      </select>
                    ) : (
                      <span className="font-semibold text-[#800D1B]">{getRoleLabel(u.role)}</span>
                    )}
                  </td>
                  <td className="py-3 px-4">
                    {isSuperAdmin ? (
                      <button
                        type="button"
                        onClick={() => updateAdminUserRole(u.id, u.role, !u.active)}
                        className={`px-2.5 py-1 rounded-sm font-semibold border cursor-pointer ${
                          u.active
                            ? 'border-emerald-300 text-emerald-700 bg-emerald-50'
                            : 'border-neutral-300 text-neutral-600 bg-neutral-100'
                        }`}
                      >
                        {u.active ? 'Active' : 'Disabled'}
                      </button>
                    ) : (
                      <span>{u.active ? 'Active' : 'Disabled'}</span>
                    )}
                  </td>
                  <td className="py-3 px-4 font-mono text-neutral-500">{u.lastActive}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

/* ---------------------- CENTRAL ADMINISTRATION SETTINGS ---------------------- */
export function AdminSettingsView() {
  const {
    leaders,
    systemSettings,
    currentAdmin,
    firebaseConfigured,
    firebaseConnected,
    isLiveAdminSession,
    updateLeader,
    updateSystemSettings,
  } = usePortal();
  const canManage = hasPermission(currentAdmin?.role, 'manage_settings');

  const [draft, setDraft] = useState(systemSettings);
  const [savedNotice, setSavedNotice] = useState<string | null>(null);
  const [urlError, setUrlError] = useState<string | null>(null);
  const [translationBackendStatus, setTranslationBackendStatus] =
    useState<TranslationServiceStatus | null>(null);

  useEffect(() => {
    let active = true;
    void fetchTranslationServiceStatus().then((status) => {
      if (active) setTranslationBackendStatus(status);
    });
    return () => {
      active = false;
    };
  }, []);

  const handleSettingsSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!canManage) return;
    if (!isSafeHttpUrl(draft.facebookUrl)) {
      setUrlError('Facebook URL must start with https:// or http://');
      return;
    }
    setUrlError(null);
    updateSystemSettings(draft);
    setSavedNotice(
      isLiveAdminSession
        ? 'Central Administration settings saved to Cloud Firestore (systemSettings/central).'
        : 'Central Administration settings updated in demo preview session (not permanently saved).'
    );
  };

  const handleLeaderPhoto = (leaderId: string, e: ChangeEvent<HTMLInputElement>) => {
    if (!canManage) return;
    const file = e.target.files?.[0];
    if (!file) return;
    const check = validateUploadFile(file, 'image');
    if (!check.valid) return;
    const leader = leaders.find((l) => l.id === leaderId);
    if (!leader) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        updateLeader({ ...leader, photoUrl: reader.result });
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-[#222222]">
          Central Administration Settings &amp; Firebase Configuration
        </h2>
        <p className="text-xs text-neutral-500 mt-0.5">
          Union Headquarters ONLY — Manage organization details, official contacts, membership application policy, categories, multilingual defaults, and Firebase status
        </p>
      </div>

      {/* Central Administration Settings Form */}
      <form
        onSubmit={handleSettingsSubmit}
        className="bg-white border border-neutral-200 rounded-sm p-5 space-y-5 text-xs"
      >
        <div>
          <h3 className="text-sm font-bold text-[#222222] mb-3">
            1. Organization Details (Sinhala / Tamil / English)
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block font-semibold mb-1">Organization Name (Sinhala)</label>
              <input
                type="text"
                disabled={!canManage}
                value={draft.organizationNameSi}
                onChange={(e) =>
                  setDraft((p) => ({ ...p, organizationNameSi: e.target.value }))
                }
                className="w-full px-3 py-2 border border-neutral-300 rounded-sm disabled:bg-neutral-100"
              />
            </div>
            <div>
              <label className="block font-semibold mb-1">Organization Name (Tamil)</label>
              <input
                type="text"
                disabled={!canManage}
                value={draft.organizationNameTa}
                onChange={(e) =>
                  setDraft((p) => ({ ...p, organizationNameTa: e.target.value }))
                }
                className="w-full px-3 py-2 border border-neutral-300 rounded-sm disabled:bg-neutral-100"
              />
            </div>
            <div>
              <label className="block font-semibold mb-1">Organization Name (English)</label>
              <input
                type="text"
                disabled={!canManage}
                value={draft.organizationNameEn}
                onChange={(e) =>
                  setDraft((p) => ({ ...p, organizationNameEn: e.target.value }))
                }
                className="w-full px-3 py-2 border border-neutral-300 rounded-sm disabled:bg-neutral-100"
              />
            </div>
          </div>
        </div>

        <div className="pt-4 border-t border-neutral-200">
          <h3 className="text-sm font-bold text-[#222222] mb-3">
            2. Official Contact Information
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block font-semibold mb-1">Union Headquarters Address</label>
              <input
                type="text"
                disabled={!canManage}
                value={draft.officeAddress}
                onChange={(e) => setDraft((p) => ({ ...p, officeAddress: e.target.value }))}
                className="w-full px-3 py-2 border border-neutral-300 rounded-sm disabled:bg-neutral-100"
              />
            </div>
            <div>
              <label className="block font-semibold mb-1">Telephone Number</label>
              <input
                type="text"
                disabled={!canManage}
                placeholder="Not yet configured"
                value={draft.telephone}
                onChange={(e) => setDraft((p) => ({ ...p, telephone: e.target.value }))}
                className="w-full px-3 py-2 border border-neutral-300 rounded-sm disabled:bg-neutral-100"
              />
            </div>
            <div>
              <label className="block font-semibold mb-1">Official Email Address</label>
              <input
                type="email"
                disabled={!canManage}
                placeholder="Not yet configured"
                value={draft.email}
                onChange={(e) => setDraft((p) => ({ ...p, email: e.target.value }))}
                className="w-full px-3 py-2 border border-neutral-300 rounded-sm disabled:bg-neutral-100"
              />
            </div>
            <div>
              <label className="block font-semibold mb-1">Facebook Page URL</label>
              <input
                type="url"
                disabled={!canManage}
                placeholder="https://facebook.com/..."
                value={draft.facebookUrl}
                onChange={(e) => setDraft((p) => ({ ...p, facebookUrl: e.target.value }))}
                className="w-full px-3 py-2 border border-neutral-300 rounded-sm disabled:bg-neutral-100"
              />
              {urlError && <p className="text-red-700 mt-1">{urlError}</p>}
            </div>
            <div>
              <label className="block font-semibold mb-1">WhatsApp Contact</label>
              <input
                type="text"
                disabled={!canManage}
                placeholder="Not yet configured"
                value={draft.whatsappContact}
                onChange={(e) => setDraft((p) => ({ ...p, whatsappContact: e.target.value }))}
                className="w-full px-3 py-2 border border-neutral-300 rounded-sm disabled:bg-neutral-100"
              />
            </div>
          </div>
        </div>

        <div className="pt-4 border-t border-neutral-200">
          <h3 className="text-sm font-bold text-[#222222] mb-3">
            3. Membership Applications &amp; Language Policy
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block font-semibold mb-1">Membership Number Prefix</label>
              <input
                type="text"
                disabled={!canManage}
                value={draft.membershipIdPrefix}
                onChange={(e) =>
                  setDraft((p) => ({
                    ...p,
                    membershipIdPrefix: e.target.value.toUpperCase().replace(/[^A-Z0-9-]/g, ''),
                  }))
                }
                className="w-full px-3 py-2 border border-neutral-300 rounded-sm font-mono disabled:bg-neutral-100"
              />
            </div>
            <div>
              <label className="block font-semibold mb-1">Default Public Website Language</label>
              <select
                disabled={!canManage}
                value={draft.defaultLanguage}
                onChange={(e) =>
                  setDraft((p) => ({
                    ...p,
                    defaultLanguage: e.target.value as 'si' | 'ta' | 'en',
                  }))
                }
                className="w-full px-3 py-2 border border-neutral-300 rounded-sm bg-white disabled:bg-neutral-100"
              >
                <option value="si">Sinhala (සිංහල) — Default</option>
                <option value="ta">Tamil (தமிழ்)</option>
                <option value="en">English</option>
              </select>
            </div>
            <label className="flex items-center gap-2.5 font-medium text-[#222222]">
              <input
                type="checkbox"
                disabled={!canManage}
                checked={draft.requireCentralApproval}
                onChange={(e) =>
                  setDraft((p) => ({ ...p, requireCentralApproval: e.target.checked }))
                }
                className="accent-[#B51224]"
              />
              <span>Require Union Headquarters approval before activating member portal accounts</span>
            </label>
            <label className="flex items-center gap-2.5 font-medium text-[#222222]">
              <input
                type="checkbox"
                disabled={!canManage}
                checked={draft.allowPublicApplications}
                onChange={(e) =>
                  setDraft((p) => ({ ...p, allowPublicApplications: e.target.checked }))
                }
                className="accent-[#B51224]"
              />
              <span>Accept online membership applications via Public Website</span>
            </label>
          </div>
        </div>

        <div className="pt-4 border-t border-neutral-200 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <h4 className="font-bold text-[#222222] mb-2">Configured News Categories</h4>
            <div className="flex flex-wrap gap-1.5">
              {draft.newsCategories.map((cat) => (
                <span
                  key={cat}
                  className="px-2 py-1 bg-[#F5F5F5] border border-neutral-200 text-[11px] font-medium text-neutral-700"
                >
                  {cat}
                </span>
              ))}
            </div>
          </div>
          <div>
            <h4 className="font-bold text-[#222222] mb-2">Configured Document Categories</h4>
            <div className="flex flex-wrap gap-1.5">
              {draft.documentCategories.map((cat) => (
                <span
                  key={cat}
                  className="px-2 py-1 bg-[#F5F5F5] border border-neutral-200 text-[11px] font-medium text-neutral-700"
                >
                  {cat}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* 4. Automatic Multilingual Translation Policy */}
        <div className="pt-4 border-t border-neutral-200 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Languages className="w-4 h-4 text-[#B51224]" aria-hidden="true" />
              <h3 className="text-sm font-bold text-[#222222]">
                4. Automatic Multilingual Translation Policy (Si / Ta / En)
              </h3>
            </div>
            <span
              className={`font-mono text-[11px] font-semibold px-2 py-0.5 border rounded-xs ${
                translationBackendStatus?.configured
                  ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                  : 'bg-amber-50 text-amber-800 border-amber-200'
              }`}
            >
              {translationBackendStatus === null
                ? 'Checking backend route...'
                : translationBackendStatus.configured
                  ? `Backend Ready · ${translationBackendStatus.provider}`
                  : 'Server Key Not Configured (Manual Translation Active)'}
            </span>
          </div>

          <label className="flex items-start gap-2.5 font-medium text-[#222222] bg-[#F5F5F5] border border-neutral-200 p-3 rounded-sm">
            <input
              type="checkbox"
              disabled={!canManage}
              checked={draft.autoTranslationApproved}
              onChange={(e) =>
                setDraft((p) => ({ ...p, autoTranslationApproved: e.target.checked }))
              }
              className="accent-[#B51224] mt-0.5"
            />
            <span>
              <strong>Administrator Approval for Automatic Backend Translation:</strong> Authorize
              Union Headquarters editors to generate draft Sinhala/Tamil/English translations via the
              secure server-side endpoint (<code className="font-mono">/api/translate</code>).
              Machine-generated translations always require manual editorial review and explicit
              approval prior to publishing.
            </span>
          </label>

          <p className="text-[11px] text-neutral-600">
            Paid third-party translation APIs are strictly disabled and will never be used without
            explicit server configuration and Central Administrator approval. API keys remain
            strictly server-side and are never exposed to frontend clients.
          </p>
        </div>

        {savedNotice && <p className="text-emerald-700 font-semibold">{savedNotice}</p>}
        {canManage && (
          <div className="flex justify-end">
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 bg-[#B51224] hover:bg-[#800D1B] text-white font-semibold px-4 py-2 rounded-sm cursor-pointer"
            >
              <Check className="w-4 h-4" />
              <span>Save Central Administration Settings</span>
            </button>
          </div>
        )}
      </form>

      {/* Executive Leadership Portraits */}
      <div className="bg-white border border-neutral-200 rounded-sm p-5 space-y-4">
        <h3 className="text-sm font-bold text-[#222222]">Executive Leadership Profiles</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
          {leaders.map((leader) => (
            <div key={leader.id} className="border border-neutral-200 rounded-sm p-3.5 space-y-2">
              <p className="font-semibold text-[#B51224]">{leader.roleEn}</p>
              <p className="font-bold text-[#222222]">{leader.name}</p>
              {canManage && (
                <div className="flex items-center gap-2 pt-2">
                  <label className="inline-flex items-center gap-1 px-2.5 py-1.5 bg-[#222222] text-white rounded-sm cursor-pointer">
                    <Upload className="w-3 h-3" />
                    <span>{leader.photoUrl ? 'Replace' : 'Upload Photo'}</span>
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      className="sr-only"
                      onChange={(e) => handleLeaderPhoto(leader.id, e)}
                    />
                  </label>
                  {leader.photoUrl && (
                    <button
                      type="button"
                      onClick={() => updateLeader({ ...leader, photoUrl: undefined })}
                      className="p-1.5 border border-neutral-300 rounded-sm cursor-pointer"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Firebase Backend Integration Status */}
      <div className="bg-white border border-neutral-200 rounded-sm p-5 space-y-3 text-xs">
        <div className="flex items-center gap-2">
          <Shield className="w-4 h-4 text-[#B51224]" />
          <h3 className="text-sm font-bold text-[#222222]">
            Firebase Backend Status:{' '}
            {firebaseConnected
              ? 'Connected (Firestore & Security Rules Provisioned)'
              : firebaseConfigured
                ? 'Configured (Offline / Pending Verification)'
                : 'Demo Preview Mode'}
          </h3>
        </div>
        <p className="text-neutral-600">
          Central Administration ONLY — No district admin accounts. Sensitive PII is never stored in
          localStorage. Membership-number login uses server-side Cloud Function{' '}
          <code className="font-mono">loginWithMembershipNumber</code> against locked{' '}
          <code className="font-mono">/membershipIndex</code>.
        </p>
        <p className="text-neutral-600">{BACKEND_STATUS.storagePolicy}</p>
        <ul className="space-y-1.5 list-disc pl-5 text-neutral-700">
          {RECOMMENDED_SECURITY_PRINCIPLES.map((rule) => (
            <li key={rule}>{rule}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
