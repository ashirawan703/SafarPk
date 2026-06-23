import { Link } from 'react-router';
import { useState } from 'react';
import { useLanguage, URDU_FONT } from '../contexts/LanguageContext';
import Navbar from '../components/Navbar';
import { MapPin, Bus, Bell, Shield, Star, CheckCircle, X } from 'lucide-react';

const reviews = [
  { name: 'Ahmed Raza', area: 'Saddar', rating: 5, text: 'Bohot acha app hai! Ab main kabhi bus nahi chhoota. Shukriya SafarPK!', urText: 'بہت اچھی ایپ ہے! اب میں کبھی بس نہیں چھوڑتا۔ شکریہ سفرپی کے!' },
  { name: 'Fatima Siddiqui', area: 'Defence', rating: 5, text: 'Pink Bus tracking is amazing. Perfect for us ladies traveling safely.', urText: 'پنک بس ٹریکنگ شاندار ہے۔ ہم خواتین کے لیے بہت محفوظ ہے۔' },
  { name: 'Bilal Khan', area: 'Korangi', rating: 4, text: 'Route finder saved me so much time. Highly recommended for daily commuters.', urText: 'روٹ فائنڈر نے میرا بہت وقت بچایا۔ روزانہ سفر کرنے والوں کے لیے بہترین۔' },
];

type ModalKey = 'privacy' | 'terms' | 'contact' | null;

const MODALS = {
  privacy: {
    title: 'Privacy Policy',
    urTitle: 'رازداری کی پالیسی',
    body: 'SafarPK collects minimal data to provide bus tracking services. We do not share your data with third parties.',
    urBody: 'سفرپی کے بس ٹریکنگ سروس فراہم کرنے کے لیے کم سے کم ڈیٹا اکٹھا کرتا ہے۔ ہم آپ کا ڈیٹا کسی تیسری فریق کے ساتھ شیئر نہیں کرتے۔',
  },
  terms: {
    title: 'Terms of Use',
    urTitle: 'استعمال کی شرائط',
    body: 'By using SafarPK, you agree to use this service for personal travel purposes only. SafarPK is a public transit assistance platform.',
    urBody: 'سفرپی کے استعمال سے آپ اس سروس کو صرف ذاتی سفر کے مقاصد کے لیے استعمال کرنے پر رضامند ہیں۔ سفرپی کے ایک عوامی ٹرانزٹ مددگار پلیٹ فارم ہے۔',
  },
  contact: {
    title: 'Contact Us',
    urTitle: 'رابطہ کریں',
    body: 'Email: support@safarpk.com\nPhone: 0317-SAFARPK\nAddress: Karachi, Pakistan',
    urBody: 'ای میل: support@safarpk.com\nفون: 0317-SAFARPK\nپتہ: کراچی، پاکستان',
  },
};

export default function LandingPage() {
  const { t, language } = useLanguage();
  const isUrdu = language === 'ur';
  const [activeModal, setActiveModal] = useState<ModalKey>(null);

  const urduStyle = isUrdu
    ? { fontFamily: URDU_FONT, lineHeight: 2, direction: 'rtl' as const, wordWrap: 'break-word' as const, overflowWrap: 'break-word' as const, maxWidth: '100%', overflow: 'hidden' as const }
    : {};

  const heroHelineStyle = isUrdu
    ? { fontFamily: URDU_FONT, lineHeight: 2, direction: 'rtl' as const, fontSize: '28px', wordWrap: 'break-word' as const, overflow: 'hidden' as const, maxWidth: '100%' }
    : {};

  const features = [
    { icon: MapPin, titleKey: 'landing.features.trackingTitle', descKey: 'landing.features.trackingDesc' },
    { icon: Bus, titleKey: 'landing.features.routeTitle', descKey: 'landing.features.routeDesc' },
    { icon: Bell, titleKey: 'landing.features.alertTitle', descKey: 'landing.features.alertDesc' },
    { icon: Shield, titleKey: 'landing.features.safeTitle', descKey: 'landing.features.safeTitle' },
  ];

  const busTypes = [
    {
      dotColor: 'bg-red-600',
      name: isUrdu ? 'ریڈ بس' : 'Red Bus',
      desc: isUrdu ? 'پیپلز بس سروس' : 'Peoples Bus Service',
      fare: 'PKR 100',
      active: true,
    },
    {
      dotColor: 'bg-green-600',
      name: isUrdu ? 'گرین بس' : 'Green Bus',
      desc: '',
      fare: '',
      active: false,
    },
    {
      dotColor: 'bg-pink-500',
      name: isUrdu ? 'پنک بس' : 'Pink Bus',
      desc: isUrdu ? 'صرف خواتین کے لیے' : 'Women Only',
      fare: '',
      active: false,
    },
    {
      dotColor: 'bg-white border-2 border-gray-300',
      name: isUrdu ? 'ای وی بس' : 'EV Bus',
      desc: isUrdu ? 'الیکٹرک بس' : 'Electric Bus',
      fare: '',
      active: false,
    },
  ];

  return (
    <div className="min-h-screen bg-[#F4F6F7] dark:bg-[#0F172A] transition-colors duration-300" style={urduStyle}>
      <Navbar />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#1B4F72] via-[#154360] to-[#0D2B40] pt-24 pb-20 px-4 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">

            {/* Left column */}
            <div>
              {/* Live badge */}
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 mb-6">
                <div className="w-2 h-2 bg-[#2ECC71] rounded-full animate-pulse"></div>
                <span className="text-white/90 text-sm font-medium" style={isUrdu ? { fontFamily: URDU_FONT } : {}}>
                  {t('hero.liveTracking')}
                </span>
              </div>

              {/* Headline */}
              <div className="overflow-hidden mb-6">
                {isUrdu ? (
                  <h1
                    className="font-bold text-white leading-tight"
                    style={{ ...heroHelineStyle, color: '#fff' }}
                  >
                    {t('hero.title')}
                  </h1>
                ) : (
                  <h1 className="font-bold leading-tight" style={{ fontSize: 'clamp(2.2rem, 5vw, 3.5rem)' }}>
                    <span className="text-white">Never Miss </span>
                    <span className="text-[#2ECC71]">Your Bus</span>
                    <span className="text-white"> Again.</span>
                  </h1>
                )}
              </div>

              {/* Subtitle */}
              <div className="overflow-hidden mb-8">
                <p
                  className="text-white/70 max-w-lg"
                  style={
                    isUrdu
                      ? { ...urduStyle, fontSize: 'clamp(1rem, 2.5vw, 1.1rem)' }
                      : { fontSize: '1.1rem', lineHeight: 1.7 }
                  }
                >
                  {t('hero.subtitle')}
                </p>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 mb-10">
                <Link
                  to="/signup"
                  className="px-8 py-4 bg-[#2ECC71] hover:bg-[#27AE60] text-white rounded-xl font-semibold hover:shadow-2xl hover:scale-105 transition-all duration-300 text-center"
                  style={isUrdu ? { fontFamily: URDU_FONT, fontSize: '1rem' } : {}}
                >
                  {t('landing.cta.signup')}
                </Link>
                <Link
                  to="/login"
                  className="px-8 py-4 bg-white/10 hover:bg-white/20 text-white rounded-xl font-semibold border border-white/30 hover:scale-105 transition-all duration-300 text-center"
                  style={isUrdu ? { fontFamily: URDU_FONT, fontSize: '1rem' } : {}}
                >
                  {t('landing.cta.login')}
                </Link>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-6 max-w-sm">
                <div>
                  <div className="text-3xl font-bold text-white mb-0.5">15K+</div>
                  <div className="text-xs text-white/60" style={isUrdu ? { fontFamily: URDU_FONT } : {}}>{t('hero.dailyUsers')}</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-[#2ECC71] mb-0.5">68</div>
                  <div className="text-xs text-white/60" style={isUrdu ? { fontFamily: URDU_FONT } : {}}>{t('hero.activeRoutes')}</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-white mb-0.5">98%</div>
                  <div className="text-xs text-white/60" style={isUrdu ? { fontFamily: URDU_FONT } : {}}>{t('hero.onTimeRate')}</div>
                </div>
              </div>
            </div>

            {/* Right column — live map preview card */}
            <div className="hidden lg:block">
              <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-5 shadow-2xl">
                {/* Map mock */}
                <div className="relative w-full h-56 bg-[#0D2B40]/60 rounded-xl overflow-hidden mb-4">
                  <svg className="w-full h-full">
                    {/* Road grid */}
                    <line x1="0" y1="70" x2="500" y2="70" stroke="#ffffff18" strokeWidth="2" />
                    <line x1="0" y1="140" x2="500" y2="140" stroke="#ffffff18" strokeWidth="2" />
                    <line x1="100" y1="0" x2="100" y2="224" stroke="#ffffff18" strokeWidth="2" />
                    <line x1="240" y1="0" x2="240" y2="224" stroke="#ffffff18" strokeWidth="2" />
                    <line x1="380" y1="0" x2="380" y2="224" stroke="#ffffff18" strokeWidth="2" />
                    {/* Route path */}
                    <path d="M 60 140 L 240 140 L 240 70 L 380 70" stroke="#2ECC71" strokeWidth="2.5" fill="none" strokeDasharray="8,4" />
                    {/* Area labels */}
                    <text x="20" y="55" fill="#ffffff60" fontSize="10">Saddar</text>
                    <text x="155" y="55" fill="#ffffff60" fontSize="10">Clifton</text>
                    <text x="295" y="55" fill="#ffffff60" fontSize="10">Tower</text>
                    <text x="20" y="125" fill="#ffffff60" fontSize="10">Gulshan</text>
                    <text x="155" y="125" fill="#ffffff60" fontSize="10">KPT</text>
                    {/* Bus stop dots */}
                    <circle cx="60" cy="140" r="5" fill="#1B4F72" stroke="#2ECC71" strokeWidth="1.5" />
                    <circle cx="240" cy="140" r="5" fill="#1B4F72" stroke="#2ECC71" strokeWidth="1.5" />
                    <circle cx="240" cy="70" r="5" fill="#1B4F72" stroke="#2ECC71" strokeWidth="1.5" />
                    <circle cx="380" cy="70" r="5" fill="#1B4F72" stroke="#2ECC71" strokeWidth="1.5" />
                    {/* R-1 bus dot */}
                    <circle cx="175" cy="140" r="14" fill="#DC2626" opacity="0.95" />
                    <text x="175" y="145" textAnchor="middle" fill="white" fontSize="9" fontWeight="bold">R-1</text>
                    {/* R-3 bus dot */}
                    <circle cx="310" cy="70" r="14" fill="#DC2626" opacity="0.95" />
                    <text x="310" y="75" textAnchor="middle" fill="white" fontSize="9" fontWeight="bold">R-3</text>
                    {/* R-4 bus dot */}
                    <circle cx="100" cy="70" r="14" fill="#DC2626" opacity="0.95" />
                    <text x="100" y="75" textAnchor="middle" fill="white" fontSize="9" fontWeight="bold">R-4</text>
                  </svg>
                  {/* LIVE badge */}
                  <div className="absolute top-3 right-3 flex items-center gap-1.5 px-2.5 py-1 bg-red-600/90 rounded-full">
                    <div className="w-1.5 h-1.5 bg-white rounded-full animate-pulse"></div>
                    <span className="text-white text-xs font-bold">{t('dashboard.live')}</span>
                  </div>
                </div>
                {/* Arriving card */}
                <div className="flex items-center justify-between bg-[#2ECC71]/20 border border-[#2ECC71]/30 rounded-xl px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-red-600 flex items-center justify-center flex-shrink-0">
                      <Bus className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <div className="text-white font-semibold text-sm">R-1 · Saddar → Tower</div>
                      <div className="text-white/60 text-xs">PKR 100 · 🟡 درمیانہ رش</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-[#2ECC71] font-bold text-lg leading-none">8</div>
                    <div className="text-white/60 text-xs">min</div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-white dark:bg-[#1E293B] transition-colors duration-300">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className="p-6 rounded-2xl bg-gray-50 dark:bg-[#0F172A] hover:shadow-xl transition-all duration-300 group hover:scale-105 overflow-hidden"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#1B4F72] to-[#2ECC71] flex items-center justify-center mb-4 group-hover:scale-110 transition-transform flex-shrink-0">
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <h3
                  className="font-semibold mb-2 text-gray-900 dark:text-white overflow-hidden"
                  style={isUrdu ? { ...urduStyle, fontSize: 'clamp(1rem, 2vw, 1.2rem)' } : { fontSize: '1.1rem' }}
                >
                  {t(feature.titleKey)}
                </h3>
                <p
                  className="text-gray-600 dark:text-gray-400 overflow-hidden"
                  style={isUrdu ? { ...urduStyle, fontSize: '0.9rem' } : { fontSize: '0.9rem' }}
                >
                  {t(feature.descKey)}
                </p>
              </div>
            ))}
          </div>

          {/* Feature pills */}
          <div className="flex flex-wrap justify-center gap-3 mt-10">
            {['landing.features.safeTitle', 'landing.features.liveETA', 'landing.features.worksEverywhere'].map(key => (
              <span
                key={key}
                className="px-4 py-2 rounded-full bg-gradient-to-r from-[#1B4F72]/10 to-[#2ECC71]/10 border border-[#2ECC71]/30 text-[#1B4F72] dark:text-[#2ECC71] text-sm font-medium"
                style={isUrdu ? { fontFamily: URDU_FONT } : {}}
              >
                {t(key)}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-4 bg-gradient-to-br from-[#1B4F72] to-[#0F172A] text-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 overflow-hidden">
            <h2
              className="font-bold mb-4"
              style={isUrdu ? { ...urduStyle, fontSize: 'clamp(1.6rem, 4vw, 2.5rem)' } : { fontSize: 'clamp(1.8rem, 4vw, 2.5rem)' }}
            >
              {t('landing.how.heading')}
            </h2>
            <p
              className="text-white/70 max-w-xl mx-auto"
              style={isUrdu ? { ...urduStyle, fontSize: 'clamp(0.95rem, 2vw, 1.1rem)' } : {}}
            >
              {t('landing.how.subheading')}
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-12">
            {[
              { step: '1', titleKey: 'landing.how.step1Title', descKey: 'landing.how.step1Desc' },
              { step: '2', titleKey: 'landing.how.step2Title', descKey: 'landing.how.step2Desc' },
              { step: '3', titleKey: 'landing.how.step3Title', descKey: 'landing.how.step3Desc' },
            ].map((item, index) => (
              <div key={index} className="text-center overflow-hidden">
                <div className="w-16 h-16 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center text-3xl font-bold mx-auto mb-4 border border-white/20">
                  {item.step}
                </div>
                <h3
                  className="font-semibold mb-2"
                  style={isUrdu ? { ...urduStyle, fontSize: 'clamp(1rem, 2.5vw, 1.25rem)' } : { fontSize: '1.1rem' }}
                >
                  {t(item.titleKey)}
                </h3>
                <p
                  className="text-white/70"
                  style={isUrdu ? { ...urduStyle, fontSize: '0.95rem' } : {}}
                >
                  {t(item.descKey)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bus Types */}
      <section className="py-20 px-4 bg-white dark:bg-[#1E293B] transition-colors duration-300">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12 overflow-hidden">
            <h2
              className="font-bold text-gray-900 dark:text-white mb-3"
              style={isUrdu ? { ...urduStyle, fontSize: '28px' } : { fontSize: 'clamp(1.8rem, 4vw, 2.2rem)' }}
            >
              {t('landing.bus.heading')}
            </h2>
            <p
              className="text-gray-600 dark:text-gray-400"
              style={isUrdu ? { ...urduStyle, fontSize: '15px' } : {}}
            >
              {t('landing.bus.subheading')}
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {busTypes.map((bus, index) => (
              bus.active ? (
                /* Active card — Red Bus */
                <div
                  key={index}
                  className="p-5 rounded-xl bg-white dark:bg-[#0F172A] border-2 border-red-500 shadow-md text-center overflow-hidden"
                >
                  <div className={`w-12 h-12 rounded-full ${bus.dotColor} mx-auto mb-3`}></div>
                  <div
                    className="font-semibold text-gray-900 dark:text-white mb-1 overflow-hidden"
                    style={isUrdu ? { ...urduStyle, fontSize: '15px' } : { fontSize: '0.95rem' }}
                  >
                    {bus.name}
                  </div>
                  {bus.desc && (
                    <div
                      className="text-xs text-gray-500 dark:text-gray-400 mb-3 overflow-hidden"
                      style={isUrdu ? { ...urduStyle, fontSize: '12px' } : {}}
                    >
                      {bus.desc}
                    </div>
                  )}
                  <div className="text-sm font-bold text-[#1B4F72] dark:text-[#2ECC71] mb-2">{bus.fare}</div>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 text-xs font-semibold rounded-full">
                    <CheckCircle className="w-3 h-3" />
                    {isUrdu ? 'فعال' : 'Active'}
                  </span>
                </div>
              ) : (
                /* Coming Soon card */
                <div
                  key={index}
                  className="p-5 rounded-xl bg-gray-100 dark:bg-[#0F172A]/60 border border-gray-200 dark:border-[#334155] text-center overflow-hidden opacity-60 cursor-not-allowed select-none"
                >
                  <div className={`w-12 h-12 rounded-full ${bus.dotColor} mx-auto mb-3`}></div>
                  <div
                    className="font-semibold text-gray-700 dark:text-gray-300 mb-1 overflow-hidden"
                    style={isUrdu ? { ...urduStyle, fontSize: '15px' } : { fontSize: '0.95rem' }}
                  >
                    {bus.name}
                  </div>
                  {bus.desc && (
                    <div
                      className="text-xs text-gray-400 dark:text-gray-500 mb-3 overflow-hidden"
                      style={isUrdu ? { ...urduStyle, fontSize: '12px' } : {}}
                    >
                      {bus.desc}
                    </div>
                  )}
                  <span className="inline-block px-2.5 py-1 bg-gray-200 dark:bg-[#334155] text-gray-500 dark:text-gray-400 text-xs font-medium rounded-full">
                    {isUrdu ? 'جلد آ رہا ہے' : 'Coming Soon'}
                  </span>
                </div>
              )
            ))}
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="py-20 px-4 bg-gray-50 dark:bg-[#0F172A] transition-colors duration-300">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2
              className="font-bold text-gray-900 dark:text-white"
              style={isUrdu ? { ...urduStyle, fontSize: 'clamp(1.6rem, 4vw, 2.5rem)' } : { fontSize: 'clamp(1.8rem, 4vw, 2.5rem)' }}
            >
              {t('landing.reviews.heading')}
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {reviews.map((review, index) => (
              <div key={index} className="p-6 rounded-2xl bg-white dark:bg-[#1E293B] shadow-sm overflow-hidden">
                <div className="flex gap-1 mb-3">
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p
                  className="text-gray-700 dark:text-gray-300 mb-4 overflow-hidden"
                  style={isUrdu ? { ...urduStyle, fontSize: '0.95rem' } : { fontSize: '0.95rem' }}
                >
                  {isUrdu ? review.urText : review.text}
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#1B4F72] to-[#2ECC71] flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                    {review.name[0]}
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900 dark:text-white text-sm">{review.name}</div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">{review.area}, Karachi</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 bg-gradient-to-br from-[#1B4F72] via-[#0F172A] to-[#1B4F72] text-white">
        <div className="max-w-3xl mx-auto text-center">
          <h2
            className="font-bold mb-4 overflow-hidden"
            style={isUrdu ? { ...urduStyle, fontSize: 'clamp(1.6rem, 4vw, 2.5rem)' } : { fontSize: 'clamp(1.8rem, 4vw, 2.5rem)' }}
          >
            {t('landing.cta.heading')}
          </h2>
          <p
            className="text-white/70 mb-10 overflow-hidden"
            style={isUrdu ? { ...urduStyle, fontSize: 'clamp(0.95rem, 2vw, 1.1rem)' } : { fontSize: '1.1rem' }}
          >
            {t('landing.cta.subheading')}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/signup"
              className="px-10 py-4 bg-[#2ECC71] hover:bg-[#27AE60] text-white rounded-xl font-semibold hover:shadow-2xl hover:scale-105 transition-all duration-300 text-center"
              style={isUrdu ? { fontFamily: URDU_FONT, fontSize: '1rem' } : {}}
            >
              {t('landing.cta.signup')}
            </Link>
            <Link
              to="/login"
              className="px-10 py-4 bg-white/10 hover:bg-white/20 text-white rounded-xl font-semibold border border-white/30 hover:scale-105 transition-all duration-300 text-center"
              style={isUrdu ? { fontFamily: URDU_FONT, fontSize: '1rem' } : {}}
            >
              {t('landing.cta.login')}
            </Link>
          </div>
          <div className="flex flex-wrap justify-center gap-6 mt-8 text-sm text-white/60">
            {['landing.cta.free', 'landing.cta.noDownload', 'landing.cta.allDevices'].map(key => (
              <span key={key} className="flex items-center gap-1.5" style={isUrdu ? { fontFamily: URDU_FONT } : {}}>
                <CheckCircle className="w-4 h-4 text-green-400 flex-shrink-0" />
                {t(key)}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#1B4F72] dark:bg-[#0F172A] text-white py-12 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#2ECC71] to-[#F39C12] flex items-center justify-center">
              <span className="text-white font-bold text-lg">S</span>
            </div>
            <span className="font-bold text-2xl">SafarPK</span>
          </div>
          <p
            className="text-white/70 mb-4"
            style={isUrdu ? { fontFamily: URDU_FONT } : {}}
          >
            {t('footer.tagline')}
          </p>
          <div className="flex justify-center gap-6 mb-4">
            {(['privacy', 'terms', 'contact'] as const).map(key => (
              <button
                key={key}
                onClick={() => setActiveModal(key)}
                className="text-white/50 hover:text-white/80 text-sm transition-colors"
                style={isUrdu ? { fontFamily: URDU_FONT } : {}}
              >
                {t(`footer.${key}`)}
              </button>
            ))}
          </div>
          <p className="text-white/40 text-sm">© 2025 SafarPK. All rights reserved.</p>
        </div>
      </footer>

      {/* Footer Modals */}
      {activeModal && (
        <div
          className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
          onClick={() => setActiveModal(null)}
        >
          <div
            className="bg-white dark:bg-[#1E293B] rounded-2xl p-8 max-w-md w-full shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <h2
                className="text-xl font-bold text-gray-900 dark:text-white"
                style={isUrdu ? { fontFamily: URDU_FONT } : {}}
              >
                {isUrdu ? MODALS[activeModal].urTitle : MODALS[activeModal].title}
              </h2>
              <button
                onClick={() => setActiveModal(null)}
                className="p-1.5 rounded-full hover:bg-gray-100 dark:hover:bg-[#334155] transition-colors"
              >
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>
            <p
              className="text-gray-600 dark:text-gray-300 whitespace-pre-line mb-6 leading-relaxed"
              style={isUrdu ? { fontFamily: URDU_FONT, direction: 'rtl', lineHeight: 2 } : {}}
            >
              {isUrdu ? MODALS[activeModal].urBody : MODALS[activeModal].body}
            </p>
            <button
              onClick={() => setActiveModal(null)}
              className="w-full py-3 bg-gradient-to-r from-[#1B4F72] to-[#2ECC71] text-white rounded-xl font-semibold hover:shadow-lg transition-all"
              style={isUrdu ? { fontFamily: URDU_FONT } : {}}
            >
              {isUrdu ? 'بند کریں' : 'Close'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
