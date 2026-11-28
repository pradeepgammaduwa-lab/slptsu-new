import { useState } from 'react';
import {
  Languages,
  CheckCircle2,
  AlertTriangle,
  Columns3,
  LayoutList,
  Loader2,
  ShieldCheck,
  Eye,
  Lock,
} from 'lucide-react';
import type { LanguageCode, TranslationStatus } from '../../types';
import {
  requestAutomaticTranslations,
  type TranslatableContentType,
} from '../../services/translationService';

export interface TrilingualDraftFields {
  titleSi: string;
  titleTa: string;
  titleEn: string;
  bodySi: string;
  bodyTa: string;
  bodyEn: string;
  excerptSi?: string;
  excerptTa?: string;
  excerptEn?: string;
}

export interface TranslationWorkflowState {
  sourceLanguage: LanguageCode;
  translationStatus: TranslationStatus;
  machineTranslatedLangs: LanguageCode[];
  translationReviewedBy?: string;
  translationApprovedBy?: string;
  translationUpdatedAt?: string;
}

const LANG_META: { code: LanguageCode; label: string; native: string }[] = [
  { code: 'si', label: 'Sinhala', native: 'සිංහල' },
  { code: 'ta', label: 'Tamil', native: 'தமிழ்' },
  { code: 'en', label: 'English', native: 'English' },
];

export function TranslationStatusBadge({ status }: { status?: TranslationStatus }) {
  const effective: TranslationStatus = status ?? 'Approved';
  const styles: Record<TranslationStatus, string> = {
    Pending: 'bg-neutral-100 text-neutral-700 border-neutral-300',
    'Machine Translated': 'bg-amber-50 text-amber-800 border-amber-300',
    Reviewed: 'bg-sky-50 text-sky-800 border-sky-300',
    Approved: 'bg-emerald-50 text-emerald-800 border-emerald-300',
  };

  return (
    <span
      className={`inline-flex items-center gap-1 px-2 py-0.5 text-[11px] font-semibold border rounded-xs whitespace-nowrap ${styles[effective]}`}
    >
      {effective === 'Approved' && <CheckCircle2 className="w-3 h-3" aria-hidden="true" />}
      {effective === 'Machine Translated' && <AlertTriangle className="w-3 h-3" aria-hidden="true" />}
      {effective === 'Reviewed' && <Eye className="w-3 h-3" aria-hidden="true" />}
      <span>{effective}</span>
    </span>
  );
}

interface TranslationWorkflowPanelProps {
  contentType: TranslatableContentType;
  includeExcerpt?: boolean;
  fields: TrilingualDraftFields;
  workflow: TranslationWorkflowState;
  autoTranslationApproved: boolean;
  adminName: string;
  onFieldsChange: (next: TrilingualDraftFields) => void;
  onWorkflowChange: (next: TranslationWorkflowState) => void;
  bodyLabel?: string;
}

export function TranslationWorkflowPanel({
  contentType,
  includeExcerpt = false,
  fields,
  workflow,
  autoTranslationApproved,
  adminName,
  onFieldsChange,
  onWorkflowChange,
  bodyLabel = 'Content / Description',
}: TranslationWorkflowPanelProps) {
  const [viewMode, setViewMode] = useState<'side-by-side' | 'tabs'>('side-by-side');
  const [activeTab, setActiveTab] = useState<LanguageCode>(workflow.sourceLanguage);
  const [translating, setTranslating] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);
  const [infoBanner, setInfoBanner] = useState<string | null>(null);

  const getLangFieldValues = (lang: LanguageCode) => {
    if (lang === 'si') {
      return { title: fields.titleSi, body: fields.bodySi, excerpt: fields.excerptSi || '' };
    }
    if (lang === 'ta') {
      return { title: fields.titleTa, body: fields.bodyTa, excerpt: fields.excerptTa || '' };
    }
    return { title: fields.titleEn, body: fields.bodyEn, excerpt: fields.excerptEn || '' };
  };

  const updateLangField = (
    lang: LanguageCode,
    key: 'title' | 'body' | 'excerpt',
    value: string
  ) => {
    const next = { ...fields };
    if (lang === 'si') {
      if (key === 'title') next.titleSi = value;
      else if (key === 'body') next.bodySi = value;
      else next.excerptSi = value;
    } else if (lang === 'ta') {
      if (key === 'title') next.titleTa = value;
      else if (key === 'body') next.bodyTa = value;
      else next.excerptTa = value;
    } else {
      if (key === 'title') next.titleEn = value;
      else if (key === 'body') next.bodyEn = value;
      else next.excerptEn = value;
    }
    onFieldsChange(next);

    // Editing a machine-translated or approved version transitions status safely
    if (lang !== workflow.sourceLanguage) {
      const remainingMachine = workflow.machineTranslatedLangs.filter((l) => l !== lang);
      if (workflow.translationStatus === 'Machine Translated' || workflow.translationStatus === 'Approved') {
        onWorkflowChange({
          ...workflow,
          machineTranslatedLangs: remainingMachine,
          translationStatus: 'Reviewed',
          translationReviewedBy: adminName,
          translationApprovedBy: undefined,
          translationUpdatedAt: new Date().toISOString().slice(0, 16).replace('T', ' '),
        });
      }
    } else if (workflow.translationStatus === 'Approved') {
      // Source content changed after approval -> require re-review & re-approval
      onWorkflowChange({
        ...workflow,
        translationStatus: 'Pending',
        translationApprovedBy: undefined,
        translationUpdatedAt: new Date().toISOString().slice(0, 16).replace('T', ' '),
      });
    }
  };

  const handleSourceLanguageChange = (nextSource: LanguageCode) => {
    setActiveTab(nextSource);
    onWorkflowChange({
      ...workflow,
      sourceLanguage: nextSource,
      translationStatus: workflow.translationStatus === 'Approved' ? 'Reviewed' : 'Pending',
      translationApprovedBy: undefined,
    });
  };

  const handleAutoTranslate = async () => {
    setApiError(null);
    setInfoBanner(null);

    if (!autoTranslationApproved) {
      setApiError(
        'Automatic backend translation is currently disabled in Central Settings. Enable and approve it in Central Settings, or enter the other two languages manually below.'
      );
      return;
    }

    const src = getLangFieldValues(workflow.sourceLanguage);
    if (!src.title.trim() || !src.body.trim()) {
      setApiError(
        `Enter both Title and ${bodyLabel} in the selected original language (${workflow.sourceLanguage.toUpperCase()}) before generating translations.`
      );
      return;
    }

    setTranslating(true);
    const result = await requestAutomaticTranslations({
      sourceLanguage: workflow.sourceLanguage,
      contentType,
      adminApprovedExecution: autoTranslationApproved,
      fields: {
        title: src.title.trim(),
        body: src.body.trim(),
        ...(includeExcerpt && src.excerpt.trim() ? { excerpt: src.excerpt.trim() } : {}),
      },
    });
    setTranslating(false);

    if (!result.ok) {
      setApiError(result.error);
      return;
    }

    const nextFields: TrilingualDraftFields = { ...fields };
    for (const targetLang of result.targetLanguages) {
      const translated = result.translations[targetLang];
      if (!translated) continue;
      if (targetLang === 'si') {
        nextFields.titleSi = translated.title;
        nextFields.bodySi = translated.body;
        if (includeExcerpt && translated.excerpt) nextFields.excerptSi = translated.excerpt;
      } else if (targetLang === 'ta') {
        nextFields.titleTa = translated.title;
        nextFields.bodyTa = translated.body;
        if (includeExcerpt && translated.excerpt) nextFields.excerptTa = translated.excerpt;
      } else {
        nextFields.titleEn = translated.title;
        nextFields.bodyEn = translated.body;
        if (includeExcerpt && translated.excerpt) nextFields.excerptEn = translated.excerpt;
      }
    }

    onFieldsChange(nextFields);
    onWorkflowChange({
      ...workflow,
      translationStatus: 'Machine Translated',
      machineTranslatedLangs: [...result.targetLanguages],
      translationReviewedBy: undefined,
      translationApprovedBy: undefined,
      translationUpdatedAt: new Date().toISOString().slice(0, 16).replace('T', ' '),
    });
    setViewMode('side-by-side');
    setInfoBanner(
      `Generated draft translations for ${result.targetLanguages
        .map((l) => l.toUpperCase())
        .join(' & ')}. Review, edit any terminology if needed, and explicitly Approve before publishing.`
    );
  };

  const allThreeFilled = Boolean(
    fields.titleSi.trim() &&
      fields.bodySi.trim() &&
      fields.titleTa.trim() &&
      fields.bodyTa.trim() &&
      fields.titleEn.trim() &&
      fields.bodyEn.trim()
  );

  const handleMarkReviewed = () => {
    setApiError(null);
    onWorkflowChange({
      ...workflow,
      translationStatus: 'Reviewed',
      machineTranslatedLangs: [],
      translationReviewedBy: adminName,
      translationApprovedBy: undefined,
      translationUpdatedAt: new Date().toISOString().slice(0, 16).replace('T', ' '),
    });
    setInfoBanner('Marked as Reviewed. Click "Approve Translations" when ready to unlock publishing.');
  };

  const handleApprove = () => {
    setApiError(null);
    if (!allThreeFilled) {
      setApiError(
        'All three language versions (Sinhala, Tamil, and English) must have a title and body before approving translations for publication.'
      );
      return;
    }
    onWorkflowChange({
      ...workflow,
      translationStatus: 'Approved',
      machineTranslatedLangs: [],
      translationReviewedBy: workflow.translationReviewedBy || adminName,
      translationApprovedBy: adminName,
      translationUpdatedAt: new Date().toISOString().slice(0, 16).replace('T', ' '),
    });
    setInfoBanner('Translations approved by Central Administration. Publishing is now unlocked.');
  };

  const renderLanguageEditor = (code: LanguageCode, label: string, native: string) => {
    const vals = getLangFieldValues(code);
    const isSource = code === workflow.sourceLanguage;
    const isMachineUnreviewed =
      workflow.machineTranslatedLangs.includes(code) &&
      workflow.translationStatus === 'Machine Translated';

    return (
      <div
        key={code}
        className={`border rounded-sm p-3.5 space-y-2.5 ${
          isSource
            ? 'border-[#B51224]/45 bg-[#B51224]/[0.02]'
            : isMachineUnreviewed
              ? 'border-amber-300 bg-amber-50/40'
              : 'border-neutral-200 bg-white'
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-1.5 pb-2 border-b border-neutral-200/80">
          <span className="font-bold text-[#222222] text-xs">
            {native} ({label})
          </span>
          {isSource ? (
            <span className="text-[10px] font-semibold uppercase tracking-wider px-1.5 py-0.5 bg-[#B51224] text-white rounded-xs">
              Original Source
            </span>
          ) : isMachineUnreviewed ? (
            <span className="text-[10px] font-semibold px-1.5 py-0.5 bg-amber-100 text-amber-900 border border-amber-300 rounded-xs">
              Machine Translated — Review
            </span>
          ) : workflow.translationStatus === 'Approved' ? (
            <span className="text-[10px] font-semibold px-1.5 py-0.5 bg-emerald-100 text-emerald-800 rounded-xs">
              Approved
            </span>
          ) : (
            <span className="text-[10px] font-medium text-neutral-500">Editable Target</span>
          )}
        </div>

        <div>
          <label className="block text-[11px] font-semibold text-neutral-700 mb-1">
            Title ({code.toUpperCase()}) {isSource ? '*' : ''}
          </label>
          <input
            type="text"
            value={vals.title}
            onChange={(e) => updateLangField(code, 'title', e.target.value)}
            placeholder={
              isSource
                ? `Enter original ${label} title...`
                : `Auto-translated or manual ${label} title...`
            }
            className="w-full px-2.5 py-1.5 text-xs border border-neutral-300 rounded-sm bg-white focus:outline-none focus:border-[#B51224]"
          />
        </div>

        {includeExcerpt && (
          <div>
            <label className="block text-[11px] font-semibold text-neutral-700 mb-1">
              Short Summary Excerpt ({code.toUpperCase()})
            </label>
            <textarea
              rows={2}
              value={vals.excerpt}
              onChange={(e) => updateLangField(code, 'excerpt', e.target.value)}
              placeholder={`Concise ${label} summary...`}
              className="w-full px-2.5 py-1.5 text-xs border border-neutral-300 rounded-sm bg-white focus:outline-none focus:border-[#B51224]"
            />
          </div>
        )}

        <div>
          <label className="block text-[11px] font-semibold text-neutral-700 mb-1">
            {bodyLabel} ({code.toUpperCase()}) {isSource ? '*' : ''}
          </label>
          <textarea
            rows={viewMode === 'side-by-side' ? 5 : 4}
            value={vals.body}
            onChange={(e) => updateLangField(code, 'body', e.target.value)}
            placeholder={
              isSource
                ? `Enter original ${label} content (IDs, circular numbers, dates & names preserved)...`
                : `Review or edit ${label} translation...`
            }
            className="w-full px-2.5 py-1.5 text-xs border border-neutral-300 rounded-sm bg-white focus:outline-none focus:border-[#B51224] leading-relaxed"
          />
        </div>
      </div>
    );
  };

  return (
    <div className="border border-neutral-300 rounded-sm bg-[#F5F5F5]/70 p-4 space-y-3.5">
      {/* Header Controls: Source Language + Status + Auto-Translate Trigger */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 pb-3 border-b border-neutral-200">
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="flex items-center gap-1.5 text-xs font-bold text-[#222222]">
            <Languages className="w-4 h-4 text-[#B51224]" aria-hidden="true" />
            <span>Multilingual Translation &amp; Review</span>
          </div>
          <TranslationStatusBadge status={workflow.translationStatus} />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <label className="flex items-center gap-1.5 text-[11px] font-semibold text-neutral-700">
            <span>Original Language:</span>
            <select
              value={workflow.sourceLanguage}
              onChange={(e) => handleSourceLanguageChange(e.target.value as LanguageCode)}
              className="px-2 py-1.5 border border-neutral-300 rounded-sm bg-white text-xs font-semibold"
            >
              <option value="si">සිංහල (Sinhala)</option>
              <option value="ta">தமிழ் (Tamil)</option>
              <option value="en">English</option>
            </select>
          </label>

          <button
            type="button"
            disabled={translating}
            onClick={() => void handleAutoTranslate()}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#222222] hover:bg-[#B51224] text-white text-xs font-semibold rounded-sm transition-colors disabled:opacity-60 cursor-pointer"
          >
            {translating ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
            ) : (
              <Languages className="w-3.5 h-3.5" aria-hidden="true" />
            )}
            <span>
              {translating ? 'Translating...' : 'Auto-Translate Other 2 Languages'}
            </span>
          </button>

          <div className="inline-flex border border-neutral-300 rounded-sm overflow-hidden bg-white">
            <button
              type="button"
              onClick={() => setViewMode('side-by-side')}
              title="Side-by-side 3-language review"
              className={`inline-flex items-center gap-1 px-2 py-1 text-[11px] font-semibold cursor-pointer ${
                viewMode === 'side-by-side'
                  ? 'bg-[#B51224] text-white'
                  : 'text-neutral-600 hover:bg-neutral-100'
              }`}
            >
              <Columns3 className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">3-Way Review</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('tabs')}
              title="Single-language tab view"
              className={`inline-flex items-center gap-1 px-2 py-1 text-[11px] font-semibold cursor-pointer ${
                viewMode === 'tabs'
                  ? 'bg-[#B51224] text-white'
                  : 'text-neutral-600 hover:bg-neutral-100'
              }`}
            >
              <LayoutList className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Tabs</span>
            </button>
          </div>
        </div>
      </div>

      {/* Accuracy & Preservation Policy Hint */}
      <p className="text-[11px] text-neutral-600">
        Formatting, dates, numbers, and official names are preserved automatically. Membership IDs,
        document/circular numbers, and personal names are kept unaltered.
      </p>

      {/* Machine-Translated Warning Banner */}
      {workflow.translationStatus === 'Machine Translated' && (
        <div className="flex items-start gap-2 p-3 bg-amber-50 border border-amber-300 rounded-sm text-xs text-amber-900">
          <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-amber-700" aria-hidden="true" />
          <div>
            <p className="font-bold">Machine-Generated Translations — Review Required</p>
            <p className="mt-0.5">
              Unreviewed machine translations cannot be published. Verify accuracy across Sinhala,
              Tamil, and English below, edit where needed, and click{' '}
              <strong>Approve Translations</strong> before publishing.
            </p>
          </div>
        </div>
      )}

      {/* Error / Manual Fallback Notice */}
      {apiError && (
        <div className="p-3 bg-red-50 border border-red-200 rounded-sm text-xs text-red-800">
          <strong>Translation Notice:</strong> {apiError}
        </div>
      )}

      {/* Positive Workflow Notice */}
      {infoBanner && !apiError && (
        <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-sm text-xs text-emerald-900">
          {infoBanner}
        </div>
      )}

      {/* Editable 3-Language Review Interface */}
      {viewMode === 'side-by-side' ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
          {LANG_META.map((item) => renderLanguageEditor(item.code, item.label, item.native))}
        </div>
      ) : (
        <div className="space-y-3">
          <div className="flex items-center gap-1 border-b border-neutral-300">
            {LANG_META.map((tab) => {
              const isMachine =
                workflow.machineTranslatedLangs.includes(tab.code) &&
                workflow.translationStatus === 'Machine Translated';
              return (
                <button
                  key={tab.code}
                  type="button"
                  onClick={() => setActiveTab(tab.code)}
                  className={`px-3 py-1.5 text-xs font-semibold border-b-2 cursor-pointer ${
                    activeTab === tab.code
                      ? 'border-[#B51224] text-[#B51224]'
                      : 'border-transparent text-neutral-600'
                  }`}
                >
                  {tab.native} ({tab.code.toUpperCase()})
                  {tab.code === workflow.sourceLanguage ? ' • Source' : ''}
                  {isMachine ? ' • Machine' : ''}
                </button>
              );
            })}
          </div>
          {LANG_META.filter((m) => m.code === activeTab).map((m) =>
            renderLanguageEditor(m.code, m.label, m.native)
          )}
        </div>
      )}

      {/* Explicit Review & Approval Action Footer */}
      <div className="pt-3 border-t border-neutral-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="text-[11px] text-neutral-600 space-y-0.5">
          {workflow.translationStatus === 'Approved' ? (
            <p className="font-semibold text-emerald-800 inline-flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
              <span>
                Approved by {workflow.translationApprovedBy || adminName} — Ready to publish
                multilingual content.
              </span>
            </p>
          ) : (
            <p className="inline-flex items-center gap-1 text-neutral-700">
              <Lock className="w-3.5 h-3.5 text-[#800D1B]" aria-hidden="true" />
              <span>
                Publishing is locked while status is <strong>{workflow.translationStatus}</strong>.
                You may save as Draft now or Approve Translations to publish.
              </span>
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {workflow.translationStatus !== 'Reviewed' &&
            workflow.translationStatus !== 'Approved' && (
              <button
                type="button"
                onClick={handleMarkReviewed}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold border border-sky-300 bg-sky-50 text-sky-900 hover:bg-sky-100 rounded-sm cursor-pointer"
              >
                <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Mark Reviewed</span>
              </button>
            )}

          {workflow.translationStatus !== 'Approved' && (
            <button
              type="button"
              onClick={handleApprove}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold bg-emerald-700 hover:bg-emerald-800 text-white rounded-sm cursor-pointer"
            >
              <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Approve Translations</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
