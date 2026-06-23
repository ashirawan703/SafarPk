export interface BusData {
  id: string;
  number: string;
  from: string;
  to: string;
  eta: number;
  distance: number;
  crowd: 'empty' | 'medium' | 'full';
  fare: number;
  lat: number;
  lng: number;
}

export const NEARBY_BUSES: BusData[] = [
  { id: 'r1', number: 'R-1', from: 'Saddar', to: 'Tower', eta: 5, distance: 1.2, crowd: 'medium', fare: 100, lat: 24.8607, lng: 67.0011 },
  { id: 'r3', number: 'R-3', from: 'UP More', to: 'Korangi', eta: 10, distance: 2.5, crowd: 'empty', fare: 100, lat: 24.9056, lng: 67.0647 },
  { id: 'r4', number: 'R-4', from: 'Power House', to: 'KPT', eta: 3, distance: 0.8, crowd: 'full', fare: 100, lat: 24.9200, lng: 67.0700 },
  { id: 'r9', number: 'R-9', from: 'Gulshan-e-Hadeed', to: 'KPT', eta: 12, distance: 3.2, crowd: 'medium', fare: 100, lat: 24.7956, lng: 67.1756 },
];

export function getStoredAlerts(): { id: string; routeNumber: string; from: string; to: string; distance: string }[] {
  try { return JSON.parse(localStorage.getItem('safarpk_alerts') || '[]'); }
  catch { return []; }
}