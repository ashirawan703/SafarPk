import { useState, useEffect, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router';
import Navbar from '../components/Navbar';
import { useLanguage } from '../contexts/LanguageContext';
import { ArrowLeft, Bell, BellOff } from 'lucide-react';
import L from 'leaflet';

interface BusData {
  id: string;
  number: string;
  from: string;
  to: string;
  crowd: 'empty' | 'medium' | 'full';
  eta: number;
  distance: number;
  stops: string[];
  lat: number;
  lng: number;
  dlat: number;
  dlng: number;
}

const ALL_BUSES: BusData[] = [
  { id: 'r1a', number: 'R-1', from: 'Saddar', to: 'Tower', crowd: 'medium', eta: 5, distance: 1.2, stops: ['Saddar', 'Empress Market', 'Tower'], lat: 24.8607, lng: 67.0011, dlat: 0.0002, dlng: 0.0001 },
  { id: 'r3', number: 'R-3', from: 'UP More', to: 'Korangi', crowd: 'empty', eta: 10, distance: 2.5, stops: ['UP More', 'Liaquatabad', 'Korangi'], lat: 24.9056, lng: 67.0647, dlat: -0.0001, dlng: 0.0002 },
  { id: 'r4', number: 'R-4', from: 'Power House', to: 'KPT', crowd: 'full', eta: 3, distance: 0.8, stops: ['Power House', 'Saddar', 'Tower', 'KPT'], lat: 24.9200, lng: 67.0700, dlat: 0.0001, dlng: -0.0001 },
  { id: 'r9', number: 'R-9', from: 'Gulshan-e-Hadeed', to: 'KPT', crowd: 'medium', eta: 12, distance: 3.2, stops: ['Gulshan-e-Hadeed', 'Bin Qasim', 'Landhi', 'KPT'], lat: 24.7956, lng: 67.1756, dlat: -0.0002, dlng: 0.0001 },
  { id: 'r1b', number: 'R-1', from: 'Model Colony', to: 'Tower', crowd: 'empty', eta: 7, distance: 1.8, stops: ['Model Colony', 'Malir', 'Tower'], lat: 24.8700, lng: 67.0900, dlat: 0.0001, dlng: -0.0002 },
  { id: 'r10', number: 'R-10', from: 'Numaish', to: 'Ibrahim Hyderi', crowd: 'medium', eta: 9, distance: 2.1, stops: ['Numaish', 'Malir', 'Korangi', 'Ibrahim Hyderi'], lat: 24.8500, lng: 67.0600, dlat: -0.0001, dlng: 0.0002 },
  { id: 'r2', number: 'R-2', from: 'North Karachi', to: 'Landhi', crowd: 'full', eta: 14, distance: 4.0, stops: ['North Karachi', 'Liaquatabad', 'Landhi'], lat: 24.9218, lng: 67.0812, dlat: 0.0002, dlng: -0.0001 },
  { id: 'r12', number: 'R-12', from: 'Khokrapar', to: 'Saddar', crowd: 'empty', eta: 6, distance: 1.5, stops: ['Khokrapar', 'Korangi', 'Saddar'], lat: 24.8500, lng: 67.1200, dlat: -0.0002, dlng: -0.0001 },
];

const DRIVERS: Record<string, { name: string; initials: string }> = {
  r1a: { name: 'Bashir Khan', initials: 'BK' },
  r3:  { name: 'Asif Ali', initials: 'AA' },
  r4:  { name: 'Imran Shah', initials: 'IS' },
  r9:  { name: 'Salman Raza', initials: 'SR' },
  r1b: { name: 'Kamran Ahmed', initials: 'KA' },
  r10: { name: 'Danish Mir', initials: 'DM' },
  r2:  { name: 'Rashid Iqbal', initials: 'RI' },
  r12: { name: 'Tariq Mehmood', initials: 'TM' },
};

function playBeeps() {
  try {
    const ctx = new AudioContext();
    [0, 0.3, 0.6].forEach(t => {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.connect(g); g.connect(ctx.destination);
      o.frequency.value = 800;
      g.gain.setValueAtTime(0.3, ctx.currentTime + t);
      g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + t + 0.2);
      o.start(ctx.currentTime + t);
      o.stop(ctx.currentTime + t + 0.2);
    });
  } catch {}
}

export default function LiveTracking() {
  const { t, language } = useLanguage();
  const navigate = useNavigate();
  const location = useLocation();
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstance = useRef<L.Map | null>(null);
  const markersRef = useRef<Record<string, L.Marker>>({});
  const polylineRef = useRef<L.Polyline | null>(null);

  const incomingBus = location.state?.bus as { number?: string; from?: string } | undefined;

  const [buses, setBuses] = useState<BusData[]>(ALL_BUSES);
  const [selectedId, setSelectedId] = useState<string | null>(() => {
    if (!incomingBus) return null;
    const match = ALL_BUSES.find(b =>
      b.number === incomingBus.number &&
      (!incomingBus.from || b.from === incomingBus.from)
    );
    return match?.id ?? null;
  });
  const [notifyStep, setNotifyStep] = useState<'idle' | 'options' | 'set' | 'alert' | 'busAlert'>('idle');
  const [notifyDistance, setNotifyDistance] = useState('2km');

  const isUrdu = language === 'ur';

  // Init map
  useEffect(() => {
    if (!mapRef.current || mapInstance.current) return;
    mapInstance.current = L.map(mapRef.current, {
      zoomControl: true,
      attributionControl: false,
    }).setView([24.8607, 67.0500], 12);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
    }).addTo(mapInstance.current);

    return () => {
      mapInstance.current?.remove();
      mapInstance.current = null;
    };
  }, []);

  // Update markers
  useEffect(() => {
    if (!mapInstance.current) return;
    buses.forEach(bus => {
      const isSel = bus.id === selectedId;
      const faded = selectedId !== null && !isSel;
      const html = `<div style="
        background:#DC2626;color:white;font-size:10px;font-weight:bold;
        padding:3px 7px;border-radius:12px;
        box-shadow:0 2px 8px rgba(220,38,38,0.6);
        border:2px solid ${isSel ? 'white' : 'rgba(255,255,255,0.3)'};
        opacity:${faded ? 0.3 : 1};
        transform:scale(${isSel ? 1.3 : 1});
        transition:all 0.3s;
      ">${bus.number}</div>`;

      const icon = L.divIcon({ className: '', html, iconSize: [36, 20], iconAnchor: [18, 10] });

      if (markersRef.current[bus.id]) {
        markersRef.current[bus.id].setLatLng([bus.lat, bus.lng]);
        markersRef.current[bus.id].setIcon(icon);
      } else {
        const marker = L.marker([bus.lat, bus.lng], { icon })
          .addTo(mapInstance.current!)
          .on('click', () => setSelectedId(id => id === bus.id ? null : bus.id));
        markersRef.current[bus.id] = marker;
      }
    });
  }, [buses, selectedId]);

  // Draw route polyline
  useEffect(() => {
    if (!mapInstance.current) return;
    polylineRef.current?.remove();
    if (selectedId) {
      const bus = buses.find(b => b.id === selectedId);
      if (bus) {
        polylineRef.current = L.polyline(
          bus.stops.map((_, i) => [bus.lat + i * 0.01, bus.lng + i * 0.005] as [number, number]),
          { color: '#2ECC71', weight: 3, dashArray: '8,4' }
        ).addTo(mapInstance.current);
        mapInstance.current.setView([bus.lat, bus.lng], 13);
      }
    } else {
      mapInstance.current.setView([24.8607, 67.0500], 12);
    }
  }, [selectedId]);

  // Animate buses
  useEffect(() => {
    const id = setInterval(() => {
      setBuses(prev => prev.map(b => {
        let { lat, lng, dlat, dlng } = b;
        lat += dlat; lng += dlng;
        if (lat > 24.95 || lat < 24.75) dlat *= -1;
        if (lng > 67.20 || lng < 66.95) dlng *= -1;
        return { ...b, lat, lng, dlat, dlng, eta: Math.max(1, b.eta - 0.04), distance: Math.max(0.1, b.distance - 0.008) };
      }));
    }, 1500);
    return () => clearInterval(id);
  }, []);

  const selected = buses.find(b => b.id === selectedId) ?? null;
  const driver = selectedId ? DRIVERS[selectedId] : null;
  const crowdEmoji = (c: string) => c === 'empty' ? '🟢' : c === 'medium' ? '🟡' : '🔴';
  const crowdLabel = (c: string) =>
    c === 'empty' ? t('crowd.seatsAvailable') : c === 'medium' ? t('crowd.gettingFull') : t('crowd.noSeats');

  return (
    <div className="min-h-screen bg-[#F4F6F7] dark:bg-[#0F172A] transition-colors duration-300">
      <Navbar />

      {notifyStep === 'alert' && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center px-4">
          <div className="absolute inset-0 bg-black/50" onClick={() => setNotifyStep('set')} />
          <div className="relative bg-white dark:bg-[#1E293B] rounded-2xl p-6 max-w-sm w-full text-center shadow-2xl">
            <div className="text-4xl mb-3">🔔</div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">Alert Set!</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
              {selected?.number} will notify you when {notifyDistance} away
            </p>
            <button onClick={() => { setNotifyStep('set'); setTimeout(() => { setNotifyStep('busAlert'); playBeeps(); }, 4000); }}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-[#1B4F72] to-[#2ECC71] text-white font-semibold">OK</button>
          </div>
        </div>
      )}

      {notifyStep === 'busAlert' && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center px-4">
          <div className="absolute inset-0 bg-black/60" />
          <div className="relative bg-white dark:bg-[#1E293B] rounded-2xl p-6 max-w-sm w-full text-center shadow-2xl">
            <div className="text-4xl mb-3">🚨</div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">Bus Alert!</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
              {selected?.number} is {notifyDistance} from your stop! Head out now.
            </p>
            <div className="flex gap-2">
              <button onClick={() => setNotifyStep('idle')}
                className="flex-1 py-3 rounded-xl border border-gray-200 dark:border-[#334155] text-gray-600 dark:text-gray-300 font-medium">Dismiss</button>
              <button onClick={() => setNotifyStep('idle')}
                className="flex-1 py-3 rounded-xl bg-gradient-to-r from-[#1B4F72] to-[#2ECC71] text-white font-semibold">Track Live</button>
            </div>
          </div>
        </div>
      )}

      <div className="pt-20 px-3 md:px-4 pb-8">
        <div className="max-w-7xl mx-auto">
          <button onClick={() => navigate('/dashboard')}
            className="flex items-center gap-1.5 text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 transition-colors mb-4 text-sm">
            <ArrowLeft className="w-4 h-4" />
            Back to Dashboard
          </button>

          <div className="bg-white dark:bg-[#1E293B] rounded-2xl shadow-xl overflow-hidden">
            <div className="relative" style={{ height: 'min(55vh, 460px)' }}>
              <div ref={mapRef} style={{ height: '100%', width: '100%' }} />
              <div className="absolute top-3 right-3 z-[400] flex items-center gap-1.5 px-2.5 py-1 bg-red-600/90 rounded-full pointer-events-none">
                <div className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
                <span className="text-white text-xs font-bold">LIVE</span>
              </div>
              {!selectedId && (
                <div className="absolute bottom-3 inset-x-0 flex justify-center z-[400] pointer-events-none">
                  <span className="px-3 py-1.5 bg-black/50 text-white text-xs rounded-full">
                    Tap a bus to track it
                  </span>
                </div>
              )}
            </div>

            {selected ? (
              <div className="p-4 md:p-5 bg-gradient-to-r from-[#1B4F72] to-[#2ECC71] text-white">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-full bg-white/25 flex items-center justify-center font-bold text-sm shrink-0">
                    {driver?.initials}
                  </div>
                  <div>
                    <div className="text-xs text-white/70">Driver</div>
                    <div className="font-semibold text-sm">{driver?.name}</div>
                  </div>
                  <div className="ml-auto flex items-center gap-2">
                    <span className="px-2 py-0.5 bg-white/25 rounded text-sm font-bold">{selected.number}</span>
                    <button onClick={() => setSelectedId(null)} className="text-white/60 hover:text-white text-lg">✕</button>
                  </div>
                </div>

                <div className="text-white/85 text-sm mb-3">{selected.from} → {selected.to}</div>

                <div className="grid grid-cols-2 gap-2 mb-3">
                  <div className="bg-white/15 rounded-xl p-3 text-center">
                    <div className="text-xl font-bold">{Math.round(selected.eta)}</div>
                    <div className="text-xs text-white/75">min away</div>
                  </div>
                  <div className="bg-white/15 rounded-xl p-3 text-center">
                    <div className="text-xl font-bold">{selected.distance.toFixed(1)}</div>
                    <div className="text-xs text-white/75">km away</div>
                  </div>
                </div>

                <div className="mb-3">
                  <div className="text-xs text-white/65 mb-1">Stops:</div>
                  <div className="flex flex-wrap gap-1">
                    {selected.stops.map((s, i) => (
                      <span key={i} className="px-2 py-0.5 bg-white/20 rounded text-xs">{s}</span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between text-sm mb-3">
                  <span>{crowdEmoji(selected.crowd)} {crowdLabel(selected.crowd)}</span>
                  <span className="font-bold">PKR 100</span>
                </div>

                <button onClick={() => setNotifyStep(s => s === 'set' ? 'idle' : 'options')}
                  className={`w-full flex items-center justify-center gap-2 py-2.5 rounded-xl font-semibold text-sm transition-all ${
                    notifyStep === 'set' ? 'bg-white text-[#1B4F72]' : 'bg-white/15 hover:bg-white/25 text-white'
                  }`}>
                  {notifyStep === 'set' ? <Bell className="w-4 h-4" /> : <BellOff className="w-4 h-4" />}
                  {notifyStep === 'set' ? '✓ Alert active' : '🔔 Notify Me'}
                </button>

                {notifyStep === 'options' && (
                  <div className="mt-3">
                    <p className="text-white/80 text-xs mb-2">Notify me when bus is:</p>
                    <div className="grid grid-cols-4 gap-2">
                      {['500m', '1km', '1.5km', '2km'].map(d => (
                        <button key={d}
                          onClick={() => { setNotifyDistance(d); setNotifyStep('alert'); }}
                          className="py-2 rounded-xl bg-white/20 hover:bg-white/35 text-white text-xs font-bold transition-all">
                          {d}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="p-3 bg-[#1B4F72] text-white/60 text-center text-xs">
                Select a bus on the map above to see live details
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}