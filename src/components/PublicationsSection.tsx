import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import { Download, FileText, Search, Upload, Trash2, X } from 'lucide-react';
import { PUBLICATION_CATEGORIES } from '../data/unionData';
import type { PublicationCategory, PublicationItem } from '../types';
import { downloadPublicationPlaceholder } from '../utils/documentGenerator';

interface PublicationsSectionProps {
  publications: PublicationItem[];
  initialCategory?: 'All' | PublicationCategory;
  isAdmin: boolean;
  onAddPublication: (item: PublicationItem) => void;
  onDeletePublication: (id: string) => void;
}

export function PublicationsSection({
  publications,
  initialCategory = 'All',
  isAdmin,
  onAddPublication,
  onDeletePublication,
}: PublicationsSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<'All' | PublicationCategory>(
    initialCategory
  );

  useEffect(() => {
    setSelectedCategory(initialCategory);
  }, [initialCategory]);
  const [searchQuery, setSearchQuery] = useState('');
  const [uploadOpen, setUploadOpen] = useState(false);

  const [docTitle, setDocTitle] = useState('');
  const [docTitleSi, setDocTitleSi] = useState('');
  const [docCategory, setDocCategory] = useState<PublicationCategory>('Official Documents');
  const [docDescription, setDocDescription] = useState('');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const filteredPublications = publications.filter((item) => {
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      item.title.toLowerCase().includes(q) ||
      (item.titleSi && item.titleSi.toLowerCase().includes(q)) ||
      item.description.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q);
    return matchesCategory && matchesSearch;
  });

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    setSelectedFile(file);
    if (file && !docTitle) {
      setDocTitle(file.name.replace(/\.pdf$/i, ''));
    }
  };

  const handleUploadSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!docTitle.trim()) return;

    const blobUrl = selectedFile ? URL.createObjectURL(selectedFile) : undefined;
    const sizeLabel = selectedFile
      ? `${Math.max(1, Math.round(selectedFile.size / 1024))} KB`
      : 'PDF Document';

    onAddPublication({
      id: `pub-${Date.now()}`,
      title: docTitle.trim(),
      titleSi: docTitleSi.trim() || undefined,
      category: docCategory,
      date: new Date().toISOString().slice(0, 10),
      fileFormat: 'PDF',
      fileSize: sizeLabel,
      description:
        docDescription.trim() ||
        'Uploaded in Admin Demo Mode (available during this local browser session).',
      isDemo: false,
      customBlobUrl: blobUrl,
      customFileName: selectedFile?.name,
    });

    setDocTitle('');
    setDocTitleSi('');
    setDocDescription('');
    setSelectedFile(null);
    setUploadOpen(false);
  };

  return (
    <section id="publications" className="py-20 lg:py-24 bg-white border-b border-neutral-200/80">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-widest uppercase text-[#B51224] mb-3">
              Publications &amp; Download Centre
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#222222] tracking-tight mb-3">
              ප්‍රකාශන සහ බාගත කිරීම්
            </h2>
            <p className="text-[15px] text-neutral-600 leading-relaxed">
              Access union constitutional documents, membership forms, administrative circulars,
              Thapal Mathaya publications, and training reference materials.
            </p>
          </div>

          {isAdmin && (
            <button
              type="button"
              onClick={() => setUploadOpen(true)}
              className="inline-flex items-center gap-2 bg-[#B51224] hover:bg-[#800D1B] text-white text-xs sm:text-sm font-semibold px-4 py-2.5 rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Upload className="w-4 h-4" aria-hidden="true" />
              <span>Upload PDF Document</span>
            </button>
          )}
        </div>

        {/* Category Tabs + Search Row */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 mb-6 border-b border-neutral-200">
          <div
            role="tablist"
            aria-label="Filter publications by category"
            className="flex items-center gap-1.5 overflow-x-auto pb-1"
          >
            {(['All', ...PUBLICATION_CATEGORIES] as const).map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-2 text-xs font-semibold rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#222222] text-white'
                      : 'bg-[#F5F5F5] text-neutral-700 hover:bg-neutral-200'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72 shrink-0">
            <Search
              className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search documents..."
              aria-label="Search publications and downloads"
              className="w-full pl-9 pr-3 py-2 text-sm border border-neutral-300 rounded-sm focus:outline-none focus:border-[#B51224]"
            />
          </div>
        </div>

        {/* Document Rows or Coming Soon */}
        {filteredPublications.length === 0 ? (
          <div className="p-12 sm:p-16 bg-[#F5F5F5] border border-neutral-200/90 rounded-sm text-center max-w-3xl mx-auto my-8 shadow-sm">
            <div className="w-16 h-16 mx-auto mb-5 rounded-full bg-[#B51224]/10 text-[#B51224] flex items-center justify-center border border-[#B51224]/20">
              <FileText className="w-8 h-8" aria-hidden="true" />
            </div>
            <h3 className="text-2xl font-extrabold text-[#222222] mb-2 tracking-tight">
              ප්‍රකාශන හා බාගත කිරීම්
            </h3>
            <p className="text-sm sm:text-base font-bold text-[#B51224] mb-3">
              ඉදිරියේදී බලාපොරොත්තු වන්න / Publications &amp; Downloads – Coming Soon / வெளியீடுகள் மற்றும் பதிவிறக்கங்கள் – விரைவில் எதிர்பார்க்கலாம்
            </p>
            <p className="text-sm text-neutral-600 leading-relaxed max-w-xl mx-auto mb-6">
              සංගමයට අදාළ නිල ලේඛන, චක්‍රලේඛ, වාර්තා සහ ප්‍රකාශන ඉදිරියේදී මෙහි පළ කරනු ලැබේ.
            </p>
            {isAdmin && (
              <div className="pt-4 border-t border-neutral-200/80">
                <p className="text-xs text-neutral-500 mb-2">
                  Administrator Mode Active: You can upload official PDF or Word documents using the button above.
                </p>
              </div>
            )}
          </div>
        ) : (
          <div className="divide-y divide-neutral-200 border border-neutral-200 rounded-sm bg-white">
            {filteredPublications.map((pub) => (
              <div
                key={pub.id}
                className="p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-neutral-50/70 transition-colors"
              >
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-sm bg-[#F5F5F5] border border-neutral-200 flex items-center justify-center text-[#B51224] shrink-0 mt-0.5">
                    <FileText className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-500 mb-1">
                      <span className="font-semibold text-[#800D1B]">{pub.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">{pub.date}</span>
                      <span aria-hidden="true">·</span>
                      <span>
                        {pub.fileFormat} ({pub.fileSize})
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-[#222222] leading-snug">
                      {pub.title}
                    </h3>
                    {pub.titleSi && (
                      <p className="text-xs font-medium text-neutral-700 mt-0.5">{pub.titleSi}</p>
                    )}
                    <p className="text-xs text-neutral-600 mt-1.5 max-w-2xl leading-relaxed">
                      {pub.description}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 shrink-0 md:pl-4">
                  <button
                    type="button"
                    onClick={() => downloadPublicationPlaceholder(pub)}
                    className="inline-flex items-center gap-2 bg-[#B51224] hover:bg-[#800D1B] text-white text-xs font-semibold px-4 py-2.5 rounded-sm transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Download</span>
                  </button>

                  {isAdmin && (
                    <button
                      type="button"
                      onClick={() => onDeletePublication(pub.id)}
                      aria-label={`Remove ${pub.title}`}
                      className="inline-flex items-center justify-center p-2.5 border border-neutral-300 text-neutral-600 hover:text-[#B51224] hover:border-[#B51224] rounded-sm cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Admin PDF Upload Modal */}
      {uploadOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="upload-pdf-title"
          className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-sm max-w-lg w-full border border-neutral-200 shadow-2xl overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 border-b border-neutral-200 bg-[#F5F5F5]">
              <h3 id="upload-pdf-title" className="text-base font-bold text-[#222222]">
                Upload Official PDF Document (Admin Demo)
              </h3>
              <button
                type="button"
                onClick={() => setUploadOpen(false)}
                aria-label="Close upload dialog"
                className="p-1.5 text-neutral-500 hover:text-[#222222] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleUploadSubmit} className="p-6 space-y-4">
              <p className="text-xs text-neutral-600 bg-[#F5F5F5] p-3 rounded-sm border border-neutral-200">
                Demo Mode Notice: Selected PDF files are attached locally in your browser session
                for preview and testing. Connect a backend storage service for permanent public
                hosting.
              </p>

              <div>
                <label className="block text-xs font-semibold text-[#222222] mb-1">
                  PDF File *
                </label>
                <input
                  type="file"
                  accept="application/pdf,.pdf"
                  required
                  onChange={handleFileChange}
                  className="w-full text-xs text-neutral-700 file:mr-3 file:py-2 file:px-3 file:rounded-sm file:border-0 file:text-xs file:font-semibold file:bg-[#222222] file:text-white hover:file:bg-[#B51224] cursor-pointer"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#222222] mb-1">
                  Document Title (English) *
                </label>
                <input
                  type="text"
                  required
                  value={docTitle}
                  onChange={(e) => setDocTitle(e.target.value)}
                  placeholder="e.g. Official Union Circular No. 04"
                  className="w-full px-3 py-2 text-sm border border-neutral-300 rounded-sm focus:outline-none focus:border-[#B51224]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#222222] mb-1">
                  Document Title (Sinhala)
                </label>
                <input
                  type="text"
                  value={docTitleSi}
                  onChange={(e) => setDocTitleSi(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-neutral-300 rounded-sm focus:outline-none focus:border-[#B51224]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#222222] mb-1">
                  Category *
                </label>
                <select
                  value={docCategory}
                  onChange={(e) => setDocCategory(e.target.value as PublicationCategory)}
                  className="w-full px-3 py-2 text-sm border border-neutral-300 rounded-sm bg-white focus:outline-none focus:border-[#B51224]"
                >
                  {PUBLICATION_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#222222] mb-1">
                  Description
                </label>
                <textarea
                  rows={2}
                  value={docDescription}
                  onChange={(e) => setDocDescription(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-neutral-300 rounded-sm focus:outline-none focus:border-[#B51224]"
                />
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setUploadOpen(false)}
                  className="px-4 py-2 text-xs font-semibold text-neutral-700 border border-neutral-300 rounded-sm cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-xs font-semibold text-white bg-[#B51224] hover:bg-[#800D1B] rounded-sm cursor-pointer"
                >
                  Add Document
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
