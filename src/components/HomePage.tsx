import { useState } from 'react';
import {
  ArrowRight,
  Calendar,
  FileText,
  Globe2,
  HeartHandshake,
  History,
  IdCard,
  LogIn,
  Megaphone,
  PhoneCall,
  ShieldCheck,
  Users,
  UserPlus,
  X,
  CheckCircle2,
  MapPin,
  Download,
} from 'lucide-react';
import type { AnnouncementItem, NewsArticle, UnionEvent } from '../types';
import { useLanguage } from '../context/LanguageContext';
import { getLocalizedText } from '../i18n/translations';
import { HeroSection } from './HeroSection';
import { SafeImage } from './SafeImage';
import { UnionLogo } from './UnionLogo';

interface HomePageProps {
  articles: NewsArticle[];
  announcements: AnnouncementItem[];
  events: UnionEvent[];
  onNavigateRoute: (path: string) => void;
}

export function HomePage({
  articles,
  announcements,
  events,
  onNavigateRoute,
}: HomePageProps) {
  const { lang, t } = useLanguage();
  const [readingArticle, setReadingArticle] = useState<NewsArticle | null>(null);
  const [showPdfViewer, setShowPdfViewer] = useState<boolean>(false);

  const handleDownloadPdf = async (e: React.MouseEvent) => {
    e.preventDefault();
    try {
      const response = await fetch('/assets/aistudio/slptsu_compressed_9f8ba2c2.pdf');
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'SLPTSU_62nd_Conference_Souvenir_62Pages.pdf';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.URL.revokeObjectURL(url);
    } catch {
      window.open('/assets/aistudio/slptsu_compressed_9f8ba2c2.pdf', '_blank');
    }
  };

  const isApproved = (status?: string) => !status || status === 'Approved';

  const latestArticles = articles
    .filter((a) => (a.status ?? 'published') === 'published' && isApproved(a.translationStatus))
    .slice(0, 3);

  const latestAnnouncements = announcements
    .filter((a) => a.published && a.audience !== 'members' && isApproved(a.translationStatus))
    .slice(0, 4);

  const upcomingEvents = events
    .filter((e) => e.published && isApproved(e.translationStatus))
    .slice(0, 3);

  const quickLinks = [
    {
      path: '/membership',
      title: t.nav.membership,
      desc: t.pages.membershipSubtitle,
      icon: UserPlus,
    },
    {
      path: '/welfare',
      title: t.nav.welfare,
      desc: t.pages.welfareSubtitle,
      icon: HeartHandshake,
    },
    {
      path: '/documents',
      title: t.nav.documents,
      desc: t.pages.documentsSubtitle,
      icon: FileText,
    },
    {
      path: '/events',
      title: t.nav.events,
      desc: t.pages.eventsSubtitle,
      icon: Calendar,
    },
    {
      path: '/leadership',
      title: t.nav.leadership,
      desc: t.pages.leadershipSubtitle,
      icon: Users,
    },
    {
      path: '/contact',
      title: t.nav.contact,
      desc: t.pages.contactSubtitle,
      icon: PhoneCall,
    },
  ];

  return (
    <div>
      {/* 1. HERO BANNER (Preserves Uploaded Group Photo & Official Logo) */}
      <HeroSection onNavigateRoute={onNavigateRoute} />

      {/* 2. CONCISE WELCOME SECTION */}
      <section id="welcome" className="py-16 lg:py-20 bg-white border-b border-neutral-200/80">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold tracking-wider text-[#B51224] mb-3">
                {t.homePage.welcomeEyebrow}
              </p>
              <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-extrabold text-[#222222] tracking-tight leading-[1.28] mb-5">
                {t.homePage.welcomeTitle}
              </h2>
              <p className="text-[15px] sm:text-base text-neutral-700 leading-[1.85] mb-7">
                {t.homePage.welcomeBody}
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="/about"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateRoute('/about');
                  }}
                  className="inline-flex items-center gap-2 bg-[#B51224] hover:bg-[#800D1B] text-white text-sm font-semibold px-5 py-2.5 rounded-sm transition-colors"
                >
                  <span>{t.homePage.exploreAbout}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href="/history"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateRoute('/history');
                  }}
                  className="inline-flex items-center gap-2 bg-white hover:bg-neutral-50 text-[#222222] border border-neutral-300 hover:border-[#B51224] hover:text-[#B51224] text-sm font-semibold px-5 py-2.5 rounded-sm transition-colors"
                >
                  <History className="w-4 h-4" aria-hidden="true" />
                  <span>{t.homePage.exploreHistory}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 gap-4">
              <div className="p-5 bg-[#F5F5F5] border border-neutral-200 rounded-sm flex items-start gap-4">
                <div className="w-10 h-10 bg-white border border-neutral-200 rounded-sm flex items-center justify-center shrink-0 text-[#B51224]">
                  <ShieldCheck className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-sm sm:text-[15px] font-bold text-[#222222]">
                    {t.homePage.welcomePillar1Title}
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-600 mt-1 leading-relaxed">
                    {t.homePage.welcomePillar1Desc}
                  </p>
                </div>
              </div>

              <div className="p-5 bg-[#F5F5F5] border border-neutral-200 rounded-sm flex items-start gap-4">
                <div className="w-10 h-10 bg-white border border-neutral-200 rounded-sm flex items-center justify-center shrink-0 text-[#B51224]">
                  <HeartHandshake className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-sm sm:text-[15px] font-bold text-[#222222]">
                    {t.homePage.welcomePillar2Title}
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-600 mt-1 leading-relaxed">
                    {t.homePage.welcomePillar2Desc}
                  </p>
                </div>
              </div>

              <div className="p-5 bg-[#F5F5F5] border border-neutral-200 rounded-sm flex items-start gap-4">
                <div className="w-10 h-10 bg-white border border-neutral-200 rounded-sm flex items-center justify-center shrink-0 text-[#B51224]">
                  <Globe2 className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-sm sm:text-[15px] font-bold text-[#222222]">
                    {t.homePage.welcomePillar3Title}
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-600 mt-1 leading-relaxed">
                    {t.homePage.welcomePillar3Desc}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. 62nd ANNUAL GENERAL CONFERENCE E-MAGAZINE SECTION */}
      <section id="emagazine" className="py-20 lg:py-24 bg-gradient-to-br from-[#800D1B] via-[#6B0B17] to-[#222222] text-white relative overflow-hidden">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left Column: Magazine Cover Preview */}
            <div className="lg:col-span-5 flex justify-center">
              <div
                onClick={() => setShowPdfViewer(true)}
                className="group relative bg-white/10 p-3 rounded-sm border border-white/20 shadow-2xl cursor-pointer transform transition-transform duration-300 hover:scale-[1.02]"
                title="සඟරාව කියවන්න / Read E-Magazine"
              >
                <div className="absolute top-5 right-5 z-20 bg-[#B51224] text-white text-xs font-extrabold px-3 py-1 rounded-sm shadow-md uppercase tracking-wider">
                  2026 නොවැම්බර් 30
                </div>
                <div className="aspect-[3/4] w-full max-w-[320px] bg-neutral-900 rounded-sm overflow-hidden border border-white/10 mx-auto">
                  <SafeImage
                    src="/assets/aistudio/Gemini_Generated_Image_yf4k7syf4k7syf4k_329e1d64.jpg"
                    alt="62 වන මහා සම්මේලනය – සමරු සංග්‍රහය"
                    className="w-full h-full object-cover group-hover:opacity-95 transition-opacity"
                    fallbackLabel="62 වන මහා සම්මේලනය – සමරු සංග්‍රහය"
                  />
                </div>
                <div className="absolute inset-x-3 bottom-3 bg-black/80 backdrop-blur-xs py-2.5 px-4 rounded-xs text-center text-xs font-semibold text-white opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                  <FileText className="w-4 h-4 text-[#F4A3AC]" />
                  <span>සඟරාව කියවන්න (පිටු 62) / Read E-Magazine</span>
                </div>
              </div>
            </div>

            {/* Right Column: Title, Description & Action Buttons */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 bg-white/15 px-3 py-1 rounded-sm text-xs font-semibold uppercase tracking-widest text-[#F4A3AC] mb-4">
                <span>ඩිජිටල් සමරු සංග්‍රහය · Digital Souvenir E-Magazine</span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-white tracking-tight leading-[1.2] mb-3">
                62 වන මහා සම්මේලනය – සමරු සංග්‍රහය
              </h2>
              <p className="text-lg font-semibold text-white/90 mb-5">
                ශ්‍රී ලංකා තැපැල් හා විදුලි සංදේශ සේවා සංගමය
              </p>
              <p className="text-base sm:text-lg text-white/80 leading-[1.8] mb-8">
                සංගමයේ ඉතිහාසය, සංවිධානික කටයුතු, සාමාජික අයිතිවාසිකම්, සුබසාධන කටයුතු සහ අනාගත දැක්ම ඇතුළත් ඩිජිටල් සමරු සංග්‍රහය. (පිටු 62 කින් යුත් සම්පූර්ණ සංස්කරණය)
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => setShowPdfViewer(true)}
                  className="inline-flex items-center gap-2.5 bg-white hover:bg-neutral-100 text-[#800D1B] text-sm sm:text-base font-bold px-7 py-4 rounded-sm shadow-lg transition-colors cursor-pointer"
                >
                  <FileText className="w-5 h-5 text-[#B51224]" />
                  <span>සඟරාව කියවන්න</span>
                </button>

                <a
                  href="/assets/aistudio/slptsu_compressed_9f8ba2c2.pdf"
                  download="SLPTSU_62nd_Conference_Souvenir_62Pages.pdf"
                  onClick={handleDownloadPdf}
                  className="inline-flex items-center gap-2.5 bg-white/10 hover:bg-white/20 text-white border border-white/40 text-sm sm:text-base font-semibold px-7 py-4 rounded-sm transition-colors cursor-pointer"
                >
                  <Download className="w-5 h-5" />
                  <span>PDF බාගත කරන්න</span>
                </a>
              </div>

              <div className="mt-8 pt-6 border-t border-white/15 flex flex-wrap items-center gap-6 text-xs text-white/70 font-medium">
                <span>නිකුත් කළ දිනය: 2026 නොවැම්බර් 30</span>
                <span aria-hidden="true">·</span>
                <span>පිටු ගණන: 62</span>
                <span aria-hidden="true">·</span>
                <span>නිල ලේඛනය</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. LATEST NEWS, IMPORTANT ANNOUNCEMENTS & UPCOMING EVENTS */}
      <section id="home-news" className="py-16 lg:py-20 bg-[#F5F5F5] border-b border-neutral-200/80">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#B51224] mb-2">
                {t.homePage.latestNewsEyebrow}
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#222222] tracking-tight">
                {t.homePage.latestNewsHeading}
              </h2>
            </div>

            <a
              href="/news"
              onClick={(e) => {
                e.preventDefault();
                onNavigateRoute('/news');
              }}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#B51224] hover:text-[#800D1B] whitespace-nowrap"
            >
              <span>{t.homePage.viewAllNews}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left: Latest News Articles */}
            <div className="lg:col-span-7 space-y-5">
              {latestArticles.length === 0 ? (
                <div className="bg-white border border-neutral-200 rounded-sm p-8 text-center text-sm text-neutral-600">
                  {t.sections.noContent}
                </div>
              ) : (
                latestArticles.map((article) => {
                  const locTitle = getLocalizedText(lang, {
                    si: article.titleSi,
                    ta: article.titleTa,
                    en: article.title,
                  });
                  const locExcerpt = getLocalizedText(lang, {
                    si: article.excerptSi || article.contentSi,
                    ta: article.excerptTa || article.contentTa,
                    en: article.excerpt,
                  });
                  return (
                    <article
                      key={article.id}
                      className="bg-white border border-neutral-200 rounded-sm overflow-hidden grid grid-cols-1 sm:grid-cols-12 hover:border-[#B51224]/50 transition-colors"
                    >
                      <div className="sm:col-span-4 aspect-[16/10] sm:aspect-auto bg-neutral-100 border-b sm:border-b-0 sm:border-r border-neutral-200">
                        <SafeImage
                          src={article.imageUrl}
                          alt={locTitle.text}
                          className="w-full h-full object-cover"
                          fallbackLabel={article.category}
                        />
                      </div>
                      <div className="sm:col-span-8 p-5 flex flex-col justify-between">
                        <div>
                          <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-500 mb-2">
                            <span className="font-semibold text-[#B51224]">{article.category}</span>
                            <span aria-hidden="true">·</span>
                            <span className="font-mono tabular-nums">{article.date}</span>
                            {article.isDemo && (
                              <>
                                <span aria-hidden="true">·</span>
                                <span>{t.common.demoTag}</span>
                              </>
                            )}
                          </div>
                          <h3 className="text-base font-bold text-[#222222] leading-snug mb-2">
                            {locTitle.text}
                          </h3>
                          <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed line-clamp-2">
                            {locExcerpt.text}
                          </p>
                        </div>

                        <div className="pt-3 mt-3 border-t border-neutral-100">
                          <button
                            type="button"
                            onClick={() => setReadingArticle(article)}
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#B51224] hover:text-[#800D1B] cursor-pointer"
                          >
                            <span>{t.sections.readMore}</span>
                            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })
              )}
            </div>

            {/* Right: Important Announcements & Upcoming Events */}
            <div className="lg:col-span-5 space-y-6">
              {/* Important Official Announcements */}
              <div id="home-announcements" className="bg-white border border-neutral-200 rounded-sm overflow-hidden">
                <div className="px-5 py-4 bg-[#222222] text-white flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Megaphone className="w-4 h-4 text-[#F4A3AC]" aria-hidden="true" />
                    <h3 className="text-sm font-bold">{t.homePage.importantAnnouncementsHeading}</h3>
                  </div>
                  <a
                    href="/news"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigateRoute('/news');
                    }}
                    className="text-xs text-white/80 hover:text-white underline"
                  >
                    {t.common.view}
                  </a>
                </div>
                <div className="divide-y divide-neutral-200">
                  {latestAnnouncements.length === 0 ? (
                    <p className="p-5 text-xs text-neutral-500">{t.sections.noContent}</p>
                  ) : (
                    latestAnnouncements.map((ann) => {
                      const annTitle = getLocalizedText(lang, {
                        si: ann.titleSi,
                        ta: ann.titleTa,
                        en: ann.title,
                      });
                      const annDesc = getLocalizedText(lang, {
                        si: ann.descriptionSi,
                        ta: ann.descriptionTa,
                        en: ann.description,
                      });
                      return (
                        <div key={ann.id} className="p-4">
                          <div className="flex flex-wrap items-center gap-2 text-[11px] text-neutral-500 mb-1">
                            <span className="font-semibold text-[#B51224]">{ann.priority}</span>
                            <span aria-hidden="true">·</span>
                            <span className="font-mono tabular-nums">{ann.publishDate}</span>
                          </div>
                          <h4 className="text-sm font-bold text-[#222222] leading-snug">
                            {annTitle.text}
                          </h4>
                          <p className="text-xs text-neutral-600 mt-1 line-clamp-2 leading-relaxed">
                            {annDesc.text}
                          </p>
                        </div>
                      );
                    })
                  )}
                </div>
              </div>

              {/* Upcoming Events Compact Preview */}
              <div id="home-events" className="bg-white border border-neutral-200 rounded-sm overflow-hidden">
                <div className="px-5 py-3.5 border-b border-neutral-200 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-[#B51224]" aria-hidden="true" />
                    <h3 className="text-sm font-bold text-[#222222]">
                      {t.homePage.upcomingEventsHeading}
                    </h3>
                  </div>
                  <a
                    href="/events"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigateRoute('/events');
                    }}
                    className="text-xs font-semibold text-[#B51224] hover:text-[#800D1B]"
                  >
                    {t.homePage.viewAllEvents}
                  </a>
                </div>
                <div className="divide-y divide-neutral-200">
                  {upcomingEvents.length === 0 ? (
                    <p className="p-5 text-xs text-neutral-500">{t.eventsPage.noEvents}</p>
                  ) : (
                    upcomingEvents.map((evt) => {
                      const evtTitle = getLocalizedText(lang, {
                        si: evt.titleSi,
                        ta: evt.titleTa,
                        en: evt.title,
                      });
                      return (
                        <a
                          key={evt.id}
                          href="/events"
                          onClick={(e) => {
                            e.preventDefault();
                            onNavigateRoute('/events');
                          }}
                          className="block p-4 hover:bg-neutral-50 transition-colors"
                        >
                          <div className="flex flex-wrap items-center gap-2 text-[11px] text-neutral-500 mb-1">
                            <span className="font-semibold text-[#B51224]">{evt.eventType}</span>
                            <span aria-hidden="true">·</span>
                            <span className="font-mono tabular-nums">{evt.date}</span>
                          </div>
                          <p className="text-sm font-bold text-[#222222] leading-snug">
                            {evtTitle.text}
                          </p>
                          <p className="text-xs text-neutral-500 mt-1 inline-flex items-center gap-1">
                            <MapPin className="w-3 h-3 shrink-0" aria-hidden="true" />
                            <span>{evt.venue}</span>
                          </p>
                        </a>
                      );
                    })
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. QUICK LINKS & MEMBER PORTAL ACCESS */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            {/* Quick Links Directory */}
            <div className="lg:col-span-7 flex flex-col justify-between">
              <div className="mb-6">
                <p className="text-xs font-semibold tracking-wider text-[#B51224] mb-2">
                  {t.homePage.quickLinksEyebrow}
                </p>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#222222] tracking-tight">
                  {t.homePage.quickLinksHeading}
                </h2>
                <p className="text-sm text-neutral-600 mt-2 leading-relaxed">
                  {t.homePage.quickLinksSubtitle}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {quickLinks.map((item) => {
                  const Icon = item.icon;
                  return (
                    <a
                      key={item.path}
                      href={item.path}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigateRoute(item.path);
                      }}
                      className="group p-4 bg-[#F5F5F5] hover:bg-white border border-neutral-200 hover:border-[#B51224] rounded-sm transition-colors flex items-start gap-3.5"
                    >
                      <div className="w-9 h-9 bg-white group-hover:bg-[#B51224] text-[#B51224] group-hover:text-white border border-neutral-200 group-hover:border-[#B51224] rounded-sm flex items-center justify-center shrink-0 transition-colors">
                        <Icon className="w-4 h-4" aria-hidden="true" />
                      </div>
                      <div className="min-w-0">
                        <h3 className="text-sm font-bold text-[#222222] group-hover:text-[#B51224] transition-colors">
                          {item.title}
                        </h3>
                        <p className="text-xs text-neutral-600 mt-1 line-clamp-2 leading-relaxed">
                          {item.desc}
                        </p>
                      </div>
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Member Login Access Panel */}
            <div className="lg:col-span-5 bg-gradient-to-br from-[#800D1B] via-[#6B0B17] to-[#222222] text-white rounded-sm p-7 sm:p-8 flex flex-col justify-between border border-[#800D1B]">
              <div>
                <div className="flex items-center gap-3 mb-5">
                  <UnionLogo size="md" variant="dark" />
                  <div>
                    <p className="text-xs font-semibold text-[#F4A3AC]">
                      {t.homePage.memberAccessEyebrow}
                    </p>
                    <h2 className="text-xl sm:text-2xl font-extrabold text-white leading-snug">
                      {t.homePage.memberAccessHeading}
                    </h2>
                  </div>
                </div>

                <p className="text-sm text-white/85 leading-relaxed mb-5">
                  {t.homePage.memberAccessDesc}
                </p>

                <ul className="space-y-2.5 text-xs sm:text-sm text-white/90 mb-7">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#F4A3AC] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{t.homePage.memberAccessBullet1}</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#F4A3AC] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{t.homePage.memberAccessBullet2}</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#F4A3AC] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{t.homePage.memberAccessBullet3}</span>
                  </li>
                </ul>
              </div>

              <div className="space-y-3 pt-4 border-t border-white/15">
                <a
                  href="/member/login"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateRoute('/member/login');
                  }}
                  className="w-full inline-flex items-center justify-center gap-2 bg-white hover:bg-neutral-100 text-[#B51224] text-sm font-bold px-5 py-3 rounded-sm transition-colors"
                >
                  <LogIn className="w-4 h-4" aria-hidden="true" />
                  <span>{t.homePage.memberAccessCta}</span>
                </a>

                <div className="flex items-center justify-between gap-2 text-xs text-white/80 pt-1">
                  <span className="inline-flex items-center gap-1.5">
                    <IdCard className="w-3.5 h-3.5 text-white/70" aria-hidden="true" />
                    {t.homePage.notMemberYet}
                  </span>
                  <a
                    href="/membership"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigateRoute('/membership');
                    }}
                    className="font-semibold text-white underline hover:text-[#F4A3AC]"
                  >
                    {t.homePage.applyMembershipLink}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Article Reader Modal for Quick Homepage Reading */}
      {readingArticle &&
        (() => {
          const readTitle = getLocalizedText(lang, {
            si: readingArticle.titleSi,
            ta: readingArticle.titleTa,
            en: readingArticle.title,
          });
          const readContent = getLocalizedText(lang, {
            si: readingArticle.contentSi,
            ta: readingArticle.contentTa,
            en: readingArticle.content,
          });
          return (
            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby="home-article-modal-title"
              className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4"
            >
              <div className="bg-white rounded-sm max-w-2xl w-full max-h-[88vh] flex flex-col border border-neutral-200 shadow-2xl overflow-hidden">
                <div className="flex items-center justify-between px-6 py-4 border-b border-neutral-200 bg-[#F5F5F5]">
                  <div className="flex items-center gap-2 text-xs text-neutral-600">
                    <span className="font-semibold text-[#B51224]">{readingArticle.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{readingArticle.date}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setReadingArticle(null)}
                    aria-label={t.common.close}
                    className="p-1.5 text-neutral-500 hover:text-[#222222] cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="overflow-y-auto">
                  <div className="aspect-[16/9] bg-neutral-100 border-b border-neutral-200">
                    <SafeImage
                      src={readingArticle.imageUrl}
                      alt={readTitle.text}
                      className="w-full h-full object-cover"
                      fallbackLabel={readingArticle.category}
                    />
                  </div>
                  <div className="p-6 sm:p-8">
                    <h3
                      id="home-article-modal-title"
                      className="text-xl sm:text-2xl font-extrabold text-[#222222] leading-snug mb-4"
                    >
                      {readTitle.text}
                    </h3>
                    <div className="text-sm sm:text-[15px] text-neutral-700 leading-[1.85] whitespace-pre-line">
                      {readContent.text}
                    </div>
                  </div>
                </div>

                <div className="px-6 py-4 border-t border-neutral-200 bg-neutral-50 flex items-center justify-between gap-3">
                  <a
                    href="/news"
                    onClick={(e) => {
                      e.preventDefault();
                      setReadingArticle(null);
                      onNavigateRoute('/news');
                    }}
                    className="text-xs font-semibold text-[#B51224] hover:underline"
                  >
                    {t.homePage.viewAllNews}
                  </a>
                  <button
                    type="button"
                    onClick={() => setReadingArticle(null)}
                    className="bg-[#222222] hover:bg-[#B51224] text-white text-xs font-semibold px-4 py-2 rounded-sm transition-colors cursor-pointer"
                  >
                    {t.common.close}
                  </button>
                </div>
              </div>
            </div>
          );
        })()}

      {/* PDF Viewer Modal */}
      {showPdfViewer && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="pdf-viewer-title"
          className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-2 sm:p-6"
        >
          <div className="bg-white rounded-sm max-w-5xl w-full h-[92vh] flex flex-col border border-neutral-200 shadow-2xl overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 bg-[#800D1B] text-white">
              <div>
                <h3 id="pdf-viewer-title" className="text-base sm:text-lg font-bold">
                  62 වන මහා සම්මේලනය – සමරු සංග්‍රහය (පිටු 62)
                </h3>
                <p className="text-xs text-white/80">
                  ශ්‍රී ලංකා තැපැල් හා විදුලි සංදේශ සේවා සංගමය · 2026 නොවැම්බර් 30
                </p>
              </div>
              <div className="flex items-center gap-3">
                <a
                  href="/assets/aistudio/slptsu_compressed_9f8ba2c2.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white/15 hover:bg-white/25 text-white text-xs font-semibold px-3 py-2 rounded-sm transition-colors"
                >
                  New Tab
                </a>
                <a
                  href="/assets/aistudio/slptsu_compressed_9f8ba2c2.pdf"
                  download="SLPTSU_62nd_Conference_Souvenir_62Pages.pdf"
                  onClick={handleDownloadPdf}
                  className="bg-white text-[#800D1B] hover:bg-neutral-100 text-xs font-semibold px-3 py-2 rounded-sm transition-colors cursor-pointer"
                >
                  Download PDF
                </a>
                <button
                  type="button"
                  onClick={() => setShowPdfViewer(false)}
                  aria-label="Close PDF Viewer"
                  className="p-1.5 text-white/80 hover:text-white cursor-pointer"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
            </div>

            <div className="flex-1 bg-neutral-900 overflow-hidden relative">
              <iframe
                src="/assets/aistudio/slptsu_compressed_9f8ba2c2.pdf#toolbar=1&view=FitH"
                className="w-full h-full border-0"
                title="SLPTSU 62nd Annual General Conference Souvenir PDF"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
