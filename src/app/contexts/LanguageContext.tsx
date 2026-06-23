import React, { createContext, useContext, useState, useEffect } from 'react';

type Language = 'en' | 'ur';

interface LanguageContextType {
  language: Language;
  toggleLanguage: () => void;
  t: (key: string) => string;
}

const URDU_FONT = "'Noto Sans Urdu', sans-serif";
export { URDU_FONT };

const translations: Record<string, Record<Language, string>> = {
  // Navbar
  'nav.login': { en: 'Login', ur: 'لاگ ان' },
  'nav.getStarted': { en: 'Get Started', ur: 'شروع کریں' },
  'nav.dashboard': { en: 'Dashboard', ur: 'ڈیش بورڈ' },
  'nav.findRoutes': { en: 'Find Routes', ur: 'روٹ ڈھونڈیں' },
  'nav.liveTracking': { en: 'Live Tracking', ur: 'لائیو ٹریکنگ' },
  
  // Hero
  'hero.title': { en: 'Never Miss Your Bus Again.', ur: 'اپنی بس کبھی مت چھوڑیں' },
  'hero.subtitle': { en: 'Real-time bus tracking for Karachi. Find routes, track buses live, and get arrival alerts — right from your browser.', ur: 'کراچی کی بسوں کو لائیو ٹریک کریں۔ روٹ ڈھونڈیں، بس آنے کا وقت جانیں — براہ راست اپنے براؤزر سے۔' },
  'hero.startTracking': { en: 'Start Tracking Free', ur: 'مفت ٹریکنگ شروع کریں' },
  'hero.signIn': { en: 'Sign In', ur: 'داخل ہوں' },
  'hero.liveTracking': { en: 'Live tracking active — 5 buses online', ur: 'لائیو ٹریکنگ فعال — 5 بسیں آن لائن' },
  'hero.dailyUsers': { en: 'Daily Users', ur: 'روزانہ صارفین' },
  'hero.activeRoutes': { en: 'Active Routes', ur: 'فعال روٹس' },
  'hero.onTimeRate': { en: 'On-Time Rate', ur: 'وقت پر آمد' },
  
  // Passenger Dashboard
  'dashboard.whereGo': { en: 'Where do you want to go?', ur: 'کہاں جانا ہے؟' },
  'dashboard.trackBus': { en: 'Track Bus', ur: 'بس ٹریک کریں' },
  'dashboard.empty': { en: 'Empty', ur: 'خالی' },
  'dashboard.medium': { en: 'Medium', ur: 'درمیانہ رش' },
  'dashboard.full': { en: 'Full', ur: 'بھری ہوئی' },
  'dashboard.notifications': { en: 'Notifications', ur: 'اطلاعات' },
  'dashboard.viewAllRoutes': { en: 'View all routes', ur: 'تمام روٹ دیکھیں' },
  'dashboard.live': { en: 'LIVE', ur: 'لائیو' },
  'dashboard.yourLocation': { en: 'Your Location', ur: 'آپ کا مقام' },
  'dashboard.popularRoutes': { en: 'Popular Routes', ur: 'مشہور روٹس' },
  'dashboard.nearbyBuses': { en: 'Nearby Buses (≤15 min)', ur: 'قریبی بسیں (15 منٹ)' },
  'dashboard.noNearbyBuses': { en: 'No buses within 15 min', ur: 'قریب کوئی بس نہیں' },
  'dashboard.activeAlerts': { en: 'Active Alerts', ur: 'فعال اطلاعات' },
  'dashboard.noAlerts': { en: 'No alerts set', ur: 'کوئی اطلاع نہیں' },
  'dashboard.allOperational': { en: 'All Routes Operational', ur: 'تمام روٹس فعال' },
  'dashboard.busesActive': { en: '4 buses active · Updated just now', ur: '4 بسیں فعال · ابھی اپ ڈیٹ' },
  'dashboard.serviceStatus': { en: 'Service Status', ur: 'سروس کی صورتحال' },
  
  // Location
  'location.detecting': { en: 'Detecting location...', ur: 'مقام تلاش ہو رہا ہے...' },
  'location.fallbackArea': { en: 'Malir Halt', ur: 'ملیر ہالٹ' },
  
  // Route Finder
  'routes.title': { en: 'Find Your Route', ur: 'اپنا روٹ ڈھونڈیں' },
  'routes.from': { en: 'From — Your location', ur: 'سے — اپنی جگہ' },
  'routes.to': { en: 'To — Where to go?', ur: 'تک — کہاں جانا ہے؟' },
  'routes.search': { en: 'Find Route', ur: 'روٹ ڈھونڈیں' },
  'routes.popularStops': { en: 'Popular Stops', ur: 'مشہور اسٹاپ' },
  'routes.redBusRoutes': { en: 'Red Bus Routes', ur: 'ریڈ بس روٹس' },
  'routes.peoplesBus': { en: 'Peoples Bus Service — Active Now', ur: 'پیپلز بس سروس — ابھی فعال' },
  'routes.trackThisBus': { en: 'Track This Bus', ur: 'بس ٹریک کریں' },
  'routes.backDashboard': { en: 'Dashboard', ur: 'ڈیش بورڈ' },
  
  // Live Tracking
  'tracking.arrivingIn': { en: 'Bus arriving in', ur: 'بس آئے گی' },
  'tracking.min': { en: 'min', ur: 'منٹ میں' },
  'tracking.kmAway': { en: 'km away', ur: 'کلومیٹر دور' },
  'tracking.stopsRemaining': { en: 'stops remaining', ur: 'اسٹاپ باقی ہیں' },
  'tracking.tapBus': { en: 'Tap a bus dot to track it', ur: 'بس پر ٹیپ کریں' },
  'tracking.currentStop': { en: 'Current:', ur: 'موجودہ:' },
  'tracking.nextStop': { en: 'Next:', ur: 'اگلا:' },
  'tracking.finalStop': { en: 'Final Stop:', ur: 'آخری اسٹاپ:' },
  'tracking.minAway': { en: 'min away', ur: 'منٹ دور' },
  'tracking.notifyMe': { en: 'Notify Me', ur: 'مجھے اطلاع دیں' },
  'tracking.alertSetTitle': { en: '🔔 Alert Set!', ur: '🔔 اطلاع مقرر!' },
  'tracking.alertSetBody': { en: '{route} - We will notify you when bus is {distance} away.', ur: '{route} - جب بس {distance} دور ہوگی تو اطلاع ملے گی۔' },
  'tracking.busAlertTitle': { en: '🚨 Bus Alert!', ur: '🚨 بس کی اطلاع!' },
  'tracking.busAlertBody': { en: '{route} is {distance} from your stop! Head to your stop now.', ur: '{route} آپ کے اسٹاپ سے {distance} دور ہے! ابھی اسٹاپ پر جائیں۔' },
  'tracking.trackLive': { en: 'Track Live', ur: 'لائیو ٹریک کریں' },
  'tracking.dismiss': { en: 'Dismiss', ur: 'بند کریں' },
  'tracking.ok': { en: 'OK', ur: 'ٹھیک ہے' },
  
  // Notifications
  'notif.markAllRead': { en: 'Mark all read', ur: 'سب پڑھا ہوا نشان کریں' },
  'notif.clearAll': { en: 'Clear all', ur: 'سب صاف کریں' },
  'notif.unread': { en: 'Unread', ur: 'نہ پڑھے' },
  'notif.minAgo': { en: 'min ago', ur: 'منٹ پہلے' },
  'notif.hrAgo': { en: 'hr ago', ur: 'گھنٹہ پہلے' },
  'notif.yesterday': { en: 'Yesterday', ur: 'کل' },
  
  // Driver Panel
  'driver.panel': { en: 'Driver Panel', ur: 'ڈرائیور پینل' },
  'driver.selectRoute': { en: 'Select your route', ur: 'اپنا روٹ منتخب کریں' },
  'driver.startTrip': { en: 'START TRIP', ur: 'سفر شروع کریں' },
  'driver.endTrip': { en: 'END TRIP', ur: 'سفر ختم کریں' },
  'driver.quickReply': { en: 'Quick Reply', ur: 'فوری جواب' },
  'driver.5min': { en: '5 min away', ur: '5 منٹ میں' },
  'driver.busFull': { en: 'Bus full', ur: 'بس بھری ہوئی ہے' },
  'driver.traffic': { en: 'Traffic delay', ur: 'ٹریفک ہے' },
  'driver.location': { en: 'Location', ur: 'مقام' },
  
  // Admin Dashboard
  'admin.overview': { en: 'Dashboard Overview', ur: 'ڈیش بورڈ کا جائزہ' },
  'admin.activeBuses': { en: 'Active Buses', ur: 'فعال بسیں' },
  'admin.totalRoutes': { en: 'Total Routes', ur: 'کل روٹس' },
  'admin.passengersToday': { en: 'Passengers Today', ur: 'آج کے مسافر' },
  'admin.driversOnline': { en: 'Drivers Online', ur: 'آن لائن ڈرائیور' },
  'admin.routesManagement': { en: 'Routes Management', ur: 'روٹس کا انتظام' },
  'admin.addRoute': { en: 'Add Route', ur: 'روٹ شامل کریں' },
  'admin.onDuty': { en: 'On Duty', ur: 'ڈیوٹی پر' },
  
  // Login page right side
  'login.rightTagline': { en: 'Real-time bus tracking for Karachi', ur: 'کراچی کے لیے لائیو بس ٹریکنگ' },
  'login.feature1': { en: 'Track buses in real-time', ur: 'بسوں کو لائیو ٹریک کریں' },
  'login.feature2': { en: 'Never miss your bus again', ur: 'اپنی بس کبھی مت چھوڑیں' },
  'login.feature3': { en: 'Smart arrival predictions', ur: 'ذہین آمد کا اندازہ' },
  'login.feature4': { en: 'Multi-language support', ur: 'کئی زبانوں کی سہولت' },
  'login.noAccount': { en: "Don't have an account?", ur: 'اکاؤنٹ نہیں ہے؟' },
  'login.signUpLink': { en: 'Sign up', ur: 'رجسٹر کریں' },
  'login.roleAdmin': { en: 'Admin', ur: 'ایڈمن' },
  'login.roleDriver': { en: 'Driver', ur: 'ڈرائیور' },
  'login.rolePassenger': { en: 'Passenger', ur: 'مسافر' },

  // Login
  'login.welcome': { en: 'Welcome back to SafarPK', ur: 'دوبارہ خوش آمدید — SafarPK' },
  'login.signIn': { en: 'Sign in', ur: 'داخل ہوں' },
  'login.email': { en: 'Email Address', ur: 'ای میل' },
  'login.password': { en: 'Password', ur: 'پاس ورڈ' },
  'login.forgot': { en: 'Forgot password?', ur: 'پاس ورڈ بھول گئے؟' },
  'login.demoLogin': { en: 'Quick Demo Login', ur: 'فوری ڈیمو لاگ ان' },
  
  // Signup
  'signup.join': { en: 'Join SafarPK', ur: 'SafarPK میں شامل ہوں' },
  
  // Landing — Features
  'landing.features.trackingTitle': { en: 'Real-Time Tracking', ur: 'لائیو ٹریکنگ' },
  'landing.features.trackingDesc': { en: 'Watch your bus move live on the map. No more guessing when it will arrive.', ur: 'اپنی بس کو نقشے پر لائیو دیکھیں۔ اب انتظار کا اندازہ نہیں، یقین ہوگا۔' },
  'landing.features.routeTitle': { en: 'Smart Route Finder', ur: 'روٹ ڈھونڈیں' },
  'landing.features.routeDesc': { en: 'Enter your destination and instantly find the best bus routes with fares.', ur: 'اپنی منزل لکھیں اور فوری بہترین روٹ اور کرایہ جانیں۔' },
  'landing.features.alertTitle': { en: 'Arrival Alerts', ur: 'آمد کی اطلاع' },
  'landing.features.alertDesc': { en: 'Get notified the moment your bus is 500m away. Never miss it again.', ur: 'جب بس 500 میٹر قریب ہو تو فوری اطلاع ملے گی۔ بس کبھی نہ چھوٹے۔' },
  'landing.features.safeTitle': { en: 'Safe and Reliable', ur: 'محفوظ اور قابل بھروسہ' },
  'landing.features.liveETA': { en: 'Live ETAs', ur: 'لائیو آمد کا وقت' },
  'landing.features.worksEverywhere': { en: 'Works Everywhere', ur: 'ہر جگہ کام کرے' },

  // Landing — How It Works
  'landing.how.heading': { en: 'How it works', ur: 'یہ کیسے کام کرتا ہے' },
  'landing.how.subheading': { en: 'Three simple steps to catch your bus on time, every time.', ur: 'تین آسان مراحل میں اپنی بس وقت پر پکڑیں، ہر بار۔' },
  'landing.how.step1Title': { en: 'Search Your Route', ur: 'اپنا روٹ تلاش کریں' },
  'landing.how.step1Desc': { en: 'Enter your starting point and destination.', ur: 'اپنی جگہ اور منزل لکھیں۔' },
  'landing.how.step2Title': { en: 'Track in Real-Time', ur: 'لائیو ٹریک کریں' },
  'landing.how.step2Desc': { en: 'See your bus moving on a live map.', ur: 'بس کو نقشے پر لائیو دیکھیں۔' },
  'landing.how.step3Title': { en: 'Board and Travel', ur: 'سوار ہوں اور سفر کریں' },
  'landing.how.step3Desc': { en: 'Get notified when your bus is nearby.', ur: 'بس قریب آنے پر اطلاع ملے گی۔' },

  // Landing — Bus Types
  'landing.bus.heading': { en: 'All Bus Types Covered', ur: 'تمام بس اقسام' },
  'landing.bus.subheading': { en: 'Track every type of public bus operating in Karachi.', ur: 'کراچی کی ہر قسم کی بس ٹریک کریں۔' },
  'landing.bus.red': { en: 'Red Bus', ur: 'ریڈ بس' },
  'landing.bus.brt': { en: 'BRT / Peoples Bus Service', ur: 'پیپلز بس سروس' },
  'landing.bus.active': { en: 'Active', ur: 'فعال' },
  'landing.bus.comingSoon': { en: 'Coming Soon', ur: 'جلد آ رہا ہے' },
  'landing.bus.green': { en: 'Green Bus', ur: 'گرین بس' },
  'landing.bus.pink': { en: 'Pink Bus', ur: 'پنک بس' },
  'landing.bus.womenOnly': { en: 'Women-only service', ur: 'صرف خواتین کے لیے' },
  'landing.bus.ev': { en: 'EV Bus', ur: 'ای وی بس' },
  'landing.bus.electric': { en: 'Electric Bus', ur: 'الیکٹرک بس' },

  // Landing — Reviews
  'landing.reviews.heading': { en: 'Loved by Karachiites', ur: 'کراچی والوں کی پسند' },

  // Landing — CTA
  'landing.cta.heading': { en: 'Ready to catch your bus on time?', ur: 'کیا آپ وقت پر بس پکڑنا چاہتے ہیں؟' },
  'landing.cta.subheading': { en: 'Join 15,000+ Karachi commuters who never miss their bus.', ur: '15,000 سے زیادہ کراچی والوں کے ساتھ جڑیں جو کبھی بس نہیں چھوڑتے۔' },
  'landing.cta.signup': { en: 'Sign Up Free', ur: 'مفت رجسٹر کریں' },
  'landing.cta.login': { en: 'I have an account', ur: 'میرا اکاؤنٹ ہے' },
  'landing.cta.free': { en: 'Free to use', ur: 'بالکل مفت' },
  'landing.cta.noDownload': { en: 'No app download needed', ur: 'کوئی ایپ ڈاؤنلوڈ نہیں' },
  'landing.cta.allDevices': { en: 'Works on all devices', ur: 'ہر ڈیوائس پر کام کرے' },

  // Footer
  'footer.tagline': { en: 'Built for Karachi\'s commuters', ur: 'کراچی کے مسافروں کے لیے' },
  'footer.privacy': { en: 'Privacy', ur: 'رازداری' },
  'footer.terms': { en: 'Terms', ur: 'شرائط' },
  'footer.contact': { en: 'Contact', ur: 'رابطہ' },

  // Crowd indicators
  'crowd.empty': { en: 'Empty', ur: 'خالی' },
  'crowd.medium': { en: 'Medium', ur: 'درمیانہ رش' },
  'crowd.full': { en: 'Full', ur: 'بھری ہوئی' },
  'crowd.seatsAvailable': { en: 'Seats available', ur: 'سیٹیں دستیاب' },
  'crowd.gettingFull': { en: 'Getting full', ur: 'بھر رہی ہے' },
  'crowd.noSeats': { en: 'No seats', ur: 'سیٹیں نہیں' },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>(() => {
    const saved = localStorage.getItem('safarpk-language');
    return (saved as Language) || 'en';
  });

  useEffect(() => {
    localStorage.setItem('safarpk-language', language);
    
    // Set document direction
    document.documentElement.dir = language === 'ur' ? 'rtl' : 'ltr';
    document.documentElement.lang = language === 'ur' ? 'ur' : 'en';
  }, [language]);

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'en' ? 'ur' : 'en');
  };

  const t = (key: string): string => {
    return translations[key]?.[language] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
}
