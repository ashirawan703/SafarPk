import { useEffect, useRef } from 'react';
import L from 'leaflet';

interface Props {
  lat: number;
  lng: number;
  areaName: string;
  height?: string;
}

export default function LocationMap({ lat, lng, areaName, height = '220px' }: Props) {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstance = useRef<L.Map | null>(null);
  const markerRef = useRef<L.Marker | null>(null);

  useEffect(() => {
    if (!mapRef.current) return;

    if (!mapInstance.current) {
      mapInstance.current = L.map(mapRef.current, {
        zoomControl: false,
        attributionControl: false,
      }).setView([lat, lng], 13);

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
      }).addTo(mapInstance.current);

      const userIcon = L.divIcon({
        className: '',
        html: `<div style="width:14px;height:14px;border-radius:50%;background:#1B4F72;border:3px solid white;box-shadow:0 2px 6px rgba(0,0,0,0.4);"></div>`,
        iconSize: [14, 14],
        iconAnchor: [7, 7],
      });

      markerRef.current = L.marker([lat, lng], { icon: userIcon }).addTo(mapInstance.current);

      const busData = [
        { number: 'R-1', lat: lat + 0.02, lng: lng + 0.01, dlat: 0.0003, dlng: 0.0002 },
        { number: 'R-3', lat: lat - 0.01, lng: lng + 0.02, dlat: -0.0002, dlng: 0.0003 },
        { number: 'R-4', lat: lat + 0.01, lng: lng - 0.02, dlat: 0.0002, dlng: -0.0002 },
        { number: 'R-9', lat: lat - 0.02, lng: lng - 0.01, dlat: -0.0003, dlng: 0.0002 },
      ];

      const busMarkers = busData.map(bus => {
        const busIcon = L.divIcon({
          className: '',
          html: `<div style="background:#DC2626;color:white;font-size:9px;font-weight:bold;padding:2px 6px;border-radius:10px;box-shadow:0 2px 8px rgba(220,38,38,0.6);border:1.5px solid rgba(255,255,255,0.4);letter-spacing:0.3px">${bus.number}</div>`,
          iconSize: [32, 18],
          iconAnchor: [16, 9],
        });
        return { 
          marker: L.marker([bus.lat, bus.lng], { icon: busIcon }).addTo(mapInstance.current!), 
          ...bus 
        };
      });

      const moveInterval = setInterval(() => {
        busMarkers.forEach(b => {
          b.lat += b.dlat;
          b.lng += b.dlng;
          if (b.lat > lat + 0.05 || b.lat < lat - 0.05) b.dlat *= -1;
          if (b.lng > lng + 0.05 || b.lng < lng - 0.05) b.dlng *= -1;
          b.marker.setLatLng([b.lat, b.lng]);
        });
      }, 1500);

      (mapInstance.current as any)._busInterval = moveInterval;

    } else {
      mapInstance.current.setView([lat, lng], 13);
      markerRef.current?.setLatLng([lat, lng]);
    }

    return () => {};
  }, [lat, lng]);

  useEffect(() => {
    return () => {
      if ((mapInstance.current as any)?._busInterval) {
        clearInterval((mapInstance.current as any)._busInterval);
      }
      mapInstance.current?.remove();
      mapInstance.current = null;
    };
  }, []);

  return (
    <div
      ref={mapRef}
      style={{ height, width: '100%', borderRadius: '12px', overflow: 'hidden', position: 'relative', zIndex: 1 }}
    />
  );
}