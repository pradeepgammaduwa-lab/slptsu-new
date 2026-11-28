import { useEffect, useState } from 'react';
import { Calendar, MapPin, X, ArrowRight, Images, CalendarClock, CalendarCheck } from 'lucide-react';
import type { UnionEvent, UnionEventType } from '../types';
import type { EventsViewMode } from '../data/ribbonConfig';
import { UNION_IMAGES } from '../data/unionData';
import { useLanguage } from '../context/LanguageContext';
import { getLocalizedText } from '../i18n/translations';
import { SafeImage } from './SafeImage';

interface EventsPageProps {
  events: UnionEvent[];
  initialView?: EventsViewMode;
}

const EVENT_TYPES: Array<'All' | UnionEventType> = [
  'All',
  'General Meeting',
  'Annual Meeting',
  'Training Programme',
  'Workshop',
  'Union Election',
  'Welfare Event',
];

function formatDateBadge(dateStr: string): { year: string; month: string; day: string } {
  const parts = dateStr.split('-');
  if (parts.length !== 3) {
    return { year: dateStr, month: 'DATE', day: '--' };
  }
  const monthNames = [
    'JAN',
    'FEB',
    'MAR',
    'APR',
    'MAY',
    'JUN',
    'JUL',
    'AUG',
    'SEP',
    'OCT',
    'NOV',
    'DEC',
  ];
  const mIdx = Math.max(0, Math.min(11, parseInt(parts[1], 10) - 1));
  return {
    year: parts[0],
    month: monthNames[mIdx] || parts[1],
    day: parts[2],
  };
}

export function EventsPage({ events, initialView = 'upcoming' }: EventsPageProps) {
  const { lang, t } = useLanguage();
  const [viewMode, setViewMode] = useState<EventsViewMode>(initialView);
  const [selectedType, setSelectedType] = useState<'All' | UnionEventType>('All');
  const [activeEvent, setActiveEvent] = useState<UnionEvent | null>(null);

  useEffect(() => {
    setViewMode(initialView);
  }, [initialView]);

  const isApproved = (status?: string) => !status || status === 'Approved';
  const publishedEvents = events.filter((e) => e.published && isApproved(e.translationStatus));

  const todayIso = new Date().toISOString().slice(0, 10);
  const upcomingList = publishedEvents.filter((e) => e.date >= todayIso);
  const pastList = publishedEvents.filter((e) => e.date < todayIso);

  /* If all demo events fall on one side of today's clock, still display gracefully */
  const scopedEvents =
    viewMode === 'upcoming'
      ? upcomingList.length > 0
        ? upcomingList
        : publishedEvents
      : viewMode === 'past'
        ? pastList.length > 0
          ? pastList
          : publishedEvents
        : publishedEvents;

  const filteredEvents =
    selectedType === 'All'
      ? scopedEvents
      : scopedEvents.filter((e) => e.eventType === selectedType);

  const viewTabs: Array<{ id: EventsViewMode; label: string; icon: typeof CalendarClock }> = [
    {
      id: 'upcoming',
      label:
        lang === 'si'
          ? 'ඉදිරි වැඩසටහන්'
          : lang === 'ta'
            ? 'வரவிருக்கும் நிகழ்வுகள்'
            : 'Upcoming Events',
      icon: CalendarClock,
    },
    {
      id: 'past',
      label:
        lang === 'si'
          ? 'පසුගිය වැඩසටහන්'
          : lang === 'ta'
            ? 'கடந்த நிகழ்வுகள்'
            : 'Past Events',
      icon: CalendarCheck,
    },
    {
      id: 'gallery',
      label:
        lang === 'si'
          ? 'ඡායාරූප ගැලරිය'
          : lang === 'ta'
            ? 'நிகழ்வு தொகுப்பு'
            : 'Event Gallery',
      icon: Images,
    },
  ];

  const galleryItems = [
    {
      id: 'gal-hero',
      imageUrl: UNION_IMAGES.hero,
      title:
        lang === 'si'
          ? 'SLPTSU නිලධාරීන්ගේ එකමුතුව සහ සංගම් හමුව'
          : lang === 'ta'
            ? 'SLPTSU அதிகாரிகள் மற்றும் உறுப்பினர்கள் சந்திப்பு'
            : 'SLPTSU Officers & Members Assembly',
      subtitle:
        lang === 'si'
          ? 'SLPTSU සංගම් මූලස්ථානය'
          : lang === 'ta'
            ? 'SLPTSU சங்க தலைமையகம்'
            : 'SLPTSU Union Headquarters',
      date: '2026',
    },
    ...publishedEvents.map((evt) => {
      const locTitle = getLocalizedText(lang, {
        si: evt.titleSi,
        ta: evt.titleTa,
        en: evt.title,
      });
      return {
        id: `gal-${evt.id}`,
        imageUrl: evt.imageUrl || UNION_IMAGES.meeting,
        title: locTitle.text,
        subtitle: evt.venue,
        date: evt.date,
      };
    }),
  ];

  return (
    <section id="events" className="py-16 lg:py-20 bg-[#F5F5F5]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#B51224] mb-2">
              {t.eventsPage.eyebrow}
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#222222] tracking-tight mb-3">
              {t.eventsPage.heading}
            </h2>
            <p className="text-[15px] text-neutral-600 leading-relaxed">{t.eventsPage.subtitle}</p>
          </div>

          {/* Upcoming / Past / Gallery Segmented View Switcher */}
          <div
            role="tablist"
            aria-label="Events View Mode"
            className="inline-flex items-center gap-1 p-1 bg-white border border-neutral-200 rounded-sm self-start lg:self-auto"
          >
            {viewTabs.map((vt) => {
              const Icon = vt.icon;
              const active = viewMode === vt.id;
              return (
                <button
                  key={vt.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setViewMode(vt.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-sm transition-colors whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-[#B51224] text-white'
                      : 'text-neutral-700 hover:bg-neutral-100 hover:text-[#222222]'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{vt.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Event Gallery View */}
        {viewMode === 'gallery' ? (
          <div id="events-gallery" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {galleryItems.map((item) => (
              <figure
                key={item.id}
                className="bg-white border border-neutral-200 rounded-sm overflow-hidden hover:border-[#B51224]/50 transition-colors"
              >
                <div className="aspect-[16/10] bg-neutral-100 overflow-hidden border-b border-neutral-200">
                  <SafeImage
                    src={item.imageUrl}
                    alt={item.title}
                    className="w-full h-full object-cover"
                    fallbackLabel={item.title}
                  />
                </div>
                <figcaption className="p-4">
                  <div className="flex items-center gap-2 text-[11px] text-neutral-500 mb-1">
                    <span className="font-mono tabular-nums text-[#B51224] font-semibold">
                      {item.date}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="truncate">{item.subtitle}</span>
                  </div>
                  <p className="text-sm font-bold text-[#222222] leading-snug">{item.title}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        ) : (
          <>
            {/* Interactive Event Type Filter Bar */}
            <div
              role="tablist"
              aria-label="Filter events by type"
              className="flex items-center gap-1.5 overflow-x-auto pb-3 mb-8 border-b border-neutral-200"
            >
              {EVENT_TYPES.map((type) => {
                const active = selectedType === type;
                return (
                  <button
                    key={type}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedType(type)}
                    className={`px-3.5 py-2 text-xs font-semibold rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-[#B51224] text-white'
                        : 'bg-white text-neutral-700 border border-neutral-200 hover:border-[#B51224]/50 hover:text-[#B51224]'
                    }`}
                  >
                    {type === 'All' ? t.eventsPage.allTypes : type}
                  </button>
                );
              })}
            </div>

            {/* Events List */}
            {filteredEvents.length === 0 ? (
              <div className="bg-white border border-neutral-200 rounded-sm p-12 text-center">
                <p className="text-base font-semibold text-[#222222]">{t.eventsPage.noEvents}</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredEvents.map((evt) => {
                  const badge = formatDateBadge(evt.date);
                  const evtTitle = getLocalizedText(lang, {
                    si: evt.titleSi,
                    ta: evt.titleTa,
                    en: evt.title,
                  });
                  const evtDesc = getLocalizedText(lang, {
                    si: evt.descriptionSi,
                    ta: evt.descriptionTa,
                    en: evt.description,
                  });

                  return (
                    <article
                      key={evt.id}
                      className="bg-white border border-neutral-200 rounded-sm overflow-hidden flex flex-col justify-between hover:border-[#B51224]/50 transition-colors"
                    >
                      <div>
                        {evt.imageUrl && (
                          <div className="aspect-[16/9] bg-neutral-100 border-b border-neutral-200 overflow-hidden">
                            <SafeImage
                              src={evt.imageUrl}
                              alt={evtTitle.text}
                              className="w-full h-full object-cover"
                              fallbackLabel={evt.eventType}
                            />
                          </div>
                        )}

                        <div className="p-6 flex items-start gap-4">
                          {/* Calendar Date Tile */}
                          <div className="w-16 shrink-0 border border-neutral-200 rounded-sm overflow-hidden text-center bg-white">
                            <div className="bg-[#B51224] text-white text-[10px] font-bold tracking-wider py-1">
                              {badge.month}
                            </div>
                            <div className="py-1.5">
                              <span className="block text-xl font-extrabold text-[#222222] leading-none font-mono tabular-nums">
                                {badge.day}
                              </span>
                              <span className="block text-[10px] text-neutral-500 mt-0.5 font-mono tabular-nums">
                                {badge.year}
                              </span>
                            </div>
                          </div>

                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-500 mb-1.5">
                              <span className="font-semibold text-[#B51224]">{evt.eventType}</span>
                              {evt.isDemo && (
                                <>
                                  <span aria-hidden="true">·</span>
                                  <span>{t.common.demoTag}</span>
                                </>
                              )}
                            </div>

                            <h3 className="text-lg font-bold text-[#222222] leading-snug mb-2">
                              {evtTitle.text}
                            </h3>

                            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-neutral-600 mb-3">
                              <span className="inline-flex items-center gap-1">
                                <MapPin className="w-3.5 h-3.5 text-[#800D1B]" aria-hidden="true" />
                                <span>{evt.venue}</span>
                              </span>
                            </div>

                            <p className="text-sm text-neutral-600 leading-relaxed line-clamp-3">
                              {evtDesc.text}
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="px-6 py-4 border-t border-neutral-100 flex items-center justify-between">
                        <span className="text-xs font-mono tabular-nums text-neutral-500">
                          {evt.date}
                        </span>
                        <button
                          type="button"
                          onClick={() => setActiveEvent(evt)}
                          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#B51224] hover:text-[#800D1B] cursor-pointer"
                        >
                          <span>{t.eventsPage.viewDetails}</span>
                          <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </>
        )}
      </div>

      {/* Event Details Modal */}
      {activeEvent &&
        (() => {
          const modalTitle = getLocalizedText(lang, {
            si: activeEvent.titleSi,
            ta: activeEvent.titleTa,
            en: activeEvent.title,
          });
          const modalDesc = getLocalizedText(lang, {
            si: activeEvent.descriptionSi,
            ta: activeEvent.descriptionTa,
            en: activeEvent.description,
          });
          return (
            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby="event-detail-modal-title"
              className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4"
            >
              <div className="bg-white rounded-sm max-w-xl w-full max-h-[88vh] flex flex-col border border-neutral-200 shadow-2xl overflow-hidden">
                <div className="flex items-center justify-between px-6 py-4 border-b border-neutral-200 bg-[#F5F5F5]">
                  <span className="text-xs font-semibold text-[#B51224]">
                    {activeEvent.eventType}
                  </span>
                  <button
                    type="button"
                    onClick={() => setActiveEvent(null)}
                    aria-label={t.common.close}
                    className="p-1.5 text-neutral-500 hover:text-[#222222] cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="overflow-y-auto">
                  {activeEvent.imageUrl && (
                    <div className="aspect-[16/9] bg-neutral-100 border-b border-neutral-200">
                      <SafeImage
                        src={activeEvent.imageUrl}
                        alt={modalTitle.text}
                        className="w-full h-full object-cover"
                        fallbackLabel={activeEvent.eventType}
                      />
                    </div>
                  )}

                  <div className="p-6 sm:p-7 space-y-5">
                    <h3
                      id="event-detail-modal-title"
                      className="text-xl font-extrabold text-[#222222] leading-snug"
                    >
                      {modalTitle.text}
                    </h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-4 bg-[#F5F5F5] border border-neutral-200 rounded-sm text-xs">
                      <div>
                        <span className="text-neutral-500 block mb-0.5">
                          {t.eventsPage.dateLabel}
                        </span>
                        <span className="font-semibold text-[#222222] inline-flex items-center gap-1 font-mono tabular-nums">
                          <Calendar className="w-3.5 h-3.5 text-[#B51224]" aria-hidden="true" />
                          {activeEvent.date}
                        </span>
                      </div>
                      <div>
                        <span className="text-neutral-500 block mb-0.5">
                          {t.eventsPage.venueLabel}
                        </span>
                        <span className="font-semibold text-[#222222] inline-flex items-center gap-1">
                          <MapPin
                            className="w-3.5 h-3.5 text-[#B51224] shrink-0"
                            aria-hidden="true"
                          />
                          {activeEvent.venue}
                        </span>
                      </div>
                    </div>

                    {modalDesc.isFallback && (
                      <p className="text-xs text-neutral-600 bg-[#F5F5F5] border border-neutral-200 px-3 py-2 rounded-sm">
                        {t.sections.fallbackNotice}
                      </p>
                    )}

                    <div className="text-sm text-neutral-700 leading-[1.85] whitespace-pre-line">
                      {modalDesc.text}
                    </div>
                  </div>
                </div>

                <div className="px-6 py-4 border-t border-neutral-200 bg-neutral-50 flex justify-end">
                  <button
                    type="button"
                    onClick={() => setActiveEvent(null)}
                    className="bg-[#222222] hover:bg-[#B51224] text-white text-xs font-semibold px-4 py-2 rounded-sm transition-colors cursor-pointer"
                  >
                    {t.common.close}
                  </button>
                </div>
              </div>
            </div>
          );
        })()}
    </section>
  );
}
