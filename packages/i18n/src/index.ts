export type SupportedLocale = 'en' | 'ta' | 'hi'

export const LOCALE_LABELS: Record<SupportedLocale, string> = {
  en: 'English',
  ta: 'தமிழ்',
  hi: 'हिन्दी',
}

export interface TranslationDictionary {
  brand: {
    name: string
    tagline: string
    city: string
  }
  nav: {
    home: string
    services: string
    bookings: string
    profile: string
    dashboard: string
    requests: string
    earnings: string
  }
  common: {
    bookNow: string
    instantBooking: string
    scheduledBooking: string
    verifiedPro: string
    online: string
    offline: string
    accept: string
    reject: string
    loading: string
    retry: string
    noResults: string
    continue: string
    submit: string
    cancel: string
    currency: string
  }
  home: {
    greeting: string
    searchPlaceholder: string
    categoriesTitle: string
    nearbyProsTitle: string
    activeBookingTitle: string
  }
  worker: {
    dutyStatus: string
    youAreOnline: string
    youAreOffline: string
    todayEarnings: string
    completedJobs: string
    incomingRequests: string
    verificationPending: string
  }
}

export const TRANSLATIONS: Record<SupportedLocale, TranslationDictionary> = {
  en: {
    brand: {
      name: 'KAIVORA',
      tagline: 'Every Service. One Connection.',
      city: 'Coimbatore, Tamil Nadu',
    },
    nav: {
      home: 'Home',
      services: 'Services',
      bookings: 'Bookings',
      profile: 'Profile',
      dashboard: 'Dashboard',
      requests: 'Requests',
      earnings: 'Earnings',
    },
    common: {
      bookNow: 'Book Now',
      instantBooking: 'Instant Booking',
      scheduledBooking: 'Scheduled Booking',
      verifiedPro: 'Verified Pro',
      online: 'Online',
      offline: 'Offline',
      accept: 'Accept',
      reject: 'Reject',
      loading: 'Loading...',
      retry: 'Try Again',
      noResults: 'No results found',
      continue: 'Continue',
      submit: 'Submit',
      cancel: 'Cancel',
      currency: '₹',
    },
    home: {
      greeting: 'What service do you need today?',
      searchPlaceholder: 'Search Electrician, Plumber, AC repair...',
      categoriesTitle: 'Service Categories',
      nearbyProsTitle: 'Top Rated Nearby in Coimbatore',
      activeBookingTitle: 'Active Booking',
    },
    worker: {
      dutyStatus: 'Duty Status',
      youAreOnline: 'You are Online & receiving jobs',
      youAreOffline: 'You are Offline',
      todayEarnings: "Today's Earnings",
      completedJobs: 'Completed Jobs',
      incomingRequests: 'Incoming Requests',
      verificationPending: 'Verification Under Review',
    },
  },
  ta: {
    brand: {
      name: 'KAIVORA',
      tagline: 'ஒவ்வொரு சேவையும். ஒரே இணைப்பு.',
      city: 'கோயம்புத்தூர், தமிழ்நாடு',
    },
    nav: {
      home: 'முகப்பு',
      services: 'சேவைகள்',
      bookings: 'முன்பதிவுகள்',
      profile: 'சுயவிவரம்',
      dashboard: 'டாஷ்போர்டு',
      requests: 'கோரிக்கைகள்',
      earnings: 'வருமானம்',
    },
    common: {
      bookNow: 'இப்போது பதிவு செய்க',
      instantBooking: 'உடனடி முன்பதிவு',
      scheduledBooking: 'திட்டமிட்ட முன்பதிவு',
      verifiedPro: 'சரிபார்க்கப்பட்ட நிபுணர்',
      online: 'ஆன்லைன்',
      offline: 'ஆஃப்லைன்',
      accept: 'ஏற்கவும்',
      reject: 'நிராகரி',
      loading: 'ஏற்றுகிறது...',
      retry: 'மீண்டும் முயற்சிக்கவும்',
      noResults: 'முடிவுகள் இல்லை',
      continue: 'தொடரவும்',
      submit: 'சமர்ப்பி',
      cancel: 'ரத்து செய்',
      currency: '₹',
    },
    home: {
      greeting: 'இன்று உங்களுக்கு என்ன சேவை தேவை?',
      searchPlaceholder: 'எலக்ட்ரீஷியன், பிளம்பர், ஏசி பழுது...',
      categoriesTitle: 'சேவை வகைகள்',
      nearbyProsTitle: 'கோவையில் அருகிலுள்ள சிறந்த நிபுணர்கள்',
      activeBookingTitle: 'நடப்பில் உள்ள முன்பதிவு',
    },
    worker: {
      dutyStatus: 'பணி நிலை',
      youAreOnline: 'நீங்கள் ஆன்லைனில் உள்ளீர்கள்',
      youAreOffline: 'நீங்கள் ஆஃப்லைனில் உள்ளீர்கள்',
      todayEarnings: 'இன்றைய வருமானம்',
      completedJobs: 'முடித்த பணிகள்',
      incomingRequests: 'புதிய கோரிக்கைகள்',
      verificationPending: 'சரிபார்ப்பு நிலுவையில் உள்ளது',
    },
  },
  hi: {
    brand: {
      name: 'KAIVORA',
      tagline: 'हर सेवा। एक कनेक्शन।',
      city: 'कोयंबटूर, तमिलनाडु',
    },
    nav: {
      home: 'होम',
      services: 'सेवाएं',
      bookings: 'बुकिंग',
      profile: 'प्रोफ़ाइल',
      dashboard: 'डैशबोर्ड',
      requests: 'अनुरोध',
      earnings: 'कमाई',
    },
    common: {
      bookNow: 'अभी बुक करें',
      instantBooking: 'तुरंत बुकिंग',
      scheduledBooking: 'शेड्यूल्ड बुकिंग',
      verifiedPro: 'सत्यापित विशेषज्ञ',
      online: 'ऑनलाइन',
      offline: 'ऑफ़लाइन',
      accept: 'स्वीकार करें',
      reject: 'अस्वीकार करें',
      loading: 'लोड हो रहा है...',
      retry: 'पुनः प्रयास करें',
      noResults: 'कोई परिणाम नहीं मिला',
      continue: 'जारी रखें',
      submit: 'सबमिट करें',
      cancel: 'रद्द करें',
      currency: '₹',
    },
    home: {
      greeting: 'आज आपको कौन सी सेवा चाहिए?',
      searchPlaceholder: 'इलेक्ट्रीशियन, प्लंबर, एसी रिपेयर खोजें...',
      categoriesTitle: 'सेवा श्रेणियाँ',
      nearbyProsTitle: 'कोयंबटूर में नजदीकी शीर्ष विशेषज्ञ',
      activeBookingTitle: 'सक्रिय बुकिंग',
    },
    worker: {
      dutyStatus: 'ड्यूटी स्थिति',
      youAreOnline: 'आप ऑनलाइन हैं और काम प्राप्त कर रहे हैं',
      youAreOffline: 'आप ऑफ़लाइन हैं',
      todayEarnings: 'आज की कमाई',
      completedJobs: 'पूर्ण कार्य',
      incomingRequests: 'नए अनुरोध',
      verificationPending: 'सत्यापन समीक्षाधीन है',
    },
  },
}

export function getTranslations(locale: SupportedLocale = 'en'): TranslationDictionary {
  return TRANSLATIONS[locale] ?? TRANSLATIONS.en
}
