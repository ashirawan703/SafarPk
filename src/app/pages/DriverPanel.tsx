import { useState } from 'react';
import { useNavigate } from 'react-router';
import Navbar from '../components/Navbar';
import { useLanguage } from '../contexts/LanguageContext';
import { Play, Square, Users, Clock, MapPin, MessageCircle, ArrowLeft } from 'lucide-react';
import { toast } from 'sonner';

export default function DriverPanel() {
  const { t, language } = useLanguage();
  const navigate = useNavigate();
  const [tripActive, setTripActive] = useState(false);
  const [selectedRoute, setSelectedRoute] = useState('');
  const [tripDuration, setTripDuration] = useState(0);
  const [timerRef, setTimerRef] = useState<ReturnType<typeof setInterval> | null>(null);

  const routes = [
    { id: 'R-1', name: 'R-1 — Saddar → Tower', from: 'Saddar', to: 'Tower' },
    { id: 'R-3', name: 'R-3 — UP More → Korangi', from: 'UP More', to: 'Korangi' },
    { id: 'R-4', name: 'R-4 — Power House → KPT', from: 'Power House', to: 'KPT' },
    { id: 'R-9', name: 'R-9 — Gulshan-e-Hadeed → KPT', from: 'Gulshan-e-Hadeed', to: 'KPT' },
  ];

  const handleStartTrip = () => {
    if (!selectedRoute) {
      toast.error(language === 'ur' ? 'پہلے روٹ منتخب کریں' : 'Please select a route first');
      return;
    }
    setTripActive(true);
    toast.success(language === 'ur' ? 'سفر شروع ہو گیا' : 'Trip started');
    const id = setInterval(() => setTripDuration(prev => prev + 1), 1000);
    setTimerRef(id);
  };

  const handleEndTrip = () => {
    setTripActive(false);
    setTripDuration(0);
    if (timerRef) clearInterval(timerRef);
    toast.success(language === 'ur' ? 'سفر مکمل ہو گیا' : 'Trip completed');
  };

  const sendQuickReply = (message: string) => {
    const notifications: Record<string, { en: string; ur: string }> = {
      '5min': { en: 'Driver: Arriving in 5 minutes', ur: 'ڈرائیور: 5 منٹ میں پہنچ رہے ہیں' },
      'full':    { en: 'Driver: Bus is full, take next bus', ur: 'ڈرائیور: بس بھری ہوئی ہے، اگلی بس لیں' },
      'traffic': { en: 'Driver: Traffic delay expected', ur: 'ڈرائیور: ٹریفک کی وجہ سے تاخیر ہے' },
    };

    const saved = JSON.parse(localStorage.getItem('safarpk-notifications') || '[]');
    saved.unshift({
      id: Date.now().toString(),
      message: notifications[message][language],
      timestamp: new Date().toISOString(),
      read: false,
      type: 'driver_reply',
    });
    localStorage.setItem('safarpk-notifications', JSON.stringify(saved));
    toast.success(language === 'ur' ? 'پیغام بھیج دیا گیا' : 'Message sent to passengers');
  };

  const formatTime = (s: number) =>
    `${Math.floor(s / 60).toString().padStart(2, '0')}:${(s % 60).toString().padStart(2, '0')}`;

  return (
    <div className="min-h-screen bg-[#F4F6F7] dark:bg-[#0F172A] transition-colors duration-300">
      <Navbar variant="driver" />

      <div className="pt-20 px-4 pb-8">
        <div className="max-w-2xl mx-auto">

          {/* Back button */}
          <button
            onClick={() => navigate('/login')}
            className="flex items-center gap-1.5 text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 transition-colors mb-4 text-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            {language === 'ur' ? 'واپس' : 'Back'}
          </button>

          <h1 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">{t('driver.panel')}</h1>

          <div className="space-y-5">

            {/* 1. Route Selector */}
            <div className="bg-white dark:bg-[#1E293B] rounded-2xl p-6 shadow-lg">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                {t('driver.selectRoute')}
              </label>
              <select
                value={selectedRoute}
                onChange={(e) => setSelectedRoute(e.target.value)}
                disabled={tripActive}
                className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-[#0F172A] border border-gray-200 dark:border-[#334155] focus:ring-2 focus:ring-[#2ECC71] transition-colors text-gray-900 dark:text-white disabled:opacity-50"
              >
                <option value="">{t('driver.selectRoute')}</option>
                {routes.map((r) => (
                  <option key={r.id} value={r.id}>{r.name}</option>
                ))}
              </select>
            </div>

            {/* 2. START / END TRIP button */}
            <div className="bg-white dark:bg-[#1E293B] rounded-2xl p-6 shadow-lg">
              {!tripActive ? (
                <button
                  onClick={handleStartTrip}
                  className="w-full py-5 bg-gradient-to-r from-[#2ECC71] to-[#1B4F72] text-white rounded-xl font-bold text-lg hover:shadow-xl transition-all flex items-center justify-center gap-3"
                >
                  <Play className="w-6 h-6" />
                  {t('driver.startTrip')}
                </button>
              ) : (
                <div className="space-y-4">
                  <button
                    onClick={handleEndTrip}
                    className="w-full py-5 bg-gradient-to-r from-red-600 to-red-700 text-white rounded-xl font-bold text-lg hover:shadow-xl transition-all flex items-center justify-center gap-3"
                  >
                    <Square className="w-6 h-6" />
                    {t('driver.endTrip')}
                  </button>
                  <div className="p-3 bg-green-50 dark:bg-green-900/20 rounded-xl text-center">
                    <div className="text-xs text-green-700 dark:text-green-300 mb-0.5">
                      {language === 'ur' ? 'سفر کا وقت' : 'Trip Duration'}
                    </div>
                    <div className="text-2xl font-bold text-green-600 dark:text-green-400 tabular-nums">{formatTime(tripDuration)}</div>
                  </div>
                </div>
              )}
            </div>

            {/* 3. Quick Reply buttons — always visible */}
            <div className="bg-white dark:bg-[#1E293B] rounded-2xl p-6 shadow-lg">
              <h2 className="text-base font-semibold mb-4 flex items-center gap-2 text-gray-900 dark:text-white">
                <MessageCircle className="w-5 h-5" />
                {t('driver.quickReply')}
              </h2>
              <div className="grid grid-cols-3 gap-3">
                <button
                  onClick={() => sendQuickReply('5min')}
                  disabled={!tripActive}
                  className="p-4 bg-blue-50 dark:bg-blue-900/20 hover:bg-blue-100 dark:hover:bg-blue-900/30 rounded-xl transition-all text-center border border-blue-200 dark:border-blue-800 disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  <Clock className="w-6 h-6 text-blue-600 dark:text-blue-400 mx-auto mb-1.5" />
                  <div className="text-xs font-medium text-blue-900 dark:text-blue-100">✅ {t('driver.5min')}</div>
                </button>
                <button
                  onClick={() => sendQuickReply('full')}
                  disabled={!tripActive}
                  className="p-4 bg-orange-50 dark:bg-orange-900/20 hover:bg-orange-100 dark:hover:bg-orange-900/30 rounded-xl transition-all text-center border border-orange-200 dark:border-orange-800 disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  <Users className="w-6 h-6 text-orange-600 dark:text-orange-400 mx-auto mb-1.5" />
                  <div className="text-xs font-medium text-orange-900 dark:text-orange-100">🚫 {t('driver.busFull')}</div>
                </button>
                <button
                  onClick={() => sendQuickReply('traffic')}
                  disabled={!tripActive}
                  className="p-4 bg-red-50 dark:bg-red-900/20 hover:bg-red-100 dark:hover:bg-red-900/30 rounded-xl transition-all text-center border border-red-200 dark:border-red-800 disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  <MapPin className="w-6 h-6 text-red-600 dark:text-red-400 mx-auto mb-1.5" />
                  <div className="text-xs font-medium text-red-900 dark:text-red-100">⚠️ {t('driver.traffic')}</div>
                </button>
              </div>
              {!tripActive && (
                <p className="text-xs text-gray-400 dark:text-gray-500 text-center mt-3">
                  {language === 'ur' ? 'پیغام بھیجنے کے لیے پہلے سفر شروع کریں' : 'Start a trip to send quick replies'}
                </p>
              )}
            </div>

            {/* 4. Location map */}
            <div className="bg-white dark:bg-[#1E293B] rounded-2xl p-6 shadow-lg">
              <h2 className="text-base font-semibold mb-4 text-gray-900 dark:text-white">{t('driver.location')}</h2>
              <div className="w-full h-48 bg-gray-100 dark:bg-[#0F172A] rounded-xl overflow-hidden">
                <svg className="w-full h-full">
                  <rect width="100%" height="100%" fill="#E5E7EB" className="dark:fill-[#1E293B]" />
                  <line x1="0" y1="60" x2="600" y2="60" stroke="#D1D5DB" strokeWidth="2" className="dark:stroke-[#334155]" />
                  <line x1="0" y1="130" x2="600" y2="130" stroke="#D1D5DB" strokeWidth="2" className="dark:stroke-[#334155]" />
                  <line x1="120" y1="0" x2="120" y2="200" stroke="#D1D5DB" strokeWidth="2" className="dark:stroke-[#334155]" />
                  <line x1="300" y1="0" x2="300" y2="200" stroke="#D1D5DB" strokeWidth="2" className="dark:stroke-[#334155]" />
                  <line x1="480" y1="0" x2="480" y2="200" stroke="#D1D5DB" strokeWidth="2" className="dark:stroke-[#334155]" />
                  <path d="M 60 130 L 300 130 L 300 60 L 480 60" stroke="#2ECC71" strokeWidth="2" fill="none" strokeDasharray="8,4" />
                  <text x="30" y="50" fill="#9CA3AF" fontSize="10">Saddar</text>
                  <text x="190" y="50" fill="#9CA3AF" fontSize="10">Tower</text>
                  <text x="370" y="50" fill="#9CA3AF" fontSize="10">KPT</text>
                  {tripActive && (
                    <g>
                      <circle cx="210" cy="130" r="12" fill="#DC2626" opacity="0.9" className="animate-pulse" />
                      <text x="210" y="135" textAnchor="middle" fill="white" fontSize="8" fontWeight="bold">
                        {selectedRoute || 'R-1'}
                      </text>
                    </g>
                  )}
                  {!tripActive && (
                    <text x="50%" y="50%" dominantBaseline="middle" textAnchor="middle" fill="#9CA3AF" fontSize="12">
                      {language === 'ur' ? 'سفر شروع کریں تاکہ مقام نظر آئے' : 'Start trip to share location'}
                    </text>
                  )}
                </svg>
              </div>
            </div>

            {/* 5. Passenger alert card — only when trip active */}
            {tripActive && (
              <div className="bg-gradient-to-br from-[#F39C12] to-[#E67E22] text-white rounded-2xl p-5 shadow-lg">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
                    <Users className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-semibold mb-0.5">
                      {language === 'ur' ? 'مسافر انتظار میں ہیں' : 'Passenger Alert'}
                    </div>
                    <p className="text-sm text-white/90">
                      {language === 'ur'
                        ? 'اگلے اسٹاپ پر 5 مسافر انتظار کر رہے ہیں'
                        : '5 passengers waiting at next stop'}
                    </p>
                  </div>
                </div>
              </div>
            )}

          </div>
        </div>
      </div>
    </div>
  );
}
