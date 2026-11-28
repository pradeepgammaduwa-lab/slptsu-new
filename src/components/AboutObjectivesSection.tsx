import { Globe2, ShieldCheck, Scale, Briefcase, HeartHandshake, BookOpen, Building } from 'lucide-react';
import { OBJECTIVES, UNI_HIGHLIGHTS, UNION_IMAGES } from '../data/unionData';
import { SafeImage } from './SafeImage';

const ABOUT_PILLARS = [
  {
    icon: ShieldCheck,
    titleSi: 'වෘත්තීය අයිතිවාසිකම් සුරැකීම',
    titleEn: "Protecting members' professional rights",
  },
  {
    icon: Scale,
    titleSi: 'සේවා ස්ථාන ගැටලුවලදී නියෝජනය',
    titleEn: 'Representing employees in workplace issues',
  },
  {
    icon: Briefcase,
    titleSi: 'ස්ථාන මාරු හා විනය කටයුතු සහාය',
    titleEn: 'Supporting members during transfers and disciplinary matters',
  },
  {
    icon: HeartHandshake,
    titleSi: 'සාමාජික සුබසාධනය ප්‍රවර්ධනය',
    titleEn: 'Promoting employee welfare',
  },
  {
    icon: BookOpen,
    titleSi: 'වෘත්තීය දැනුම සංවර්ධනය',
    titleEn: 'Developing professional knowledge',
  },
  {
    icon: Building,
    titleSi: 'ශක්තිමත් තැපැල් සේවයකට සහාය',
    titleEn: 'Supporting a strong and efficient postal service',
  },
];

export function AboutObjectivesSection() {
  return (
    <>
      {/* SECTION 4: ABOUT THE UNION */}
      <section id="about" className="py-20 lg:py-24 bg-white">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Editorial Narrative Column */}
            <div className="lg:col-span-7 flex flex-col justify-between">
              <div>
                <p className="text-xs font-semibold tracking-widest uppercase text-[#B51224] mb-3">
                  About SLPTSU · Institutional Profile
                </p>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-[#222222] tracking-tight mb-5">
                  අපගේ සංගමය
                </h2>
                <div className="w-14 h-[3px] bg-[#B51224] mb-6" aria-hidden="true" />

                <p className="text-base text-neutral-700 leading-[1.85] mb-4 max-w-prose">
                  ශ්‍රී ලංකා තැපැල් හා විදුලි සංදේශ සේවා සංගමය (SLPTSU) යනු ශ්‍රී ලංකා තැපැල්
                  දෙපාර්තමේන්තුවේ උප තැපැල් ස්ථානාධිපතිවරුන්ගේ සිට නියෝජ්‍ය තැපැල්පති ශ්‍රේණිය
                  දක්වා සුදුසුකම් ලත් නිලධාරීන් නියෝජනය කරන ස්ථාවර හා ශක්තිමත් ජාතික වෘත්තීය
                  සමිතියකි.
                </p>

                <p className="text-[15px] text-neutral-600 leading-[1.75] mb-8 max-w-prose">
                  As an established national trade union representing eligible officers of the Sri
                  Lanka Postal Department, SLPTSU unites officers nationwide to safeguard service
                  dignity, champion fair administration, deliver structured member welfare, and
                  strengthen Sri Lanka’s public postal service.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 border-t border-neutral-200">
                {ABOUT_PILLARS.map((pillar) => {
                  const Icon = pillar.icon;
                  return (
                    <div key={pillar.titleEn} className="flex items-start gap-3">
                      <Icon
                        className="w-4 h-4 text-[#B51224] mt-1 shrink-0"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="text-sm font-semibold text-[#222222] leading-snug">
                          {pillar.titleSi}
                        </p>
                        <p className="text-xs text-neutral-600 mt-0.5 leading-relaxed">
                          {pillar.titleEn}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Documentary Visual Column */}
            <div className="lg:col-span-5 flex flex-col">
              <div className="relative flex-1 min-h-[320px] rounded-sm overflow-hidden border border-neutral-200 bg-[#F5F5F5]">
                <SafeImage
                  src={UNION_IMAGES.about}
                  alt="Sri Lankan postal service officers reviewing official administrative registers together in Colombo"
                  className="w-full h-full object-cover"
                  fallbackLabel="SLPTSU Collective Representation"
                />
              </div>
              <p className="text-xs text-neutral-500 mt-3 leading-relaxed">
                Sri Lanka Postal and Telecommunication Service Union — collective representation,
                administrative diligence, and member solidarity across every postal district.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7: OBJECTIVES AND SERVICES */}
      <section id="objectives" className="py-20 lg:py-24 bg-[#F5F5F5] border-y border-neutral-200/80">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold tracking-widest uppercase text-[#B51224] mb-3">
              Mandate &amp; Core Services
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#222222] tracking-tight mb-4">
              අපගේ අරමුණු සහ මෙහෙවර
            </h2>
            <p className="text-[15px] text-neutral-600 leading-relaxed">
              Seven foundational pillars guiding SLPTSU’s trade union representation, member
              advocacy, professional development, and national public service commitment.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {OBJECTIVES.map((item) => (
              <article
                key={item.number}
                className="bg-white border border-neutral-200 rounded-sm p-6 flex flex-col justify-between transition-colors duration-150 hover:border-[#B51224]/50"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-4 pb-4 mb-4 border-b border-neutral-100">
                    <span className="font-mono text-sm font-semibold text-[#B51224] tabular-nums">
                      {item.number}
                    </span>
                    <span className="text-xs text-neutral-500 font-medium text-right">
                      {item.titleEn}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-[#222222] leading-snug mb-3">
                    {item.titleSi}
                  </h3>
                  <p className="text-sm text-neutral-600 leading-[1.75]">
                    {item.descriptionSi}
                  </p>
                </div>
                <p className="text-xs text-neutral-500 mt-5 pt-4 border-t border-neutral-100 leading-relaxed">
                  {item.descriptionEn}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 8: INTERNATIONAL AFFILIATION (UNI GLOBAL UNION) */}
      <section id="international" className="py-20 lg:py-24 bg-white">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-widest uppercase text-[#B51224] mb-3">
                International Affiliation
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#222222] tracking-tight mb-4">
                ජාත්‍යන්තර සබඳතා
              </h2>
              <div className="w-14 h-[3px] bg-[#B51224] mb-6" aria-hidden="true" />

              <div className="bg-[#222222] text-white p-6 rounded-sm mb-6">
                <div className="flex items-center gap-3 mb-3">
                  <Globe2 className="w-5 h-5 text-[#E84556] shrink-0" aria-hidden="true" />
                  <h3 className="text-lg font-bold tracking-tight">UNI Global Union</h3>
                </div>
                <p className="text-sm text-white/85 leading-relaxed">
                  UNI Global Union is an international trade union network representing workers in
                  service sectors worldwide. The Sri Lanka Postal and Telecommunication Service
                  Union (SLPTSU) is affiliated with this international network.
                </p>
              </div>

              <p className="text-sm text-neutral-600 leading-[1.8]">
                ලොව පුරා සේවා ක්ෂේත්‍රයේ සේවකයින් නියෝජනය කරන ජාත්‍යන්තර වෘත්තීය සමිති ජාලයක් වන
                UNI Global Union සමඟ අනුබද්ධිතව කටයුතු කරමින්, ජාත්‍යන්තර සහයෝගීතාව සහ නවීන වෘත්තීය
                සමිති ප්‍රමිතීන් වෙත SLPTSU සම්බන්ධ වී සිටී.
              </p>
            </div>

            <div className="lg:col-span-7">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {UNI_HIGHLIGHTS.map((highlight) => (
                  <div
                    key={highlight.titleEn}
                    className="p-5 bg-[#F5F5F5] border border-neutral-200/90 rounded-sm"
                  >
                    <p className="text-sm font-bold text-[#222222]">{highlight.titleSi}</p>
                    <p className="text-xs font-semibold text-[#800D1B] mt-0.5 mb-2">
                      {highlight.titleEn}
                    </p>
                    <p className="text-xs text-neutral-600 leading-relaxed">
                      {highlight.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
