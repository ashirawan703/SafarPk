import { useState, useRef, useEffect } from 'react';
import { Search, MapPin, X } from 'lucide-react';

interface SearchResult {
  display_name: string;
  lat: string;
  lon: string;
}

interface Props {
  onSelect: (lat: number, lng: number, areaName: string) => void;
  placeholder?: string;
}

export default function LocationSearch({ onSelect, placeholder = 'Search any location in Pakistan...' }: Props) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);

    if (query.trim().length < 3) {
      setResults([]);
      return;
    }

    debounceRef.current = setTimeout(async () => {
      setLoading(true);
      try {
        const res = await fetch(
          `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(
            query
          )}&countrycodes=pk&limit=8&addressdetails=1`
        );
        const data = await res.json();
        setResults(data);
        setOpen(true);
      } catch {
        setResults([]);
      } finally {
        setLoading(false);
      }
    }, 500);

    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, [query]);

  const handleSelect = (r: SearchResult) => {
    const shortName = r.display_name.split(',')[0];
    onSelect(parseFloat(r.lat), parseFloat(r.lon), shortName);
    setQuery(shortName);
    setOpen(false);
    setResults([]);
  };

  const clear = () => {
    setQuery('');
    setResults([]);
    setOpen(false);
  };

  return (
    <div className="relative w-full">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => results.length > 0 && setOpen(true)}
          placeholder={placeholder}
          className="w-full pl-9 pr-9 py-2.5 rounded-xl bg-gray-50 dark:bg-[#0F172A] border border-gray-200 dark:border-[#334155] text-sm text-gray-800 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#2ECC71]/50"
        />
        {query && (
          <button onClick={clear} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {open && (loading || results.length > 0) && (
        <div className="absolute z-[999] mt-1 w-full bg-white dark:bg-[#1E293B] rounded-xl shadow-xl border border-gray-100 dark:border-[#334155] max-h-64 overflow-y-auto">
          {loading && (
            <div className="px-4 py-3 text-sm text-gray-400">Searching...</div>
          )}
          {!loading &&
            results.map((r, i) => (
              <button
                key={i}
                onMouseDown={(e) => { e.preventDefault(); handleSelect(r); }}
                className="w-full text-left px-4 py-2.5 hover:bg-gray-50 dark:hover:bg-[#0F172A] flex items-start gap-2 border-b border-gray-50 dark:border-[#0F172A] last:border-0"
              >
                <MapPin className="w-4 h-4 text-[#1B4F72] dark:text-[#2ECC71] mt-0.5 shrink-0" />
                <span className="text-sm text-gray-700 dark:text-gray-300 truncate">{r.display_name}</span>
              </button>
            ))}
        </div>
      )}
    </div>
  );
}