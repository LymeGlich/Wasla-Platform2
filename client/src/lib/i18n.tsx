
  import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

  type Language = 'en' | 'ar';

  const translations = {
  "en": {
    "nav": {
      "browse": "Browse Experts",
      "dashboard": "Dashboard",
      "settings": "Settings",
      "logout": "Logout",
      "login": "Login"
    },
    "hero": {
      "badge": "Empowering the MENA region",
      "title": "Your Bridge to",
      "titleAccent": "Local Expertise",
      "subtitle": "Wasla connects seekers with verified local experts for micro-assistance. Find the right expert in minutes.",
      "find": "Find a Helper",
      "become": "Become a Helper"
    },
    "features": {
      "title": "Why Choose Wasla?",
      "subtitle": "We provide a secure, localized, and efficient platform for knowledge exchange and micro-assistance.",
      "verified": {
        "title": "Verified Experts",
        "desc": "Every helper undergoes identity verification, ensuring a safe and trustworthy environment for your sessions."
      },
      "localized": {
        "title": "Localized Platform",
        "desc": "Built for the Egyptian market with support for local payment methods, Arabic language, and cultural nuances."
      },
      "instant": {
        "title": "Instant Booking",
        "desc": "Find an expert, choose a time, and book instantly. Get the help you need precisely when you need it."
      }
    },
    "cta": {
      "title": "Ready to share your knowledge?",
      "subtitle": "Join thousands of experts already earning on Wasla. Set your own rates, work on your schedule, and help others succeed.",
      "button": "Join as a Helper"
    },
    "footer": {
      "desc": "The MENA region's leading micro-assistance platform for verified local expertise.",
      "home": "Home",
      "find": "Find Helpers",
      "dashboard": "Dashboard",
      "rights": "All rights reserved."
    },
    "helpers": {
      "title": "Find the Perfect",
      "titleAccent": "Local Expert",
      "subtitle": "Connect with verified professionals for personalized 1-on-1 micro-assistance sessions.",
      "search": "Search by name, skill, or expertise...",
      "filter": "Filter",
      "verified": "Verified",
      "rate": "Hourly Rate",
      "profile": "Profile",
      "noResults": "No experts found",
      "noResultsDesc": "Try adjusting your search or filters to find what you're looking for."
    },
    "dashboard": {
      "welcome": "Welcome back",
      "subtitle": "Manage your micro-assistance sessions effortlessly.",
      "findExpert": "Find New Expert",
      "activeSessions": "Active Sessions",
      "totalSessions": "Total Sessions",
      "totalEarnings": "Total Earnings",
      "totalSpent": "Total Spent",
      "completionRate": "Completion Rate",
      "history": "Session History",
      "incoming": "Incoming",
      "myBookings": "My Bookings",
      "noIncoming": "No incoming requests",
      "noIncomingDesc": "Share your profile link to receive requests!",
      "noBookings": "No active bookings",
      "noBookingsDesc": "Ready to learn something new? Find an expert today.",
      "browseExperts": "Browse Experts",
      "management": "Management",
      "premiumTitle": "Premium Insights",
      "premiumDesc": "Unlock advanced analytics and priority support with Wasla Plus.",
      "upgrade": "Upgrade Now",
      "resources": "Resources",
      "receipt": "Download Receipt",
      "startSession": "Start Session",
      "reschedule": "Reschedule",
      "sessionWithSeeker": "Session with Seeker",
      "sessionWithExpert": "Session with Expert",
      "pending": "Pending",
      "confirmed": "Confirmed",
      "completed": "Completed",
      "cancelled": "Cancelled"
    },
    "profile": {
      "title": "Settings",
      "subtitle": "Manage your personal information and platform role.",
      "general": "General",
      "security": "Security",
      "payments": "Payments",
      "notifications": "Notifications",
      "publicProfile": "Public Profile",
      "profileDesc": "This information helps others get to know you.",
      "firstName": "First Name",
      "lastName": "Last Name",
      "role": "Platform Role",
      "seeker": "Seeker (Looking for help)",
      "helper": "Helper (Providing help)",
      "avatar": "Avatar URL",
      "helperConfig": "Helper Configuration",
      "bio": "Professional Biography",
      "expertise": "Expertise (Comma separated)",
      "rate": "Rate (EGP/hr)",
      "save": "Save Changes",
      "saving": "Saving...",
      "success": "Profile updated successfully!"
    },
    "booking": {
      "title": "Book a Session",
      "subtitle": "Choose your session type and schedule a time with",
      "type": "Session Type",
      "video": "Video Call",
      "voice": "Voice Call",
      "chat": "Chat Only",
      "description": "Session Goal",
      "descriptionPlaceholder": "What would you like to achieve in this session?",
      "date": "Select Date",
      "price": "Total Price",
      "cancel": "Cancel",
      "submit": "Send Request",
      "booking": "Booking...",
      "success": "Request Sent",
      "successDesc": "Your request has been sent to the expert. They will review it soon."
    }
  },
  "ar": {
    "nav": {
      "browse": "تصفح الخبراء",
      "dashboard": "لوحة التحكم",
      "settings": "الإعدادات",
      "logout": "تسجيل الخروج",
      "login": "تسجيل الدخول"
    },
    "hero": {
      "badge": "تمكين منطقة الشرق الأوسط وشمال أفريقيا",
      "title": "جسرك إلى",
      "titleAccent": "الخبرة المحلية",
      "subtitle": "وصلة تربط الباحثين عن المساعدة بخبراء محليين موثوقين. ابحث عن الخبير المناسب في دقائق.",
      "find": "ابحث عن مساعد",
      "become": "كن مساعداً"
    },
    "features": {
      "title": "لماذا تختار وصلة؟",
      "subtitle": "نحن نوفر منصة آمنة ومحلية وفعالة لتبادل المعرفة والمساعدة الدقيقة.",
      "verified": {
        "title": "خبراء موثوقون",
        "desc": "يخضع كل مساعد لعملية تحقق من الهوية، مما يضمن بيئة آمنة وموثوقة لجلساتك."
      },
      "localized": {
        "title": "منصة محلية",
        "desc": "تم بناؤها للسوق المصري مع دعم لأساليب الدفع المحلية واللغة العربية والفروق الثقافية."
      },
      "instant": {
        "title": "حجز فوري",
        "desc": "ابحث عن خبير، اختر الوقت، واحجز فوراً. احصل على المساعدة التي تحتاجها في الوقت الذي تحتاجه بالضبط."
      }
    },
    "cta": {
      "title": "هل أنت مستعد لمشاركة معرفتك؟",
      "subtitle": "انضم إلى آلاف الخبراء الذين يربحون بالفعل على وصلة. حدد أسعارك الخاصة، واعمل وفق جدولك الزمني، وساعد الآخرين على النجاح.",
      "button": "انضم كمساعد"
    },
    "footer": {
      "desc": "المنصة الرائدة في منطقة الشرق الأوسط وشمال أفريقيا للمساعدة الدقيقة من خبراء محليين موثوقين.",
      "home": "الرئيسية",
      "find": "ابحث عن خبراء",
      "dashboard": "لوحة التحكم",
      "rights": "جميع الحقوق محفوظة."
    },
    "helpers": {
      "title": "جد الخبير",
      "titleAccent": "المحلي المثالي",
      "subtitle": "تواصل مع محترفين موثوقين لجلسات مساعدة دقيقة مخصصة شخص لآخر.",
      "search": "ابحث بالاسم، المهارة، أو الخبرة...",
      "filter": "تصفية",
      "verified": "موثوق",
      "rate": "سعر الساعة",
      "profile": "الملف الشخصي",
      "noResults": "لم يتم العثور على خبراء",
      "noResultsDesc": "جرب تعديل البحث أو التصفية للعثور على ما تبحث عنه."
    },
    "dashboard": {
      "welcome": "أهلاً بك مجدداً",
      "subtitle": "أدر جلسات المساعدة الدقيقة الخاصة بك بكل سهولة.",
      "findExpert": "ابحث عن خبير جديد",
      "activeSessions": "الجلسات النشطة",
      "totalSessions": "إجمالي الجلسات",
      "totalEarnings": "إجمالي الأرباح",
      "totalSpent": "إجمالي المدفوعات",
      "completionRate": "معدل الإكمال",
      "history": "سجل الجلسات",
      "incoming": "الواردة",
      "myBookings": "حجوزاتي",
      "noIncoming": "لا توجد طلبات واردة",
      "noIncomingDesc": "شارك رابط ملفك الشخصي لتلقي الطلبات!",
      "noBookings": "لا توجد حجوزات نشطة",
      "noBookingsDesc": "هل أنت مستعد لتعلم شيء جديد؟ ابحث عن خبير اليوم.",
      "browseExperts": "تصفح الخبراء",
      "management": "الإدارة",
      "premiumTitle": "رؤى مميزة",
      "premiumDesc": "افتح التحليلات المتقدمة والدعم ذو الأولوية مع وصلة بلس.",
      "upgrade": "ترقية الآن",
      "resources": "الموارد",
      "receipt": "تحميل الإيصال",
      "startSession": "ابدأ الجلسة",
      "reschedule": "إعادة جدولة",
      "sessionWithSeeker": "جلسة مع طالب مساعدة",
      "sessionWithExpert": "جلسة مع خبير",
      "pending": "قيد الانتظار",
      "confirmed": "مؤكدة",
      "completed": "مكتملة",
      "cancelled": "ملغاة"
    },
    "profile": {
      "title": "الإعدادات",
      "subtitle": "أدر معلوماتك الشخصية ودورك في المنصة.",
      "general": "عام",
      "security": "الأمان",
      "payments": "المدفوعات",
      "notifications": "التنبيهات",
      "publicProfile": "الملف الشخصي العام",
      "profileDesc": "هذه المعلومات تساعد الآخرين في التعرف عليك.",
      "firstName": "الاسم الأول",
      "lastName": "اسم العائلة",
      "role": "دور المنصة",
      "seeker": "طالب مساعدة (أبحث عن مساعدة)",
      "helper": "مساعد (أقدم مساعدة)",
      "avatar": "رابط الصورة الشخصية",
      "helperConfig": "إعدادات المساعد",
      "bio": "السيرة الذاتية المهنية",
      "expertise": "الخبرات (مفصولة بفاصلة)",
      "rate": "السعر (جنيه مصري/ساعة)",
      "save": "حفظ التغييرات",
      "saving": "جاري الحفظ...",
      "success": "تم تحديث الملف الشخصي بنجاح!"
    },
    "booking": {
      "title": "حجز جلسة",
      "subtitle": "اختر نوع الجلسة وحدد موعداً مع",
      "type": "نوع الجلسة",
      "video": "مكالمة فيديو",
      "voice": "مكالمة صوتية",
      "chat": "محادثة نصية",
      "description": "هدف الجلسة",
      "descriptionPlaceholder": "ماذا تود أن تحقق في هذه الجلسة؟",
      "date": "اختر التاريخ",
      "price": "السعر الإجمالي",
      "cancel": "إلغاء",
      "submit": "إرسال الطلب",
      "booking": "جاري الحجز...",
      "success": "تم إرسال الطلب",
      "successDesc": "تم إرسال طلبك إلى الخبير. سيقوم بمراجعته قريباً."
    }
  }
};

  interface I18nContextType {
    lang: Language;
    setLang: (lang: Language) => void;
    t: (path: string) => string;
    isRtl: boolean;
  }

  const I18nContext = createContext<I18nContextType | undefined>(undefined);

  export function I18nProvider({ children }: { children: ReactNode }) {
    const [lang, setLangState] = useState<Language>(() => {
      return (localStorage.getItem('lang') as Language) || 'ar';
    });

    const setLang = (newLang: Language) => {
      setLangState(newLang);
      localStorage.setItem('lang', newLang);
    };

    const isRtl = lang === 'ar';

    useEffect(() => {
      document.documentElement.dir = isRtl ? 'rtl' : 'ltr';
      document.documentElement.lang = lang;
    }, [lang, isRtl]);

    const t = (path: string) => {
      const keys = path.split('.');
      let result: any = translations[lang];
      for (const key of keys) {
        result = result?.[key];
      }
      return result || path;
    };

    return (
      <I18nContext.Provider value={{ lang, setLang, t, isRtl }}>
        {children}
      </I18nContext.Provider>
    );
  }

  export function useI18n() {
    const context = useContext(I18nContext);
    if (!context) throw new Error('useI18n must be used within I18nProvider');
    return context;
  }
  