import { useEffect, useState } from 'react';
import { ErrorBoundary } from './components/ErrorBoundary';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { PortalProvider, usePortal } from './context/PortalContext';
import {
  getDefaultCommandForRoute,
  type EventsViewMode,
  type RibbonCommand,
} from './data/ribbonConfig';
import type { NewsCategory, PublicationCategory } from './types';
import {
  safeHistoryPush,
  safeHistoryReplace,
  safeScrollIntoView,
  safeScrollToTop,
} from './utils/browserCompat';
import { AdminBar } from './components/AdminBar';
import { Header } from './components/Header';
import { PageHeaderBanner } from './components/PageHeaderBanner';
import { HomePage } from './components/HomePage';
import { AboutObjectivesSection } from './components/AboutObjectivesSection';
import { HistorySection } from './components/HistorySection';
import { LeadershipSection } from './components/LeadershipSection';
import { BenefitsWelfareSection } from './components/BenefitsWelfareSection';
import { MembershipSection } from './components/MembershipSection';
import { NewsSection } from './components/NewsSection';
import { PublicationsSection } from './components/PublicationsSection';
import { EventsPage } from './components/EventsPage';
import { GalleryPage } from './components/GalleryPage';
import { ContactSection, SiteFooter } from './components/ContactFooterSection';
import { AdminLoginPage } from './components/admin/AdminLoginPage';
import { AdminDashboardLayout } from './components/admin/AdminDashboardLayout';
import { MemberLoginPage } from './components/member/MemberLoginPage';
import { MemberRegisterPage } from './components/member/MemberRegisterPage';
import { MemberDashboardLayout } from './components/member/MemberDashboardLayout';

const PUBLIC_ROUTES = new Set([
  '/',
  '/about',
  '/history',
  '/leadership',
  '/membership',
  '/welfare',
  '/news',
  '/documents',
  '/events',
  '/gallery',
  '/contact',
]);

const PORTAL_ROUTES = new Set([
  '/admin/login',
  '/admin/dashboard',
  '/member/login',
  '/member/register',
  '/member/dashboard',
]);

function normalizePath(pathname: string): string {
  const cleaned = pathname.replace(/\/+$/, '') || '/';
  if (cleaned === '/benefits') return '/welfare';
  if (cleaned === '/publications') return '/documents';
  if (PUBLIC_ROUTES.has(cleaned) || PORTAL_ROUTES.has(cleaned)) {
    return cleaned;
  }
  return '/';
}

function SlptsuRouterApp() {
  const { t } = useLanguage();
  const {
    leaders,
    articles,
    announcements,
    events,
    publications,
    contact,
    currentAdmin,
    currentMember,
    updateLeader,
    addArticle,
    updateArticle,
    deleteArticle,
    addPublication,
    deletePublication,
    updateContact,
    resetAllDemoData,
  } = usePortal();

  const [route, setRoute] = useState<string>(() => normalizePath(window.location.pathname));
  const [activeCommandId, setActiveCommandId] = useState<string>(() =>
    getDefaultCommandForRoute(normalizePath(window.location.pathname))
  );
  const [newsCategoryFilter, setNewsCategoryFilter] = useState<'All' | NewsCategory>('All');
  const [docCategoryFilter, setDocCategoryFilter] = useState<'All' | PublicationCategory>('All');
  const [eventsViewMode, setEventsViewMode] = useState<EventsViewMode>('upcoming');
  const [isPublicInlineAdmin, setIsPublicInlineAdmin] = useState<boolean>(false);

  const scrollToAnchor = (anchorId: string) => {
    window.setTimeout(() => {
      const target = document.getElementById(anchorId);
      if (target) {
        safeScrollIntoView(target);
      }
    }, 60);
  };

  const navigateRoute = (path: string, anchorId?: string, commandIdOverride?: string) => {
    const target = normalizePath(path);
    if (window.location.pathname !== target) {
      safeHistoryPush(target);
    }
    setRoute(target);
    setActiveCommandId(commandIdOverride ?? getDefaultCommandForRoute(target));

    if (anchorId) {
      scrollToAnchor(anchorId);
    } else {
      safeScrollToTop(false);
    }
  };

  const handleExecuteRibbonCommand = (cmd: RibbonCommand) => {
    if (cmd.newsCategory) {
      setNewsCategoryFilter(cmd.newsCategory);
    }
    if (cmd.docCategory) {
      setDocCategoryFilter(cmd.docCategory);
    }
    if (cmd.eventsView) {
      setEventsViewMode(cmd.eventsView);
    }
    navigateRoute(cmd.route, cmd.anchor, cmd.id);
  };

  /* Sync browser Back / Forward buttons */
  useEffect(() => {
    const onPopState = () => {
      const next = normalizePath(window.location.pathname);
      setRoute(next);
      setActiveCommandId(getDefaultCommandForRoute(next));
      safeScrollToTop(false);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  /* Canonicalize legacy route aliases in address bar on direct visit */
  useEffect(() => {
    const current = window.location.pathname.replace(/\/+$/, '') || '/';
    const normalized = normalizePath(current);
    if (current !== normalized) {
      safeHistoryReplace(normalized);
    }
  }, []);

  /* Update document title per page & selected language */
  useEffect(() => {
    const pageTitleMap: Record<string, string> = {
      '/': `${t.org.shortName} — ${t.org.fullName}`,
      '/about': `${t.nav.about} | ${t.org.shortName}`,
      '/history': `${t.nav.history} | ${t.org.shortName}`,
      '/leadership': `${t.nav.leadership} | ${t.org.shortName}`,
      '/membership': `${t.nav.membership} | ${t.org.shortName}`,
      '/welfare': `${t.nav.welfare} | ${t.org.shortName}`,
      '/news': `${t.nav.newsAnnouncements} | ${t.org.shortName}`,
      '/documents': `${t.nav.documents} | ${t.org.shortName}`,
      '/events': `${t.nav.events} | ${t.org.shortName}`,
      '/contact': `${t.nav.contact} | ${t.org.shortName}`,
      '/member/login': `${t.auth.memberLoginTitle} | ${t.org.shortName}`,
      '/member/register': `${t.nav.joinUnion} | ${t.org.shortName}`,
      '/member/dashboard': `${t.member.portalTitle} | ${t.org.shortName}`,
      '/admin/login': `${t.auth.adminLoginTitle} | ${t.org.shortName}`,
      '/admin/dashboard': `${t.admin.portalTitle} | ${t.org.shortName}`,
    };
    document.title = pageTitleMap[route] || `${t.org.shortName} — ${t.org.fullName}`;
  }, [route, t]);

  /* Protected route redirection guards (frontend UX guards — real enforcement belongs in Firebase Rules) */
  useEffect(() => {
    if (route === '/admin/dashboard' && !currentAdmin) {
      navigateRoute('/admin/login');
    } else if (route === '/member/dashboard' && !currentMember) {
      navigateRoute('/member/login');
    }
  }, [route, currentAdmin, currentMember]);

  /* Ensure inline edit mode turns off if admin logs out */
  const effectiveInlineAdmin = Boolean(currentAdmin && isPublicInlineAdmin);

  if (route === '/admin/login') {
    return <AdminLoginPage onNavigateRoute={(p) => navigateRoute(p)} />;
  }

  if (route === '/admin/dashboard') {
    if (!currentAdmin) return <AdminLoginPage onNavigateRoute={(p) => navigateRoute(p)} />;
    return <AdminDashboardLayout onNavigateRoute={(p) => navigateRoute(p)} />;
  }

  if (route === '/member/register') {
    return <MemberRegisterPage onNavigateRoute={(p) => navigateRoute(p)} />;
  }

  if (route === '/member/login') {
    return <MemberLoginPage onNavigateRoute={(p) => navigateRoute(p)} />;
  }

  if (route === '/member/dashboard') {
    if (!currentMember) return <MemberLoginPage onNavigateRoute={(p) => navigateRoute(p)} />;
    return <MemberDashboardLayout onNavigateRoute={(p) => navigateRoute(p)} />;
  }

  const renderPublicPage = () => {
    switch (route) {
      case '/about':
        return (
          <>
            <PageHeaderBanner
              title={t.nav.about}
              subtitle={t.pages.aboutSubtitle}
              onNavigateRoute={(p) => navigateRoute(p)}
            />
            <AboutObjectivesSection />
          </>
        );

      case '/history':
        return (
          <>
            <PageHeaderBanner
              title={t.nav.history}
              subtitle={t.pages.historySubtitle}
              onNavigateRoute={(p) => navigateRoute(p)}
            />
            <HistorySection />
          </>
        );

      case '/leadership':
        return (
          <>
            <PageHeaderBanner
              title={t.nav.leadership}
              subtitle={t.pages.leadershipSubtitle}
              onNavigateRoute={(p) => navigateRoute(p)}
            />
            <LeadershipSection
              leaders={leaders}
              isAdmin={effectiveInlineAdmin}
              onUpdateLeader={updateLeader}
            />
          </>
        );

      case '/membership':
        return (
          <>
            <PageHeaderBanner
              title={t.nav.membership}
              subtitle={t.pages.membershipSubtitle}
              onNavigateRoute={(p) => navigateRoute(p)}
            />
            <MembershipSection />
          </>
        );

      case '/welfare':
        return (
          <>
            <PageHeaderBanner
              title={t.nav.welfare}
              subtitle={t.pages.welfareSubtitle}
              onNavigateRoute={(p) => navigateRoute(p)}
            />
            <BenefitsWelfareSection />
          </>
        );

      case '/news':
        return (
          <>
            <PageHeaderBanner
              title={t.nav.newsAnnouncements}
              subtitle={t.pages.newsSubtitle}
              onNavigateRoute={(p) => navigateRoute(p)}
            />
            <NewsSection
              articles={articles}
              announcements={announcements}
              events={events}
              showEvents={false}
              initialCategory={newsCategoryFilter}
              onNavigateRoute={(p) => navigateRoute(p)}
              isAdmin={effectiveInlineAdmin}
              onAddArticle={addArticle}
              onUpdateArticle={updateArticle}
              onDeleteArticle={deleteArticle}
            />
          </>
        );

      case '/documents':
        return (
          <>
            <PageHeaderBanner
              title={t.nav.documents}
              subtitle={t.pages.documentsSubtitle}
              onNavigateRoute={(p) => navigateRoute(p)}
            />
            <PublicationsSection
              publications={publications}
              initialCategory={docCategoryFilter}
              isAdmin={effectiveInlineAdmin}
              onAddPublication={addPublication}
              onDeletePublication={deletePublication}
            />
          </>
        );

      case '/events':
        return (
          <>
            <PageHeaderBanner
              title={t.nav.events}
              subtitle={t.pages.eventsSubtitle}
              onNavigateRoute={(p) => navigateRoute(p)}
            />
            <EventsPage events={events} initialView={eventsViewMode} />
          </>
        );

      case '/gallery':
        return <GalleryPage />;

      case '/contact':
        return (
          <>
            <PageHeaderBanner
              title={t.nav.contact}
              subtitle={t.pages.contactSubtitle}
              onNavigateRoute={(p) => navigateRoute(p)}
            />
            <ContactSection
              contact={contact}
              isAdmin={effectiveInlineAdmin}
              onUpdateContact={updateContact}
            />
          </>
        );

      case '/':
      default:
        return (
          <HomePage
            articles={articles}
            announcements={announcements}
            events={events}
            onNavigateRoute={(p) => navigateRoute(p)}
          />
        );
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#222222]">
      {effectiveInlineAdmin && (
        <AdminBar
          onResetDemo={resetAllDemoData}
          onExitAdmin={() => setIsPublicInlineAdmin(false)}
        />
      )}

      <Header
        currentPath={route}
        onNavigateRoute={(p) => navigateRoute(p)}
      />

      <main className="flex-1">{renderPublicPage()}</main>

      <SiteFooter
        contact={contact}
        isAdmin={effectiveInlineAdmin}
        canInlineEdit={Boolean(currentAdmin)}
        onToggleAdmin={() => {
          setIsPublicInlineAdmin((prev) => !prev);
          safeScrollToTop(true);
        }}
        onNavigateRoute={(p) => navigateRoute(p)}
      />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <LanguageProvider>
        <PortalProvider>
          <SlptsuRouterApp />
        </PortalProvider>
      </LanguageProvider>
    </ErrorBoundary>
  );
}
