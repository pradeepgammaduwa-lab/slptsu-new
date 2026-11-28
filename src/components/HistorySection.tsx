import { useState } from 'react';
import { Landmark, Music, Award } from 'lucide-react';
import { HISTORY_ERAS, PIONEERS } from '../data/unionData';

export function HistorySection() {
  const [selectedEraId, setSelectedEraId] = useState<string>(HISTORY_ERAS[0].id);
  const activeEra = HISTORY_ERAS.find((era) => era.id === selectedEraId) ?? HISTORY_ERAS[0];

  return (
    <section id="history" className="py-20 lg:py-24 bg-[#F5F5F5] border-y border-neutral-200/80">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-3xl mb-12">
          <p className="text-xs font-semibold tracking-widest uppercase text-[#B51224] mb-3">
            Union Heritage · Since 1953
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#222222] tracking-tight mb-4">
            අභිමානවත් ඉතිහාසයක ගමන් මඟ
          </h2>
          <p className="text-[15px] text-neutral-600 leading-relaxed">
            Explore the institutional evolution of SLPTSU from its founding in Kandy in 1953 to
            its present national mandate across the Sri Lanka Postal Department.
          </p>
        </div>

        {/* Interactive 3-Stage Historical Timeline */}
        <div id="history-timeline" className="bg-white border border-neutral-200 rounded-sm p-6 sm:p-8 lg:p-10 mb-14">
          {/* Interactive Timeline Rail Selector */}
          <div
            role="tablist"
            aria-label="SLPTSU Historical Timeline Eras"
            className="grid grid-cols-1 md:grid-cols-3 gap-3 pb-8 mb-8 border-b border-neutral-200"
          >
            {HISTORY_ERAS.map((era, idx) => {
              const isSelected = era.id === activeEra.id;
              return (
                <button
                  key={era.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls={`era-panel-${era.id}`}
                  onClick={() => setSelectedEraId(era.id)}
                  className={`text-left p-5 rounded-sm border transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B51224] ${
                    isSelected
                      ? 'bg-[#B51224] text-white border-[#B51224]'
                      : 'bg-[#F5F5F5] text-[#222222] border-neutral-200 hover:border-[#B51224]/60 hover:bg-white'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span
                      className={`font-mono text-xs font-semibold tabular-nums ${
                        isSelected ? 'text-white/80' : 'text-[#B51224]'
                      }`}
                    >
                      0{idx + 1} · {era.periodLabel}
                    </span>
                    <span
                      className={`text-[11px] font-medium ${
                        isSelected ? 'text-white/85' : 'text-neutral-500'
                      }`}
                    >
                      {isSelected ? 'Selected' : 'View Era'}
                    </span>
                  </div>
                  <p className="text-base font-bold leading-snug">{era.periodSi}</p>
                  <p
                    className={`text-xs mt-1 leading-snug ${
                      isSelected ? 'text-white/85' : 'text-neutral-600'
                    }`}
                  >
                    {era.organizationName}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Active Era Detail Panel */}
          <div
            id={`era-panel-${activeEra.id}`}
            role="tabpanel"
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
          >
            <div className="lg:col-span-4">
              <div className="bg-[#222222] text-white p-6 rounded-sm">
                <div className="flex items-center gap-2.5 text-white/75 text-xs font-medium mb-3">
                  <Landmark className="w-4 h-4 text-[#E84556]" aria-hidden="true" />
                  <span>Historical Milestone</span>
                </div>
                <p className="font-serif text-4xl font-bold text-white tracking-tight tabular-nums">
                  {activeEra.periodLabel}
                </p>
                <p className="text-sm font-semibold text-white/95 mt-3">
                  {activeEra.organizationName}
                </p>
                {activeEra.locationNote && (
                  <p className="text-xs text-white/70 mt-2 pt-3 border-t border-white/15 leading-relaxed">
                    {activeEra.locationNote}
                  </p>
                )}
              </div>
            </div>

            <div className="lg:col-span-8">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#B51224] mb-2">
                {activeEra.titleEn}
              </p>
              <h3 className="text-2xl font-bold text-[#222222] leading-snug mb-4">
                {activeEra.titleSi}
              </h3>
              <p className="text-base text-neutral-700 leading-[1.85] mb-4 max-w-prose">
                {activeEra.summarySi}
              </p>
              <p className="text-sm text-neutral-600 leading-[1.75] mb-6 max-w-prose">
                {activeEra.summaryEn}
              </p>

              <div className="pt-4 border-t border-neutral-200">
                <span className="text-xs font-semibold uppercase tracking-wider text-neutral-500 block mb-1">
                  Membership Scope
                </span>
                <p className="text-sm font-semibold text-[#222222]">
                  {activeEra.membershipScope}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Pioneers Subsection: අපගේ පුරෝගාමීන් */}
        <div id="pioneers" className="bg-white border border-neutral-200 rounded-sm p-6 sm:p-8 lg:p-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 mb-8 border-b border-neutral-200">
            <div>
              <p className="text-xs font-semibold tracking-widest uppercase text-[#B51224] mb-2">
                Honoring Our Founders
              </p>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#222222]">
                අපගේ පුරෝගාමීන්
              </h3>
            </div>
            <p className="text-sm text-neutral-600 max-w-md">
              Remembering the founding leadership, pioneering trade unionists, and union anthem
              composer who established the enduring foundation of SLPTSU.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Founding President & Union Song Composer */}
            <div className="lg:col-span-5 space-y-4">
              <div className="p-6 bg-gradient-to-br from-[#B51224] to-[#800D1B] text-white rounded-sm">
                <div className="flex items-center gap-2 text-xs font-medium text-white/80 mb-2">
                  <Award className="w-4 h-4" aria-hidden="true" />
                  <span>Founding President · ආරම්භක සභාපති</span>
                </div>
                <p className="text-xl sm:text-2xl font-bold tracking-tight">
                  {PIONEERS.foundingPresident}
                </p>
              </div>

              <div className="p-6 bg-[#222222] text-white rounded-sm">
                <div className="flex items-center gap-2 text-xs font-medium text-white/75 mb-2">
                  <Music className="w-4 h-4 text-[#E84556]" aria-hidden="true" />
                  <span>Union Song Composer · සංගම් ගීත රචක</span>
                </div>
                <p className="text-xl font-bold tracking-tight">
                  {PIONEERS.unionSongComposer}
                </p>
              </div>
            </div>

            {/* Pioneering Leaders Roll */}
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-4">
                Pioneering Leaders · පුරෝගාමී නායකයින්
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {PIONEERS.pioneeringLeaders.map((leaderName, idx) => (
                  <div
                    key={leaderName}
                    className="flex items-center gap-3 px-4 py-3.5 bg-[#F5F5F5] border border-neutral-200/80 rounded-sm"
                  >
                    <span className="font-mono text-xs font-semibold text-[#B51224] tabular-nums w-6 shrink-0">
                      0{idx + 1}
                    </span>
                    <span className="text-sm font-semibold text-[#222222]">
                      {leaderName}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
