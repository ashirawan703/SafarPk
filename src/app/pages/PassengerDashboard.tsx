import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import Navbar from '../components/Navbar';
import { useLanguage } from '../contexts/LanguageContext';
import { useGeolocation } from '../hooks/useGeolocation';
import { NEARBY_BUSES, getStoredAlerts, type BusData } from '../data/transit';
import { Clock } from 'lucide-react';
import LocationPermissionModal from '../components/LocationPermissionModal';
import LocationMap from '../components/LocationMap';
import LocationSearch from '../components/LocationSearch';

const QUICK_ROUTES = [
  { label: 'Saddar → Tower', number: 'R-1', from: 'Saddar', to: 'Tower' },
  { label: 'Korangi → Saddar', number: 'R-3', from: 'UP More', to: 'Korangi' },
  { label: 'Gulshan → KPT', number: 'R-9', from: 'Gulshan-e-Hadeed', to: 'KPT' },
  { label: 'Malir → Tower', number: 'R-1', from: 'Model Colony', to: 'Tower' },
];

export default function PassengerDashboard() {
  const { t, language } = useLanguage();
  const navigate = useNavigate();
  const geo = useGeolocation(t('location.detecting'), t('location.fallbackArea'));

  const [buses, setBuses] = useState<BusData[]>(NEARBY_BUSES);
  const [alerts, setAlerts] = useState(getStoredAlerts());

  useEffect(() => {
    const interval = setInterval(() => {
      setBuses(prev => prev.map(bus => ({
        ...bus,
        eta: Math.max(1, bus.eta - 0.04),
        distance: Math.max(0.1, bus.distance - 0.008),
      })));
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const refresh = () => setAlerts(getStoredAlerts());
    refresh();
    window.addEventListener('focus', refresh);
    return () => window.removeEventListener('focus', refresh);
  }, []);

 const nearbyBuses = buses.filter(b => b.eta <= 15);

  const getCrowdColor = (crowd: string) =>
    crowd === 'empty' ? 'bg-green-500' : crowd === 'medium' ? 'bg-yellow-500' : 'bg-red-500';

  const goToTracking = (bus: BusData) => {
    navigate('/tracking', { state: { bus } });
  };

  const locationDisplay = geo.status === 'detecting'
    ? t('location.detecting')
    : geo.areaName;

  return (
    <div className="min-h-screen bg-[#F4F6F7] dark:bg-[#0F172A] pt-14 md:pt-0 transition-colors duration-300">
      {geo.needsPermission && (
        <LocationPermissionModal
          onAllow={geo.requestLocation}
          onSkip={geo.skipLocation}
          onManual={(lat, lng, areaName) => { geo.setManualLocation(lat, lng, areaName); geo.skipLocation(); }}
          isUrdu={language === 'ur'}
        />
      )}
      <Navbar />

      <div className={`pt-20 px-4 pb-8 transition-all duration-300 ${geo.needsPermission ? 'blur-sm pointer-events-none' : ''}`}>
        <div className="max-w-7xl mx-auto">
          <div className="mb-5">
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-1 break-words overflow-hidden">
              {t('nav.dashboard')}
            </h1>
            <p className="text-gray-500 dark:text-gray-400 text-sm break-words">{t('dashboard.whereGo')}</p>
          </div>

          {/* Animated Stats */}
          <div key={geo.status} className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
            {[
              { value: 8, label: 'Buses Active', pct: 80, color: '#2ECC71' },
              { value: '7m', label: 'Avg Wait', pct: 65, color: '#3B82F6' },
              { value: 4, label: 'Routes Nearby', pct: 40, color: '#A855F7' },
              { value: '98%', label: 'On-Time Today', pct: 98, color: '#F59E0B' },
            ].map((s, i) => {
              const r = 28, c = 2 * Math.PI * r, dash = (s.pct / 100) * c;
              return (
                <div key={geo.status} className="flex flex-col items-center gap-1 p-3 rounded-xl bg-white dark:bg-[#1E293B] border border-gray-100 dark:border-[#334155] shadow-sm">
                  <svg width="72" height="72" viewBox="0 0 72 72">
                    <circle cx="36" cy="36" r={r} fill="none" stroke="#e5e7eb" strokeWidth="5" className="dark:stroke-[#334155]" />
                    <circle cx="36" cy="36" r={r} fill="none" stroke={s.color} strokeWidth="5"
                      strokeDasharray={`0 ${c}`} strokeLinecap="round"
                      transform="rotate(-90 36 36)"
                      style={{
                        animation: `fillArc${i} 1.5s ${i * 0.2}s ease-out forwards`
                      }} />
                    <text x="36" y="40" textAnchor="middle" fontSize="13" fontWeight="bold"
                      fill="currentColor">
                      {s.value}
                    </text>
                  </svg>
                  <span className="text-xs text-gray-500 dark:text-gray-400 text-center">{s.label}</span>
                </div>
              )
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Card 1: Current Location */}
            <div className="bg-white dark:bg-[#1E293B] rounded-2xl p-5 shadow-lg break-words overflow-hidden">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-2xl">📍</span>
                <h3 className="text-base font-semibold text-gray-900 dark:text-white">
                  {t('dashboard.yourLocation')}
                </h3>
              </div>

              <div className="mb-3">
                <LocationSearch
                  onSelect={(lat, lng, areaName) => geo.setManualLocation(lat, lng, areaName)}
                />
              </div>

              {geo.lat && geo.lng ? (
                <LocationMap lat={geo.lat} lng={geo.lng} areaName={geo.areaName} height="180px" />
              ) : (
                <div className="h-[180px] rounded-xl bg-gray-100 dark:bg-[#0F172A] flex items-center justify-center text-sm text-gray-400">
                  Detecting location...
                </div>
              )}

              <p className="text-gray-700 dark:text-gray-300 text-sm mt-3 flex items-center gap-1">
                📍 {locationDisplay}
              </p>
            </div>

            {/* Card 2: Nearby Buses */}
            <div className="bg-white dark:bg-[#1E293B] rounded-2xl p-5 shadow-lg break-words overflow-hidden">
              <h3 className="text-base font-semibold mb-3 text-gray-900 dark:text-white">
                {t('dashboard.nearbyBuses')}
              </h3>
              <div className="space-y-2">
                {nearbyBuses.map(bus => (
                  <button
                    key={bus.id}
                    onClick={() => goToTracking(bus)}
                    className="w-full p-3 bg-gray-50 dark:bg-[#0F172A] rounded-xl hover:shadow-md hover:border-[#2ECC71] border border-transparent transition-all text-left"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="px-1.5 py-0.5 bg-red-600 text-white text-xs font-bold rounded shrink-0">
                          {bus.number}
                        </span>
                        <span className="text-sm font-medium text-gray-900 dark:text-white truncate">
                          {bus.from} → {bus.to}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <span className="flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400">
                          <Clock className="w-3 h-3" />
                          {Math.round(bus.eta)} {t('tracking.min')}
                        </span>
                        <div className={`w-2.5 h-2.5 rounded-full ${getCrowdColor(bus.crowd)}`} />
                      </div>
                    </div>
                  </button>
                ))}
                {nearbyBuses.length === 0 && (
                  <p className="text-sm text-gray-400 dark:text-gray-500 text-center py-4">
                    {t('dashboard.noNearbyBuses')}
                  </p>
                )}
              </div>
            </div>

            {/* Card 3: Active Alerts */}
            <div className="bg-white dark:bg-[#1E293B] rounded-2xl p-5 shadow-lg break-words overflow-hidden">
              <h3 className="text-base font-semibold mb-3 text-gray-900 dark:text-white">
                {t('dashboard.activeAlerts')}
              </h3>
              {alerts.length === 0 ? (
                <p className="text-sm text-gray-500 dark:text-gray-400">{t('dashboard.noAlerts')}</p>
              ) : (
                <div className="space-y-2">
                  {alerts.map(alert => (
                    <div
                      key={alert.id}
                      className="p-3 bg-gray-50 dark:bg-[#0F172A] rounded-xl text-sm text-gray-800 dark:text-gray-200"
                    >
                      <span className="font-semibold">{alert.routeNumber}</span>{' '}
                      {alert.from} → {alert.to}
                      <span className="text-gray-500 dark:text-gray-400 block text-xs mt-0.5">
                        {alert.distance}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Card 4: Service Status */}
            <div className="bg-white dark:bg-[#1E293B] rounded-2xl p-5 shadow-lg break-words overflow-hidden">
              <h3 className="text-base font-semibold mb-3 text-gray-900 dark:text-white">
                {t('dashboard.serviceStatus')}
              </h3>
              <div className="flex items-center gap-2 mb-1">
                <div className="w-2.5 h-2.5 rounded-full bg-green-500 shrink-0" />
                <span className="text-sm font-medium text-gray-900 dark:text-white">
                  {t('dashboard.allOperational')}
                </span>
              </div>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                {t('dashboard.busesActive')}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
