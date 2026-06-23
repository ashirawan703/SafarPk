import { MapPin, Search, X } from 'lucide-react';
import LocationSearch from './LocationSearch';

interface Props {
  onAllow: () => void;
  onSkip: () => void;
  onManual: (lat: number, lng: number, areaName: string) => void;
  isUrdu?: boolean;
}

export default function LocationPermissionModal({ onAllow, onSkip, onManual, isUrdu }: Props) {
  return (
    <div className="fixed inset-0 z-[100] flex items-start justify-center px-4 pt-16 overflow-y-auto">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onSkip} />
      <div className="relative bg-white dark:bg-[#1E293B] rounded-2xl shadow-2xl w-full max-w-md p-6 mb-8">

        <div className="flex items-center justify-between mb-5">
          <h2 className="text-lg font-bold text-gray-900 dark:text-white">
            {isUrdu ? 'اپنا مقام چنیں' : 'Set Your Location'}
          </h2>
          <button onClick={onSkip} className="text-gray-400 hover:text-gray-600">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search bar */}
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">
          {isUrdu ? 'جگہ تلاش کریں' : 'Search any location'}
        </p>
        <LocationSearch
          onSelect={(lat, lng, areaName) => onManual(lat, lng, areaName)}
          placeholder={isUrdu ? 'مثال: صدر کراچی، لاہور...' : 'e.g. Saddar Karachi, Malir, Lahore...'}
        />

        <div className="flex items-center gap-3 my-4">
          <div className="flex-1 h-px bg-gray-200 dark:bg-[#334155]" />
          <span className="text-xs text-gray-400">
            {isUrdu ? 'یا' : 'OR'}
          </span>
          <div className="flex-1 h-px bg-gray-200 dark:bg-[#334155]" />
        </div>

        {/* Live location button */}
        <button
          onClick={onAllow}
          className="w-full py-3 rounded-xl bg-gradient-to-r from-[#1B4F72] to-[#2ECC71] text-white font-semibold hover:shadow-lg transition-all flex items-center justify-center gap-2"
        >
          <MapPin className="w-4 h-4" />
          {isUrdu ? 'موجودہ لوکیشن استعمال کریں' : 'Use My Current Location'}
        </button>

        <button
          onClick={onSkip}
          className="w-full py-2.5 mt-2 text-gray-400 hover:text-gray-600 text-sm transition-colors"
        >
          {isUrdu ? 'ابھی نہیں' : 'Skip for now'}
        </button>
      </div>
    </div>
  );
}