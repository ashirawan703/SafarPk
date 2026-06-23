import { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../contexts/AuthContext';

export function useGeolocation(detectingText: string, fallbackText: string) {
  const { user } = useAuth();
  const storageKey = user ? `safarpk-location-${user.id}` : 'safarpk-location-guest';

  const [status, setStatus] = useState<'idle' | 'detecting' | 'granted' | 'denied'>('idle');
  const [areaName, setAreaName] = useState(fallbackText);
  const [lat, setLat] = useState<number | null>(null);
  const [lng, setLng] = useState<number | null>(null);
  const [needsPermission, setNeedsPermission] = useState(false);

  const reverseGeocode = async (latitude: number, longitude: number) => {
    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}&zoom=16&addressdetails=1`
      );
      const data = await res.json();
      const addr = data.address || {};
      const area =
        addr.suburb || addr.neighbourhood || addr.residential ||
        addr.quarter || addr.town || addr.city_district || addr.village;
      if (area) return area;
      if (data.display_name) return data.display_name.split(',')[0];
      return addr.city || 'Karachi';
    } catch {
      return 'Karachi';
    }
  };

  const fetchLiveLocation = useCallback(() => {
    if (!navigator.geolocation) {
      setStatus('denied');
      setAreaName(fallbackText);
      return;
    }
    setStatus('detecting');
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const { latitude, longitude } = pos.coords;
        setLat(latitude);
        setLng(longitude);
        const name = await reverseGeocode(latitude, longitude);
        setAreaName(name);
        setStatus('granted');
        localStorage.setItem(
          storageKey,
          JSON.stringify({ lat: latitude, lng: longitude, areaName: name, ts: Date.now() })
        );
      },
      () => {
        setStatus('denied');
        setAreaName(fallbackText);
      },
      { enableHighAccuracy: true, timeout: 8000 }
    );
  }, [storageKey, fallbackText]);

  useEffect(() => {
    const saved = localStorage.getItem(storageKey);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setLat(parsed.lat);
        setLng(parsed.lng);
        setAreaName(parsed.areaName);
        setStatus('granted');
      } catch {}
      fetchLiveLocation();
    } else {
      setNeedsPermission(true);
      setAreaName(detectingText);
    }
  }, [storageKey]);

  const requestLocation = () => {
    setNeedsPermission(false);
    fetchLiveLocation();
  };

  const skipLocation = () => {
    setNeedsPermission(false);
    setStatus('denied');
    setAreaName(fallbackText);
  };

  // NEW: allow setting location manually from search results
 const setManualLocation = (newLat: number, newLng: number, newAreaName: string) => {
    setLat(newLat);
    setLng(newLng);
    setAreaName(newAreaName);
    setStatus('granted');
    setNeedsPermission(false);
    localStorage.setItem(
      storageKey,
      JSON.stringify({ lat: newLat, lng: newLng, areaName: newAreaName, ts: Date.now() })
    );
  };

  return { status, areaName, lat, lng, needsPermission, requestLocation, skipLocation, setManualLocation };
}