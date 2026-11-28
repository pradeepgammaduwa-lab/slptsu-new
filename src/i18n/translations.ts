import { LanguageCode } from '../types';

export interface TranslationDictionary {
  langName: string;
  langShort: string;
  org: {
    shortName: string;
    fullName: string;
    tagline: string;
    centralOfficeBadge: string;
  };
  nav: {
    home: string;
    about: string;
    history: string;
    leadership: string;
    membership: string;
    benefits: string;
    welfare: string;
    news: string;
    newsAnnouncements: string;
    publications: string;
    documents: string;
    events: string;
    contact: string;
    joinUnion: string;
    memberPortal: string;
    memberLogin: string;
    adminPortal: string;
    returnPublic: string;
    menu: string;
    closeMenu: string;
  };
  pages: {
    aboutSubtitle: string;
    historySubtitle: string;
    leadershipSubtitle: string;
    membershipSubtitle: string;
    welfareSubtitle: string;
    newsSubtitle: string;
    documentsSubtitle: string;
    eventsSubtitle: string;
    contactSubtitle: string;
  };
  homePage: {
    welcomeEyebrow: string;
    welcomeTitle: string;
    welcomeBody: string;
    welcomePillar1Title: string;
    welcomePillar1Desc: string;
    welcomePillar2Title: string;
    welcomePillar2Desc: string;
    welcomePillar3Title: string;
    welcomePillar3Desc: string;
    exploreAbout: string;
    exploreHistory: string;
    latestNewsEyebrow: string;
    latestNewsHeading: string;
    viewAllNews: string;
    importantAnnouncementsHeading: string;
    upcomingEventsHeading: string;
    viewAllEvents: string;
    quickLinksEyebrow: string;
    quickLinksHeading: string;
    quickLinksSubtitle: string;
    memberAccessEyebrow: string;
    memberAccessHeading: string;
    memberAccessDesc: string;
    memberAccessBullet1: string;
    memberAccessBullet2: string;
    memberAccessBullet3: string;
    memberAccessCta: string;
    notMemberYet: string;
    applyMembershipLink: string;
  };
  eventsPage: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    allTypes: string;
    venueLabel: string;
    dateLabel: string;
    timeLabel: string;
    viewDetails: string;
    noEvents: string;
  };
  hero: {
    eyebrow: string;
    headline: string;
    subheadline: string;
    ctaAbout: string;
    ctaJoin: string;
    ctaContact: string;
  };
  sections: {
    newsEyebrow: string;
    newsHeading: string;
    announcementsHeading: string;
    eventsHeading: string;
    publicationsEyebrow: string;
    publicationsHeading: string;
    membershipEyebrow: string;
    membershipHeading: string;
    contactEyebrow: string;
    contactHeading: string;
    readMore: string;
    download: string;
    allCategories: string;
    noContent: string;
    fallbackNotice: string;
  };
  auth: {
    memberLoginTitle: string;
    memberLoginSubtitle: string;
    adminLoginTitle: string;
    adminLoginSubtitle: string;
    centralAdminOnlyNotice: string;
    identifierLabel: string;
    identifierPlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    passwordLabel: string;
    passwordPlaceholder: string;
    signInBtn: string;
    signingInBtn: string;
    signInWithGoogle: string;
    forgotPassword: string;
    resetPasswordTitle: string;
    resetPasswordDesc: string;
    sendResetBtn: string;
    backToLogin: string;
    demoBannerTitle: string;
    demoBannerDesc: string;
    demoQuickEnter: string;
    noPublicRegistration: string;
    dualLoginHint: string;
    firebaseConnected: string;
    demoModeActive: string;
    logout: string;
    validationRequired: string;
    validationEmail: string;
    genericAuthError: string;
  };
  admin: {
    portalTitle: string;
    centralOfficeLabel: string;
    sidebar: {
      overview: string;
      members: string;
      applications: string;
      news: string;
      announcements: string;
      events: string;
      documents: string;
      welfare: string;
      financial: string;
      reports: string;
      users: string;
      settings: string;
      logout: string;
    };
    settings: {
      title: string;
      subtitle: string;
      orgDetails: string;
      contactDetails: string;
      membershipPolicy: string;
      categoriesConfig: string;
      languageConfig: string;
      centralAdminsConfig: string;
      firebaseStatus: string;
      saveSettings: string;
      savedNotice: string;
      requireApprovalLabel: string;
      allowPublicAppsLabel: string;
      defaultLangLabel: string;
      membershipPrefixLabel: string;
    };
  };
  member: {
    portalTitle: string;
    sidebar: {
      dashboard: string;
      profile: string;
      card: string;
      welfare: string;
      assistance: string;
      news: string;
      announcements: string;
      events: string;
      documents: string;
      notifications: string;
      password: string;
      logout: string;
    };
    security: {
      title: string;
      subtitle: string;
      dualLoginNote: string;
      sendResetEmailBtn: string;
      verifyEmailBtn: string;
      emailVerifiedBadge: string;
      emailUnverifiedBadge: string;
      activeSessionLabel: string;
    };
  };
  common: {
    save: string;
    cancel: string;
    submit: string;
    delete: string;
    edit: string;
    view: string;
    close: string;
    status: string;
    pending: string;
    approved: string;
    rejected: string;
    published: string;
    draft: string;
    demoTag: string;
    liveFirebaseTag: string;
    loading: string;
    back: string;
    generalNotice: string;
    adminMessage: string;
    officialAnnouncement: string;
    translationPending: string;
    translationMachine: string;
    translationReviewed: string;
    translationApproved: string;
  };
}

export const TRANSLATIONS: Record<LanguageCode, TranslationDictionary> = {
  si: {
    langName: 'සිංහල',
    langShort: 'සිං',
    org: {
      shortName: 'SLPTSU',
      fullName: 'ශ්‍රී ලංකා තැපැල් හා විදුලි සංදේශ සේවා සංගමය',
      tagline: 'එකමුතුවෙන් ශක්තියට — වෘත්තීය අයිතිවාසිකම් සහ සුබසාධනය',
      centralOfficeBadge: 'සංගම් මූලස්ථාන පරිපාලනය',
    },
    nav: {
      home: 'මුල් පිටුව',
      about: 'අප පිළිබඳ',
      history: 'ඉතිහාසය',
      leadership: 'නායකත්වය',
      membership: 'සාමාජිකත්වය',
      benefits: 'ප්‍රතිලාභ',
      welfare: 'සුබසාධන ප්‍රතිලාභ',
      news: 'පුවත්',
      newsAnnouncements: 'පුවත් සහ නිවේදන',
      publications: 'ප්‍රකාශන',
      documents: 'ප්‍රකාශන සහ ලේඛන',
      events: 'වැඩසටහන්',
      contact: 'අප අමතන්න',
      joinUnion: 'සාමාජිකත්වය ලබාගන්න',
      memberPortal: 'සාමාජික පිවිසුම',
      memberLogin: 'සාමාජික පිවිසුම',
      adminPortal: 'සංගම් මූලස්ථාන පරිපාලනය',
      returnPublic: 'ප්‍රධාන වෙබ් අඩවියට',
      menu: 'මෙනුව',
      closeMenu: 'වසන්න',
    },
    pages: {
      aboutSubtitle: 'ශ්‍රී ලංකා තැපැල් හා විදුලි සංදේශ සේවා සංගමයේ දැක්ම, මෙහෙවර, අරමුණු සහ ජාත්‍යන්තර සබඳතා.',
      historySubtitle: '1953 මහනුවරින් ඇරඹි දශක හතකට අධික අභිමානවත් වෘත්තීය සමිති ගමන් මඟ සහ පුරෝගාමී නායකත්වය.',
      leadershipSubtitle: 'සංගමය මෙහෙයවන විධායක කමිටුව සහ සංගම් මූලස්ථානයේ නිලධාරී මණ්ඩලය.',
      membershipSubtitle: 'සුදුසුකම් ලත් තැපැල් දෙපාර්තමේන්තු නිලධාරීන් සඳහා සාමාජිකත්ව කොන්දේසි සහ මාර්ගගත අයදුම්පත.',
      welfareSubtitle: 'සාමාජික වෘත්තීය ආරක්ෂාව, දිවිතුරා සුබසාධන අරමුදල සහ මූල්‍ය ආධාර වැඩසටහන්.',
      newsSubtitle: 'සංගමයේ නවතම පුවත්, සංගම් මූලස්ථානයේ නිල නිවේදන සහ පොදු දැනුම්දීම්.',
      documentsSubtitle: 'නිල චක්‍රලේඛ, සංගම් ව්‍යවස්ථාව, අයදුම්පත් සහ බාගත කළ හැකි ලේඛන.',
      eventsSubtitle: 'වාර්ෂික නියෝජිත සම්මේලන, මහා සභා රැස්වීම්, පුහුණු වැඩමුළු සහ ප්‍රාදේශීය හමුවීම්.',
      contactSubtitle: 'SLPTSU සංගම් මූලස්ථානය (කොළඹ 01) සමඟ නිල වශයෙන් සම්බන්ධ වීම සහ විමසීම් යොමු කිරීම.',
    },
    homePage: {
      welcomeEyebrow: 'ආයුබෝවන් · 1953 සිට තැපැල් සේවා නිලධාරීන්ගේ ශක්තිය',
      welcomeTitle: 'ශ්‍රී ලංකා තැපැල් හා විදුලි සංදේශ සේවා සංගමය වෙත සාදරයෙන් පිළිගනිමු',
      welcomeBody:
        'උප තැපැල් ස්ථානාධිපතිවරුන්ගේ සිට නියෝජ්‍ය තැපැල්පති ශ්‍රේණිය දක්වා ශ්‍රී ලංකා තැපැල් දෙපාර්තමේන්තුවේ නිලධාරීන් නියෝජනය කරන ප්‍රමුඛතම ජාතික වෘත්තීය සමිතිය ලෙස වෘත්තීය අයිතිවාසිකම්, සාමාජික සුබසාධනය සහ සේවා ගෞරවය සුරැකීම අපගේ මෙහෙවරයි.',
      welcomePillar1Title: 'වෘත්තීය අයිතිවාසිකම් සහ නියෝජනය',
      welcomePillar1Desc: 'සේවා ස්ථාන ගැටලු, ස්ථාන මාරු සහ විනය කටයුතුවලදී සාමාජිකයින් වෙනුවෙන් ඍජුව පෙනී සිටීම.',
      welcomePillar2Title: 'දිවිතුරා සුබසාධන ප්‍රතිලාභ',
      welcomePillar2Desc: 'විශ්‍රාමික, වෛද්‍ය, අධ්‍යාපන සහ හදිසි ආපදා මූල්‍ය ආධාර වැඩසටහන් මඟින් සාමාජික පවුල් සුරැකීම.',
      welcomePillar3Title: 'ජාත්‍යන්තර UNI Global Union සබඳතාව',
      welcomePillar3Desc: 'ගෝලීය තැපැල් සහ විදුලි සංදේශ වෘත්තීය සමිති ජාලය සමඟ එක්ව ජාත්‍යන්තර ප්‍රමිතීන් වෙත ගමන් කිරීම.',
      exploreAbout: 'අප පිළිබඳ තවදුරටත්',
      exploreHistory: '1953 සිට ඉතිහාසය',
      latestNewsEyebrow: 'නවතම තොරතුරු',
      latestNewsHeading: 'නවතම පුවත් සහ නිවේදන',
      viewAllNews: 'සියලුම පුවත් සහ නිවේදන',
      importantAnnouncementsHeading: 'වැදගත් නිල නිවේදන',
      upcomingEventsHeading: 'ඉදිරි වැඩසටහන්',
      viewAllEvents: 'සියලුම වැඩසටහන් බලන්න',
      quickLinksEyebrow: 'ඉක්මන් ප්‍රවේශය',
      quickLinksHeading: 'සංගම් සේවා සහ ප්‍රධාන අංශ',
      quickLinksSubtitle: 'සාමාජික සේවා, සුබසාධන තොරතුරු, චක්‍රලේඛ සහ සංගම් ලේඛන වෙත සෘජුව පිවිසෙන්න.',
      memberAccessEyebrow: 'ලියාපදිංචි සාමාජිකයින් සඳහා',
      memberAccessHeading: 'SLPTSU සාමාජික පද්ධති පිවිසුම',
      memberAccessDesc:
        'ඔබගේ සාමාජික අංකය හෝ ලියාපදිංචි විද්‍යුත් තැපැල් ලිපිනය භාවිතයෙන් ආරක්ෂිතව පිවිස සියලු සාමාජික සේවා ලබා ගන්න.',
      memberAccessBullet1: 'ඩිජිටල් සාමාජික හැඳුනුම්පත සහ සාමාජික තොරතුරු',
      memberAccessBullet2: 'සුබසාධන සහ මූල්‍ය ආධාර අයදුම්පත් ඉදිරිපත් කිරීම',
      memberAccessBullet3: 'සාමාජිකයින්ට පමණක් වූ නිල චක්‍රලේඛ සහ නිවේදන',
      memberAccessCta: 'සාමාජික පිවිසුම',
      notMemberYet: 'තවමත් සාමාජිකයෙකු නොවේද?',
      applyMembershipLink: 'සාමාජිකත්වය සඳහා අයදුම් කරන්න',
    },
    eventsPage: {
      eyebrow: 'වැඩසටහන් සහ රැස්වීම්',
      heading: 'සංගම් වැඩසටහන්, සම්මේලන සහ පුහුණු සැසි',
      subtitle: 'SLPTSU සංගම් මූලස්ථානය සහ දිවයින පුරා ශාඛා මඟින් සංවිධානය කරනු ලබන නිල රැස්වීම්, සම්මේලන සහ සුබසාධන වැඩසටහන්.',
      allTypes: 'සියලුම වැඩසටහන්',
      venueLabel: 'ස්ථානය',
      dateLabel: 'දිනය',
      timeLabel: 'වේලාව',
      viewDetails: 'වැඩිදුර විස්තර',
      noEvents: 'තෝරාගත් වර්ගය යටතේ දැනට ප්‍රකාශිත වැඩසටහන් නොමැත.',
    },
    hero: {
      eyebrow: 'ශ්‍රී ලංකා තැපැල් දෙපාර්තමේන්තුව • නිල වෘත්තීය සමිති පද්ධතිය',
      headline: 'එකමුතුවෙන් ශක්තියට... අයිතිවාසිකම් වෙනුවෙන් එක හඬක්!',
      subheadline:
        'ශ්‍රී ලංකා තැපැල් හා විදුලි සංදේශ සේවා සංගමය සමඟ එක්ව ඔබගේ වෘත්තීය අයිතිවාසිකම්, සුබසාධනය සහ ගෞරවනීය සේවා ජීවිතය වෙනුවෙන් ශක්තිමත්ව පෙළගැසෙමු.',
      ctaAbout: 'සංගමය පිළිබඳ',
      ctaJoin: 'සාමාජිකත්වය ලබාගන්න',
      ctaContact: 'අප හා සම්බන්ධ වන්න',
    },
    sections: {
      newsEyebrow: 'පුවත් සහ දැනුම්දීම්',
      newsHeading: 'නවතම පුවත්, නිවේදන සහ වැඩසටහන්',
      announcementsHeading: 'නිල නිවේදන',
      eventsHeading: 'ඉදිරි වැඩසටහන් සහ රැස්වීම්',
      publicationsEyebrow: 'නිල ප්‍රකාශන සහ ලේඛන',
      publicationsHeading: 'ප්‍රකාශන, චක්‍රලේඛ සහ අයදුම්පත්',
      membershipEyebrow: 'සාමාජිකත්වය',
      membershipHeading: 'සාමාජිකත්වය ලබා ගැනීමේ අයදුම්පත',
      contactEyebrow: 'අප අමතන්න',
      contactHeading: 'සංගම් මූලස්ථානය හා සම්බන්ධ වන්න',
      readMore: 'සම්පූර්ණයෙන් කියවන්න',
      download: 'බාගත කරන්න',
      allCategories: 'සියලුම වර්ග',
      noContent: 'මෙම කොටසේ දැනට ප්‍රකාශිත තොරතුරු නොමැත.',
      fallbackNotice: 'මෙම භාෂාවෙන් පරිවර්තනය නොමැති බැවින් ලබාගත හැකි ප්‍රධාන භාෂාවෙන් ප්‍රදර්ශනය කෙරේ.',
    },
    auth: {
      memberLoginTitle: 'සාමාජික පද්ධති පිවිසුම',
      memberLoginSubtitle: 'සාමාජික අංකය හෝ විද්‍යුත් තැපැල් ලිපිනය භාවිතයෙන් පිවිසෙන්න',
      adminLoginTitle: 'මධ්‍යම පරිපාලන පිවිසුම',
      adminLoginSubtitle: 'SLPTSU සංගම් මූලස්ථානයේ බලයලත් නිලධාරීන් සඳහා පමණි',
      centralAdminOnlyNotice: 'සංගම් මූලස්ථාන පරිපාලනය පමණි — දිස්ත්‍රික් පරිපාලන ගිණුම් හෝ පොදු ලියාපදිංචිය නොමැත.',
      identifierLabel: 'සාමාජික අංකය හෝ විද්‍යුත් තැපැල් ලිපිනය',
      identifierPlaceholder: 'උදා: SLPTSU-2024-00101 හෝ email@domain.lk',
      emailLabel: 'නිල විද්‍යුත් තැපැල් ලිපිනය',
      emailPlaceholder: 'admin@slptsu.lk',
      passwordLabel: 'මුරපදය',
      passwordPlaceholder: 'ඔබගේ මුරපදය ඇතුළත් කරන්න',
      signInBtn: 'ආරක්ෂිතව පිවිසෙන්න',
      signingInBtn: 'සත්‍යාපනය කරමින්...',
      signInWithGoogle: 'Google ගිණුමෙන් මධ්‍යම පරිපාලනයට පිවිසෙන්න',
      forgotPassword: 'මුරපදය අමතකද?',
      resetPasswordTitle: 'මුරපදය යළි සැකසීම',
      resetPasswordDesc: 'ඔබගේ ලියාපදිංචි විද්‍යුත් තැපැල් ලිපිනය ඇතුළත් කරන්න. මුරපදය යළි සැකසීමේ සබැඳියක් එවනු ලැබේ.',
      sendResetBtn: 'යළි සැකසීමේ සබැඳිය එවන්න',
      backToLogin: 'පිවිසුමට ආපසු යන්න',
      demoBannerTitle: 'ආදර්ශ පෙරදසුන් ප්‍රකාරය (Demo Preview)',
      demoBannerDesc: 'සජීවී Firebase සැසියකින් පිටත සිදු කරන වෙනස්කම් ස්ථිරව දත්ත සමුදායේ සුරැකෙන්නේ නැත.',
      demoQuickEnter: 'ආදර්ශ සැසිය විවෘත කරන්න',
      noPublicRegistration: 'සාමාජිකත්ව අයදුම්පත සංගම් මූලස්ථානය මඟින් අනුමත කළ පසු පමණක් ගිණුම සක්‍රීය කෙරේ.',
      dualLoginHint: 'සාමාජික අංකය සහ විද්‍යුත් තැපැල් ලිපිනය යන දෙකම එකම ආරක්ෂිත සාමාජික ගිණුමට සම්බන්ධ වේ.',
      firebaseConnected: 'Firebase සජීවීව සම්බන්ධයි',
      demoModeActive: 'ආදර්ශ දත්ත ප්‍රකාරය',
      logout: 'පිටවන්න',
      validationRequired: 'කරුණාකර අවශ්‍ය සියලුම තොරතුරු නිවැරදිව සම්පූර්ණ කරන්න.',
      validationEmail: 'කරුණාකර වලංගු විද්‍යුත් තැපැල් ලිපිනයක් ඇතුළත් කරන්න.',
      genericAuthError: 'පිවිසුම් තොරතුරු වලංගු නොවේ. කරුණාකර නැවත පරීක්ෂා කර උත්සාහ කරන්න.',
    },
    admin: {
      portalTitle: 'SLPTSU මධ්‍යම පරිපාලන පද්ධතිය',
      centralOfficeLabel: 'සංගම් මූලස්ථානය පමණි',
      sidebar: {
        overview: 'ප්‍රධාන පුවරුව',
        members: 'සාමාජික කළමනාකරණය',
        applications: 'සාමාජික අයදුම්පත්',
        news: 'පුවත් කළමනාකරණය',
        announcements: 'නිල නිවේදන',
        events: 'වැඩසටහන් සහ රැස්වීම්',
        documents: 'ලේඛන කළමනාකරණය',
        welfare: 'සුබසාධන කළමනාකරණය',
        financial: 'මූල්‍ය ආධාර',
        reports: 'වාර්තා සහ විගණනය',
        users: 'Admin approve',
        settings: 'මධ්‍යම පද්ධති සැකසුම්',
        logout: 'පිටවන්න',
      },
      settings: {
        title: 'මධ්‍යම පරිපාලන සැකසුම්',
        subtitle: 'සංගමයේ නිල තොරතුරු, භාෂා සැකසුම්, කාණ්ඩ සහ මධ්‍යම පරිපාලන ප්‍රතිපත්ති කළමනාකරණය කරන්න.',
        orgDetails: 'සංගමයේ අනන්‍යතා විස්තර',
        contactDetails: 'නිල සම්බන්ධතා තොරතුරු',
        membershipPolicy: 'සාමාජිකත්ව අයදුම්පත් ප්‍රතිපත්ති',
        categoriesConfig: 'පුවත් සහ ලේඛන කාණ්ඩ',
        languageConfig: 'බහු-භාෂා පද්ධති සැකසුම්',
        centralAdminsConfig: 'මධ්‍යම පරිපාලන ගිණුම් පාලනය',
        firebaseStatus: 'Firebase පසුබිම් පද්ධති තත්ත්වය',
        saveSettings: 'සැකසුම් සුරකින්න',
        savedNotice: 'මධ්‍යම පරිපාලන සැකසුම් යාවත්කාලීන කරන ලදී.',
        requireApprovalLabel: 'සෑම සාමාජික අයදුම්පතකටම සංගම් මූලස්ථාන අනුමැතිය අනිවාර්යයි',
        allowPublicAppsLabel: 'වෙබ් අඩවිය හරහා මාර්ගගත සාමාජික අයදුම්පත් භාරගන්න',
        defaultLangLabel: 'පෙරනිමි පද්ධති භාෂාව',
        membershipPrefixLabel: 'සාමාජික අංක උපසර්ගය',
      },
    },
    member: {
      portalTitle: 'SLPTSU සාමාජික පද්ධතිය',
      sidebar: {
        dashboard: 'ප්‍රධාන පුවරුව',
        profile: 'මගේ තොරතුරු',
        card: 'සාමාජික කාඩ්පත',
        welfare: 'සුබසාධන ප්‍රතිලාභ',
        assistance: 'මූල්‍ය ආධාර අයදුම්',
        news: 'පුවත්',
        announcements: 'නිල නිවේදන',
        events: 'වැඩසටහන්',
        documents: 'ලේඛන සහ චක්‍රලේඛ',
        notifications: 'දැනුම්දීම්',
        password: 'ගිණුම් ආරක්ෂාව',
        logout: 'පිටවන්න',
      },
      security: {
        title: 'මුරපදය සහ ගිණුම් ආරක්ෂාව',
        subtitle: 'ඔබගේ SLPTSU සාමාජික ගිණුමේ ආරක්ෂාව සහ සත්‍යාපන තත්ත්වය කළමනාකරණය කරන්න.',
        dualLoginNote: 'ඔබගේ සාමාජික අංකය සහ විද්‍යුත් තැපැල් ලිපිනය එකම ආරක්ෂිත Firebase ගිණුමකට සම්බන්ධ කර ඇත.',
        sendResetEmailBtn: 'මුරපදය වෙනස් කිරීමේ විද්‍යුත් තැපෑලක් එවන්න',
        verifyEmailBtn: 'විද්‍යුත් තැපෑල සත්‍යාපනය කරන්න',
        emailVerifiedBadge: 'විද්‍යුත් තැපෑල සත්‍යාපිතයි',
        emailUnverifiedBadge: 'සත්‍යාපනය අපේක්ෂිතයි',
        activeSessionLabel: 'සක්‍රීය සැසි වර්ගය',
      },
    },
    common: {
      save: 'සුරකින්න',
      cancel: 'අවලංගු කරන්න',
      submit: 'ඉදිරිපත් කරන්න',
      delete: 'මකන්න',
      edit: 'සංස්කරණය',
      view: 'බලන්න',
      close: 'වසන්න',
      status: 'තත්ත්වය',
      pending: 'අපේක්ෂිතයි',
      approved: 'අනුමතයි',
      rejected: 'ප්‍රතික්ෂේපිතයි',
      published: 'ප්‍රකාශිතයි',
      draft: 'කෙටුම්පත',
      demoTag: 'ආදර්ශ දත්ත',
      liveFirebaseTag: 'සජීවී Firebase',
      loading: 'පූරණය වෙමින්...',
      back: 'ආපසු',
      generalNotice: 'පොදු නිවේදනය',
      adminMessage: 'පරිපාලන පණිවිඩය',
      officialAnnouncement: 'නිල නිවේදනය',
      translationPending: 'පරිවර්තනය අපේක්ෂිතයි',
      translationMachine: 'ස්වයංක්‍රීය පරිවර්තනය',
      translationReviewed: 'සමාලෝචනය කළා',
      translationApproved: 'අනුමත පරිවර්තනය',
    },
  },
  ta: {
    langName: 'தமிழ்',
    langShort: 'தமி',
    org: {
      shortName: 'SLPTSU',
      fullName: 'இலங்கை அஞ்சல் மற்றும் தொலைத்தொடர்பு சேவை சங்கம்',
      tagline: 'ஒற்றுமையே வலிமை — தொழிற்சங்க உரிமைகள் மற்றும் உறுப்பினர் நலன்',
      centralOfficeBadge: 'சங்க தலைமையக நிர்வாகம்',
    },
    nav: {
      home: 'முகப்பு',
      about: 'எங்களைப் பற்றி',
      history: 'வரலாறு',
      leadership: 'தலைமைத்துவம்',
      membership: 'உறுப்பினர்',
      benefits: 'நலத்திட்டங்கள்',
      welfare: 'நலன்புரி சலுகைகள்',
      news: 'செய்திகள்',
      newsAnnouncements: 'செய்திகள் & அறிவிப்புகள்',
      publications: 'வெளியீடுகள்',
      documents: 'வெளியீடுகள் & ஆவணங்கள்',
      events: 'நிகழ்வுகள்',
      contact: 'தொடர்பு',
      joinUnion: 'சங்கத்தில் இணையுங்கள்',
      memberPortal: 'உறுப்பினர் தளம்',
      memberLogin: 'உறுப்பினர் உள்நுழைவு',
      adminPortal: 'மத்திய நிர்வாகம்',
      returnPublic: 'பொது இணையதளத்திற்கு',
      menu: 'பட்டியல்',
      closeMenu: 'மூடு',
    },
    pages: {
      aboutSubtitle: 'இலங்கை அஞ்சல் மற்றும் தொலைத்தொடர்பு சேவை சங்கத்தின் தொலைநோக்கு, பணி, நோக்கங்கள் மற்றும் சர்வதேச இணைப்பு.',
      historySubtitle: '1953 கண்டியில் ஆரம்பமான எழுபதாண்டு கால பெருமைமிகு தொழிற்சங்க வரலாறு மற்றும் முன்னோடிகள்.',
      leadershipSubtitle: 'சங்கத்தை வழிநடத்தும் நிறைவேற்றுக் குழு மற்றும் சங்க தலைமையக நிர்வாக அதிகாரிகள்.',
      membershipSubtitle: 'தகுதியுள்ள அஞ்சல் திணைக்கள அதிகாரிகளுக்கான உறுப்பினர் தகுதிகள் மற்றும் ஆன்லைன் விண்ணப்பப் படிவம்.',
      welfareSubtitle: 'உறுப்பினர் பாதுகாப்பு, திவித்துரா நலன்புரி நிதியம் மற்றும் நிதி உதவித் திட்டங்கள்.',
      newsSubtitle: 'சங்கத்தின் சமீபத்திய செய்திகள், சங்க தலைமையக அதிகாரப்பூர்வ அறிவிப்புகள் மற்றும் பொது அறிக்கைகள்.',
      documentsSubtitle: 'அதிகாரப்பூர்வ சுற்றறிக்கைகள், சங்க யாப்பு, விண்ணப்பப் படிவங்கள் மற்றும் பதிவிறக்க ஆவணங்கள்.',
      eventsSubtitle: 'வருடாந்த பிரதிநிதிகள் மாநாடுகள், பொதுக் கூட்டங்கள், பயிற்சிப் பட்டறைகள் மற்றும் பிராந்திய சந்திப்புகள்.',
      contactSubtitle: 'SLPTSU சங்க தலைமையகத்தை (கொழும்பு 01) அதிகாரப்பூர்வமாகத் தொடர்பு கொள்ளவும் விசாரணைகளை அனுப்பவும்.',
    },
    homePage: {
      welcomeEyebrow: 'வரவேற்கிறோம் · 1953 முதல் அஞ்சல் அதிகாரிகளின் ஒற்றுமை',
      welcomeTitle: 'இலங்கை அஞ்சல் மற்றும் தொலைத்தொடர்பு சேவை சங்கத்திற்கு வரவேற்கிறோம்',
      welcomeBody:
        'உப அஞ்சல் அதிபர்கள் முதல் பிரதி அஞ்சல் மா அதிபர் தரம் வரையிலான இலங்கை அஞ்சல் திணைக்கள அதிகாரிகளைப் பிரதிநிதித்துவப்படுத்தும் தேசிய தொழிற்சங்கமாக தொழில்சார் உரிமைகள், நலன்புரி மற்றும் சேவை கௌரவத்தைப் பாதுகாப்பதே எமது நோக்கமாகும்.',
      welcomePillar1Title: 'தொழில்சார் உரிமைகள் & பிரதிநிதித்துவம்',
      welcomePillar1Desc: 'பணியிடப் பிரச்சினைகள், இடமாற்றங்கள் மற்றும் ஒழுக்காற்று விடயங்களில் உறுப்பினர்களுக்காக நேரடியாகக் குரல் கொடுத்தல்.',
      welcomePillar2Title: 'திவித்துரா நலன்புரி சலுகைகள்',
      welcomePillar2Desc: 'ஓய்வூதிய, மருத்துவ, கல்வி மற்றும் அவசர நிதி உதவித் திட்டங்கள் மூலம் உறுப்பினர் குடும்பங்களைப் பாதுகாத்தல்.',
      welcomePillar3Title: 'சர்வதேச UNI Global Union இணைப்பு',
      welcomePillar3Desc: 'உலகளாவிய அஞ்சல் மற்றும் தொலைத்தொடர்பு தொழிற்சங்க வலையமைப்புடன் இணைந்து செயல்படுதல்.',
      exploreAbout: 'எங்களைப் பற்றி மேலும்',
      exploreHistory: '1953 முதல் வரலாறு',
      latestNewsEyebrow: 'சமீபத்திய தகவல்கள்',
      latestNewsHeading: 'சமீபத்திய செய்திகள் மற்றும் அறிவிப்புகள்',
      viewAllNews: 'அனைத்து செய்திகள் & அறிவிப்புகள்',
      importantAnnouncementsHeading: 'முக்கிய அதிகாரப்பூர்வ அறிவிப்புகள்',
      upcomingEventsHeading: 'வரவிருக்கும் நிகழ்வுகள்',
      viewAllEvents: 'அனைத்து நிகழ்வுகளையும் காண்க',
      quickLinksEyebrow: 'விரைவு அணுகல்',
      quickLinksHeading: 'சங்க சேவைகள் மற்றும் முக்கிய பிரிவுகள்',
      quickLinksSubtitle: 'உறுப்பினர் சேவைகள், நலன்புரி திட்டங்கள், சுற்றறிக்கைகள் மற்றும் ஆவணங்களை நேரடியாக அணுகவும்.',
      memberAccessEyebrow: 'பதிவு செய்யப்பட்ட உறுப்பினர்களுக்கு',
      memberAccessHeading: 'SLPTSU உறுப்பினர் தள உள்நுழைவு',
      memberAccessDesc:
        'உங்கள் உறுப்பினர் எண் அல்லது பதிவு செய்யப்பட்ட மின்னஞ்சல் மூலம் பாதுகாப்பாக உள்நுழைந்து அனைத்து உறுப்பினர் சேவைகளையும் பெறுங்கள்.',
      memberAccessBullet1: 'டிஜிட்டல் உறுப்பினர் அட்டை மற்றும் சுயவிவர விவரங்கள்',
      memberAccessBullet2: 'நலன்புரி மற்றும் நிதி உதவி விண்ணப்ப சமர்ப்பிப்பு',
      memberAccessBullet3: 'உறுப்பினர்களுக்கான அதிகாரப்பூர்வ சுற்றறிக்கைகள் & அறிவிப்புகள்',
      memberAccessCta: 'உறுப்பினர் உள்நுழைவு',
      notMemberYet: 'இன்னும் உறுப்பினர் இல்லையா?',
      applyMembershipLink: 'உறுப்பினராக விண்ணப்பிக்கவும்',
    },
    eventsPage: {
      eyebrow: 'நிகழ்வுகள் & கூட்டங்கள்',
      heading: 'சங்க நிகழ்வுகள், மாநாடுகள் மற்றும் பயிற்சிப் பட்டறைகள்',
      subtitle: 'SLPTSU சங்க தலைமையகம் மற்றும் கிளைகளால் ஏற்பாடு செய்யப்படும் அதிகாரப்பூர்வ கூட்டங்கள், மாநாடுகள் மற்றும் நலன்புரி நிகழ்வுகள்.',
      allTypes: 'அனைத்து நிகழ்வுகளும்',
      venueLabel: 'இடம்',
      dateLabel: 'திகதி',
      timeLabel: 'நேரம்',
      viewDetails: 'மேலும் விவரங்கள்',
      noEvents: 'தேர்ந்தெடுக்கப்பட்ட பிரிவில் தற்போது வெளியிடப்பட்ட நிகழ்வுகள் இல்லை.',
    },
    hero: {
      eyebrow: 'இலங்கை அஞ்சல் திணைக்களம் • அதிகாரப்பூர்வ தொழிற்சங்க இணையதளம்',
      headline: 'ஒற்றுமையால் வலிமை... உரிமைகளுக்காக ஒரே குரல்!',
      subheadline:
        'இலங்கை அஞ்சல் மற்றும் தொலைத்தொடர்பு சேவை சங்கத்துடன் இணைந்து உங்கள் தொழில்சார் உரிமைகள், நலன்புரி மற்றும் கௌரவமான சேவை வாழ்க்கைக்காக ஒன்றிணைவோம்.',
      ctaAbout: 'சங்கத்தைப் பற்றி',
      ctaJoin: 'உறுப்பினராகுங்கள்',
      ctaContact: 'எங்களைத் தொடர்பு கொள்ள',
    },
    sections: {
      newsEyebrow: 'செய்திகள் மற்றும் அறிவிப்புகள்',
      newsHeading: 'சமீபத்திய செய்திகள், அறிவிப்புகள் மற்றும் நிகழ்வுகள்',
      announcementsHeading: 'அதிகாரப்பூர்வ அறிவிப்புகள்',
      eventsHeading: 'வரவிருக்கும் நிகழ்வுகள் மற்றும் கூட்டங்கள்',
      publicationsEyebrow: 'அதிகாரப்பூர்வ வெளியீடுகள்',
      publicationsHeading: 'வெளியீடுகள், சுற்றறிக்கைகள் மற்றும் படிவங்கள்',
      membershipEyebrow: 'உறுப்பினர் சேர்க்கை',
      membershipHeading: 'உறுப்பினர் விண்ணப்பப் படிவம்',
      contactEyebrow: 'தொடர்பு கொள்ள',
      contactHeading: 'சங்க தலைமையகத்தைத் தொடர்பு கொள்ளுங்கள்',
      readMore: 'மேலும் படிக்க',
      download: 'பதிவிறக்கவும்',
      allCategories: 'அனைத்து வகைகளும்',
      noContent: 'இந்தப் பிரிவில் தற்போது வெளியிடப்பட்ட தகவல்கள் இல்லை.',
      fallbackNotice: 'தமிழ் மொழிபெயர்ப்பு இல்லாததால் கிடைக்கும் முதன்மை மொழியில் காட்டப்படுகிறது.',
    },
    auth: {
      memberLoginTitle: 'உறுப்பினர் தள உள்நுழைவு',
      memberLoginSubtitle: 'உறுப்பினர் எண் அல்லது மின்னஞ்சல் முகவரியைப் பயன்படுத்தி உள்நுழையவும்',
      adminLoginTitle: 'மத்திய நிர்வாக உள்நுழைவு',
      adminLoginSubtitle: 'SLPTSU சங்க தலைமையக அங்கீகரிக்கப்பட்ட அதிகாரிகளுக்கு மட்டும்',
      centralAdminOnlyNotice: 'மத்திய நிர்வாகம் மட்டுமே — மாவட்ட நிர்வாகக் கணக்குகள் அல்லது பொதுப் பதிவு இல்லை.',
      identifierLabel: 'உறுப்பினர் எண் அல்லது மின்னஞ்சல் முகவரி',
      identifierPlaceholder: 'எ.கா: SLPTSU-2024-00101 அல்லது email@domain.lk',
      emailLabel: 'அதிகாரப்பூர்வ மின்னஞ்சல் முகவரி',
      emailPlaceholder: 'admin@slptsu.lk',
      passwordLabel: 'கடவுச்சொல்',
      passwordPlaceholder: 'உங்கள் கடவுச்சொல்லை உள்ளிடவும்',
      signInBtn: 'பாதுகாப்பாக உள்நுழையவும்',
      signingInBtn: 'சரிபார்க்கப்படுகிறது...',
      signInWithGoogle: 'Google மூலம் மத்திய நிர்வாகத்தில் உள்நுழையவும்',
      forgotPassword: 'கடவுச்சொல் மறந்துவிட்டதா?',
      resetPasswordTitle: 'கடவுச்சொல் மீட்டமைப்பு',
      resetPasswordDesc: 'உங்கள் பதிவு செய்யப்பட்ட மின்னஞ்சலை உள்ளிடவும். கடவுச்சொல் மீட்டமைப்பு இணைப்பு அனுப்பப்படும்.',
      sendResetBtn: 'மீட்டமைப்பு இணைப்பை அனுப்பவும்',
      backToLogin: 'உள்நுழைவுக்குத் திரும்பு',
      demoBannerTitle: 'மாதிரி முன்னோட்ட பயன்முறை (Demo Preview)',
      demoBannerDesc: 'நேரடி Firebase அமர்விற்கு வெளியே செய்யப்படும் மாற்றங்கள் நிரந்தரமாக சேமிக்கப்படாது.',
      demoQuickEnter: 'மாதிரி அமர்வைத் திறக்கவும்',
      noPublicRegistration: 'சங்க தலைமையக ஒப்புதலுக்குப் பிறகே உறுப்பினர் தளக் கணக்கு செயற்படுத்தப்படும்.',
      dualLoginHint: 'உறுப்பினர் எண் மற்றும் மின்னஞ்சல் இரண்டும் ஒரே பாதுகாப்பான உறுப்பினர் கணக்கை அணுகும்.',
      firebaseConnected: 'Firebase இணைக்கப்பட்டுள்ளது',
      demoModeActive: 'மாதிரி தரவு பயன்முறை',
      logout: 'வெளியேறு',
      validationRequired: 'தேவையான அனைத்து விவரங்களையும் சரியாக நிரப்பவும்.',
      validationEmail: 'செல்லுபடியாகும் மின்னஞ்சல் முகவரியை உள்ளிடவும்.',
      genericAuthError: 'உள்நுழைவு விவரங்கள் தவறானவை. சரிபார்த்து மீண்டும் முயற்சிக்கவும்.',
    },
    admin: {
      portalTitle: 'SLPTSU மத்திய நிர்வாக தளம்',
      centralOfficeLabel: 'சங்க தலைமையகம் மட்டும்',
      sidebar: {
        overview: 'முகப்பு பலகை',
        members: 'உறுப்பினர் மேலாண்மை',
        applications: 'உறுப்பினர் விண்ணப்பங்கள்',
        news: 'செய்தி மேலாண்மை',
        announcements: 'அறிவிப்புகள்',
        events: 'நிகழ்வுகள் மேலாண்மை',
        documents: 'ஆவண மேலாண்மை',
        welfare: 'நலன்புரி மேலாண்மை',
        financial: 'நிதி உதவி',
        reports: 'அறிக்கைகள் & தணிக்கை',
        users: 'மத்திய நிர்வாகிகள்',
        settings: 'மத்திய நிர்வாக அமைப்புகள்',
        logout: 'வெளியேறு',
      },
      settings: {
        title: 'மத்திய நிர்வாக அமைப்புகள்',
        subtitle: 'சங்க விவரங்கள், தொடர்புத் தகவல்கள், மொழி விருப்பங்கள் மற்றும் மத்திய நிர்வாகக் கொள்கைகளை நிர்வகிக்கவும்.',
        orgDetails: 'சங்க அடையாள விவரங்கள்',
        contactDetails: 'அதிகாரப்பூர்வ தொடர்பு விவரங்கள்',
        membershipPolicy: 'உறுப்பினர் விண்ணப்பக் கொள்கை',
        categoriesConfig: 'செய்தி & ஆவண வகைகள்',
        languageConfig: 'பன்மொழி அமைப்புகள்',
        centralAdminsConfig: 'மத்திய நிர்வாகக் கணக்குகள்',
        firebaseStatus: 'Firebase பின்புல அமைப்பு நிலை',
        saveSettings: 'அமைப்புகளைச் சேமிக்கவும்',
        savedNotice: 'மத்திய நிர்வாக அமைப்புகள் புதுப்பிக்கப்பட்டன.',
        requireApprovalLabel: 'அனைத்து உறுப்பினர் விண்ணப்பங்களுக்கும் சங்க தலைமையக ஒப்புதல் கட்டாயம்',
        allowPublicAppsLabel: 'இணையதளம் வழியாக ஆன்லைன் விண்ணப்பங்களை ஏற்கவும்',
        defaultLangLabel: 'இயல்புநிலை மொழி',
        membershipPrefixLabel: 'உறுப்பினர் எண் முன்னொட்டு',
      },
    },
    member: {
      portalTitle: 'SLPTSU உறுப்பினர் தளம்',
      sidebar: {
        dashboard: 'முகப்பு பலகை',
        profile: 'எனது சுயவிவரம்',
        card: 'உறுப்பினர் அட்டை',
        welfare: 'நலன்புரி சலுகைகள்',
        assistance: 'நிதி உதவி விண்ணப்பம்',
        news: 'செய்திகள்',
        announcements: 'அறிவிப்புகள்',
        events: 'நிகழ்வுகள்',
        documents: 'ஆவணங்கள்',
        notifications: 'அறிவித்தல்கள்',
        password: 'கணக்கு பாதுகாப்பு',
        logout: 'வெளியேறு',
      },
      security: {
        title: 'கடவுச்சொல் & கணக்கு பாதுகாப்பு',
        subtitle: 'உங்கள் SLPTSU உறுப்பினர் கணக்கு பாதுகாப்பு மற்றும் சரிபார்ப்பு நிலையை நிர்வகிக்கவும்.',
        dualLoginNote: 'உங்கள் உறுப்பினர் எண் மற்றும் மின்னஞ்சல் இரண்டும் ஒரே Firebase கணக்குடன் இணைக்கப்பட்டுள்ளன.',
        sendResetEmailBtn: 'கடவுச்சொல் மீட்டமைப்பு மின்னஞ்சல் அனுப்பவும்',
        verifyEmailBtn: 'மின்னஞ்சலைச் சரிபார்க்கவும்',
        emailVerifiedBadge: 'மின்னஞ்சல் சரிபார்க்கப்பட்டது',
        emailUnverifiedBadge: 'சரிபார்ப்பு நிலுவையில் உள்ளது',
        activeSessionLabel: 'செயலில் உள்ள அமர்வு',
      },
    },
    common: {
      save: 'சேமி',
      cancel: 'ரத்து செய்',
      submit: 'சமர்ப்பி',
      delete: 'நீக்கு',
      edit: 'திருத்து',
      view: 'பார்',
      close: 'மூடு',
      status: 'நிலை',
      pending: 'நிலுவையில்',
      approved: 'அங்கீகரிக்கப்பட்டது',
      rejected: 'நிராகரிக்கப்பட்டது',
      published: 'வெளியிடப்பட்டது',
      draft: 'வரைவு',
      demoTag: 'மாதிரி தரவு',
      liveFirebaseTag: 'நேரடி Firebase',
      loading: 'ஏற்றுகிறது...',
      back: 'திரும்பு',
      generalNotice: 'பொது அறிவிப்பு',
      adminMessage: 'நிர்வாக செய்தி',
      officialAnnouncement: 'அதிகாரப்பூர்வ அறிவிப்பு',
      translationPending: 'மொழிபெயர்ப்பு நிலுவையில்',
      translationMachine: 'இயந்திர மொழிபெயர்ப்பு',
      translationReviewed: 'மதிப்பாய்வு செய்யப்பட்டது',
      translationApproved: 'அங்கீகரிக்கப்பட்ட மொழிபெயர்ப்பு',
    },
  },
  en: {
    langName: 'English',
    langShort: 'EN',
    org: {
      shortName: 'SLPTSU',
      fullName: 'Sri Lanka Postal and Telecommunication Service Union',
      tagline: 'Strength in Unity — Employee Rights, Heritage & Member Welfare',
      centralOfficeBadge: 'Central Administration',
    },
    nav: {
      home: 'Home',
      about: 'About Us',
      history: 'History',
      leadership: 'Leadership',
      membership: 'Membership',
      benefits: 'Benefits',
      welfare: 'Welfare Benefits',
      news: 'News & Events',
      newsAnnouncements: 'News & Announcements',
      publications: 'Publications',
      documents: 'Publications & Documents',
      events: 'Events',
      contact: 'Contact Us',
      joinUnion: 'Join the Union',
      memberPortal: 'Member Portal',
      memberLogin: 'Member Login',
      adminPortal: 'Central Administration',
      returnPublic: 'Return to Public Website',
      menu: 'Menu',
      closeMenu: 'Close',
    },
    pages: {
      aboutSubtitle: 'Institutional identity, vision, mission, core objectives, and international trade union solidarity.',
      historySubtitle: 'Over seven decades of postal trade union heritage since our 1953 founding in Kandy.',
      leadershipSubtitle: 'Executive leadership and Union Headquarters representatives guiding SLPTSU nationally.',
      membershipSubtitle: 'Eligibility grades, membership requirements, and official online application for Postal Department officers.',
      welfareSubtitle: 'Comprehensive member protection, Divitura Welfare Fund benefits, and financial assistance schemes.',
      newsSubtitle: 'Latest union news articles, official Union Headquarters announcements, and general notices.',
      documentsSubtitle: 'Official circulars, constitution documents, application forms, and downloadable publications.',
      eventsSubtitle: 'Annual delegates conferences, general meetings, training workshops, and regional assemblies.',
      contactSubtitle: 'Reach SLPTSU Union Headquarters in Colombo 01 or submit an official inquiry.',
    },
    homePage: {
      welcomeEyebrow: 'Welcome · Representing Postal Officers Since 1953',
      welcomeTitle: 'Welcome to the Sri Lanka Postal and Telecommunication Service Union',
      welcomeBody:
        'Established in 1953 and representing eligible officers from Sub Postmasters to Deputy Postmasters General across Sri Lanka, SLPTSU stands united to protect employee rights, strengthen member welfare, and uphold the dignity of the national postal service.',
      welcomePillar1Title: 'Rights & Collective Representation',
      welcomePillar1Desc: 'Active representation in workplace grievances, transfers, promotions, and disciplinary inquiries.',
      welcomePillar2Title: 'Divitura Welfare & Member Support',
      welcomePillar2Desc: 'Dedicated retirement, medical, educational, and emergency welfare assistance for union families.',
      welcomePillar3Title: 'UNI Global Union Affiliation',
      welcomePillar3Desc: 'Connected with the global postal and telecommunications union network for international solidarity.',
      exploreAbout: 'About SLPTSU',
      exploreHistory: 'Explore Our History',
      latestNewsEyebrow: 'Latest Updates',
      latestNewsHeading: 'Latest News & Official Announcements',
      viewAllNews: 'View All News & Announcements',
      importantAnnouncementsHeading: 'Important Announcements',
      upcomingEventsHeading: 'Upcoming Events',
      viewAllEvents: 'View All Events',
      quickLinksEyebrow: 'Quick Access',
      quickLinksHeading: 'Union Services & Key Sections',
      quickLinksSubtitle: 'Navigate directly to membership services, welfare benefits, official documents, and leadership records.',
      memberAccessEyebrow: 'Registered Union Members',
      memberAccessHeading: 'SLPTSU Member Portal Login',
      memberAccessDesc:
        'Sign in securely using either your Membership Number or registered Email Address to access your personal union services.',
      memberAccessBullet1: 'Digital Membership Card & verified profile details',
      memberAccessBullet2: 'Submit & track welfare and financial assistance requests',
      memberAccessBullet3: 'Access member-only circulars, notices, and official forms',
      memberAccessCta: 'Member Login',
      notMemberYet: 'Not a registered member yet?',
      applyMembershipLink: 'Apply for Membership',
    },
    eventsPage: {
      eyebrow: 'Events & Calendar',
      heading: 'Union Events, Conferences & Workshops',
      subtitle: 'Official delegates conferences, general meetings, training seminars, and welfare programmes organized by SLPTSU.',
      allTypes: 'All Events',
      venueLabel: 'Venue',
      dateLabel: 'Date',
      timeLabel: 'Time',
      viewDetails: 'View Details',
      noEvents: 'No published events are currently listed under this category.',
    },
    hero: {
      eyebrow: 'Sri Lanka Postal Department • Official Trade Union Portal',
      headline: 'Strength in Unity... One Voice for Employee Rights!',
      subheadline:
        'Stand together with the Sri Lanka Postal and Telecommunication Service Union to protect your professional rights, member welfare, and dignified public service.',
      ctaAbout: 'About the Union',
      ctaJoin: 'Apply for Membership',
      ctaContact: 'Contact Union Headquarters',
    },
    sections: {
      newsEyebrow: 'News & Official Notices',
      newsHeading: 'Latest News, Announcements & Events',
      announcementsHeading: 'Official Announcements',
      eventsHeading: 'Upcoming Events & Meetings',
      publicationsEyebrow: 'Official Publications & Circulars',
      publicationsHeading: 'Publications, Circulars & Forms',
      membershipEyebrow: 'Union Membership',
      membershipHeading: 'Membership Application',
      contactEyebrow: 'Contact Union Headquarters',
      contactHeading: 'Get in Touch with SLPTSU',
      readMore: 'Read Full Article',
      download: 'Download',
      allCategories: 'All Categories',
      noContent: 'No published items are currently available in this section.',
      fallbackNotice: 'Displayed in the primary available language while translation is pending.',
    },
    auth: {
      memberLoginTitle: 'Member Portal Sign-In',
      memberLoginSubtitle: 'Sign in using your Membership Number or Email Address',
      adminLoginTitle: 'Central Administration Login',
      adminLoginSubtitle: 'Authorized SLPTSU Union Headquarters administrators only',
      centralAdminOnlyNotice: 'Central Administration ONLY — No district admin accounts and no public admin registration.',
      identifierLabel: 'Membership Number or Email Address',
      identifierPlaceholder: 'e.g. SLPTSU-2024-00101 or member@domain.lk',
      emailLabel: 'Official Email Address',
      emailPlaceholder: 'admin@slptsu.lk',
      passwordLabel: 'Password',
      passwordPlaceholder: 'Enter your password',
      signInBtn: 'Sign In Securely',
      signingInBtn: 'Authenticating...',
      signInWithGoogle: 'Sign In to Central Admin with Google',
      forgotPassword: 'Forgot Password?',
      resetPasswordTitle: 'Reset Your Password',
      resetPasswordDesc: 'Enter your registered email address to receive a secure Firebase password reset link.',
      sendResetBtn: 'Send Password Reset Link',
      backToLogin: 'Back to Sign-In',
      demoBannerTitle: 'Demo Preview Mode',
      demoBannerDesc: 'Changes made outside a live Firebase authenticated session are not permanently saved to Firestore.',
      demoQuickEnter: 'Open Demo Preview Session',
      noPublicRegistration: 'Member portal accounts are activated exclusively after Union Headquarters membership approval.',
      dualLoginHint: 'Both Membership Number and Email Address authenticate the exact same member account.',
      firebaseConnected: 'Firebase Connected',
      demoModeActive: 'Demo Preview Data',
      logout: 'Logout',
      validationRequired: 'Please complete all required fields.',
      validationEmail: 'Please enter a valid email address.',
      genericAuthError: 'Invalid credentials. Please verify your details and try again.',
    },
    admin: {
      portalTitle: 'SLPTSU Central Administration',
      centralOfficeLabel: 'Union Headquarters Only',
      sidebar: {
        overview: 'Dashboard',
        members: 'Member Management',
        applications: 'Membership Applications',
        news: 'News Management',
        announcements: 'Announcements',
        events: 'Events Management',
        documents: 'Document Management',
        welfare: 'Welfare Management',
        financial: 'Financial Assistance',
        reports: 'Reports & Audit',
        users: 'Central Admin Users',
        settings: 'Central Settings',
        logout: 'Logout',
      },
      settings: {
        title: 'Central Administration Settings',
        subtitle: 'Configure official union identity, contacts, categories, multilingual defaults, and central approval policies.',
        orgDetails: 'Organization Identity',
        contactDetails: 'Official Contact Information',
        membershipPolicy: 'Membership Application Policy',
        categoriesConfig: 'News & Document Categories',
        languageConfig: 'Multilingual System Settings',
        centralAdminsConfig: 'Central Admin Accounts',
        firebaseStatus: 'Firebase Backend Status',
        saveSettings: 'Save Central Settings',
        savedNotice: 'Central Administration settings updated.',
        requireApprovalLabel: 'Require Union Headquarters approval for every membership application',
        allowPublicAppsLabel: 'Accept online membership applications on public website',
        defaultLangLabel: 'Default System Language',
        membershipPrefixLabel: 'Membership Number Prefix',
      },
    },
    member: {
      portalTitle: 'SLPTSU Member Portal',
      sidebar: {
        dashboard: 'Dashboard',
        profile: 'My Profile',
        card: 'Membership Card',
        welfare: 'Welfare Benefits',
        assistance: 'Apply for Assistance',
        news: 'News',
        announcements: 'Announcements',
        events: 'Events',
        documents: 'Documents',
        notifications: 'Notifications',
        password: 'Account Security',
        logout: 'Logout',
      },
      security: {
        title: 'Password & Account Security',
        subtitle: 'Manage your SLPTSU member account authentication, password reset, and verification status.',
        dualLoginNote: 'Your Membership Number and Email Address resolve to the exact same Firebase UID.',
        sendResetEmailBtn: 'Send Password Reset Email',
        verifyEmailBtn: 'Send Email Verification',
        emailVerifiedBadge: 'Email Verified',
        emailUnverifiedBadge: 'Verification Pending',
        activeSessionLabel: 'Active Session Mode',
      },
    },
    common: {
      save: 'Save',
      cancel: 'Cancel',
      submit: 'Submit',
      delete: 'Delete',
      edit: 'Edit',
      view: 'View',
      close: 'Close',
      status: 'Status',
      pending: 'Pending',
      approved: 'Approved',
      rejected: 'Rejected',
      published: 'Published',
      draft: 'Draft',
      demoTag: 'Demo Data',
      liveFirebaseTag: 'Live Firebase',
      loading: 'Loading...',
      back: 'Back',
      generalNotice: 'General Notice',
      adminMessage: 'Administrative Message',
      officialAnnouncement: 'Official Announcement',
      translationPending: 'Pending',
      translationMachine: 'Machine Translated',
      translationReviewed: 'Reviewed',
      translationApproved: 'Approved',
    },
  },
};

/**
 * Resolves multilingual content with automatic fallback to primary available language.
 */
export function getLocalizedText(
  lang: LanguageCode,
  variants: { si?: string; ta?: string; en?: string }
): { text: string; isFallback: boolean } {
  const si = variants.si?.trim();
  const ta = variants.ta?.trim();
  const en = variants.en?.trim();

  if (lang === 'si') {
    if (si) return { text: si, isFallback: false };
    return { text: en || ta || '', isFallback: Boolean(en || ta) };
  }
  if (lang === 'ta') {
    if (ta) return { text: ta, isFallback: false };
    return { text: si || en || '', isFallback: Boolean(si || en) };
  }
  if (en) return { text: en, isFallback: false };
  return { text: si || ta || '', isFallback: Boolean(si || ta) };
}
