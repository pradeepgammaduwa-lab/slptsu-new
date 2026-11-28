import { useState, useEffect, useRef, useCallback } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { HERO_SLIDESHOW_IMAGES } from '../data/unionData';
import { useLanguage } from '../context/LanguageContext';
import { SectionErrorBoundary } from './ErrorBoundary';
import { SafeImage } from './SafeImage';
import { UnionLogo } from './UnionLogo';
import { prefersReducedMotion, supportsCssTransitions } from '../utils/browserCompat';

interface HeroSectionProps {
  onNavigateRoute?: (path: string) => void;
  onNavigate?: (sectionId: string) => void;
}

function StaticHeroFallback({ onNavigateRoute, onNavigate }: HeroSectionProps) {
  const { lang, t } = useLanguage();
  const firstSlide = HERO_SLIDESHOW_IMAGES[0];
  const altText = firstSlide
    ? lang === 'si'
      ? firstSlide.altSi
      : lang === 'ta'
        ? firstSlide.altTa
        : firstSlide.altEn
    : 'SLPTSU Official Banner';

  const goToPage = (path: string, fallbackSection: string) => {
    if (onNavigateRoute) {
      onNavigateRoute(path);
    } else if (onNavigate) {
      onNavigate(fallbackSection);
    }
  };

  return (
    <div className="relative min-h-[580px] lg:min-h-[660px] flex items-center overflow-hidden bg-[#1B080A]">
      {firstSlide && (
        <div className="absolute inset-0">
          <SafeImage
            src={firstSlide.src}
            alt={altText}
            className="w-full h-full object-cover"
            fallbackLabel="SLPTSU Official Hero Banner"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#1A0508]/94 via-[#800D1B]/72 to-[#1A0508]/30 z-10"
            aria-hidden="true"
          />
        </div>
      )}
      <div className="relative z-20 w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
        <div className="max-w-3xl">
          <div className="flex items-center gap-3.5 mb-5">
            <UnionLogo size="lg" variant="dark" className="h-14 w-14 sm:h-16 sm:w-16" />
            <div className="leading-snug">
              <p className="text-xs sm:text-sm font-extrabold tracking-wider text-white uppercase">
                {t.org.shortName}
              </p>
              <p className="text-xs sm:text-sm font-semibold text-white/90 mt-0.5">
                {t.org.fullName}
              </p>
            </div>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-[48px] font-extrabold leading-[1.22] tracking-tight text-white mb-6">
            “{t.hero.headline}”
          </h1>
          <p className="text-base sm:text-lg lg:text-[18.5px] text-white/90 leading-[1.75] max-w-2xl mb-10 font-normal">
            {t.hero.subheadline}
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="/membership"
              onClick={(e) => {
                e.preventDefault();
                goToPage('/membership', 'membership');
              }}
              className="inline-flex items-center gap-2.5 bg-[#B51224] hover:bg-[#960E1D] text-white text-sm sm:text-base font-semibold px-6 py-3.5 rounded-sm shadow-md whitespace-nowrap cursor-pointer"
            >
              <span>{t.hero.ctaJoin}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href="/about"
              onClick={(e) => {
                e.preventDefault();
                goToPage('/about', 'about');
              }}
              className="slptsu-glass-btn inline-flex items-center justify-center bg-white/10 hover:bg-white/20 text-white border border-white/45 text-sm sm:text-base font-semibold px-6 py-3.5 rounded-sm whitespace-nowrap cursor-pointer"
            >
              {t.hero.ctaAbout}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

function HeroSlideshowCore({ onNavigateRoute, onNavigate }: HeroSectionProps) {
  const { lang, t } = useLanguage();
  const slides = Array.isArray(HERO_SLIDESHOW_IMAGES) ? HERO_SLIDESHOW_IMAGES : [];
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [isHovered, setIsHovered] = useState<boolean>(false);
  const [timerKey, setTimerKey] = useState<number>(0);
  const [reducedMotion, setReducedMotion] = useState<boolean>(() => prefersReducedMotion());
  const hasCssTransitions = supportsCssTransitions();
  const touchStartX = useRef<number | null>(null);

  const goToPage = (path: string, fallbackSection: string) => {
    if (onNavigateRoute) {
      onNavigateRoute(path);
    } else if (onNavigate) {
      onNavigate(fallbackSection);
    }
  };

  const slideCount = slides.length;

  const handleNext = useCallback(() => {
    if (slideCount <= 1) return;
    setCurrentIndex((prev) => (prev + 1) % slideCount);
    setTimerKey((k) => k + 1);
  }, [slideCount]);

  const handlePrev = useCallback(() => {
    if (slideCount <= 1) return;
    setCurrentIndex((prev) => (prev - 1 + slideCount) % slideCount);
    setTimerKey((k) => k + 1);
  }, [slideCount]);

  const handleDotClick = (index: number) => {
    if (index < 0 || index >= slideCount) return;
    setCurrentIndex(index);
    setTimerKey((k) => k + 1);
  };

  /* Watch reduced-motion preference safely across older and modern browsers */
  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return;
    try {
      const mql = window.matchMedia('(prefers-reduced-motion: reduce)');
      const onChange = (e: MediaQueryListEvent) => setReducedMotion(Boolean(e.matches));
      if (typeof mql.addEventListener === 'function') {
        mql.addEventListener('change', onChange);
        return () => mql.removeEventListener('change', onChange);
      }
      if (typeof mql.addListener === 'function') {
        mql.addListener(onChange);
        return () => mql.removeListener(onChange);
      }
    } catch {
      // Ignore if matchMedia listeners are unavailable
    }
  }, []);

  /* 3-Second Autoplay Timer (resets on timerKey change, pauses on hover, respects reduced motion) */
  useEffect(() => {
    if (isHovered || reducedMotion || !hasCssTransitions || slideCount <= 1) return;
    if (typeof window === 'undefined' || typeof window.setInterval !== 'function') return;
    const interval = window.setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % slideCount);
    }, 3000);
    return () => window.clearInterval(interval);
  }, [timerKey, isHovered, reducedMotion, hasCssTransitions, slideCount]);

  /* Keyboard arrow navigation support (ignores inputs, supports legacy keyCode fallback) */
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName?.toUpperCase();
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || target?.isContentEditable) {
        return;
      }
      const key = e.key;
      const code = e.keyCode || e.which;
      if (key === 'ArrowLeft' || key === 'Left' || code === 37) {
        handlePrev();
      } else if (key === 'ArrowRight' || key === 'Right' || code === 39) {
        handleNext();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handlePrev, handleNext]);

  const handleTouchStart = (e: React.TouchEvent) => {
    if (!e.touches || e.touches.length === 0) return;
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null || !e.changedTouches || e.changedTouches.length === 0) {
      return;
    }
    const diff = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(diff) > 50) {
      if (diff > 0) {
        handlePrev();
      } else {
        handleNext();
      }
    }
  };

  if (slideCount === 0) {
    return <StaticHeroFallback onNavigateRoute={onNavigateRoute} onNavigate={onNavigate} />;
  }

  const safeIndex = currentIndex % slideCount;
  const activeSlide = slides[safeIndex] || slides[0];

  return (
    <div
      className="relative min-h-[580px] lg:min-h-[660px] flex items-center overflow-hidden select-none group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      role="region"
      aria-roledescription="carousel"
      aria-label="SLPTSU Official Photographic Slideshow Hero"
    >
      {/* Slideshow Background Images */}
      <div className="absolute inset-0">
        {slides.map((slide, index) => {
          const isActive = index === safeIndex;
          const altText =
            lang === 'si'
              ? slide.altSi
              : lang === 'ta'
                ? slide.altTa
                : slide.altEn;

          return (
            <div
              key={slide.id}
              className={`absolute inset-0 ${
                hasCssTransitions && !reducedMotion
                  ? 'transition-opacity duration-700 ease-in-out'
                  : ''
              } ${
                isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
              }`}
              aria-hidden={!isActive}
            >
              <SafeImage
                src={slide.src}
                alt={altText}
                className="w-full h-full object-cover"
                fallbackLabel={`SLPTSU Photographic Slide ${index + 1}`}
              />
            </div>
          );
        })}

        {/* Measured Contrast Scrim Gradients */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#1A0508]/94 via-[#800D1B]/72 to-[#1A0508]/30 z-20"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#1A0508]/85 via-transparent to-black/35 z-20"
          aria-hidden="true"
        />
      </div>

      {/* Previous & Next Navigation Buttons */}
      {slideCount > 1 && (
        <>
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous Slide"
            className="absolute left-2 sm:left-3 lg:left-6 top-1/2 -translate-y-1/2 z-30 w-10 h-10 sm:w-11 sm:h-11 flex items-center justify-center rounded-full bg-black/55 hover:bg-[#B51224] text-white transition-colors duration-150 shadow-lg cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
          >
            <ChevronLeft className="w-6 h-6" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next Slide"
            className="absolute right-2 sm:right-3 lg:right-6 top-1/2 -translate-y-1/2 z-30 w-10 h-10 sm:w-11 sm:h-11 flex items-center justify-center rounded-full bg-black/55 hover:bg-[#B51224] text-white transition-colors duration-150 shadow-lg cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
          >
            <ChevronRight className="w-6 h-6" aria-hidden="true" />
          </button>
        </>
      )}

      {/* Hero Foreground Content Overlaid on Slideshow */}
      <div className="relative z-30 w-full max-w-[1280px] mx-auto px-14 sm:px-16 lg:px-20 py-20 lg:py-28">
        <div className="max-w-3xl">
          <div className="flex items-center gap-3.5 mb-5">
            <UnionLogo size="lg" variant="dark" className="h-14 w-14 sm:h-16 sm:w-16" />
            <div className="leading-snug">
              <p className="text-xs sm:text-sm font-extrabold tracking-wider text-white uppercase">
                {t.org.shortName}
              </p>
              <p className="text-xs sm:text-sm font-semibold text-white/90 mt-0.5">
                {t.org.fullName}
              </p>
            </div>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-[48px] font-extrabold leading-[1.22] tracking-tight text-white mb-6">
            “{t.hero.headline}”
          </h1>

          <p className="text-base sm:text-lg lg:text-[18.5px] text-white/90 leading-[1.75] max-w-2xl mb-10 font-normal">
            {t.hero.subheadline}
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href="/membership"
              onClick={(e) => {
                e.preventDefault();
                goToPage('/membership', 'membership');
              }}
              className="inline-flex items-center gap-2.5 bg-[#B51224] hover:bg-[#960E1D] text-white text-sm sm:text-base font-semibold px-6 py-3.5 rounded-sm transition-colors duration-150 shadow-md whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white cursor-pointer"
            >
              <span>{t.hero.ctaJoin}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>

            <a
              href="/about"
              onClick={(e) => {
                e.preventDefault();
                goToPage('/about', 'about');
              }}
              className="slptsu-glass-btn inline-flex items-center justify-center bg-white/10 hover:bg-white/20 text-white border border-white/45 text-sm sm:text-base font-semibold px-6 py-3.5 rounded-sm transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white cursor-pointer"
            >
              {t.hero.ctaAbout}
            </a>
          </div>
        </div>
      </div>

      {/* Slide Indicator Dots & Caption Overlay at Bottom */}
      <div className="absolute bottom-4 left-0 right-0 z-30 flex flex-col items-center gap-1 px-4 pointer-events-none">
        <div className="slptsu-glass-pill flex items-center gap-2 bg-black/60 px-3 py-1.5 rounded-full border border-white/20 pointer-events-auto">
          {slides.map((slide, index) => {
            const isActive = index === safeIndex;
            return (
              <button
                key={slide.id}
                type="button"
                onClick={() => handleDotClick(index)}
                aria-label={`Go to slide ${index + 1}`}
                aria-current={isActive ? 'true' : 'false'}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                  isActive ? 'w-7 bg-[#B51224]' : 'w-2 bg-white/60 hover:bg-white'
                }`}
              />
            );
          })}
        </div>
        <span className="text-[10.5px] font-medium text-white/85 drop-shadow-md text-center">
          {safeIndex + 1} / {slideCount} —{' '}
          {lang === 'si'
            ? activeSlide.altSi
            : lang === 'ta'
              ? activeSlide.altTa
              : activeSlide.altEn}
        </span>
      </div>
    </div>
  );
}

export function HeroSection({ onNavigateRoute, onNavigate }: HeroSectionProps) {
  return (
    <section id="home" className="relative bg-[#1B080A] text-white overflow-hidden">
      {/* Full-Width Background Slideshow isolated with static fallback boundary */}
      <SectionErrorBoundary
        sectionName="HeroSlideshow"
        fallback={<StaticHeroFallback onNavigateRoute={onNavigateRoute} onNavigate={onNavigate} />}
      >
        <HeroSlideshowCore onNavigateRoute={onNavigateRoute} onNavigate={onNavigate} />
      </SectionErrorBoundary>

      {/* Institutional Operational Identity Ribbon (Below Hero Frame) */}
      <div className="bg-[#222222] border-t border-white/10">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 text-xs sm:text-[13px] text-white/85">
            <div className="flex flex-col">
              <span className="text-white/55 font-medium">Founded</span>
              <span className="font-semibold text-white mt-0.5 tabular-nums">
                1953 · Nisadon Hotel, Kandy
              </span>
            </div>
            <div className="flex flex-col lg:border-l lg:border-white/10 lg:pl-6">
              <span className="text-white/55 font-medium">Representation Scope</span>
              <span className="font-semibold text-white mt-0.5">
                Sub Postmasters to Deputy Postmasters General
              </span>
            </div>
            <div className="flex flex-col lg:border-l lg:border-white/10 lg:pl-6">
              <span className="text-white/55 font-medium">International Affiliation</span>
              <span className="font-semibold text-white mt-0.5">
                UNI Global Union Network
              </span>
            </div>
            <div className="flex flex-col lg:border-l lg:border-white/10 lg:pl-6">
              <span className="text-white/55 font-medium">Headquarters</span>
              <span className="font-semibold text-white mt-0.5">
                Colombo 01, Sri Lanka
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
