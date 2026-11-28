import { useState } from 'react';
import {
  LayoutDashboard,
  User,
  IdCard,
  Newspaper,
  Megaphone,
  FolderOpen,
  HeartHandshake,
  FilePlus2,
  CalendarDays,
  PhoneCall,
  KeyRound,
  LogOut,
  Menu,
  X,
  ExternalLink,
} from 'lucide-react';
import { usePortal } from '../../context/PortalContext';
import { useLanguage } from '../../context/LanguageContext';
import { LanguageSwitcher } from '../LanguageSwitcher';
import { UnionLogo } from '../UnionLogo';
import {
  MemberMembershipView,
  MemberOverviewView,
  MemberProfileView,
} from './MemberOverviewProfileViews';
import {
  MemberAnnouncementsView,
  MemberApplyAssistanceView,
  MemberChangePasswordView,
  MemberContactUnionView,
  MemberDocumentsView,
  MemberEventsView,
  MemberNewsView,
  MemberWelfareBenefitsView,
} from './MemberServicesViews';

export type MemberSectionId =
  | 'dashboard'
  | 'profile'
  | 'membership'
  | 'news'
  | 'announcements'
  | 'documents'
  | 'welfare'
  | 'apply'
  | 'events'
  | 'contact'
  | 'password';

interface MemberDashboardLayoutProps {
  onNavigateRoute: (path: string) => void;
}

export function MemberDashboardLayout({ onNavigateRoute }: MemberDashboardLayoutProps) {
  const { currentMember, isLiveMemberSession, logoutMember } = usePortal();
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState<MemberSectionId>('dashboard');
  const [mobileOpen, setMobileOpen] = useState(false);

  if (!currentMember) return null;

  const memberSidebarItems: { id: MemberSectionId; label: string; icon: typeof LayoutDashboard }[] = [
    { id: 'dashboard', label: t.member.sidebar.dashboard, icon: LayoutDashboard },
    { id: 'profile', label: t.member.sidebar.profile, icon: User },
    { id: 'membership', label: t.member.sidebar.card, icon: IdCard },
    { id: 'news', label: t.member.sidebar.news, icon: Newspaper },
    { id: 'announcements', label: t.member.sidebar.announcements, icon: Megaphone },
    { id: 'documents', label: t.member.sidebar.documents, icon: FolderOpen },
    { id: 'welfare', label: t.member.sidebar.welfare, icon: HeartHandshake },
    { id: 'apply', label: t.member.sidebar.assistance, icon: FilePlus2 },
    { id: 'events', label: t.member.sidebar.events, icon: CalendarDays },
    { id: 'contact', label: t.nav.contact, icon: PhoneCall },
    { id: 'password', label: t.member.sidebar.password, icon: KeyRound },
  ];

  const activeItem =
    memberSidebarItems.find((i) => i.id === activeTab) ?? memberSidebarItems[0];

  const handleLogout = () => {
    logoutMember();
    onNavigateRoute('/member/login');
  };

  const renderView = () => {
    switch (activeTab) {
      case 'dashboard':
        return <MemberOverviewView onSelectSection={setActiveTab} />;
      case 'profile':
        return <MemberProfileView />;
      case 'membership':
        return <MemberMembershipView />;
      case 'news':
        return <MemberNewsView />;
      case 'announcements':
        return <MemberAnnouncementsView />;
      case 'documents':
        return <MemberDocumentsView />;
      case 'welfare':
        return <MemberWelfareBenefitsView onApplyClick={() => setActiveTab('apply')} />;
      case 'apply':
        return <MemberApplyAssistanceView />;
      case 'events':
        return <MemberEventsView />;
      case 'contact':
        return <MemberContactUnionView />;
      case 'password':
        return <MemberChangePasswordView />;
    }
  };

  const sidebarContent = (
    <div className="flex flex-col h-full bg-[#222222] text-white w-[256px]">
      <div className="px-5 py-5 border-b border-white/10">
        <div className="flex items-center gap-3">
          <UnionLogo size="sm" variant="dark" />
          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center justify-center bg-[#B51224] text-white font-display font-extrabold tracking-wider text-xs px-2 py-0.5 rounded-sm">
                {t.org.shortName}
              </span>
              <span className="text-[10px] font-mono text-white/60">MEMBER</span>
            </div>
            <p className="text-[11px] font-semibold text-white/90 mt-1.5 leading-snug truncate">
              {t.member.portalTitle}
            </p>
          </div>
        </div>
      </div>

      <nav
        aria-label="Member Portal Navigation"
        className="flex-1 overflow-y-auto py-3 px-3 space-y-0.5"
      >
        {memberSidebarItems.map((item) => {
          const Icon = item.icon;
          const active = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setActiveTab(item.id);
                setMobileOpen(false);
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

      {/* Item 12: Logout */}
      <div className="p-3 border-t border-white/10 space-y-2">
        <div className="px-3 py-2 bg-white/[0.06] rounded-sm">
          <p className="text-xs font-bold text-white truncate">{currentMember.nameWithInitials}</p>
          <p className="font-mono text-[11px] text-[#F4A3AC]">{currentMember.membershipId}</p>
          <p className="text-[10px] text-white/60 font-mono mt-0.5">
            {isLiveMemberSession ? t.common.liveFirebaseTag : t.common.demoTag}
          </p>
        </div>
        <button
          type="button"
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3 py-2.5 text-xs font-semibold text-white/80 hover:bg-[#800D1B] hover:text-white rounded-sm transition-colors cursor-pointer"
        >
          <LogOut className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{t.member.sidebar.logout}</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F5F5F5] flex">
      <aside className="hidden lg:block shrink-0 sticky top-0 h-screen no-print">
        {sidebarContent}
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex no-print">
          <div className="relative z-10 h-full shadow-2xl">{sidebarContent}</div>
          <button
            type="button"
            aria-label="Close member sidebar"
            onClick={() => setMobileOpen(false)}
            className="flex-1 bg-black/55 cursor-pointer"
          />
        </div>
      )}

      <div className="flex-1 min-w-0 flex flex-col">
        <header className="sticky top-0 z-30 h-16 bg-white border-b border-neutral-200 px-4 sm:px-6 flex items-center justify-between gap-4 no-print">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileOpen((p) => !p)}
              aria-label="Toggle member sidebar"
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 border border-neutral-200 rounded-sm text-[#222222]"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
            <div className="min-w-0">
              <p className="text-[11px] text-neutral-500 truncate">
                {t.member.portalTitle} / {activeItem.label}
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
              onClick={() => onNavigateRoute('/admin/login')}
              className="hidden md:inline-flex items-center gap-1 text-xs font-semibold text-neutral-700 hover:text-[#B51224] px-3 py-1.5 border border-neutral-200 rounded-sm whitespace-nowrap cursor-pointer"
            >
              <span>{t.nav.adminPortal}</span>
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

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-[1360px] w-full mx-auto">
          {!isLiveMemberSession && (
            <div className="mb-5 px-4 py-2.5 bg-amber-50 border border-amber-200 rounded-sm text-xs text-amber-900 no-print">
              <strong>{t.auth.demoBannerTitle}:</strong> {t.auth.demoBannerDesc}
            </div>
          )}
          {renderView()}
        </main>
      </div>
    </div>
  );
}
