import { useEffect, useRef, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MapPin } from "lucide-react";
import { useWeather } from "@/hooks/useWeather";
import { useWeatherSettings } from "@/contexts/WeatherContext";

interface WeatherMapProps {
  onLocationSelect: (lat: number, lon: number) => void;
}

export const WeatherMap = ({ onLocationSelect }: WeatherMapProps) => {
  const mapRef = useRef<HTMLDivElement>(null);
  const [map, setMap] = useState<any>(null);
  const { currentWeather } = useWeather();
  const { settings } = useWeatherSettings();

  useEffect(() => {
    if (!mapRef.current) return;

    // Load Leaflet CSS and JS dynamically
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
    document.head.appendChild(link);

    const script = document.createElement("script");
    script.src = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js";
    script.onload = () => {
      const L = (window as any).L;
      const mapInstance = L.map(mapRef.current).setView([51.505, -0.09], 2);

      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: '© OpenStreetMap contributors',
      }).addTo(mapInstance);

      mapInstance.on("click", (e: any) => {
        const { lat, lng } = e.latlng;
        onLocationSelect(lat, lng);
      });

      setMap(mapInstance);
    };
    document.body.appendChild(script);

    return () => {
      if (map) {
        map.remove();
      }
    };
  }, []);

  useEffect(() => {
    if (!map || !currentWeather?.coord) return;

    const { lat, lon } = currentWeather.coord;
    map.setView([lat, lon], 10);

    // Clear existing markers
    map.eachLayer((layer: any) => {
      if (layer instanceof (window as any).L.Marker) {
        map.removeLayer(layer);
      }
    });

    // Add marker for current location
    const L = (window as any).L;
    L.marker([lat, lon])
      .addTo(map)
      .bindPopup(`${currentWeather.name}, ${currentWeather.sys.country}`)
      .openPopup();
  }, [map, currentWeather]);

  return (
    <Card className="w-full max-w-4xl mx-auto mb-6">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <MapPin className="h-5 w-5" />
          Weather Map
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div ref={mapRef} className="w-full h-96 rounded-lg" style={{ zIndex: 0 }} />
        <p className="text-sm text-muted-foreground mt-2">Click on the map to get weather for that location</p>
      </CardContent>
    </Card>
  );
};


