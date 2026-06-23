import { useNavigate } from 'react-router';
import Navbar from '../components/Navbar';
import { useLanguage } from '../contexts/LanguageContext';
import { ArrowLeft, Clock, MapPin } from 'lucide-react';

interface Route {
  number: string;
  from: string;
  to: string;
  duration: string;
  fare: string;
  crowd: 'empty' | 'medium' | 'full';
  stops: string[];
  eta: number;
  distance: number;
  x: number;
  y: number;
}

const ALL_ROUTES: Route[] = [
  { number: 'R-1',  from: 'Saddar',            to: 'Tower',           duration: '30 min', fare: 'PKR 100', crowd: 'medium', stops: ['Saddar', 'Empress Market', 'Tower'],                         eta: 5,  distance: 1.2, x: 130, y: 90  },
  { number: 'R-3',  from: 'UP More',            to: 'Korangi',         duration: '40 min', fare: 'PKR 100', crowd: 'empty',  stops: ['UP More', 'Liaquatabad', 'Korangi Industrial', 'Korangi'],   eta: 10, distance: 2.5, x: 320, y: 210 },
  { number: 'R-4',  from: 'Power House',        to: 'KPT',             duration: '35 min', fare: 'PKR 100', crowd: 'full',   stops: ['Power House', 'Saddar', 'Tower', 'KPT'],                     eta: 3,  distance: 0.8, x: 460, y: 140 },
  { number: 'R-9',  from: 'Gulshan-e-Hadeed',  to: 'KPT',             duration: '60 min', fare: 'PKR 100', crowd: 'medium', stops: ['Gulshan-e-Hadeed', 'Bin Qasim', 'Malir Halt', 'Landhi', 'KPT'], eta: 12, distance: 3.2, x: 240, y: 310 },
  { number: 'R-1',  from: 'Model Colony',       to: 'Tower',           duration: '35 min', fare: 'PKR 100', crowd: 'empty',  stops: ['Model Colony', 'Malir', 'Numaish', 'Tower'],                  eta: 7,  distance: 1.8, x: 180, y: 160 },
  { number: 'R-10', from: 'Numaish',            to: 'Ibrahim Hyderi',  duration: '50 min', fare: 'PKR 100', crowd: 'medium', stops: ['Numaish', 'Malir', 'Korangi', 'Ibrahim Hyderi'],              eta: 9,  distance: 2.1, x: 360, y: 250 },
  { number: 'R-2',  from: 'North Karachi',      to: 'Landhi',          duration: '55 min', fare: 'PKR 100', crowd: 'full',   stops: ['North Karachi', 'Liaquatabad', 'Malir', 'Landhi'],            eta: 14, distance: 4.0, x: 420, y: 300 },
  { number: 'R-12', from: 'Khokrapar',          to: 'Saddar',          duration: '45 min', fare: 'PKR 100', crowd: 'empty',  stops: ['Khokrapar', 'Korangi', 'Tower', 'Saddar'],                    eta: 6,  distance: 1.5, x: 280, y: 190 },
];

export default function RouteFinder() {
  const { t } = useLanguage();
  const navigate = useNavigate();

  const crowdEmoji  = (c: string) => c === 'empty' ? '🟢' : c === 'medium' ? '🟡' : '🔴';
  const crowdLabel  = (c: string) => c === 'empty' ? t('crowd.empty') : c === 'medium' ? t('crowd.medium') : t('crowd.full');
  const crowdBadge  = (c: string) =>
    c === 'empty'  ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300' :
    c === 'medium' ? 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-300' :
                     'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300';

  const handleTrack = (route: Route) => {
    navigate('/tracking', { state: { bus: route } });
  };

  return (
    <div className="min-h-screen bg-[#F4F6F7] dark:bg-[#0F172A] transition-colors duration-300">
      <Navbar />

      <div className="pt-20 px-4 pb-8">
        <div className="max-w-4xl mx-auto">

          {/* Back button */}
          <button
            onClick={() => navigate('/dashboard')}
            className="flex items-center gap-1.5 text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 transition-colors mb-4 text-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            {t('routes.backDashboard')}
          </button>

          <h1 className="text-2xl md:text-3xl font-bold mb-1 text-gray-900 dark:text-white break-words overflow-hidden">
            {t('routes.redBusRoutes')}
          </h1>
          <p className="text-gray-500 dark:text-gray-400 text-sm mb-6 break-words">
            {t('routes.peoplesBus')}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {ALL_ROUTES.map((route, idx) => (
              <div
                key={idx}
                className="w-full bg-white dark:bg-[#1E293B] rounded-2xl p-5 shadow-sm border border-gray-100 dark:border-[#334155] hover:shadow-lg transition-all break-words overflow-hidden"
              >
                {/* Header row */}
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 bg-red-600 text-white text-xs font-bold rounded">
                      {route.number}
                    </span>
                    <span className="font-semibold text-gray-900 dark:text-white text-sm">
                      {route.from} → {route.to}
                    </span>
                  </div>
                  <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${crowdBadge(route.crowd)}`}>
                    {crowdEmoji(route.crowd)} {crowdLabel(route.crowd)}
                  </span>
                </div>

                {/* Stops */}
                <div className="flex flex-wrap gap-1 mb-3">
                  {route.stops.map((stop, i) => (
                    <span key={i} className="px-2 py-0.5 bg-gray-100 dark:bg-[#0F172A] rounded text-xs text-gray-600 dark:text-gray-400">
                      {stop}
                    </span>
                  ))}
                </div>

                {/* Meta row */}
                <div className="flex items-center gap-4 text-xs text-gray-500 dark:text-gray-400 mb-4">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {route.duration}
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5" />
                    {route.distance} km away
                  </span>
                  <span className="font-semibold text-[#1B4F72] dark:text-[#2ECC71]">{route.fare}</span>
                </div>

                {/* Track button */}
                <button
                  onClick={() => handleTrack(route)}
                  className="w-full md:w-auto px-6 py-2.5 bg-gradient-to-r from-[#1B4F72] to-[#2ECC71] text-white rounded-xl text-sm font-semibold hover:shadow-lg transition-all"
                >
                  {t('routes.trackThisBus')}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
