import { useState } from 'react';
import {
  LayoutDashboard,
  Users,
  FileCheck2,
  Newspaper,
  Megaphone,
  CalendarDays,
  FolderOpen,
  HeartHandshake,
  Banknote,
  FileBarChart2,
  ShieldCheck,
  Settings,
  LogOut,
  Menu,
  X,
  ExternalLink,
  UserCheck,
} from 'lucide-react';
import { usePortal } from '../../context/PortalContext';
import { useLanguage } from '../../context/LanguageContext';
import { getRoleLabel } from '../../utils/security';
import { LanguageSwitcher } from '../LanguageSwitcher';
import { UnionLogo } from '../UnionLogo';
import { AdminOverviewView } from './AdminOverviewView';
import { AdminMembersView } from './AdminMembersView';
import { AdminApplicationsView } from './AdminApplicationsView';
import { AdminMemberAccountRequestsView } from './AdminMemberAccountRequestsView';
import {
  AdminAnnouncementsView,
  AdminDocumentsView,
  AdminEventsView,
  AdminNewsView,
} from './AdminContentViews';
import { AdminFinancialAssistanceView, AdminWelfareView } from './AdminWelfareViews';
import { AdminReportsView, AdminSettingsView, AdminUsersView } from './AdminSystemViews';

export type AdminSectionId =
  | 'dashboard'
  | 'members'
  | 'applications'
  | 'accountRequests'
  | 'news'
  | 'announcements'
  | 'events'
  | 'documents'
  | 'welfare'
  | 'financial'
  | 'reports'
  | 'users'
  | 'settings';

interface AdminDashboardLayoutProps {
  onNavigateRoute: (path: string) => void;
}

export function AdminDashboardLayout({ onNavigateRoute }: AdminDashboardLayoutProps) {
  const { currentAdmin, isLiveAdminSession, logoutAdmin } = usePortal();
  const { t, lang } = useLanguage();
  const [activeTab, setActiveTab] = useState<AdminSectionId>('dashboard');
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  if (!currentAdmin) return null;

  const sidebarItems: { id: AdminSectionId; label: string; icon: typeof LayoutDashboard }[] = [
    { id: 'dashboard', label: t.admin.sidebar.overview, icon: LayoutDashboard },
    { id: 'members', label: t.admin.sidebar.members, icon: Users },
    { id: 'applications', label: t.admin.sidebar.applications, icon: FileCheck2 },
    {
      id: 'accountRequests',
      label:
        lang === 'si'
          ? 'ගිණුම් ඉල්ලුම්පත්'
          : lang === 'ta'
            ? 'கணக்கு கோரிக்கைகள்'
            : 'Account Requests',
      icon: UserCheck,
    },
    { id: 'news', label: t.admin.sidebar.news, icon: Newspaper },
    { id: 'announcements', label: t.admin.sidebar.announcements, icon: Megaphone },
    { id: 'events', label: t.admin.sidebar.events, icon: CalendarDays },
    { id: 'documents', label: t.admin.sidebar.documents, icon: FolderOpen },
    { id: 'welfare', label: t.admin.sidebar.welfare, icon: HeartHandshake },
    { id: 'financial', label: t.admin.sidebar.financial, icon: Banknote },
    { id: 'reports', label: t.admin.sidebar.reports, icon: FileBarChart2 },
    { id: 'users', label: t.admin.sidebar.users, icon: ShieldCheck },
    { id: 'settings', label: t.admin.sidebar.settings, icon: Settings },
  ];

  const activeItem = sidebarItems.find((i) => i.id === activeTab) ?? sidebarItems[0];

  const handleLogout = () => {
    logoutAdmin();
    onNavigateRoute('/admin/login');
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <AdminOverviewView onSelectSection={setActiveTab} />;
      case 'members':
        return <AdminMembersView />;
      case 'applications':
        return <AdminApplicationsView />;
      case 'accountRequests':
        return <AdminMemberAccountRequestsView />;
      case 'news':
        return <AdminNewsView />;
      case 'announcements':
        return <AdminAnnouncementsView />;
      case 'events':
        return <AdminEventsView />;
      case 'documents':
        return <AdminDocumentsView />;
      case 'welfare':
        return <AdminWelfareView />;
      case 'financial':
        return <AdminFinancialAssistanceView onOpenWelfareQueue={() => setActiveTab('welfare')} />;
      case 'reports':
        return <AdminReportsView />;
      case 'users':
        return <AdminUsersView />;
      case 'settings':
        return <AdminSettingsView />;
    }
  };

  const sidebarContent = (
    <div className="flex flex-col h-full bg-[#222222] text-white w-[264px]">
      {/* Brand Header */}
      <div className="px-5 py-5 border-b border-white/10">
        <div className="flex items-center gap-3">
          <UnionLogo size="sm" variant="dark" />
          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center justify-center bg-[#B51224] text-white font-display font-extrabold tracking-wider text-xs px-2 py-0.5 rounded-sm">
                {t.org.shortName}
              </span>
              <span className="text-[10px] font-mono text-white/70 uppercase truncate">
                {t.admin.centralOfficeLabel}
              </span>
            </div>
            <p className="text-[11px] font-semibold text-white/90 mt-1.5 leading-snug line-clamp-2">
              {t.org.fullName}
            </p>
          </div>
        </div>
      </div>

      {/* 12 Primary Sidebar Navigation Items */}
      <nav
        aria-label="Admin Dashboard Navigation"
        className="flex-1 overflow-y-auto py-3 px-3 space-y-0.5"
      >
        {sidebarItems.map((item) => {
          const Icon = item.icon;
          const active = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setActiveTab(item.id);
                setMobileSidebarOpen(false);
              }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 text-xs font-semibold rounded-sm transition-colors text-left cursor-pointer ${
                active
                  ? 'bg-[#B51224] text-white'
                  : 'text-white/75 hover:bg-white/10 hover:text-white'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span className="truncate">{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Item 13: Logout + Account Info */}
      <div className="p-3 border-t border-white/10 space-y-2">
        <div className="px-3 py-2 bg-white/[0.06] rounded-sm">
          <p className="text-xs font-bold text-white truncate">{currentAdmin.name}</p>
          <p className="text-[11px] text-[#F4A3AC] font-medium">
            {getRoleLabel(currentAdmin.role)}
          </p>
          <p className="text-[10px] text-white/60 font-mono mt-0.5">
            {isLiveAdminSession ? t.common.liveFirebaseTag : t.common.demoTag}
          </p>
        </div>
        <button
          type="button"
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3 py-2.5 text-xs font-semibold text-white/80 hover:bg-[#800D1B] hover:text-white rounded-sm transition-colors cursor-pointer"
        >
          <LogOut className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{t.admin.sidebar.logout}</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F5F5F5] flex">
      {/* Desktop Left Sidebar */}
      <aside className="hidden lg:block shrink-0 sticky top-0 h-screen">
        {sidebarContent}
      </aside>

      {/* Mobile Sidebar Overlay */}
      {mobileSidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="relative z-10 h-full shadow-2xl">{sidebarContent}</div>
          <button
            type="button"
            aria-label="Close sidebar"
            onClick={() => setMobileSidebarOpen(false)}
            className="flex-1 bg-black/55 cursor-pointer"
          />
        </div>
      )}

      {/* Main Workspace */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Context Header */}
        <header className="sticky top-0 z-30 h-16 bg-white border-b border-neutral-200 px-4 sm:px-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileSidebarOpen((p) => !p)}
              aria-label="Toggle admin sidebar"
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 border border-neutral-200 rounded-sm text-[#222222]"
            >
              {mobileSidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
            <div className="min-w-0">
              <p className="text-[11px] text-neutral-500 truncate">
                {t.admin.portalTitle} / {activeItem.label}
              </p>
              <h1 className="text-sm sm:text-base font-bold text-[#222222] truncate">
                {activeItem.label}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <LanguageSwitcher />
            <button
              type="button"
              onClick={() => onNavigateRoute('/member/login')}
              className="hidden md:inline-flex items-center gap-1 text-xs font-semibold text-neutral-700 hover:text-[#B51224] px-3 py-1.5 border border-neutral-200 rounded-sm whitespace-nowrap cursor-pointer"
            >
              <span>{t.nav.memberPortal}</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigateRoute('/')}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-white bg-[#222222] hover:bg-[#B51224] px-3 py-1.5 rounded-sm transition-colors whitespace-nowrap cursor-pointer"
            >
              <span className="hidden sm:inline">{t.nav.returnPublic}</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </header>

        {/* Main Viewport Content */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-[1440px] w-full mx-auto">
          {!isLiveAdminSession && (
            <div className="mb-5 px-4 py-2.5 bg-amber-50 border border-amber-200 rounded-sm text-xs text-amber-900">
              <strong>{t.auth.demoBannerTitle}:</strong> {t.auth.demoBannerDesc}
            </div>
          )}
          {renderContent()}
        </main>
      </div>
    </div>
  );
}
