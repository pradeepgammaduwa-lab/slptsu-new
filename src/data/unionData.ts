import type {
  BenefitItem,
  ContactInfo,
  DivituraBenefit,
  HistoryEra,
  Leader,
  NewsArticle,
  NewsCategory,
  ObjectiveItem,
  PublicationCategory,
  PublicationItem,
} from '../types';

export const UNION_IMAGES = {
  hero: '/assets/aistudio/1795581919379_de608c8b.jpg',
  about: '/assets/aistudio/WhatsApp_Image_2026-11-29_at_10.08.38_AM_abb118b4.jpeg',
  meeting: '/src/assets/images/news_general_meeting_1795569625784.jpg',
  workshop: '/src/assets/images/news_training_workshop_1795569625649.jpg',
  postbox: '/src/assets/images/news_heritage_postbox_1795569625951.jpg',
} as const;

export interface SlideItem {
  id: string;
  src: string;
  objectPosition: string;
  altSi: string;
  altEn: string;
  altTa: string;
}

export const HERO_SLIDESHOW_IMAGES: SlideItem[] = [
  {
    id: 'slide-1',
    src: '/assets/aistudio/1795678006579_21439d10.jpg',
    objectPosition: 'center center',
    altSi: 'ශ්‍රී ලංකා තැපැල් සහ විදුලි සංදේශ සේවා සංගමය නිල ලාංඡනය සහ බැනරය',
    altEn: 'SLPTSU official crimson and gold banner and emblem',
    altTa: 'SLPTSU அதிகாரப்பூர்வ சிகப்பு மற்றும் தங்கம் கொடி மற்றும் இலச்சினை',
  },
  {
    id: 'slide-2',
    src: '/assets/aistudio/1795678167642_16a62f23.jpg',
    objectPosition: 'center center',
    altSi: '61 වන සංවත්සර මහා සම්මේලනයේ විධායක නිලධාරීන් සහ වේදිකාව',
    altEn: '61st Annual General Conference stage and executive committee officers',
    altTa: '61வது ஆண்டு பொது மாநாட்டு மேடை සහ நிறைவேற்றுக் குழு அதிகாரிகள்',
  },
  {
    id: 'slide-3',
    src: '/assets/aistudio/Screenshot_20261126_125834_Lite_e86cf23e.jpg',
    objectPosition: 'center center',
    altSi: 'ශ්‍රී ලංකා තැපැල් හා විදුලි සංදේශ සේවා සංගමයේ සාමාජිකයින් රැස්වීමකදී',
    altEn: 'SLPTSU members and delegates gathered together in assembly hall',
    altTa: 'SLPTSU உறுப்பினர்கள் மற்றும் பிரதிநிதிகள் கூட்ட அரங்கில் ஒன்று கூடினர்',
  },
  {
    id: 'slide-4',
    src: '/assets/aistudio/1795678151518_50c868ce.jpg',
    objectPosition: 'center center',
    altSi: 'සංගමයේ නායකයෙක් 61 වන මහා සම්මේලනයේදී කතා කරමින්',
    altEn: 'Union leader speaking at the 61st Annual General Conference podium',
    altTa: '61வது ஆண்டு பொது மாநாட்டு மேடையில் உரையாற்றும் தொழிற்சங்க தலைவர்',
  },
  {
    id: 'slide-5',
    src: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_4.15.28_AM__1__45de747c.jpeg',
    objectPosition: 'center center',
    altSi: 'ශ්‍රී ලංකා තැපැල් සහ විදුලි සංදේශ සේවා සංගමයේ සාමාජිකයින් සහ නායකයින් රැස්වීමකදී',
    altEn: 'SLPTSU members and union leaders gathered at conference',
    altTa: 'SLPTSU உறுப்பினர்கள் மற்றும் சங்க தலைவர்கள் கூட்டத்தில்',
  },
  {
    id: 'slide-6',
    src: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_4.15.28_AM__2__89de0a01.jpeg',
    objectPosition: 'center center',
    altSi: 'සංගමයේ නායකයින් සහ ජාත්‍යන්තර නියෝජිතයින් සමරු තිළිණ හුවමාරු කරගනිමින්',
    altEn: 'Union leaders and international representatives exchanging tokens of appreciation',
    altTa: 'சங்க தலைவர்களும் சர்வதேச பிரதிநிதிகளும் நினைவு பரிசுகளை பரிமாறிக்கொள்கின்றனர்',
  },
  {
    id: 'slide-7',
    src: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_4.15.28_AM_51fed7ba.jpeg',
    objectPosition: 'center center',
    altSi: 'ශ්‍රී ලංකා තැපැල් හා විදුලි සංදේශ සේවා සංගමයේ නිල බැනරය සමඟ සාමාජිකයින් පෙරහැරේ',
    altEn: 'SLPTSU members holding official union banner during rally',
    altTa: 'SLPTSU உறுப்பினர்கள் அதிகாரப்பூர்வ சங்க பதாகையுடன் பேரணியில்',
  },
];

export const HISTORY_ERAS: HistoryEra[] = [
  {
    id: '1953',
    periodLabel: '1953',
    periodSi: '1953 — ආරම්භය',
    titleEn: 'Founding in Kandy',
    titleSi: 'මහනුවර නිසාඩොන් හෝටලයේදී ඇරඹි ගමන් මඟ',
    organizationName: 'All Ceylon Postmasters Association',
    locationNote: 'Nisadon Hotel, Kandy · Under the leadership of S.W.R.D. Bandaranaike',
    summarySi:
      '1953 වසරේදී මහනුවර නිසාඩොන් හෝටලයේදී එස්. ඩබ්ලිව්. ආර්. ඩී. බණ්ඩාරනායක මහතාගේ නායකත්වයෙන් සමස්ත ලංකා තැපැල් ස්ථානාධිපතිවරුන්ගේ සංගමය (All Ceylon Postmasters Association) ලෙස ආරම්භ විය.',
    summaryEn:
      'Originated in 1953 at Nisadon Hotel, Kandy, under the leadership of S.W.R.D. Bandaranaike as the All Ceylon Postmasters Association.',
    membershipScope: 'Founding membership included officers from the Postmaster grade up to the Deputy Postmaster General grade.',
  },
  {
    id: 'later',
    periodLabel: 'Later',
    periodSi: 'පසුව — ස්වාධීන වෘත්තීය සමිතිය',
    titleEn: 'Independent Trade Union Era',
    titleSi: 'ශ්‍රී ලංකා තැපැල් ස්ථානාධිපතිවරුන්ගේ සංගමය',
    organizationName: 'Sri Lanka Postmasters Association',
    locationNote: 'Independent National Trade Union',
    summarySi:
      'පසුකාලීනව ස්වාධීන වෘත්තීය සමිතියක් ලෙස ශ්‍රී ලංකා තැපැල් ස්ථානාධිපතිවරුන්ගේ සංගමය (Sri Lanka Postmasters Association) නමින් ක්‍රියාත්මක වෙමින් සාමාජික අයිතිවාසිකම් වෙනුවෙන් පෙනී සිටියේය.',
    summaryEn:
      'Functioned as an independent trade union under the name Sri Lanka Postmasters Association, representing postal officers across the island.',
    membershipScope: 'Unified independent voice for postal service officers across Sri Lanka.',
  },
  {
    id: 'present',
    periodLabel: 'Present',
    periodSi: 'වර්තමානය — SLPTSU',
    titleEn: 'Sri Lanka Postal and Telecommunication Service Union',
    titleSi: 'ශ්‍රී ලංකා තැපැල් හා විදුලි සංදේශ සේවා සංගමය',
    organizationName: 'Sri Lanka Postal and Telecommunication Service Union (SLPTSU)',
    locationNote: 'Colombo 01, Sri Lanka · Affiliated with UNI Global Union',
    summarySi:
      'වර්තමානයේ ශ්‍රී ලංකා තැපැල් හා විදුලි සංදේශ සේවා සංගමය (SLPTSU) ලෙස ක්‍රියාත්මක වන අතර, උප තැපැල් ස්ථානාධිපතිවරුන්ගේ සිට නියෝජ්‍ය තැපැල්පති ශ්‍රේණිය දක්වා සුදුසුකම් ලත් නිලධාරීන් සඳහා සාමාජිකත්වය විවෘතව පවතී.',
    summaryEn:
      'Operates today as the Sri Lanka Postal and Telecommunication Service Union (SLPTSU), championing professional dignity, rights, and member welfare nationwide.',
    membershipScope: 'Membership eligibility extends from Sub Postmasters to Deputy Postmasters General.',
  },
];

export const PIONEERS = {
  foundingPresident: 'P.A.P. Wijesuriya',
  pioneeringLeaders: [
    'K.L. Rudrigu',
    'P. Galle',
    'K. Batuwantudawa',
    'V. Vivekanandalingam',
    'S.K. Dayananda',
    'R.V.N. Gunawardhana',
    'A.M. Chandrasekarabanda',
    'H.M.S.B. Senanayake',
  ],
  unionSongComposer: 'W. Amaradasa',
};

export const INITIAL_LEADERS: Leader[] = [
  {
    id: 'chief-president',
    roleEn: 'Chief President',
    roleSi: 'ප්‍රධාන සභාපති',
    name: 'K.M. Chinthaka Bandara',
    photoUrl: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_5.15.05_AM_1a9cc7a9.jpeg',
  },
  {
    id: 'general-secretary',
    roleEn: 'General Secretary',
    roleSi: 'ප්‍රධාන ලේකම්',
    name: 'G.K.P. Dharmadasa',
    photoUrl: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_5.15.06_AM_53941d84.jpeg',
  },
  {
    id: 'chief-treasurer',
    roleEn: 'Chief Treasurer',
    roleSi: 'ප්‍රධාන භාණ්ඩාගාරික',
    name: 'H.G. Pradeep Kumara',
    photoUrl: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_5.15.06_AM__1__5715aa2b.jpeg',
  },
  {
    id: 'chief-editor',
    roleEn: 'Chief Editor',
    roleSi: 'ප්‍රධාන සංස්කාරක',
    name: 'M.M.A.N. Jayashantha',
    photoUrl: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_5.15.06_AM__2__ca364fe9.jpeg',
  },
];

export const OBJECTIVES: ObjectiveItem[] = [
  {
    number: '01',
    titleSi: 'සාමාජික අයිතිවාසිකම් ආරක්ෂා කිරීම',
    titleEn: 'Protecting Members’ Professional Rights',
    descriptionSi: 'තැපැල් දෙපාර්තමේන්තුවේ නිලධාරීන්ගේ සේවා අයිතිවාසිකම්, වරප්‍රසාද සහ ගෞරවනීය වෘත්තීය තත්ත්වය ආරක්ෂා කිරීම.',
    descriptionEn: 'Safeguarding service rights, entitlements, and professional standing of eligible postal officers.',
  },
  {
    number: '02',
    titleSi: 'වෘත්තීය ගැටලු සඳහා මැදිහත්වීම',
    titleEn: 'Workplace & Disciplinary Representation',
    descriptionSi: 'සේවා ස්ථානයේ මතුවන ගැටලු සහ විනය කටයුතුවලදී සාමාජිකයින් වෙනුවෙන් සාධාරණ මැදිහත්වීම හා නියෝජනය.',
    descriptionEn: 'Representing members fairly in workplace disputes, administrative inquiries, and disciplinary matters.',
  },
  {
    number: '03',
    titleSi: 'ස්ථාන මාරු සම්බන්ධ සහාය',
    titleEn: 'Transfer & Placement Assistance',
    descriptionSi: 'වාර්ෂික හා විශේෂ ස්ථාන මාරු ක්‍රියාවලීන්හිදී සාමාජිකයින්ට සාධාරණ සහ විනිවිදභාවයෙන් යුත් සහාය ලබාදීම.',
    descriptionEn: 'Supporting members during annual and special transfer procedures with transparent advocacy.',
  },
  {
    number: '04',
    titleSi: 'සාමාජික දැනුම හා වෘත්තීය සංවර්ධනය',
    titleEn: 'Professional Knowledge & Development',
    descriptionSi: 'සාමාජිකයින්ගේ පරිපාලනමය දැනුම, වෘත්තීය කුසලතා සහ නායකත්ව හැකියාවන් වර්ධනය කිරීමේ වැඩසටහන්.',
    descriptionEn: 'Advancing administrative expertise, modern service competencies, and trade union education.',
  },
  {
    number: '05',
    titleSi: 'තැපැල් මතය හරහා අදහස් හුවමාරුව',
    titleEn: 'Dialogue Through “Thapal Mathaya”',
    descriptionSi: 'සංගමයේ ප්‍රකාශන සහ තැපැල් මතය හරහා සාමාජික අදහස්, යෝජනා සහ වෘත්තීය සංවාදයන් පෝෂණය කිරීම.',
    descriptionEn: 'Fostering constructive professional discourse and member perspectives through union communications.',
  },
  {
    number: '06',
    titleSi: 'දෙපාර්තමේන්තුවේ නිවැරදි ක්‍රියාකාරිත්වයට සහාය',
    titleEn: 'Strengthening Postal Department Efficiency',
    descriptionSi: 'මහජන සේවාවක් ලෙස ශ්‍රී ලංකා තැපැල් දෙපාර්තමේන්තුවේ කාර්යක්ෂම හා නිවැරදි ක්‍රියාකාරිත්වය සඳහා දායක වීම.',
    descriptionEn: 'Contributing constructively toward a strong, accountable, and efficient national postal service.',
  },
  {
    number: '07',
    titleSi: 'පොදු සමාජීය ප්‍රශ්නවලදී මැදිහත්වීම',
    titleEn: 'Engagement on Public & Social Issues',
    descriptionSi: 'වගකිවයුතු ජාතික වෘත්තීය සමිතියක් ලෙස පොදු සමාජීය කරුණු සහ මහජන සුබසිද්ධිය වෙනුවෙන් පෙනී සිටීම.',
    descriptionEn: 'Standing responsibly on broader social justice and public welfare issues affecting working families.',
  },
];

export const UNI_HIGHLIGHTS = [
  {
    titleEn: "Workers' Rights",
    titleSi: 'සේවක අයිතිවාසිකම්',
    detail: 'Advocating globally recognized labour standards, collective representation, and dignity at work.',
  },
  {
    titleEn: 'Better Working Conditions',
    titleSi: 'වඩා හොඳ සේවා පරිසරයක්',
    detail: 'Sharing global best practices for safe, fair, and sustainable postal and service-sector workplaces.',
  },
  {
    titleEn: 'Social Justice',
    titleSi: 'සමාජ සාධාරණත්වය',
    detail: 'Standing alongside global service-sector unions in defense of equitable public services and fairness.',
  },
  {
    titleEn: "Women's Leadership",
    titleSi: 'කාන්තා නායකත්වය',
    detail: 'Encouraging equal participation and strong representation of women officers in union governance.',
  },
  {
    titleEn: 'Youth Leadership',
    titleSi: 'තරුණ නායකත්වය',
    detail: 'Empowering emerging postal officers to take active roles in shaping the future of the union.',
  },
  {
    titleEn: 'International Workshops & Cooperation',
    titleSi: 'ජාත්‍යන්තර වැඩමුළු හා සහයෝගීතාව',
    detail: 'Knowledge exchange, capacity-building programmes, and regional trade union solidarity.',
  },
];

export const MEMBER_BENEFITS: BenefitItem[] = [
  {
    id: 'death',
    titleEn: 'Member Death Assistance',
    titleSi: 'සාමාජික මරණාධාර ප්‍රතිලාභය',
    amount: 'Rs. 150,000',
    typeNote: 'Welfare Grant',
    conditions: 'Provided to eligible next of kin upon the demise of a member, subject to union rules and verification.',
  },
  {
    id: 'full-disability',
    titleEn: 'Full Disability Assistance',
    titleSi: 'පූර්ණ ආබාධිතා ආධාරය',
    amount: 'Rs. 50,000',
    typeNote: 'Welfare Assistance',
    conditions: 'Financial relief extended to members facing certified permanent full disability, subject to committee approval.',
  },
  {
    id: 'hospitalization',
    titleEn: 'Hospitalization Assistance',
    titleSi: 'රෝහල්ගත වීමේ ආධාරය',
    amount: 'Rs. 5,000',
    typeNote: 'Up to 10 days maximum',
    conditions: 'Rs. 5,000, subject to the applicable maximum period of 10 days and supporting medical documentation.',
  },
  {
    id: 'disease-disability',
    titleEn: 'Disease / Disability Assistance',
    titleSi: 'රෝගාබාධ / ආබාධිතා ආධාරය',
    amount: 'Rs. 50,000',
    typeNote: 'Medical Relief',
    conditions: 'Assistance toward qualifying serious illness or disability cases under applicable union eligibility rules.',
  },
  {
    id: 'marriage',
    titleEn: 'Marriage Assistance',
    titleSi: 'විවාහ ආධාර ණය පහසුකම',
    amount: 'Rs. 50,000',
    typeNote: 'Provided as a Loan',
    conditions: 'Rs. 50,000 provided as a member loan subject to applicable union repayment and eligibility conditions.',
  },
  {
    id: 'special-education',
    titleEn: 'Special Education Assistance for Children',
    titleSi: 'දරුවන්ගේ විශේෂ අධ්‍යාපන ආධාරය',
    amount: 'Rs. 50,000',
    typeNote: 'Non-Refundable Grant',
    conditions: 'Rs. 50,000 awarded as a non-refundable grant to support special educational needs of members’ children.',
  },
];

export const DIVITURA_BENEFITS: DivituraBenefit[] = [
  {
    id: 'disaster',
    titleEn: 'Emergency Disaster Assistance',
    titleSi: 'හදිසි ආපදා ආධාර',
    description: 'Rapid solidarity relief to support members and families impacted by sudden natural or personal disasters.',
  },
  {
    id: 'medium-loan',
    titleEn: 'Medium-Term Loan',
    titleSi: 'මධ්‍යකාලීන ණය පහසුකම',
    amountHighlight: 'Rs. 50,000',
    description: 'Structured medium-term financial assistance of Rs. 50,000 to help members meet planned household commitments.',
  },
  {
    id: 'immediate-loan',
    titleEn: 'Immediate Loan',
    titleSi: 'ක්ෂණික ණය පහසුකම',
    amountHighlight: 'Rs. 25,000',
    description: 'Accessible Rs. 25,000 immediate loan facility designed for urgent short-term member financial needs.',
  },
  {
    id: 'retirement',
    titleEn: 'Divitura Retirement Programmes',
    titleSi: 'දිවිතුර විශ්‍රාම ප්‍රතිලාභ වැඩසටහන්',
    description: 'Dedicated retirement benefits delivered through Divitura retirement programmes honoring years of dedicated service.',
  },
  {
    id: 'scholarships',
    titleEn: "Scholarships for Members' Children",
    titleSi: 'සාමාජික දරුවන් සඳහා ශිෂ්‍යත්ව',
    description: 'Educational scholarship support encouraging academic excellence among the children of SLPTSU members.',
  },
  {
    id: 'dependants-death',
    titleEn: 'Death Assistance for Members or Dependants',
    titleSi: 'සාමාජිකයින්ගේ හෝ යැපෙන්නන්ගේ අභාවයේදී ආධාර',
    description: 'Compassionate financial support extended during bereavement of a member or qualifying dependants.',
  },
  {
    id: 'retired-assoc',
    titleEn: "Access to the Retired Members' Association",
    titleSi: 'විශ්‍රාමික සාමාජික සංගමයට සම්බන්ධ වීමේ අවස්ථාව',
    description: 'Continued fellowship, representation, and welfare community access upon retirement from the postal service.',
  },
];

export const MEMBERSHIP_REQUIREMENTS = [
  {
    index: '01',
    en: 'Current service grade and date of appointment to that grade.',
    si: 'වර්තමාන සේවා ශ්‍රේණිය සහ එම ශ්‍රේණියට පත් වූ දිනය.',
  },
  {
    index: '02',
    en: 'Seniority number.',
    si: 'ජ්‍යෙෂ්ඨතා අංකය.',
  },
  {
    index: '03',
    en: 'Date of birth.',
    si: 'උපන් දිනය.',
  },
  {
    index: '04',
    en: 'National Identity Card number.',
    si: 'ජාතික හැඳුනුම්පත් අංකය.',
  },
  {
    index: '05',
    en: 'Salary slip and service number.',
    si: 'වැටුප් පත්‍රිකාව සහ සේවා අංකය.',
  },
  {
    index: '06',
    en: 'Full name, designation and workplace.',
    si: 'සම්පූර්ණ නම, තනතුර සහ සේවා ස්ථානය.',
  },
  {
    index: '07',
    en: "Applicant's signature and date.",
    si: 'අයදුම්කරුගේ අත්සන සහ දිනය.',
  },
];

export const NEWS_CATEGORIES: NewsCategory[] = [
  'Union News',
  'Official Announcements',
  'Meetings',
  'Training Programmes',
  'Elections',
  'Member Welfare',
  'Important Circulars',
];

export const INITIAL_NEWS: NewsArticle[] = [
  {
    id: 'news-rajya-sewa-2026',
    title: 'State Services Trade Union Center Inaugurated!',
    titleSi: 'රාජ්‍ය සේවා වෘත්තීය සමිති මධ්‍යස්ථානය ආරම්භ කළ වගයි!',
    titleTa: 'அரசு சேவை தொழிற்சங்க மையம் ஆரம்பிக்கப்பட்டுள்ளது!',
    date: '2026-11-27',
    category: 'Union News',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-11-27_at_9.24.24_AM__1__c9051775.jpeg',
    excerpt: 'රාජ්‍ය සේවකයන්ගේ අයිතිවාසිකම්, වෘත්තීය ගරුත්වය සහ සාධාරණ සේවා කොන්දේසි සුරක්ෂිත කිරීමේ අරමුණින් රාජ්‍ය සේවා වෘත්තීය සමිති මධ්‍යස්ථානය ආරම්භ කර ඇත.',
    excerptSi: 'රාජ්‍ය සේවකයන්ගේ අයිතිවාසිකම්, වෘත්තීය ගරුත්වය සහ සාධාරණ සේවා කොන්දේසි සුරක්ෂිත කිරීමේ අරමුණින් රාජ්‍ය සේවා වෘත්තීය සමිති මධ්‍යස්ථානය ආරම්භ කර ඇත.',
    excerptTa: 'அரசு ஊழியர்களின் உரிமைகள், தொழில்சார் கௌரவம் மற்றும் நியாயமான சேவை நிலைமைகளைப் பாதுகாக்கும் நோக்கில் அரசு சேவை தொழிற்சங்க மையம் ஆரம்பிக்கப்பட்டுள்ளது.',
    content: 'රාජ්‍ය සේවකයන්ගේ අයිතිවාසිකම්, වෘත්තීය ගරුත්වය සහ සාධාරණ සේවා කොන්දේසි සුරක්ෂිත කිරීමේ අරමුණින් රාජ්‍ය සේවා වෘත්තීය සමිති මධ්‍යස්ථානය ආරම්භ කර ඇත.\n\nරාජ්‍ය සේවයේ විවිධ ක්ෂේත්‍ර නියෝජනය කරන වෘත්තීය සමිති අතර සහයෝගීතාව, එකමුතුකම සහ සාමූහික ක්‍රියාකාරීත්වය ශක්තිමත් කිරීම මෙම මධ්‍යස්ථානය පිහිටුවීමේ ප්‍රධාන අරමුණ වේ.\n\nවෘත්තීය සමිති ව්‍යාපාරයේ ශක්තිය පවතින්නේ සාමාජිකයන්ගේ එකමුතුකම තුළය. ඒ අනුව විවිධ වෘත්තීය ක්ෂේත්‍රවල සේවක ගැටලු සාමූහිකව හඳුනාගෙන, ඒ වෙනුවෙන් සාධාරණ විසඳුම් ලබාගැනීම සඳහා ඒකාබද්ධ හඬක් ගොඩනැගීම මෙම නව මධ්‍යස්ථානයේ අපේක්ෂාවයි.\n\nරාජ්‍ය සේවයේ ගුණාත්මකභාවය, සේවක අභිමානය සහ වෘත්තීය අයිතිවාසිකම් වෙනුවෙන් සාමූහිකව කටයුතු කිරීමේ නව ගමනකට මෙය ආරම්භයක් වනු ඇත.',
    contentSi: 'රාජ්‍ය සේවකයන්ගේ අයිතිවාසිකම්, වෘත්තීය ගරුත්වය සහ සාධාරණ සේවා කොන්දේසි සුරක්ෂිත කිරීමේ අරමුණින් රාජ්‍ය සේවා වෘත්තීය සමිති මධ්‍යස්ථානය ආරම්භ කර ඇත.\n\nරාජ්‍ය සේවයේ විවිධ ක්ෂේත්‍ර නියෝජනය කරන වෘත්තීය සමිති අතර සහයෝගීතාව, එකමුතුකම සහ සාමූහික ක්‍රියාකාරීත්වය ශක්තිමත් කිරීම මෙම මධ්‍යස්ථානය පිහිටුවීමේ ප්‍රධාන අරමුණ වේ.\n\nවෘත්තීය සමිති ව්‍යාපාරයේ ශක්තිය පවතින්නේ සාමාජිකයන්ගේ එකමුතුකම තුළය. ඒ අනුව විවිධ වෘත්තීය ක්ෂේත්‍රවල සේවක ගැටලු සාමූහිකව හඳුනාගෙන, ඒ වෙනුවෙන් සාධාරණ විසඳුම් ලබාගැනීම සඳහා ඒකාබද්ධ හඬක් ගොඩනැගීම මෙම නව මධ්‍යස්ථානයේ අපේක්ෂාවයි.\n\nරාජ්‍ය සේවයේ ගුණාත්මකභාවය, සේවක අභිමානය සහ වෘත්තීය අයිතිවාසිකම් වෙනුවෙන් සාමූහිකව කටයුතු කිරීමේ නව ගමනකට මෙය ආරම්භයක් වනු ඇත.',
    contentTa: 'அரசு ஊழியர்களின் உரிமைகள், தொழில்சார் கௌரவம் மற்றும் நியாயமான சேவை நிலைமைகளைப் பாதுகாக்கும் நோக்கில் அரசு சேவை தொழிற்சங்க மையம் ஆரம்பிக்கப்பட்டுள்ளது.\n\nஅரசு சேவையின் பல்வேறு துறைகளைப் பிரதிநிதித்துவப்படுத்தும் தொழிற்சங்கங்களுக்கு இடையே ஒத்துழைப்பு, ஒற்றுமை மற்றும் கூட்டுச் செயல்பாட்டை வலுப்படுத்துவதே இந்த மையத்தை நிறுவுவதன் முக்கிய நோக்கமாகும்.\n\nதொழிற்சங்க இயக்கத்தின் பலம் உறுப்பினர்களின் ஒற்றுமையிலია தந்துள்ளது. அதற்கமைய பல்வேறு தொழில் துறைகளின் ஊழியர்களின் பிரச்சினைகளை கூட்டாக அடையாளம் கண்டு, அவற்றுக்கு நியாயமான தீர்வுகளைப் பெற்றுக்கொள்வதற்காக ஒருங்கிணைந்த குரலை உருவாக்குவதே இந்த புதிய மையத்தின் எதிர்பார்ப்பாகும்.\n\nஅரசு சேவையின் தரம், ஊழியர்களின் பெருமை மற்றும் தொழில்சார் உரிமைகளுக்காக கூட்டாகச் செயல்படுவதற்கான ஒரு புதிய பயணத்திற்கு இது தொடக்கமாக அமையும்.',
    status: 'published',
    sourceLanguage: 'si',
    translationStatus: 'Approved',
    isDemo: false,
  },
  {
    id: 'news-leadership-training-2026',
    title: 'Leadership Training Workshop – 17.10.2026',
    titleSi: 'නායකත්ව පුහුණු වැඩසටහන – 2026.10.17',
    titleTa: 'தலைமைத்துவ பயிற்சிப் பட்டறை – 17.10.2026',
    date: '2026-10-17',
    category: 'Training Programmes',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-11-27_at_9.24.24_AM_1e044c67.jpeg',
    excerpt: 'නායකත්ව හැකියාවන් වර්ධනය කරමින් වෘත්තීය සමිති ක්‍රියාකාරීත්වය ශක්තිමත් කිරීමේ අරමුණින් පැවැත්වූ නායකත්ව පුහුණු වැඩසටහනේ විශේෂ අවස්ථා.',
    excerptSi: 'නායකත්ව හැකියාවන් වර්ධනය කරමින් වෘත්තීය සමිති ක්‍රියාකාරීත්වය ශක්තිමත් කිරීමේ අරමුණින් පැවැත්වූ නායකත්ව පුහුණු වැඩසටහනේ විශේෂ අවස්ථා.',
    excerptTa: 'தலைமைத்துவ திறன்களை வளர்த்துக்கொள்வதன் மூலம் தொழிற்சங்க செயல்பாட்டை வலுப்படுத்தும் நோக்கில் நடத்தப்பட்ட தலைமைத்துவ பயிற்சிப் பட்டறையின் சிறப்புக் காட்சிகள்.',
    content: 'නායකත්ව හැකියාවන් වර්ධනය කරමින් වෘත්තීය සමිති ක්‍රියාකාරීත්වය ශක්තිමත් කිරීමේ අරමුණින් පැවැත්වූ නායකත්ව පුහුණු වැඩසටහනේ විශේෂ අවස්ථා.\n\n2026 ඔක්තෝබර් මස 17 වන දින පැවැත්වූ මෙම පුහුණු වැඩසටහන තුළින් නායකත්ව කුසලතා, කණ්ඩායම් ක්‍රියාකාරීත්වය, සන්නිවේදන හැකියාවන් සහ වෘත්තීය සමිති වගකීම් පිළිබඳ දැනුම හා අවබෝධය වර්ධනය කරගැනීමට අවස්ථාව සැලසිණි.\n\nවෘත්තීය සමිති ව්‍යාපාරයේ ඉදිරි ගමන වෙනුවෙන් දැනුමෙන්, කුසලතාවයෙන් සහ නිවැරදි දැක්මකින් යුත් නායකත්වයක් ගොඩනැගීම මෙවැනි වැඩසටහන්වල ප්‍රධාන අරමුණයි.',
    contentSi: 'නායකත්ව හැකියාවන් වර්ධනය කරමින් වෘත්තීය සමිති ක්‍රියාකාරීත්වය ශක්තිමත් කිරීමේ අරමුණින් පැවැත්වූ නායකත්ව පුහුණු වැඩසටහනේ විශේෂ අවස්ථා.\n\n2026 ඔක්තෝබර් මස 17 වන දින පැවැත්වූ මෙම පුහුණු වැඩසටහන තුළින් නායකත්ව කුසලතා, කණ්ඩායම් ක්‍රියාකාරීත්වය, සන්නිවේදන හැකියාවන් සහ වෘත්තීය සමිති වගකීම් පිළිබඳ දැනුම හා අවබෝධය වර්ධනය කරගැනීමට අවස්ථාව සැලසිණි.\n\nවෘත්තීය සමිති ව්‍යාපාරයේ ඉදිරි ගමන වෙනුවෙන් දැනුමෙන්, කුසලතාවයෙන් සහ නිවැරදි දැක්මකින් යුත් නායකත්වයක් ගොඩනැගීම මෙවැනි වැඩසටහන්වල ප්‍රධාන අරමුණයි.',
    contentTa: 'தலைமைத்துவ திறன்களை வளர்த்துக்கொள்வதன் மூலம் தொழிற்சங்க செயல்பாட்டை வலுப்படுத்தும் நோக்கில் நடத்தப்பட்ட தலைமைத்துவ பயிற்சிப் பட்டறையின் சிறப்புக் காட்சிகள்.\n\n2026 அக்டோபர் 17 அன்று நடைபெற்ற இந்தப் பயிற்சிப் பட்டறை மூலம் தலைமைத்துவ திறன்கள், குழுப்பணி, தொடர்பு திறன்கள் மற்றும் தொழிற்சங்க பொறுப்புகள் பற்றிய அறிவையும் புரிதலையும் வளர்த்துக்கொள்ள வாய்ப்பளிக்கப்பட்டது.\n\nதொழிற்சங்க இயக்கத்தின் எதிர்காலப் பயணத்திற்காக அறிவாற்றல், திறமை மற்றும் சரியான பார்வையைக் கொண்ட ஒரு தலைமையை உருவாக்குவதே இத்தகைய நிகழ்ச்சிகளின் முக்கிய நோக்கமாகும்.',
    status: 'published',
    sourceLanguage: 'si',
    translationStatus: 'Approved',
    isDemo: false,
  },
  {
    id: 'news-uni-ap-conference-2026',
    title: 'UNI Asia & Pacific – Post & Logistics Conference 2026',
    titleSi: 'UNI Asia & Pacific – Post & Logistics Conference 2026',
    titleTa: 'UNI ஆசியா & பசிபிக் – தபால் & தளவாட மாநாடு 2026',
    date: '2026-08-27',
    category: 'Union News',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-11-27_at_9.24.21_AM__3__fc8b9dbe.jpeg',
    excerpt: '2026 අගෝස්තු මස 26 සහ 27 දෙදින කොළඹ Hilton හෝටලයේදී පැවැත්වූ UNI Asia & Pacific Post & Logistics Conference සඳහා ජාත්‍යන්තර තැපැල් හා ලොජිස්ටික්ස් ක්ෂේත්‍රයේ වෘත්තීය සමිති නියෝජිතයන් සහ ක්ෂේත්‍රයේ ප්‍රමුඛ පාර්ශ්වකරුවන් එක්වූහ.',
    excerptSi: '2026 අගෝස්තු මස 26 සහ 27 දෙදින කොළඹ Hilton හෝටලයේදී පැවැත්වූ UNI Asia & Pacific Post & Logistics Conference සඳහා ජාත්‍යන්තර තැපැල් හා ලොජිස්ටික්ස් ක්ෂේත්‍රයේ වෘත්තීය සමිති නියෝජිතයන් සහ ක්ෂේත්‍රයේ ප්‍රමුඛ පාර්ශ්වකරුවන් එක්වූහ.',
    excerptTa: '2026 ஆகஸ்ட் 26 மற்றும் 27 ஆகிய இரு நாட்களில் கொழும்பு ஹில்டன் ஹோட்டலில் நடைபெற்ற UNI ஆசியா & பசிபிக் தபால் மற்றும் தளவாட மாநாட்டில் சர்வதேச தபால் மற்றும் தளவாடத் துறையின் தொழிற்சங்க பிரதிநிதிகளும் முக்கிய பங்குதாரர்களும் கலந்துகொண்டனர்.',
    content: '“Rising Together – Delivering the Future”\n\n2026 අගෝස්තු මස 26 සහ 27 දෙදින කොළඹ Hilton හෝටලයේදී පැවැත්වූ UNI Asia & Pacific Post & Logistics Conference සඳහා ජාත්‍යන්තර තැපැල් හා ලොජිස්ටික්ස් ක්ෂේත්‍රයේ වෘත්තීය සමිති නියෝජිතයන් සහ ක්ෂේත්‍රයේ ප්‍රමුඛ පාර්ශ්වකරුවන් එක්වූහ.\n\n“Rising Together – Delivering the Future” යන තේමාව යටතේ පැවැති මෙම සමුළුව තුළ තැපැල් හා ලොජිස්ටික්ස් ක්ෂේත්‍රයේ අනාගතය, ඩිජිටල් පරිවර්තනය, සේවක අයිතිවාසිකම්, වෘත්තීය සමිති සහයෝගීතාව සහ වෙනස්වන ලෝකයට මුහුණ දීමේ නව උපායමාර්ග පිළිබඳව අවධානය යොමු විය.\n\nආසියානු හා පැසිෆික් කලාපයේ වෘත්තීය සමිති අතර අත්දැකීම් හුවමාරු කරගැනීමටත්, ජාත්‍යන්තර සහයෝගීතාව තවදුරටත් ශක්තිමත් කරගැනීමටත් මෙම සමුළුව වැදගත් අවස්ථාවක් විය.\n\nතැපැල් සේවයේ අනාගතය ගොඩනැගීමේදී සේවකයන්ගේ අයිතිවාසිකම් සහ අභිමානය සුරක්ෂිත කරමින් නව තාක්ෂණය සමඟ ඉදිරියට යාමේ වැදගත්කම මෙහිදී අවධාරණය කෙරිණි.',
    contentSi: '“Rising Together – Delivering the Future”\n\n2026 අගෝස්තු මස 26 සහ 27 දෙදින කොළඹ Hilton හෝටලයේදී පැවැත්වූ UNI Asia & Pacific Post & Logistics Conference සඳහා ජාත්‍යන්තර තැපැල් හා ලොජිස්ටික්ස් ක්ෂේත්‍රයේ වෘත්තීය සමිති නියෝජිතයන් සහ ක්ෂේත්‍රයේ ප්‍රමුඛ පාර්ශ්වකරුවන් එක්වූහ.\n\n“Rising Together – Delivering the Future” යන තේමාව යටතේ පැවැති මෙම සමුළුව තුළ තැපැල් හා ලොජිස්ටික්ස් ක්ෂේත්‍රයේ අනාගතය, ඩිජිටල් පරිවර්තනය, සේවක අයිතිවාසිකම්, වෘත්තීය සමිති සහයෝගීතාව සහ වෙනස්වන ලෝකයට මුහුණ දීමේ නව උපායමාර්ග පිළිබඳව අවධානය යොමු විය.\n\nආසියානු හා පැසිෆික් කලාපයේ වෘත්තීය සමිති අතර අත්දැකීම් හුවමාරු කරගැනීමටත්, ජාත්‍යන්තර සහයෝගීතාව තවදුරටත් ශක්තිමත් කරගැනීමටත් මෙම සමුළුව වැදගත් අවස්ථාවක් විය.\n\nතැපැල් සේවයේ අනාගතය ගොඩනැගීමේදී සේවකයන්ගේ අයිතිවාසිකම් සහ අභිමානය සුරක්ෂිත කරමින් නව තාක්ෂණය සමඟ ඉදිරියට යාමේ වැදගත්කම මෙහිදී අවධාරණය කෙරිණි.',
    contentTa: '“Rising Together – Delivering the Future”\n\n2026 ஆகஸ்ட் 26 மற்றும் 27 ஆகிய இரு நாட்களில் கொழும்பு ஹில்டன் ஹோட்டலில் நடைபெற்ற UNI ஆசியா & பசிபிக் தபால் மற்றும் தளவாட மாநாட்டில் சர்வதேச தபால் மற்றும் தளவாடத் துறையின் தொழிற்சங்க பிரதிநிதிகளும் முக்கிய பங்குதாரர்களும் கலந்துகொண்டனர்.\n\n“Rising Together – Delivering the Future” என்ற கருப்பொருளின் கீழ் நடைபெற்ற இம்மாநாட்டில் தபால் மற்றும் தளவாடத் துறையின் எதிர்காலம், டிஜிட்டல் மாற்றம், ஊழியர்களின் உரிமைகள், தொழிற்சங்க ஒத்துழைப்பு மற்றும் மாறுபட்ட உலகை எதிர்கொள்வதற்கான புதிய உத்திகள் குறித்து கவனம் செலுத்தப்பட்டது.\n\nஆசிய மற்றும் பசிபிக் பிராந்திய தொழிற்சங்கங்களுக்கு இடையே அனுபவங்களைப் பகிர்ந்துகொள்வதற்கும், சர்வதேச ஒத்துழைப்பை மேலும் வலுப்படுத்திக்கொள்வதற்கும் இம்மாநாடு ஒரு முக்கியமான சந்தர்ப்பமாக அமைந்தது.\n\nதபால் சேவையின் எதிர்காலத்தை உருவாக்குவதில் ஊழியர்களின் உரிமைகளையும் பெருமையையும் பாதுகாத்துக்கொண்டு புதிய தொழில்நுட்பத்துடன் முன்னோக்கிச் செல்வதன் முக்கியத்துவம் இங்கு வலியுறுத்தப்பட்டது.',
    status: 'published',
    sourceLanguage: 'si',
    translationStatus: 'Approved',
    isDemo: false,
  },
  {
    id: 'news-world-post-day-2026',
    title: 'World Post Day Celebration – 2026',
    titleSi: 'ලෝක තැපැල් දින සැමරුම – 2026',
    titleTa: 'உலக தபால் தினக் கொண்டாட்டம் – 2026',
    date: '2026-10-09',
    category: 'Union News',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-11-27_at_9.24.21_AM__1__375b648b.jpeg',
    excerpt: 'ලෝක තැපැල් දිනය නිමිත්තෙන් 2026 ඔක්තෝබර් මස 09 වන දින ශ්‍රී ලංකාවේ පැවැත්වූ සැමරුම් උත්සවය තැපැල් සේවයේ අභිමානය, ඉතිහාසය සහ අනාගත අභියෝග පිළිබඳව අවධානය යොමු කළ වැදගත් අවස්ථාවක් විය.',
    excerptSi: 'ලෝක තැපැල් දිනය නිමිත්තෙන් 2026 ඔක්තෝබර් මස 09 වන දින ශ්‍රී ලංකාවේ පැවැත්වූ සැමරුම් උත්සවය තැපැල් සේවයේ අභිමානය, ඉතිහාසය සහ අනාගත අභියෝග පිළිබඳව අවධානය යොමු කළ වැදගත් අවස්ථාවක් විය.',
    excerptTa: 'உலக தபால் தினத்தை முன்னிட்டு 2026 அக்டோபர் 09 அன்று இலங்கையில் நடைபெற்ற கொண்டாட்ட நிகழ்வு தபால் சேவையின் பெருமை, வரலாறு மற்றும் எதிர்கால சவால்கள் குறித்து கவனம் செலுத்திய ஒரு முக்கியமான நிகழ்வாகும்.',
    content: 'ඔක්තෝබර් 09 | ලෝක තැපැල් දිනය\n\nලෝක තැපැල් දිනය නිමිත්තෙන් 2026 ඔක්තෝබර් මස 09 වන දින ශ්‍රී ලංකාවේ පැවැත්වූ සැමරුම් උත්සවය තැපැල් සේවයේ අභිමානය, ඉතිහාසය සහ අනාගත අභියෝග පිළිබඳව අවධානය යොමු කළ වැදගත් අවස්ථාවක් විය.\n\nතැපැල් සේවය යනු ලිපි සහ පාර්සල් හුවමාරු කිරීමේ සේවාවකට පමණක් සීමා වූවක් නොව, ජනතාව අතර සබඳතා ගොඩනගන, සමාජ හා ආර්ථික සංවර්ධනයට දායක වන ජාතික සේවාවකි.\n\nමෙම සැමරුම තුළින් තැපැල් සේවයේ අතීත උරුමය අගය කරමින්, වර්තමානයේ සේවයේ නියුතු තැපැල් සේවකයන්ගේ කැපවීම සහ අනාගත තැපැල් සේවාව ගොඩනැගීමේ වැදගත්කම නැවතත් සිහිපත් කෙරිණි.\n\nතැපැල් සේවයේ ශක්තිය වන්නේ එහි සේවකයන්ය. ඔවුන්ගේ කැපවීම, වෘත්තීය අභිමානය සහ සේවා දායකත්වය ඇගයීම මෙවැනි සැමරුම්වල සැබෑ අරුතයි.',
    contentSi: 'ඔක්තෝබර් 09 | ලෝක තැපැල් දිනය\n\nලෝක තැපැල් දිනය නිමිත්තෙන් 2026 ඔක්තෝබර් මස 09 වන දින ශ්‍රී ලංකාවේ පැවැත්වූ සැමරුම් උත්සවය තැපැල් සේවයේ අභිමානය, ඉතිහාසය සහ අනාගත අභියෝග පිළිබඳව අවධානය යොමු කළ වැදගත් අවස්ථාවක් විය.\n\nතැපැල් සේවය යනු ලිපි සහ පාර්සල් හුවමාරු කිරීමේ සේවාවකට පමණක් සීමා වූවක් නොව, ජනතාව අතර සබඳතා ගොඩනගන, සමාජ හා ආර්ථික සංවර්ධනයට දායක වන ජාතික සේවාවකි.\n\nමෙම සැමරුම තුළින් තැපැල් සේවයේ අතීත උරුමය අගය කරමින්, වර්තමානයේ සේවයේ නියුතු තැපැල් සේවකයන්ගේ කැපවීම සහ අනාගත තැපැල් සේවාව ගොඩනැගීමේ වැදගත්කම නැවතත් සිහිපත් කෙරිණි.\n\nතැපැල් සේවයේ ශක්තිය වන්නේ එහි සේවකයන්ය. ඔවුන්ගේ කැපවීම, වෘත්තීය අභිමානය සහ සේවා දායකත්වය ඇගයීම මෙවැනි සැමරුම්වල සැබෑ අරුතයි.',
    contentTa: 'அக்டோபர் 09 | உலக தபால் தினம்\n\nஉலக தபால் தினத்தை முன்னிட்டு 2026 அக்டோபர் 09 அன்று இலங்கையில் நடைபெற்ற கொண்டாட்ட நிகழ்வு தபால் சேவையின் பெருமை, வரலாறு மற்றும் எதிர்கால சவால்கள் குறித்து கவனம் செலுத்திய ஒரு முக்கியமான நிகழ்வாகும்.\n\nதபால் சேவை என்பது கடிதங்கள் மற்றும் பொதிகளை பரிமாறிக்கொள்ளும் சேவைக்கு மாத்திரம் கட்டுப்பட்டதல்ல, மக்களிடையே உறவுகளை உருவாக்குவதற்கும், சமூக மற்றும் பொருளாதார வளர்ச்சிக்கு பங்களிப்பதற்கும் தேசிய சேவையாகும்.\n\nஇந்தக் கொண்டாட்டத்தின் மூலம் தபால் சேவையின் கடந்த கால பாரம்பரியத்தைப் பாராட்டி, தற்போது சேவையில் ஈடுபட்டுள்ள தபால் ஊழியர்களின் அர்ப்பணிப்பு மற்றும் எதிர்கால தபால் சேவையை உருவாக்குவதன் முக்கியத்துவம் மீண்டும் நினைவூட்டப்பட்டது.\n\nதபால் சேவையின் பலம் அதன் ஊழியர்களே. அவர்களின் அர்ப்பணிப்பு, தொழில்சார் பெருமை மற்றும் சேவை பங்களிப்பைப் பாராட்டுவதே இத்தகைய கொண்டாட்டங்களின் உண்மையான பொருளாகும்.',
    status: 'published',
    sourceLanguage: 'si',
    translationStatus: 'Approved',
    isDemo: false,
  },
];

export const PUBLICATION_CATEGORIES: PublicationCategory[] = [
  'Constitution of the Union',
  'Membership Application',
  'Circulars',
  'Official Documents',
  'Official Letters',
  'Union Publications',
  'Training Materials',
  'Welfare Documents',
  'Other Publications',
];

export const INITIAL_PUBLICATIONS: PublicationItem[] = [];

export const INITIAL_CONTACT_INFO: ContactInfo = {
  organizationNameEn: 'Sri Lanka Postal and Telecommunication Service Union (SLPTSU)',
  organizationNameSi: 'ශ්‍රී ලංකා තැපැල් හා විදුලි සංදේශ සේවා සංගමය',
  officeAddress: 'තැපැල් හා විදුලි සංදේශ සේවා සංගමය, ලෝටස් පාර, කොළඹ.',
  telephone: '011 242 2755',
  email: '',
  facebookUrl: 'https://www.facebook.com/profile.php?id=100064544719165',
  whatsappContact: '',
};
