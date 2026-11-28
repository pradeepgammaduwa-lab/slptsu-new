import {
  ShieldAlert,
  HeartPulse,
  GraduationCap,
  Landmark,
  Users,
  Wallet,
  Banknote,
  Info,
} from 'lucide-react';
import { DIVITURA_BENEFITS, MEMBER_BENEFITS } from '../data/unionData';

const DIVITURA_ICONS = [
  ShieldAlert,
  Banknote,
  Wallet,
  Landmark,
  GraduationCap,
  HeartPulse,
  Users,
];

export function BenefitsWelfareSection() {
  return (
    <>
      {/* SECTION 9: MEMBER BENEFITS */}
      <section id="benefits" className="py-20 lg:py-24 bg-[#F5F5F5] border-t border-neutral-200/80">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <p className="text-xs font-semibold tracking-widest uppercase text-[#B51224] mb-3">
              Member Welfare Entitlements
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#222222] tracking-tight mb-4">
              සාමාජික ඔබ වෙනුවෙන් අපගේ ප්‍රතිලාභ
            </h2>
            <p className="text-[15px] text-neutral-600 leading-relaxed">
              Structured financial protection and member welfare assistance administered by SLPTSU
              to stand with postal officers and their families during vital life moments.
            </p>
          </div>

          {/* Benefit Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
            {MEMBER_BENEFITS.map((benefit) => (
              <article
                key={benefit.id}
                className="bg-white border border-neutral-200 rounded-sm p-6 flex flex-col justify-between transition-colors duration-150 hover:border-[#B51224]/50"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 text-xs text-neutral-500 pb-4 mb-4 border-b border-neutral-100">
                    <span className="font-medium text-[#800D1B]">{benefit.typeNote}</span>
                  </div>

                  <p className="font-mono text-3xl font-bold text-[#B51224] tabular-nums tracking-tight mb-3">
                    {benefit.amount}
                  </p>

                  <h3 className="text-base font-bold text-[#222222] leading-snug">
                    {benefit.titleSi}
                  </h3>
                  <p className="text-sm font-semibold text-neutral-700 mt-1 mb-3">
                    {benefit.titleEn}
                  </p>
                </div>

                <p className="text-xs text-neutral-600 leading-relaxed pt-4 border-t border-neutral-100">
                  {benefit.conditions}
                </p>
              </article>
            ))}
          </div>

          {/* Official Reference Summary Table */}
          <div className="bg-white border border-neutral-200 rounded-sm overflow-hidden mb-6">
            <div className="px-6 py-4 bg-[#222222] text-white flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-sm font-semibold tracking-wide">
                Summary Schedule of Member Benefits
              </h3>
              <span className="text-xs text-white/70">Sri Lankan Rupees (Rs.)</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-neutral-200 bg-neutral-50 text-xs font-semibold text-neutral-600">
                    <th className="py-3.5 px-6">Benefit Category</th>
                    <th className="py-3.5 px-6">Applicable Terms</th>
                    <th className="py-3.5 px-6 text-right">Amount</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-200 text-sm">
                  {MEMBER_BENEFITS.map((benefit) => (
                    <tr key={benefit.id} className="hover:bg-neutral-50/70">
                      <td className="py-3.5 px-6">
                        <span className="font-semibold text-[#222222] block">
                          {benefit.titleEn}
                        </span>
                        <span className="text-xs text-neutral-500">{benefit.titleSi}</span>
                      </td>
                      <td className="py-3.5 px-6 text-xs text-neutral-600">
                        {benefit.typeNote}
                      </td>
                      <td className="py-3.5 px-6 text-right font-mono font-bold text-[#B51224] tabular-nums whitespace-nowrap">
                        {benefit.amount}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Mandatory Governance Notice */}
          <div className="flex items-start gap-3 p-5 bg-white border border-neutral-300 rounded-sm text-sm text-neutral-700">
            <Info className="w-5 h-5 text-[#B51224] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="font-semibold text-[#222222]">
                Eligibility &amp; Approval Condition / සුදුසුකම් හා අනුමැතිය පිළිබඳ දැනුම්දීම
              </p>
              <p className="text-xs sm:text-sm text-neutral-600 mt-1 leading-relaxed">
                All benefits listed above are subject to the union&apos;s applicable rules,
                eligibility conditions, documentation requirements, and formal approval. Hospitalization
                assistance of Rs. 5,000 is subject to the applicable maximum period of 10 days;
                marriage assistance of Rs. 50,000 is provided as a loan; and special education
                assistance for children of Rs. 50,000 is provided as a non-refundable grant.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 10: DIVITURA WELFARE FUND */}
      <section
        id="divitura"
        className="py-20 lg:py-24 bg-gradient-to-br from-[#800D1B] via-[#6B0B17] to-[#222222] text-white"
      >
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <p className="text-xs font-semibold tracking-widest uppercase text-white/75 mb-3">
              Dedicated Member Security Fund
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
              දිවිතුර සුබසාධන අරමුදල
            </h2>
            <p className="text-[15px] text-white/85 leading-relaxed">
              The Divitura Welfare Fund provides vital emergency relief, accessible member loans,
              children&apos;s scholarships, retirement support, and lifelong fellowship through the
              retired members&apos; association.
            </p>
          </div>

          <div id="divitura-schemes" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {DIVITURA_BENEFITS.map((item, idx) => {
              const Icon = DIVITURA_ICONS[idx % DIVITURA_ICONS.length];
              return (
                <article
                  key={item.id}
                  className="bg-white/[0.07] border border-white/15 rounded-sm p-6 flex flex-col justify-between backdrop-blur-[2px]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <div className="w-10 h-10 rounded-sm bg-white/10 flex items-center justify-center text-white">
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </div>
                      {item.amountHighlight && (
                        <span className="font-mono text-lg font-bold text-white tabular-nums">
                          {item.amountHighlight}
                        </span>
                      )}
                    </div>

                    <h3 className="text-base font-bold text-white leading-snug">
                      {item.titleSi}
                    </h3>
                    <p className="text-xs font-semibold text-white/80 mt-1 mb-3">
                      {item.titleEn}
                    </p>
                  </div>

                  <p className="text-xs text-white/75 leading-relaxed pt-3 border-t border-white/10">
                    {item.description}
                  </p>
                </article>
              );
            })}
          </div>

          <p className="text-xs text-white/70 mt-8">
            All Divitura Welfare Fund facilities and loan schemes are governed by applicable fund
            rules, membership standing, and committee approval.
          </p>
        </div>
      </section>
    </>
  );
}
