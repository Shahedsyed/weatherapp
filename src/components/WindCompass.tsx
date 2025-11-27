import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Wind } from "lucide-react";
import { WeatherData } from "@/types/weather";
import { useWeatherSettings } from "@/contexts/WeatherContext";

interface WindCompassProps {
  weather: WeatherData;
}

const getWindDirection = (degrees: number): string => {
  const directions = ["N", "NNE", "NE", "ENE", "E", "ESE", "SE", "SSE", "S", "SSW", "SW", "WSW", "W", "WNW", "NW", "NNW"];
  return directions[Math.round(degrees / 22.5) % 16];
};

export const WindCompass = ({ weather }: WindCompassProps) => {
  const { settings } = useWeatherSettings();
  const windDeg = weather.wind.deg;
  const windSpeed = settings.units === "metric" ? weather.wind.speed : weather.wind.speed * 2.237;
  const windSpeedUnit = settings.units === "metric" ? "m/s" : "mph";
  const direction = getWindDirection(windDeg);

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Wind className="h-5 w-5" />
          Wind Direction
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col items-center justify-center py-6">
          <div className="relative w-48 h-48">
            {/* Compass background */}
            <div className="absolute inset-0 rounded-full border-4 border-primary/20">
              {/* Cardinal directions */}
              <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-2 font-bold text-lg">N</div>
              <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-2 font-bold text-lg">S</div>
              <div className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-2 font-bold text-lg">W</div>
              <div className="absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-2 font-bold text-lg">E</div>
              
              {/* Wind arrow */}
              <div
                className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
                style={{
                  transform: `translate(-50%, -50%) rotate(${windDeg}deg)`,
                }}
              >
                <div className="w-0 h-0 border-l-[60px] border-l-transparent border-r-[60px] border-r-transparent border-b-[100px] border-b-primary"></div>
              </div>
              
              {/* Center dot */}
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-primary rounded-full"></div>
            </div>
          </div>
          <div className="mt-4 text-center">
            <div className="text-2xl font-bold">{direction}</div>
            <div className="text-sm text-muted-foreground">{windDeg}°</div>
            <div className="text-sm text-muted-foreground mt-1">{windSpeed.toFixed(1)} {windSpeedUnit}</div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

