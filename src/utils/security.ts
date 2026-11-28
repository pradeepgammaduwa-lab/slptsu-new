import type { AdminRole, MemberRecord } from '../types';

export type AdminPermission =
  | 'view_dashboard'
  | 'manage_members'
  | 'export_members'
  | 'manage_applications'
  | 'manage_news'
  | 'manage_announcements'
  | 'manage_events'
  | 'manage_documents'
  | 'manage_welfare'
  | 'manage_financial_assistance'
  | 'view_reports'
  | 'manage_users'
  | 'manage_settings';

const ROLE_PERMISSIONS: Record<AdminRole, AdminPermission[]> = {
  SUPER_ADMIN: [
    'view_dashboard',
    'manage_members',
    'export_members',
    'manage_applications',
    'manage_news',
    'manage_announcements',
    'manage_events',
    'manage_documents',
    'manage_welfare',
    'manage_financial_assistance',
    'view_reports',
    'manage_users',
    'manage_settings',
  ],
  ADMIN: [
    'view_dashboard',
    'manage_members',
    'export_members',
    'manage_applications',
    'manage_news',
    'manage_announcements',
    'manage_events',
    'view_reports',
  ],
  WELFARE_OFFICER: [
    'view_dashboard',
    'manage_welfare',
    'manage_financial_assistance',
    'view_reports',
  ],
  EDITOR: [
    'view_dashboard',
    'manage_news',
    'manage_announcements',
    'manage_events',
    'manage_documents',
  ],
  VIEWER: ['view_dashboard', 'view_reports'],
};

export function hasPermission(role: AdminRole | undefined, permission: AdminPermission): boolean {
  if (!role) return false;
  return ROLE_PERMISSIONS[role].includes(permission);
}

export function getRoleLabel(role: AdminRole): string {
  switch (role) {
    case 'SUPER_ADMIN':
      return 'Super Admin';
    case 'ADMIN':
      return 'Admin';
    case 'WELFARE_OFFICER':
      return 'Welfare Officer';
    case 'EDITOR':
      return 'Editor';
    case 'VIEWER':
      return 'Viewer (Read-Only)';
  }
}

export function maskNic(nic: string): string {
  if (!nic || nic.length < 5) return '••••••';
  return `${nic.slice(0, 4)}••••${nic.slice(-2)}`;
}

export function isSafeHttpUrl(url: string): boolean {
  if (!url.trim()) return true;
  try {
    const parsed = new URL(url.trim());
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export interface FileValidationResult {
  valid: boolean;
  error?: string;
}

export function validateUploadFile(
  file: File,
  kind: 'pdf' | 'image' | 'supporting',
): FileValidationResult {
  const maxBytes = kind === 'image' ? 2 * 1024 * 1024 : 5 * 1024 * 1024;
  if (file.size > maxBytes) {
    return {
      valid: false,
      error: `File exceeds maximum allowed size (${kind === 'image' ? '2 MB' : '5 MB'}).`,
    };
  }

  const lower = file.name.toLowerCase();
  if (kind === 'pdf') {
    if (file.type !== 'application/pdf' && !lower.endsWith('.pdf')) {
      return { valid: false, error: 'Only PDF documents (.pdf) are permitted.' };
    }
  } else if (kind === 'image') {
    const allowed = ['image/jpeg', 'image/png', 'image/webp'];
    if (!allowed.includes(file.type)) {
      return { valid: false, error: 'Only JPG, PNG, or WebP images are permitted.' };
    }
  } else {
    const allowed = ['application/pdf', 'image/jpeg', 'image/png', 'image/webp'];
    if (!allowed.includes(file.type) && !lower.endsWith('.pdf')) {
      return { valid: false, error: 'Upload a PDF, JPG, PNG, or WebP supporting document.' };
    }
  }

  return { valid: true };
}

function escapeCsvCell(value: string): string {
  const str = String(value ?? '');
  // Neutralize CSV formula injection (Excel/Sheets)
  const neutralized = /^[=+\-@\t\r]/.test(str) ? `'${str}` : str;
  return `"${neutralized.replace(/"/g, '""')}"`;
}

export function exportMembersToCsv(members: MemberRecord[], includeFullNic: boolean): void {
  const headers = [
    'Membership ID',
    'Full Name',
    'Name with Initials',
    includeFullNic ? 'NIC Number' : 'NIC (Masked)',
    'Employee Number',
    'Designation',
    'Service Grade',
    'Workplace',
    'District',
    'Date of Birth',
    'Date of Appointment',
    'Date of Joining Union',
    'Telephone',
    'Email',
    'Membership Status',
  ];

  const rows = members.map((m) => [
    m.membershipId,
    m.fullName,
    m.nameWithInitials,
    includeFullNic ? m.nicNumber : maskNic(m.nicNumber),
    m.employeeNumber,
    m.designation,
    m.serviceGrade,
    m.workplace,
    m.district,
    m.dateOfBirth,
    m.dateOfAppointment,
    m.dateOfJoiningUnion,
    m.telephone,
    m.email,
    m.membershipStatus,
  ]);

  const csvContent = [
    headers.map(escapeCsvCell).join(','),
    ...rows.map((r) => r.map(escapeCsvCell).join(',')),
  ].join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `SLPTSU-Authorized-Member-Report-${new Date().toISOString().slice(0, 10)}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
