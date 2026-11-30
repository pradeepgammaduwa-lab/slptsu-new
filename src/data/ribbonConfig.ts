import type { LanguageCode, NewsCategory, PublicationCategory } from '../types';

export type RibbonTabId =
  | 'home'
  | 'organization'
  | 'history'
  | 'leadership'
  | 'membership'
  | 'welfare'
  | 'news'
  | 'documents'
  | 'events'
  | 'gallery'
  | 'contact';

export type RibbonIconId =
  | 'home'
  | 'newspaper'
  | 'megaphone'
  | 'calendar'
  | 'building'
  | 'target'
  | 'book-open'
  | 'globe'
  | 'landmark'
  | 'clock'
  | 'award'
  | 'users'
  | 'user-check'
  | 'history'
  | 'info'
  | 'file-pen'
  | 'shield-check'
  | 'log-in'
  | 'heart-handshake'
  | 'banknote'
  | 'wallet'
  | 'graduation-cap'
  | 'activity'
  | 'scroll-text'
  | 'file-text'
  | 'download'
  | 'library'
  | 'calendar-clock'
  | 'calendar-check'
  | 'images'
  | 'phone'
  | 'mail'
  | 'map-pin';

export type EventsViewMode = 'upcoming' | 'past' | 'gallery';

export interface LocalizedString {
  si: string;
  ta: string;
  en: string;
}

export interface RibbonCommand {
  id: string;
  icon: RibbonIconId;
  label: LocalizedString;
  tooltip: LocalizedString;
  route: string;
  anchor?: string;
  newsCategory?: 'All' | NewsCategory;
  docCategory?: 'All' | PublicationCategory;
  eventsView?: EventsViewMode;
  accent?: boolean;
}

export interface RibbonGroup {
  id: string;
  label: LocalizedString;
  commands: RibbonCommand[];
}

export interface RibbonTabDefinition {
  id: RibbonTabId;
  defaultRoute: string;
  label: LocalizedString;
  tooltip: LocalizedString;
  groups: RibbonGroup[];
}

export function pickLocalized(lang: LanguageCode, text: LocalizedString): string {
  return text[lang] || text.si;
}

export const RIBBON_TABS: RibbonTabDefinition[] = [
  {
    id: 'home',
    defaultRoute: '/',
    label: {
      si: 'මුල් පිටුව',
      ta: 'முகப்பு',
      en: 'Home',
    },
    tooltip: {
      si: 'SLPTSU ප්‍රධාන පිටුව සහ සාරාංශය',
      ta: 'SLPTSU முகப்புப் பக்கம் மற்றும் சுருக்கம்',
      en: 'SLPTSU Home overview and quick access',
    },
    groups: [
      {
        id: 'home-main',
        label: { si: 'ප්‍රධාන', ta: 'முதன்மை', en: 'Overview' },
        commands: [
          {
            id: 'home-welcome',
            icon: 'home',
            label: { si: 'පිළිගැනීම', ta: 'வரவேற்பு', en: 'Welcome' },
            tooltip: {
              si: 'සංගමයේ පිළිගැනීමේ කොටස වෙත යන්න',
              ta: 'சங்கத்தின் வரவேற்புப் பகுதிக்குச் செல்லவும்',
              en: 'Go to the SLPTSU Welcome section',
            },
            route: '/',
            anchor: 'welcome',
          },
          {
            id: 'home-latest-news',
            icon: 'newspaper',
            label: { si: 'නවතම පුවත්', ta: 'சமீபத்திய செய்திகள்', en: 'Latest News' },
            tooltip: {
              si: 'මුල් පිටුවේ නවතම පුවත් කියවන්න',
              ta: 'முகப்புப் பக்கத்தின் சமீபத்திய செய்திகளைப் படிக்கவும்',
              en: 'Jump to Latest News on the Home page',
            },
            route: '/',
            anchor: 'home-news',
          },
        ],
      },
      {
        id: 'home-updates',
        label: { si: 'දැනුම්දීම්', ta: 'அறிவிப்புகள்', en: 'Updates' },
        commands: [
          {
            id: 'home-announcements',
            icon: 'megaphone',
            label: { si: 'වැදගත් නිවේදන', ta: 'முக்கிய அறிவிப்புகள்', en: 'Important Announcements' },
            tooltip: {
              si: 'සංගම් මූලස්ථානයේ වැදගත් නිල නිවේදන බලන්න',
              ta: 'சங்க தலைமையக முக்கிய அறிவிப்புகளைப் பார்க்கவும்',
              en: 'View Important Official Announcements',
            },
            route: '/',
            anchor: 'home-announcements',
          },
          {
            id: 'home-upcoming-events',
            icon: 'calendar',
            label: { si: 'ඉදිරි වැඩසටහන්', ta: 'வரவிருக்கும் நிகழ்வுகள்', en: 'Upcoming Events' },
            tooltip: {
              si: 'ඉදිරියේදී පැවැත්වෙන සංගම් වැඩසටහන් බලන්න',
              ta: 'வரவிருக்கும் சங்க நிகழ்வுகளைப் பார்க்கவும்',
              en: 'View Upcoming Union Events',
            },
            route: '/',
            anchor: 'home-events',
          },
        ],
      },
    ],
  },
  {
    id: 'organization',
    defaultRoute: '/about',
    label: {
      si: 'සංගමය',
      ta: 'சங்கம்',
      en: 'Organization',
    },
    tooltip: {
      si: 'සංගමය, අරමුණු, ව්‍යවස්ථාව සහ ජාත්‍යන්තර සබඳතා',
      ta: 'சங்கம், நோக்கங்கள், யாப்பு மற்றும் சர்வதேச இணைப்புகள்',
      en: 'About SLPTSU, objectives, constitution, and affiliations',
    },
    groups: [
      {
        id: 'org-identity',
        label: { si: 'සංගම් අනන්‍යතාව', ta: 'அடையாளம்', en: 'Union Profile' },
        commands: [
          {
            id: 'org-about',
            icon: 'building',
            label: { si: 'සංගමය පිළිබඳ', ta: 'சங்கம் பற்றி', en: 'About the Union' },
            tooltip: {
              si: 'ශ්‍රී ලංකා තැපැල් හා විදුලි සංදේශ සේවා සංගමය පිළිබඳව',
              ta: 'SLPTSU சங்கத்தைப் பற்றிய முழு விவரம்',
              en: 'Read About the Sri Lanka Postal and Telecommunication Service Union',
            },
            route: '/about',
            anchor: 'about',
          },
          {
            id: 'org-objectives',
            icon: 'target',
            label: { si: 'අරමුණු', ta: 'நோக்கங்கள்', en: 'Objectives' },
            tooltip: {
              si: 'සංගමයේ දැක්ම, මෙහෙවර සහ ප්‍රධාන අරමුණු',
              ta: 'சங்கத்தின் தொலைநோக்கு, பணி மற்றும் நோக்கங்கள்',
              en: 'View Union Vision, Mission, and Core Objectives',
            },
            route: '/about',
            anchor: 'objectives',
          },
        ],
      },
      {
        id: 'org-governance',
        label: { si: 'පාලනය සහ ජාලය', ta: 'யாப்பு & இணைப்பு', en: 'Governance' },
        commands: [
          {
            id: 'org-constitution',
            icon: 'book-open',
            label: { si: 'සංගම් ව්‍යවස්ථාව', ta: 'சங்க யாப்பு', en: 'Union Constitution' },
            tooltip: {
              si: 'නිල සංගම් ව්‍යවස්ථා ලේඛන විවෘත කරන්න',
              ta: 'அதிகாரப்பூர்வ சங்க யாப்பு ஆவணங்களைத் திறக்கவும்',
              en: 'Open Official Union Constitution documents',
            },
            route: '/documents',
            docCategory: 'Constitution of the Union',
          },
          {
            id: 'org-international',
            icon: 'globe',
            label: { si: 'ජාත්‍යන්තර සබඳතා', ta: 'சர்வதேச இணைப்பு', en: 'International Affiliations' },
            tooltip: {
              si: 'UNI Global Union ජාත්‍යන්තර වෘත්තීය සමිති සබඳතාව',
              ta: 'UNI Global Union சர்வதேச தொழிற்சங்க இணைப்பு',
              en: 'View UNI Global Union international affiliations',
            },
            route: '/about',
            anchor: 'international',
          },
        ],
      },
    ],
  },
  {
    id: 'history',
    defaultRoute: '/history',
    label: {
      si: 'ඉතිහාසය',
      ta: 'வரலாறு',
      en: 'History',
    },
    tooltip: {
      si: '1953 සිට සංගමයේ ඉතිහාසය සහ පුරෝගාමීන්',
      ta: '1953 முதல் சங்க வரலாறு மற்றும் முன்னோடிகள்',
      en: 'Union heritage since 1953, timeline, and pioneers',
    },
    groups: [
      {
        id: 'history-heritage',
        label: { si: 'උරුමය', ta: 'பாரம்பரியம்', en: 'Heritage' },
        commands: [
          {
            id: 'history-main',
            icon: 'landmark',
            label: { si: 'සංගම් ඉතිහාසය', ta: 'சங்க வரலாறு', en: 'Union History' },
            tooltip: {
              si: '1953 මහනුවරින් ඇරඹි සංගම් ඉතිහාසය',
              ta: '1953 கண்டியில் ஆரம்பமான சங்க வரலாறு',
              en: 'Explore SLPTSU founding history since 1953',
            },
            route: '/history',
            anchor: 'history',
          },
          {
            id: 'history-timeline',
            icon: 'clock',
            label: { si: 'ඉතිහාස කාලරේඛාව', ta: 'காலவரிசை', en: 'Historical Timeline' },
            tooltip: {
              si: 'සංගමයේ ප්‍රධාන යුග ත්‍රිත්වයේ කාලරේඛාව',
              ta: 'சங்க வளர்ச்சியின் மூன்று முக்கிய காலக்கட்டங்கள்',
              en: 'Interactive three-stage historical timeline',
            },
            route: '/history',
            anchor: 'history-timeline',
          },
        ],
      },
      {
        id: 'history-founders',
        label: { si: 'පුරෝගාමීන්', ta: 'முன்னோடிகள்', en: 'Founders' },
        commands: [
          {
            id: 'history-past-leaders',
            icon: 'award',
            label: { si: 'පෙර නායකයින්', ta: 'முன்னோடி தலைவர்கள்', en: 'Past Leaders' },
            tooltip: {
              si: 'ආරම්භක සභාපතිවරයා සහ පුරෝගාමී නායක නාමාවලිය',
              ta: 'நிறுவனத் தலைவர் மற்றும் முன்னோடித் தலைவர்கள்',
              en: 'Honoring our founding president and pioneering leaders',
            },
            route: '/history',
            anchor: 'pioneers',
          },
        ],
      },
    ],
  },
  {
    id: 'leadership',
    defaultRoute: '/leadership',
    label: {
      si: 'නිලධාරී මණ්ඩලය',
      ta: 'தலைமைத்துவம்',
      en: 'Leadership',
    },
    tooltip: {
      si: 'වත්මන් විධායක කමිටුව සහ නිලධාරී මණ්ඩලය',
      ta: 'தற்போதைய நிறைவேற்றுக் குழு மற்றும் நிர்வாகிகள்',
      en: 'Current Executive Committee, office bearers, and past leaders',
    },
    groups: [
      {
        id: 'leadership-current',
        label: { si: 'වත්මන් නායකත්වය', ta: 'தற்போதைய குழு', en: 'Executive' },
        commands: [
          {
            id: 'leadership-exco',
            icon: 'users',
            label: { si: 'විධායක කමිටුව', ta: 'நிறைவேற்றுக் குழு', en: 'Executive Committee' },
            tooltip: {
              si: 'වත්මන් විධායක කමිටුව බලන්න',
              ta: 'தற்போதைய நிறைவேற்றுக் குழுவைப் பார்க்கவும்',
              en: 'View the Current Executive Committee',
            },
            route: '/leadership',
            anchor: 'leadership',
          },
          {
            id: 'leadership-bearers',
            icon: 'user-check',
            label: { si: 'ප්‍රධාන නිලධාරීන්', ta: 'நிர்வாக அதிகாரிகள்', en: 'Office Bearers' },
            tooltip: {
              si: 'සභාපති, ප්‍රධාන ලේකම් සහ භාණ්ඩාගාරික නිලධාරීන්',
              ta: 'தலைவர், பொதுச் செயலாளர் மற்றும் பொருளாளர் விவரங்கள்',
              en: 'View Principal Office Bearers directory',
            },
            route: '/leadership',
            anchor: 'office-bearers',
          },
        ],
      },
      {
        id: 'leadership-legacy',
        label: { si: 'ඉතිහාස උරුමය', ta: 'முன்னோடிகள்', en: 'Legacy' },
        commands: [
          {
            id: 'leadership-previous',
            icon: 'history',
            label: { si: 'පෙර නායකයින්', ta: 'முன்னாள் தலைவர்கள்', en: 'Previous Leaders' },
            tooltip: {
              si: 'සංගමය ගොඩනැගූ පෙර නායකයින් සහ පුරෝගාමීන්',
              ta: 'சங்கத்தை உருவாக்கிய முன்னாள் தலைவர்கள்',
              en: 'View Previous & Pioneering Union Leaders',
            },
            route: '/history',
            anchor: 'pioneers',
          },
        ],
      },
    ],
  },
  {
    id: 'membership',
    defaultRoute: '/membership',
    label: {
      si: 'සාමාජිකත්වය',
      ta: 'உறுப்பினர்',
      en: 'Membership',
    },
    tooltip: {
      si: 'සාමාජික තොරතුරු, අයදුම්පත සහ සාමාජික පිවිසුම',
      ta: 'உறுப்பினர் தகவல், விண்ணப்பம் மற்றும் உள்நுழைவு',
      en: 'Membership eligibility, application form, benefits, and login',
    },
    groups: [
      {
        id: 'membership-join',
        label: { si: 'සාමාජික සේවා', ta: 'உறுப்பினர் சேவை', en: 'Join Union' },
        commands: [
          {
            id: 'membership-info',
            icon: 'info',
            label: { si: 'සාමාජික තොරතුරු', ta: 'உறுப்பினர் தகவல்', en: 'Membership Info' },
            tooltip: {
              si: 'සුදුසුකම් ලත් සේවා ශ්‍රේණි සහ සාමාජික කොන්දේසි',
              ta: 'தகுதியுள்ள சேவை தரங்கள் மற்றும் விதிமுறைகள்',
              en: 'Read Membership Eligibility and Requirements',
            },
            route: '/membership',
            anchor: 'membership',
          },
          {
            id: 'membership-app',
            icon: 'file-pen',
            label: { si: 'අයදුම්පත', ta: 'விண்ணப்பப் படிவம்', en: 'Application Form' },
            tooltip: {
              si: 'සාමාජිකත්ව අයදුම්පත සකස් කරන්න',
              ta: 'உறுப்பினர் விண்ணப்பப் படிவத்தைத் தயாரிக்கவும்',
              en: 'Open the Membership Application form',
            },
            route: '/membership',
            anchor: 'membership-application',
          },
          {
            id: 'membership-benefits',
            icon: 'shield-check',
            label: { si: 'සාමාජික ප්‍රතිලාභ', ta: 'உறுப்பினர் சலுகைகள்', en: 'Member Benefits' },
            tooltip: {
              si: 'සාමාජිකයින්ට හිමි වෘත්තීය සහ සුබසාධන ප්‍රතිලාභ',
              ta: 'உறுப்பினர்களுக்கான தொழில்சார் மற்றும் நலன்புரி சலுகைகள்',
              en: 'Explore SLPTSU Membership Benefits',
            },
            route: '/welfare',
            anchor: 'benefits',
          },
        ],
      },
      {
        id: 'membership-portal',
        label: { si: 'පද්ධති පිවිසුම', ta: 'தள உள்நுழைவு', en: 'Portal' },
        commands: [
          {
            id: 'membership-login',
            icon: 'log-in',
            label: { si: 'සාමාජික පිවිසුම', ta: 'உறுப்பினர் உள்நுழைவு', en: 'Member Login' },
            tooltip: {
              si: 'සාමාජික අංකය හෝ විද්‍යුත් තැපෑලෙන් පිවිසෙන්න',
              ta: 'உறுப்பினர் எண் அல்லது மின்னஞ்சல் மூலம் உள்நுழையவும்',
              en: 'Sign in to the SLPTSU Member Portal',
            },
            route: '/member/login',
            accent: true,
          },
        ],
      },
    ],
  },
  {
    id: 'welfare',
    defaultRoute: '/welfare',
    label: {
      si: 'සුබසාධනය',
      ta: 'நலன்புரி',
      en: 'Welfare',
    },
    tooltip: {
      si: 'සුබසාධන ප්‍රතිලාභ, මූල්‍ය ආධාර, දිවිතුරා සහ ශිෂ්‍යත්ව',
      ta: 'நலன்புரி சலுகைகள், நிதி உதவி, திவித்துரா மற்றும் கல்வி உதவி',
      en: 'Welfare benefits, financial assistance, Divitura fund, and scholarships',
    },
    groups: [
      {
        id: 'welfare-support',
        label: { si: 'සාමාජික සුබසාධනය', ta: 'நலன்புரி திட்டம்', en: 'Protection' },
        commands: [
          {
            id: 'welfare-benefits',
            icon: 'heart-handshake',
            label: { si: 'සුබසාධන ප්‍රතිලාභ', ta: 'நலன்புரி சலுகைகள்', en: 'Welfare Benefits' },
            tooltip: {
              si: 'සාමාජිකයින් සඳහා වන සුබසාධන ප්‍රතිලාභ බලන්න',
              ta: 'உறுப்பினர் நலன்புரி சலுகைகளைப் பார்க்கவும்',
              en: 'View Union Member Welfare Benefits',
            },
            route: '/welfare',
            anchor: 'benefits',
          },
          {
            id: 'welfare-financial',
            icon: 'banknote',
            label: { si: 'මූල්‍ය ආධාර', ta: 'நிதி உதவி', en: 'Financial Assistance' },
            tooltip: {
              si: 'මරණ, වෛද්‍ය, ආබාධිත සහ හදිසි මූල්‍ය ආධාර',
              ta: 'மருத்துவ, அவசர மற்றும் நிதி உதவித் திட்டங்கள்',
              en: 'Explore Financial Assistance schemes',
            },
            route: '/welfare',
            anchor: 'divitura',
          },
        ],
      },
      {
        id: 'welfare-divitura',
        label: { si: 'දිවිතුරා අරමුදල', ta: 'திவித்துரா நிதியம்', en: 'Divitura Fund' },
        commands: [
          {
            id: 'welfare-divitura-cmd',
            icon: 'wallet',
            label: { si: 'දිවිතුරා', ta: 'திவித்துரா', en: 'Divitura' },
            tooltip: {
              si: 'දිවිතුරා සුබසාධන අරමුදලේ සම්පූර්ණ විස්තර',
              ta: 'திவித்துரா நலன்புரி நிதியத்தின் முழு விவரம்',
              en: 'Read about the Divitura Welfare Fund',
            },
            route: '/welfare',
            anchor: 'divitura',
          },
          {
            id: 'welfare-scholarships',
            icon: 'graduation-cap',
            label: { si: 'ශිෂ්‍යත්ව', ta: 'கல்வி உதவித்தொகை', en: 'Scholarships' },
            tooltip: {
              si: 'සාමාජික දූ දරුවන් සඳහා වන අධ්‍යාපන ආධාර සහ ශිෂ්‍යත්ව',
              ta: 'உறுப்பினர் பிள்ளைகளுக்கான கல்வி உதவித்தொகை திட்டங்கள்',
              en: "View Children's Education Grants and Scholarships",
            },
            route: '/welfare',
            anchor: 'divitura-schemes',
          },
        ],
      },
    ],
  },
  {
    id: 'news',
    defaultRoute: '/news',
    label: {
      si: 'පුවත් හා නිවේදන',
      ta: 'செய்திகள்',
      en: 'News & Announcements',
    },
    tooltip: {
      si: 'නවතම පුවත්, නිල නිවේදන සහ සංගම් ක්‍රියාකාරකම්',
      ta: 'சமீபத்திய செய்திகள், அறிவிப்புகள் மற்றும் சங்க நடவடிக்கைகள்',
      en: 'Latest news, official announcements, and union activities',
    },
    groups: [
      {
        id: 'news-feed',
        label: { si: 'පුවත් අංශය', ta: 'செய்திப் பிரிவு', en: 'Newsroom' },
        commands: [
          {
            id: 'news-latest',
            icon: 'newspaper',
            label: { si: 'නවතම පුවත්', ta: 'சமீபத்திய செய்திகள்', en: 'Latest News' },
            tooltip: {
              si: 'සියලුම නවතම සංගම් පුවත් කියවන්න',
              ta: 'அனைத்து சமீபத்திய சங்க செய்திகளையும் படிக்கவும்',
              en: 'Browse all Latest Union News articles',
            },
            route: '/news',
            newsCategory: 'All',
            anchor: 'news',
          },
          {
            id: 'news-announcements',
            icon: 'megaphone',
            label: { si: 'නිවේදන', ta: 'அறிவிப்புகள்', en: 'Announcements' },
            tooltip: {
              si: 'සංගම් මූලස්ථානයේ නිල නිවේදන සහ දැනුම්දීම්',
              ta: 'சங்க தலைமையக அதிகாரப்பூர்வ அறிவிப்புகள்',
              en: 'Jump to Official Union Announcements',
            },
            route: '/news',
            anchor: 'news-announcements',
          },
          {
            id: 'news-activities',
            icon: 'activity',
            label: { si: 'සංගම් ක්‍රියාකාරකම්', ta: 'சங்க நடவடிக்கைகள்', en: 'Union Activities' },
            tooltip: {
              si: 'වෘත්තීය සමිති ක්‍රියාකාරකම් සහ රැස්වීම් වාර්තා',
              ta: 'தொழிற்சங்க நடவடிக்கைகள் மற்றும் செய்தி அறிக்கைகள்',
              en: 'Filter news for Union Activities and reports',
            },
            route: '/news',
            newsCategory: 'Union News',
            anchor: 'news',
          },
        ],
      },
    ],
  },
  {
    id: 'documents',
    defaultRoute: '/documents',
    label: {
      si: 'ලේඛන',
      ta: 'ஆவணங்கள்',
      en: 'Documents',
    },
    tooltip: {
      si: 'ව්‍යවස්ථාව, චක්‍රලේඛ, බාගත කිරීම් සහ ප්‍රකාශන',
      ta: 'யாப்பு, சுற்றறிக்கைகள், பதிவிறக்கங்கள் மற்றும் வெளியீடுகள்',
      en: 'Constitution, circulars, downloads, and publications',
    },
    groups: [
      {
        id: 'doc-official',
        label: { si: 'නිල ලේඛන', ta: 'அதிகாரப்பூர்வ', en: 'Official' },
        commands: [
          {
            id: 'doc-constitution',
            icon: 'scroll-text',
            label: { si: 'ව්‍යවස්ථාව', ta: 'யாப்பு', en: 'Constitution' },
            tooltip: {
              si: 'සංගම් ව්‍යවස්ථා ලේඛන බාගත කරන්න',
              ta: 'சங்க யாப்பு ஆவணங்களைப் பதிவிறக்கவும்',
              en: 'Filter Documents for the Union Constitution',
            },
            route: '/documents',
            docCategory: 'Constitution of the Union',
          },
          {
            id: 'doc-circulars',
            icon: 'file-text',
            label: { si: 'චක්‍රලේඛ', ta: 'சுற்றறிக்கைகள்', en: 'Circulars' },
            tooltip: {
              si: 'නිල චක්‍රලේඛ සහ පරිපාලන ලිපි',
              ta: 'அதிகாரப்பூர்வ சுற்றறிக்கைகள் மற்றும் கடிதங்கள்',
              en: 'Filter Documents for Official Circulars',
            },
            route: '/documents',
            docCategory: 'Circulars',
          },
        ],
      },
      {
        id: 'doc-library',
        label: { si: 'පුස්තකාලය', ta: 'நூலகம்', en: 'Library' },
        commands: [
          {
            id: 'doc-downloads',
            icon: 'download',
            label: { si: 'බාගත කිරීම්', ta: 'பதிவிறக்கங்கள்', en: 'Downloads' },
            tooltip: {
              si: 'සියලුම බාගත කළ හැකි ලේඛන සහ අයදුම්පත්',
              ta: 'அனைத்து பதிவிறக்க ஆவணங்கள் மற்றும் படிவங்கள்',
              en: 'Browse all downloadable documents and forms',
            },
            route: '/documents',
            docCategory: 'All',
          },
          {
            id: 'doc-publications',
            icon: 'library',
            label: { si: 'ප්‍රකාශන', ta: 'வெளியீடுகள்', en: 'Publications' },
            tooltip: {
              si: 'තැපැල් මතය සහ සංගම් නිල ප්‍රකාශන',
              ta: 'சங்க அதிகாரப்பூர்வ வெளியீடுகள்',
              en: 'Filter for Union Publications',
            },
            route: '/documents',
            docCategory: 'Union Publications',
          },
        ],
      },
    ],
  },
  {
    id: 'events',
    defaultRoute: '/events',
    label: {
      si: 'වැඩසටහන්',
      ta: 'நிகழ்வுகள்',
      en: 'Events',
    },
    tooltip: {
      si: 'ඉදිරි වැඩසටහන්, පසුගිය වැඩසටහන් සහ ඡායාරූප ගැලරිය',
      ta: 'வரவிருக்கும் நிகழ்வுகள், கடந்த நிகழ்வுகள் மற்றும் தொகுப்பு',
      en: 'Upcoming events, past events, and event photo gallery',
    },
    groups: [
      {
        id: 'events-schedule',
        label: { si: 'කාලසටහන', ta: 'அட்டவணை', en: 'Schedule' },
        commands: [
          {
            id: 'events-upcoming',
            icon: 'calendar-clock',
            label: { si: 'ඉදිරි වැඩසටහන්', ta: 'வரவிருக்கும் நிகழ்வுகள்', en: 'Upcoming Events' },
            tooltip: {
              si: 'ඉදිරියේදී පැවැත්වෙන රැස්වීම්, සම්මේලන සහ වැඩමුළු',
              ta: 'வரவிருக்கும் கூட்டங்கள், மாநாடுகள் மற்றும் பட்டறைகள்',
              en: 'View Upcoming Union Events and meetings',
            },
            route: '/events',
            eventsView: 'upcoming',
          },
          {
            id: 'events-past',
            icon: 'calendar-check',
            label: { si: 'පසුගිය වැඩසටහන්', ta: 'கடந்த நிகழ்வுகள்', en: 'Past Events' },
            tooltip: {
              si: 'පවත්වා අවසන් වූ සංගම් වැඩසටහන් වාර්තා',
              ta: 'நடந்து முடிந்த சங்க நிகழ்வுகள்',
              en: 'Browse Past Union Events archive',
            },
            route: '/events',
            eventsView: 'past',
          },
        ],
      },
      {
        id: 'events-media',
        label: { si: 'මාධ්‍ය', ta: 'ஊடகம்', en: 'Media' },
        commands: [
          {
            id: 'events-gallery',
            icon: 'images',
            label: { si: 'ඡායාරූප ගැලරිය', ta: 'நிகழ்வு தொகுப்பு', en: 'Event Gallery' },
            tooltip: {
              si: 'සංගම් වැඩසටහන් සහ සම්මේලන ඡායාරූප එකතුව',
              ta: 'சங்க நிகழ்வுகள் மற்றும் மாநாட்டுப் புகைப்படத் தொகுப்பு',
              en: 'Open the Union Event Photo Gallery',
            },
            route: '/events',
            eventsView: 'gallery',
          },
        ],
      },
    ],
  },
  {
    id: 'gallery',
    defaultRoute: '/gallery',
    label: {
      si: 'ගැලරිය',
      ta: 'படத்தொகுப்பு',
      en: 'Gallery',
    },
    tooltip: {
      si: 'සංගමයේ ඡායාරූප ගැලරිය සහ විශේෂ අවස්ථා',
      ta: 'சங்க புகைப்படத் தொகுப்பு மற்றும் சிறப்புக் காட்சிகள்',
      en: 'SLPTSU official photo gallery and historical archives',
    },
    groups: [
      {
        id: 'gallery-group',
        label: { si: 'ඡායාරූප', ta: 'படங்கள்', en: 'Photos' },
        commands: [
          {
            id: 'gallery-main',
            icon: 'images',
            label: { si: 'ඡායාරූප ගැලරිය', ta: 'புகைப்படத் தொகுப்பு', en: 'Photo Gallery' },
            tooltip: {
              si: 'සියලුම සංගම් ඡායාරූප එකතුව බලන්න',
              ta: 'அனைத்து சங்க புகைப்படத் தொகுப்பையும் பார்க்கவும்',
              en: 'View all union event photos and historical archives',
            },
            route: '/gallery',
          },
        ],
      },
    ],
  },
  {
    id: 'contact',
    defaultRoute: '/contact',
    label: {
      si: 'සම්බන්ධතා',
      ta: 'தொடர்பு',
      en: 'Contact',
    },
    tooltip: {
      si: 'සංගම් මූලස්ථාන සම්බන්ධතා තොරතුරු, විමසීම් පෝරමය සහ ලිපිනය',
      ta: 'தொடர்பு விவரங்கள், படிவம் மற்றும் அலுவலக முகவரி',
      en: 'Contact information, inquiry form, and headquarters address',
    },
    groups: [
      {
        id: 'contact-hq',
        label: { si: 'සංගම් මූලස්ථානය', ta: 'சங்க தலைமையகம்', en: 'Union Headquarters' },
        commands: [
          {
            id: 'contact-info',
            icon: 'phone',
            label: { si: 'සම්බන්ධතා තොරතුරු', ta: 'தொடர்பு விவரம்', en: 'Contact Info' },
            tooltip: {
              si: 'දුරකථන, විද්‍යුත් තැපැල් සහ සමාජ මාධ්‍ය තොරතුරු',
              ta: 'தொலைபேசி, மின்னஞ்சல் மற்றும் சமூக ஊடக விவரங்கள்',
              en: 'View Official Headquarters Contact Information',
            },
            route: '/contact',
            anchor: 'contact',
          },
          {
            id: 'contact-form',
            icon: 'mail',
            label: { si: 'විමසීම් පෝරමය', ta: 'தொடர்பு படிவம்', en: 'Contact Form' },
            tooltip: {
              si: 'සංගමය වෙත නිල විමසීමක් යොමු කරන්න',
              ta: 'சங்கத்திற்கு அதிகாரப்பூர்வ விசாரணையை அனுப்பவும்',
              en: 'Go to the General Member & Public Inquiry Form',
            },
            route: '/contact',
            anchor: 'contact-form',
          },
          {
            id: 'contact-address',
            icon: 'map-pin',
            label: { si: 'කාර්යාල ලිපිනය', ta: 'அலுவலக முகவரி', en: 'Office Address' },
            tooltip: {
              si: 'SLPTSU කොළඹ 01 ප්‍රධාන කාර්යාල ලිපිනය',
              ta: 'SLPTSU கொழும்பு 01 தலைமையக முகவரி',
              en: 'View SLPTSU Headquarters Address in Colombo 01',
            },
            route: '/contact',
            anchor: 'office-address',
          },
        ],
      },
    ],
  },
];

export function getTabForRoute(route: string): RibbonTabId {
  switch (route) {
    case '/about':
      return 'organization';
    case '/history':
      return 'history';
    case '/leadership':
      return 'leadership';
    case '/membership':
      return 'membership';
    case '/welfare':
      return 'welfare';
    case '/news':
      return 'news';
    case '/documents':
      return 'documents';
    case '/events':
      return 'events';
    case '/gallery':
      return 'gallery';
    case '/contact':
      return 'contact';
    case '/':
    default:
      return 'home';
  }
}

export function getDefaultCommandForRoute(route: string): string {
  switch (route) {
    case '/about':
      return 'org-about';
    case '/history':
      return 'history-main';
    case '/leadership':
      return 'leadership-exco';
    case '/membership':
      return 'membership-info';
    case '/welfare':
      return 'welfare-benefits';
    case '/news':
      return 'news-latest';
    case '/documents':
      return 'doc-downloads';
    case '/events':
      return 'events-upcoming';
    case '/gallery':
      return 'gallery-main';
    case '/contact':
      return 'contact-info';
    case '/':
    default:
      return 'home-welcome';
  }
}
