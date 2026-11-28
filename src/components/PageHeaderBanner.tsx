import { ChevronRight, Home } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface PageHeaderBannerProps {
  title: string;
  subtitle: string;
  onNavigateRoute: (path: string) => void;
}

export function PageHeaderBanner({
  title,
  subtitle,
  onNavigateRoute,
}: PageHeaderBannerProps) {
  const { t } = useLanguage();

  return (
    <section className="bg-gradient-to-r from-[#800D1B] via-[#6B0B17] to-[#222222] text-white border-b border-white/10">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-white/75 mb-3">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigateRoute('/');
            }}
            className="inline-flex items-center gap-1 hover:text-white transition-colors"
          >
            <Home className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t.nav.home}</span>
          </a>
          <ChevronRight className="w-3.5 h-3.5 text-white/45" aria-hidden="true" />
          <span className="text-white font-semibold" aria-current="page">
            {title}
          </span>
        </nav>

        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white leading-tight max-w-3xl">
          {title}
        </h1>
        <p className="text-sm sm:text-[15px] text-white/85 leading-relaxed mt-2.5 max-w-2xl">
          {subtitle}
        </p>
      </div>
    </section>
  );
}
