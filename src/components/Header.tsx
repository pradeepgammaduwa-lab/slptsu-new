import { useEffect, useState } from 'react';
import { LogIn, Search } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import {
  RIBBON_TABS,
  getTabForRoute,
  pickLocalized,
  type RibbonTabId,
} from '../data/ribbonConfig';
import { LanguageSwitcher } from './LanguageSwitcher';
import { UnionLogo } from './UnionLogo';
import { SiteSearchModal } from './SiteSearchModal';
import { safeGetScrollY, supportsPassiveEvents } from '../utils/browserCompat';

interface HeaderProps {
  currentPath: string;
  onNavigateRoute: (path: string) => void;
}

export function Header({ currentPath, onNavigateRoute }: HeaderProps) {
  const { lang, t } = useLanguage();
  const [selectedTabId, setSelectedTabId] = useState<RibbonTabId>(() =>
    getTabForRoute(currentPath)
  );
  const [scrolled, setScrolled] = useState<boolean>(false);
  const [isSearchOpen, setIsSearchOpen] = useState<boolean>(false);

  /* Keep selected Ribbon tab synchronized when navigating via URL, footer, or homepage links */
  useEffect(() => {
    setSelectedTabId(getTabForRoute(currentPath));
  }, [currentPath]);

  useEffect(() => {
    const handleScroll = () => setScrolled(safeGetScrollY() > 8);
    const options: AddEventListenerOptions | boolean = supportsPassiveEvents()
      ? { passive: true }
      : false;
    window.addEventListener('scroll', handleScroll, options);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`slptsu-sticky-header z-50 no-print transition-shadow duration-200 ${
        scrolled ? 'shadow-md' : 'shadow-xs'
      }`}
    >
      {/* BAND 1: TOP INSTITUTIONAL TITLE HEADER (Microsoft Word-Inspired Accent Header Bar) */}
      <div className="bg-gradient-to-r from-[#800D1B] via-[#9D1020] to-[#800D1B] text-white">
        <div className="max-w-[1440px] mx-auto px-3 sm:px-5 lg:px-8">
          <div className="flex items-center justify-between gap-2.5 sm:gap-4 py-2.5 sm:py-3">
            {/* Official SLPTSU Emblem & Full Organization Name */}
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                setSelectedTabId('home');
                onNavigateRoute('/');
              }}
              className="flex items-center gap-2.5 sm:gap-3 min-w-0 group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              aria-label="SLPTSU — Sri Lanka Postal and Telecommunication Service Union Home"
            >
              <UnionLogo
                size="sm"
                variant="dark"
                className="h-10 w-10 sm:h-11 sm:w-11 lg:h-12 lg:w-12"
              />
              <div className="flex flex-col leading-tight min-w-0">
                <span className="font-display font-extrabold tracking-wider text-xs sm:text-sm text-white/95 leading-none">
                  {t.org.shortName}
                </span>
                <span className="text-[12.5px] sm:text-[15px] lg:text-base font-bold text-white tracking-tight truncate mt-0.5">
                  {t.org.fullName}
                </span>
                <span className="hidden md:block text-[11px] font-medium text-white/80 truncate mt-0.5">
                  Sri Lanka Postal and Telecommunication Service Union
                </span>
              </div>
            </a>

            {/* Right Controls: Search, Language Selector + Member Login Buttons */}
            <div className="flex items-center gap-2 sm:gap-3 shrink-0">
              {/* Search Button */}
              <button
                type="button"
                onClick={() => setIsSearchOpen(true)}
                title={lang === 'si' ? 'වෙබ් අඩවිය තුළ සෙවීම' : 'Search Website'}
                className="inline-flex items-center justify-center gap-1.5 bg-white/10 hover:bg-white/20 text-white text-xs sm:text-[13px] font-bold px-3 sm:px-3.5 min-h-[38px] sm:min-h-[40px] rounded-sm transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white cursor-pointer"
              >
                <Search className="w-4 h-4 text-white" aria-hidden="true" />
                <span className="hidden sm:inline">{lang === 'si' ? 'සොයන්න' : lang === 'ta' ? 'தேடு' : 'Search'}</span>
              </button>

              <LanguageSwitcher variant="dark" />

              {/* Member Login Button */}
              <a
                href="/member/login"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateRoute('/member/login');
                }}
                title={t.auth.memberLoginSubtitle}
                className="inline-flex items-center justify-center gap-1.5 bg-white hover:bg-neutral-100 active:bg-neutral-200 text-[#B51224] text-xs sm:text-[13px] font-bold px-3 sm:px-3.5 min-h-[38px] sm:min-h-[40px] rounded-sm shadow-xs transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <LogIn className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" aria-hidden="true" />
                <span>{t.nav.memberLogin}</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* BAND 2: RIBBON TAB BAR — SIMPLE DIRECT NAVIGATION (One click opens page immediately) */}
      <div className="bg-[#730B17] text-white border-t border-white/10 shadow-sm">
        <div className="max-w-[1440px] mx-auto px-2 sm:px-5 lg:px-8">
          <nav
            role="navigation"
            aria-label="SLPTSU Direct Ribbon Navigation"
            className="ribbon-nav-scroll flex items-end gap-0.5 overflow-x-auto no-scrollbar touch-pan-x pt-1.5"
          >
            {RIBBON_TABS.map((tab) => {
              const isSelected = tab.id === selectedTabId || getTabForRoute(currentPath) === tab.id;
              const label = pickLocalized(lang, tab.label);
              const tooltip = pickLocalized(lang, tab.tooltip);

              return (
                <a
                  key={tab.id}
                  href={tab.defaultRoute}
                  id={`ribbon-tab-${tab.id}`}
                  aria-current={isSelected ? 'page' : undefined}
                  title={tooltip}
                  onClick={(e) => {
                    e.preventDefault();
                    setSelectedTabId(tab.id);
                    onNavigateRoute(tab.defaultRoute);
                  }}
                  className={`ribbon-nav-tab relative px-3 sm:px-4 py-2 sm:py-2.5 min-h-[42px] text-[12.5px] sm:text-[13.5px] rounded-t-sm whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-white ${
                    isSelected
                      ? 'bg-[#F5F5F5] text-[#B51224] font-bold shadow-2xs'
                      : 'text-white/90 hover:bg-white/12 hover:text-white font-medium'
                  }`}
                >
                  <span>{label}</span>
                  {isSelected && (
                    <span
                      aria-hidden="true"
                      className="absolute top-0 left-0 right-0 h-[3px] bg-[#B51224] rounded-t-sm"
                    />
                  )}
                </a>
              );
            })}
          </nav>
        </div>
      </div>

      <SiteSearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onNavigateRoute={onNavigateRoute}
      />
    </header>
  );
}
