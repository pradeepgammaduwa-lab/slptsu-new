import { useEffect, useState, type FormEvent } from 'react';
import { Plus, Pencil, Trash2, X, ArrowRight, Calendar } from 'lucide-react';
import { NEWS_CATEGORIES, UNION_IMAGES } from '../data/unionData';
import type { AnnouncementItem, NewsArticle, NewsCategory, UnionEvent } from '../types';
import { useLanguage } from '../context/LanguageContext';
import { getLocalizedText } from '../i18n/translations';
import { SafeImage } from './SafeImage';

interface NewsSectionProps {
  articles: NewsArticle[];
  announcements?: AnnouncementItem[];
  events?: UnionEvent[];
  showEvents?: boolean;
  initialCategory?: 'All' | NewsCategory;
  onNavigateRoute?: (path: string) => void;
  isAdmin: boolean;
  onAddArticle: (article: NewsArticle) => void;
  onUpdateArticle: (article: NewsArticle) => void;
  onDeleteArticle: (id: string) => void;
}

const IMAGE_PRESETS = [
  { label: 'Delegates Conference Hall', url: UNION_IMAGES.meeting },
  { label: 'Training & Workshop Seminar', url: UNION_IMAGES.workshop },
  { label: 'Colombo Postal Heritage', url: UNION_IMAGES.postbox },
  { label: 'Executive Policy Discussion', url: UNION_IMAGES.about },
];

export function NewsSection({
  articles,
  announcements = [],
  events = [],
  showEvents = false,
  initialCategory = 'All',
  onNavigateRoute,
  isAdmin,
  onAddArticle,
  onUpdateArticle,
  onDeleteArticle,
}: NewsSectionProps) {
  const { lang, t } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<'All' | NewsCategory>(initialCategory);

  useEffect(() => {
    setSelectedCategory(initialCategory);
  }, [initialCategory]);
  const [readingArticle, setReadingArticle] = useState<NewsArticle | null>(null);
  const [editorOpen, setEditorOpen] = useState(false);
  const [editingArticle, setEditingArticle] = useState<NewsArticle | null>(null);

  const [title, setTitle] = useState('');
  const [titleSi, setTitleSi] = useState('');
  const [category, setCategory] = useState<NewsCategory>('Union News');
  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [imageUrl, setImageUrl] = useState<string>(UNION_IMAGES.meeting);
  const [excerpt, setExcerpt] = useState('');
  const [content, setContent] = useState('');

  const isApproved = (status?: string) => !status || status === 'Approved';
  const publishedArticles = articles.filter(
    (a) => (a.status ?? 'published') === 'published' && isApproved(a.translationStatus)
  );
  const publishedAnnouncements = announcements.filter(
    (a) => a.published && a.audience !== 'members' && isApproved(a.translationStatus)
  );
  const publishedEvents = events.filter((e) => e.published && isApproved(e.translationStatus));

  const filteredArticles =
    selectedCategory === 'All'
      ? publishedArticles
      : publishedArticles.filter((a) => a.category === selectedCategory);

  const openCreateModal = () => {
    setEditingArticle(null);
    setTitle('');
    setTitleSi('');
    setCategory('Union News');
    setDate(new Date().toISOString().slice(0, 10));
    setImageUrl(UNION_IMAGES.meeting);
    setExcerpt('');
    setContent('');
    setEditorOpen(true);
  };

  const openEditModal = (article: NewsArticle) => {
    setEditingArticle(article);
    setTitle(article.title);
    setTitleSi(article.titleSi || '');
    setCategory(article.category);
    setDate(article.date);
    setImageUrl(article.imageUrl);
    setExcerpt(article.excerpt);
    setContent(article.content);
    setEditorOpen(true);
  };

  const handleSave = (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !excerpt.trim()) return;

    if (editingArticle) {
      onUpdateArticle({
        ...editingArticle,
        title: title.trim(),
        titleSi: titleSi.trim() || undefined,
        category,
        date,
        imageUrl,
        excerpt: excerpt.trim(),
        content: content.trim() || excerpt.trim(),
      });
    } else {
      onAddArticle({
        id: `news-${Date.now()}`,
        title: title.trim(),
        titleSi: titleSi.trim() || undefined,
        category,
        date,
        imageUrl,
        excerpt: excerpt.trim(),
        content: content.trim() || excerpt.trim(),
        isDemo: false,
      });
    }
    setEditorOpen(false);
  };

  return (
    <section id="news" className="py-20 lg:py-24 bg-[#F5F5F5] border-b border-neutral-200/80">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-widest uppercase text-[#B51224] mb-3">
              {t.sections.newsEyebrow}
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#222222] tracking-tight mb-3">
              {t.sections.newsHeading}
            </h2>
            <p className="text-[15px] text-neutral-600 leading-relaxed">
              Updates, circulars, meetings, training programmes, and welfare announcements from
              SLPTSU. Sample entries below are clearly marked as demonstration content until
              published by authorized union administrators.
            </p>
          </div>

          {isAdmin && (
            <button
              type="button"
              onClick={openCreateModal}
              className="inline-flex items-center gap-2 bg-[#B51224] hover:bg-[#800D1B] text-white text-xs sm:text-sm font-semibold px-4 py-2.5 rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Plus className="w-4 h-4" aria-hidden="true" />
              <span>Publish News Article</span>
            </button>
          )}
        </div>

        {/* Category Filter Bar (Interactive Buttons) */}
        <div
          role="tablist"
          aria-label="Filter news by category"
          className="flex items-center gap-1.5 overflow-x-auto pb-2 mb-8 border-b border-neutral-200"
        >
          {(['All', ...NEWS_CATEGORIES] as const).map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-2 text-xs font-semibold rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#B51224] text-white'
                    : 'bg-white text-neutral-700 border border-neutral-200 hover:border-[#B51224]/50 hover:text-[#B51224]'
                }`}
              >
                {cat === 'All' ? t.sections.allCategories : cat}
              </button>
            );
          })}
        </div>

        {/* Articles Grid */}
        {filteredArticles.length === 0 ? (
          <div className="bg-white border border-neutral-200 rounded-sm p-10 text-center">
            <p className="text-base font-semibold text-[#222222]">{t.sections.noContent}</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredArticles.map((article) => {
              const locTitle = getLocalizedText(lang, {
                si: article.titleSi,
                ta: article.titleTa,
                en: article.title,
              });
              const locBody = getLocalizedText(lang, {
                si: article.excerptSi || article.contentSi,
                ta: article.excerptTa || article.contentTa,
                en: article.excerpt,
              });
              return (
                <article
                  key={article.id}
                  className="bg-white border border-neutral-200 rounded-sm overflow-hidden flex flex-col justify-between transition-colors duration-150 hover:border-[#B51224]/50"
                >
                  <div>
                    <div className="aspect-[16/10] bg-neutral-100 overflow-hidden border-b border-neutral-200">
                      <SafeImage
                        src={article.imageUrl}
                        alt={locTitle.text}
                        className="w-full h-full object-cover"
                        fallbackLabel={article.category}
                      />
                    </div>

                    <div className="p-6">
                      {/* Unboxed Clean Metadata */}
                      <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-500 mb-3">
                        <span className="font-semibold text-[#B51224]">{article.category}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">{article.date}</span>
                        {article.isDemo && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="font-medium text-neutral-600">{t.common.demoTag}</span>
                          </>
                        )}
                      </div>

                      <h3 className="text-lg font-bold text-[#222222] leading-snug mb-1.5">
                        {locTitle.text}
                      </h3>
                      {lang !== 'en' && article.title && locTitle.text !== article.title && (
                        <p className="text-xs font-medium text-neutral-500 mb-3 leading-snug">
                          {article.title}
                        </p>
                      )}

                      <p className="text-sm text-neutral-600 leading-relaxed line-clamp-3">
                        {locBody.text}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 py-4 border-t border-neutral-100 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => setReadingArticle(article)}
                      className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#B51224] hover:text-[#800D1B] cursor-pointer"
                    >
                      <span>{t.sections.readMore}</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>

                    {isAdmin && (
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => openEditModal(article)}
                          className="inline-flex items-center gap-1 text-xs font-medium text-neutral-600 hover:text-[#222222] px-2.5 py-1.5 border border-neutral-200 rounded-sm cursor-pointer"
                        >
                          <Pencil className="w-3.5 h-3.5" />
                          <span>{t.common.edit}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => onDeleteArticle(article.id)}
                          className="inline-flex items-center gap-1 text-xs font-medium text-[#B51224] hover:bg-[#B51224]/5 px-2.5 py-1.5 border border-[#B51224]/30 rounded-sm cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>{t.common.delete}</span>
                        </button>
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Synced Official Announcements (and optional Events if showEvents is enabled) */}
        {(publishedAnnouncements.length > 0 || (showEvents && publishedEvents.length > 0)) && (
          <div
            id="news-announcements"
            className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-10 pt-10 border-t border-neutral-200"
          >
            <div className={`${showEvents ? 'lg:col-span-6' : 'lg:col-span-12'} space-y-3`}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#B51224]">
                  {t.sections.announcementsHeading}
                </p>
                {!showEvents && onNavigateRoute && (
                  <a
                    href="/events"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigateRoute('/events');
                    }}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#B51224] hover:text-[#800D1B]"
                  >
                    <span>{t.homePage.viewAllEvents}</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
              <div
                className={
                  showEvents
                    ? 'bg-white border border-neutral-200 rounded-sm divide-y divide-neutral-200'
                    : 'grid grid-cols-1 md:grid-cols-2 gap-4'
                }
              >
                {publishedAnnouncements.map((ann) => {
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
                  const noticeBadge =
                    ann.noticeType === 'General Notice'
                      ? t.common.generalNotice
                      : t.common.officialAnnouncement;
                  return (
                    <div
                      key={ann.id}
                      className={
                        showEvents
                          ? 'p-4'
                          : 'p-5 bg-white border border-neutral-200 rounded-sm'
                      }
                    >
                      <div className="flex flex-wrap items-center gap-2 text-[11px] text-neutral-500 mb-1.5">
                        <span className="font-semibold text-[#222222]">{noticeBadge}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-semibold text-[#800D1B]">{ann.priority} Priority</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">{ann.publishDate}</span>
                        {ann.isDemo && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span>{t.common.demoTag}</span>
                          </>
                        )}
                      </div>
                      <h3 className="text-sm sm:text-[15px] font-bold text-[#222222]">
                        {annTitle.text}
                      </h3>
                      <p className="text-xs sm:text-sm text-neutral-600 mt-1.5 leading-relaxed">
                        {annDesc.text}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {showEvents && (
              <div className="lg:col-span-6 space-y-3">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#B51224]">
                  {t.sections.eventsHeading}
                </p>
                <div className="bg-white border border-neutral-200 rounded-sm divide-y divide-neutral-200">
                  {publishedEvents.map((evt) => {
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
                      <div key={evt.id} className="p-4">
                        <div className="flex flex-wrap items-center gap-2 text-[11px] text-neutral-500 mb-1">
                          <span className="font-semibold text-[#B51224]">{evt.eventType}</span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono tabular-nums">{evt.date}</span>
                          <span aria-hidden="true">·</span>
                          <span>{evt.venue}</span>
                        </div>
                        <h3 className="text-sm font-bold text-[#222222]">{evtTitle.text}</h3>
                        <p className="text-xs text-neutral-600 mt-1.5 leading-relaxed">
                          {evtDesc.text}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Article Reader Modal */}
      {readingArticle && (() => {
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
            aria-labelledby="article-modal-title"
            className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4"
          >
            <div className="bg-white rounded-sm max-w-2xl w-full max-h-[88vh] flex flex-col border border-neutral-200 shadow-2xl overflow-hidden">
              <div className="flex items-center justify-between px-6 py-4 border-b border-neutral-200 bg-[#F5F5F5]">
                <div className="flex items-center gap-2 text-xs text-neutral-600">
                  <span className="font-semibold text-[#B51224]">{readingArticle.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1 font-mono tabular-nums">
                    <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                    {readingArticle.date}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setReadingArticle(null)}
                  aria-label="Close article"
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
                  {readingArticle.isDemo && (
                    <p className="text-xs font-semibold text-[#800D1B] bg-[#B51224]/6 border border-[#B51224]/20 px-3.5 py-2 rounded-sm mb-4">
                      {t.common.demoTag} — Replace or delete via Central Administration for live union
                      announcements.
                    </p>
                  )}

                  {readContent.isFallback && (
                    <p className="text-xs text-neutral-600 bg-[#F5F5F5] border border-neutral-200 px-3 py-2 rounded-sm mb-4">
                      {t.sections.fallbackNotice}
                    </p>
                  )}

                  <h3
                    id="article-modal-title"
                    className="text-xl sm:text-2xl font-extrabold text-[#222222] leading-snug mb-3"
                  >
                    {readTitle.text}
                  </h3>

                  <div className="space-y-4 text-sm sm:text-[15px] text-neutral-700 leading-[1.85] whitespace-pre-line">
                    {readContent.text}
                  </div>
                </div>
              </div>

              <div className="px-6 py-4 border-t border-neutral-200 bg-neutral-50 flex justify-end">
                <button
                  type="button"
                  onClick={() => setReadingArticle(null)}
                  className="text-xs font-semibold text-white bg-[#222222] hover:bg-neutral-800 px-5 py-2.5 rounded-sm cursor-pointer"
                >
                  {t.common.close}
                </button>
              </div>
            </div>
          </div>
        );
      })()}

      {/* Admin Publish / Edit Article Modal */}
      {editorOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="news-editor-title"
          className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-sm max-w-xl w-full max-h-[90vh] flex flex-col border border-neutral-200 shadow-2xl overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 border-b border-neutral-200 bg-[#F5F5F5]">
              <h3 id="news-editor-title" className="text-base font-bold text-[#222222]">
                {editingArticle ? 'Edit News Article' : 'Publish News Article'} (Admin Demo)
              </h3>
              <button
                type="button"
                onClick={() => setEditorOpen(false)}
                aria-label="Close editor"
                className="p-1.5 text-neutral-500 hover:text-[#222222] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="p-6 overflow-y-auto space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#222222] mb-1">
                  Title (English) *
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-neutral-300 rounded-sm focus:outline-none focus:border-[#B51224]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#222222] mb-1">
                  Title (Sinhala / සිංහල සිරස්තලය)
                </label>
                <input
                  type="text"
                  value={titleSi}
                  onChange={(e) => setTitleSi(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-neutral-300 rounded-sm focus:outline-none focus:border-[#B51224]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#222222] mb-1">
                    Category *
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as NewsCategory)}
                    className="w-full px-3 py-2 text-sm border border-neutral-300 rounded-sm bg-white focus:outline-none focus:border-[#B51224]"
                  >
                    {NEWS_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#222222] mb-1">
                    Publication Date *
                  </label>
                  <input
                    type="date"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full px-3 py-2 text-sm border border-neutral-300 rounded-sm focus:outline-none focus:border-[#B51224]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#222222] mb-1">
                  Featured Image
                </label>
                <select
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-neutral-300 rounded-sm bg-white focus:outline-none focus:border-[#B51224]"
                >
                  {IMAGE_PRESETS.map((preset) => (
                    <option key={preset.label} value={preset.url}>
                      {preset.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#222222] mb-1">
                  Short Description *
                </label>
                <textarea
                  rows={2}
                  required
                  value={excerpt}
                  onChange={(e) => setExcerpt(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-neutral-300 rounded-sm focus:outline-none focus:border-[#B51224]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#222222] mb-1">
                  Full Article Content *
                </label>
                <textarea
                  rows={5}
                  required
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-neutral-300 rounded-sm focus:outline-none focus:border-[#B51224]"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setEditorOpen(false)}
                  className="px-4 py-2 text-xs font-semibold text-neutral-700 border border-neutral-300 rounded-sm cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-xs font-semibold text-white bg-[#B51224] hover:bg-[#800D1B] rounded-sm cursor-pointer"
                >
                  {editingArticle ? 'Save Changes' : 'Publish Article'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
