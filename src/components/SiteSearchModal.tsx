import { useState, useMemo, useEffect, useRef } from 'react';
import { Search, X, ArrowRight, FileText, Newspaper, Calendar, Images, Building, ExternalLink } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { usePortal } from '../context/PortalContext';

interface SiteSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigateRoute: (path: string, anchor?: string) => void;
}

export function SiteSearchModal({ isOpen, onClose, onNavigateRoute }: SiteSearchModalProps) {
  const { lang, t } = useLanguage();
  const { articles, announcements, events, publications } = usePortal();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setQuery('');
    }
  }, [isOpen]);

  // Close on ESC
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return { pages: [], news: [], documents: [], events: [] };

    // Static pages
    const pages = [
      { id: 'p-home', title: { si: 'මුල් පිටුව - ප්‍රධාන අවස්ථා', ta: 'முகப்பு', en: 'Home - Overview' }, route: '/', icon: Building },
      { id: 'p-about', title: { si: 'සංගමය පිළිබඳ සහ අරමුණු', ta: 'சங்கம் பற்றி', en: 'About SLPTSU & Objectives' }, route: '/about', icon: Building },
      { id: 'p-history', title: { si: 'සංගම් ඉතිහාසය සහ පුරෝගාමීන්', ta: 'வரலாறு', en: 'Union History & Pioneers' }, route: '/history', icon: Building },
      { id: 'p-leadership', title: { si: 'නිලධාරී මණ්ඩලය සහ විධායක කමිටුව', ta: 'தலைமைத்துவம்', en: 'Leadership & Executive Committee' }, route: '/leadership', icon: Building },
      { id: 'p-membership', title: { si: 'සාමාජිකත්වය සහ අයදුම්පත', ta: 'உறுப்பினர்', en: 'Membership & Application' }, route: '/membership', icon: Building },
      { id: 'p-welfare', title: { si: 'සුබසාධන ප්‍රතිලාභ සහ දිවිතුරා අරමුදල', ta: 'நலன்புரி', en: 'Welfare Benefits & Divitura Fund' }, route: '/welfare', icon: Building },
      { id: 'p-news', title: { si: 'නවතම පුවත් සහ නිවේදන', ta: 'செய்திகள்', en: 'News & Announcements' }, route: '/news', icon: Newspaper },
      { id: 'p-documents', title: { si: 'නිල ලේඛන සහ තැපැල් මතය සගරාව', ta: 'ஆவணங்கள்', en: 'Documents & E-Magazine' }, route: '/documents', icon: FileText },
      { id: 'p-events', title: { si: 'වැඩසටහන් සහ රැස්වීම්', ta: 'நிகழ்வுகள்', en: 'Events & Programs' }, route: '/events', icon: Calendar },
      { id: 'p-gallery', title: { si: 'ඡායාරූප ගැලරිය', ta: 'படத்தொகுப்பு', en: 'Photo Gallery' }, route: '/gallery', icon: Images },
      { id: 'p-contact', title: { si: 'සම්බන්ධතා සහ මූලස්ථානය', ta: 'தொடர்பு', en: 'Contact & Headquarters' }, route: '/contact', icon: Building },
    ].filter(p => {
      const siText = p.title.si.toLowerCase();
      const enText = p.title.en.toLowerCase();
      return siText.includes(q) || enText.includes(q);
    });

    // News & Announcements
    const allNews = [
      ...articles.map(a => ({ title: a.title, category: a.category, date: a.date, id: a.id })),
      ...announcements.map(an => ({ title: an.title, category: 'Announcement' as const, date: an.publishDate, id: an.id }))
    ].filter(item => item.title.toLowerCase().includes(q));

    // Documents
    const docs = publications.filter(p => p.title.toLowerCase().includes(q) || p.category.toLowerCase().includes(q));

    // Events
    const evs = events.filter(e => e.title.toLowerCase().includes(q) || e.venue.toLowerCase().includes(q));

    return { pages, news: allNews, documents: docs, events: evs };
  }, [query, articles, announcements, publications, events]);

  if (!isOpen) return null;

  const totalResults = searchResults.pages.length + searchResults.news.length + searchResults.documents.length + searchResults.events.length;

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 bg-black/70 flex items-start justify-center pt-16 sm:pt-24 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-md shadow-2xl max-w-2xl w-full max-h-[80vh] flex flex-col overflow-hidden border border-neutral-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Header Input */}
        <div className="p-4 sm:p-5 border-b border-neutral-200 flex items-center gap-3 bg-neutral-50">
          <Search className="w-5 h-5 text-neutral-400 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={lang === 'si' ? 'වෙබ් අඩවිය තුළ සෙවීම සඳහා යමක් ලියන්න...' : lang === 'ta' ? 'தளத்தில் தேட...' : 'Search website content, news, documents...'}
            className="w-full bg-transparent text-neutral-900 placeholder:text-neutral-400 text-base sm:text-lg font-medium outline-none"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="text-neutral-400 hover:text-neutral-700 p-1 rounded transition-colors"
              title="Clear search"
            >
              <X className="w-5 h-5" />
            </button>
          )}
          <button
            onClick={onClose}
            className="bg-neutral-200 hover:bg-[#800D1B] hover:text-white text-neutral-700 text-xs font-bold px-3 py-1.5 rounded transition-colors"
          >
            ESC
          </button>
        </div>

        {/* Results Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
          {!query.trim() ? (
            <div className="text-center py-12 text-neutral-400">
              <Search className="w-12 h-12 mx-auto mb-3 opacity-30" />
              <p className="text-sm font-medium">සොයන්න අවශ්‍ය වචනයක් ඉහතින් ඇතුළත් කරන්න</p>
              <p className="text-xs text-neutral-400 mt-1">Type keywords to instantly search pages, news, circulars, and events.</p>
            </div>
          ) : totalResults === 0 ? (
            <div className="text-center py-12 text-neutral-500">
              <p className="text-base font-semibold">ප්‍රතිඵල හමු නොවීය</p>
              <p className="text-xs text-neutral-400 mt-1">"{query}" සඳහා ගැලපෙන කිසිවක් සොයාගත නොහැකි විය. වෙනත් මූලපදයක් උත්සාහ කරන්න.</p>
            </div>
          ) : (
            <>
              {/* Pages */}
              {searchResults.pages.length > 0 && (
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#800D1B] mb-3">පිටු (Pages)</h4>
                  <div className="space-y-2">
                    {searchResults.pages.map((p) => {
                      const Icon = p.icon;
                      return (
                        <div
                          key={p.id}
                          onClick={() => {
                            onNavigateRoute(p.route);
                            onClose();
                          }}
                          className="flex items-center justify-between p-3 rounded hover:bg-[#800D1B]/5 border border-neutral-100 hover:border-[#800D1B]/30 cursor-pointer transition-all group"
                        >
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded bg-[#800D1B]/10 flex items-center justify-center text-[#800D1B] group-hover:bg-[#800D1B] group-hover:text-white transition-colors">
                              <Icon className="w-4 h-4" />
                            </div>
                            <span className="text-sm font-bold text-neutral-800 group-hover:text-[#800D1B]">
                              {lang === 'si' ? p.title.si : p.title.en}
                            </span>
                          </div>
                          <ArrowRight className="w-4 h-4 text-neutral-400 group-hover:text-[#800D1B] transform group-hover:translate-x-1 transition-all" />
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* News & Announcements */}
              {searchResults.news.length > 0 && (
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#800D1B] mb-3">පුවත් සහ නිවේදන (News & Announcements)</h4>
                  <div className="space-y-2">
                    {searchResults.news.map((item) => (
                      <div
                        key={item.id}
                        onClick={() => {
                          onNavigateRoute('/news');
                          onClose();
                        }}
                        className="flex items-center justify-between p-3 rounded hover:bg-[#800D1B]/5 border border-neutral-100 hover:border-[#800D1B]/30 cursor-pointer transition-all group"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="w-8 h-8 rounded bg-amber-500/10 flex items-center justify-center text-amber-700 shrink-0">
                            <Newspaper className="w-4 h-4" />
                          </div>
                          <div className="min-w-0">
                            <p className="text-sm font-bold text-neutral-800 group-hover:text-[#800D1B] truncate">
                              {item.title}
                            </p>
                            <span className="text-[11px] text-neutral-400">{item.date} · {item.category}</span>
                          </div>
                        </div>
                        <ArrowRight className="w-4 h-4 text-neutral-400 group-hover:text-[#800D1B] shrink-0" />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Documents */}
              {searchResults.documents.length > 0 && (
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#800D1B] mb-3">ලේඛන සහ ප්‍රකාශන (Documents)</h4>
                  <div className="space-y-2">
                    {searchResults.documents.map((doc) => (
                      <div
                        key={doc.id}
                        onClick={() => {
                          onNavigateRoute('/documents');
                          onClose();
                        }}
                        className="flex items-center justify-between p-3 rounded hover:bg-[#800D1B]/5 border border-neutral-100 hover:border-[#800D1B]/30 cursor-pointer transition-all group"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="w-8 h-8 rounded bg-blue-500/10 flex items-center justify-center text-blue-700 shrink-0">
                            <FileText className="w-4 h-4" />
                          </div>
                          <div className="min-w-0">
                            <p className="text-sm font-bold text-neutral-800 group-hover:text-[#800D1B] truncate">
                              {doc.title}
                            </p>
                            <span className="text-[11px] text-neutral-400">{doc.category} · {doc.fileSize}</span>
                          </div>
                        </div>
                        <ExternalLink className="w-4 h-4 text-neutral-400 group-hover:text-[#800D1B] shrink-0" />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Events */}
              {searchResults.events.length > 0 && (
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#800D1B] mb-3">වැඩසටහන් (Events)</h4>
                  <div className="space-y-2">
                    {searchResults.events.map((ev) => (
                      <div
                        key={ev.id}
                        onClick={() => {
                          onNavigateRoute('/events');
                          onClose();
                        }}
                        className="flex items-center justify-between p-3 rounded hover:bg-[#800D1B]/5 border border-neutral-100 hover:border-[#800D1B]/30 cursor-pointer transition-all group"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="w-8 h-8 rounded bg-emerald-500/10 flex items-center justify-center text-emerald-700 shrink-0">
                            <Calendar className="w-4 h-4" />
                          </div>
                          <div className="min-w-0">
                            <p className="text-sm font-bold text-neutral-800 group-hover:text-[#800D1B] truncate">
                              {ev.title}
                            </p>
                            <span className="text-[11px] text-neutral-400">{ev.date} · {ev.venue}</span>
                          </div>
                        </div>
                        <ArrowRight className="w-4 h-4 text-neutral-400 group-hover:text-[#800D1B] shrink-0" />
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-3 bg-neutral-50 border-t border-neutral-200 text-center text-xs text-neutral-500">
          ශ්‍රී ලංකා තැපැල් හා විදුලි සංදේශ සේවා සංගමය — ඉක්මන් සෙවුම (Quick Search)
        </div>
      </div>
    </div>
  );
}
