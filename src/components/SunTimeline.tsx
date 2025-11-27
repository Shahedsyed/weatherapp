import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Sunrise, Sunset } from "lucide-react";
import { WeatherData } from "@/types/weather";
import { format } from "date-fns";

interface SunTimelineProps {
  weather: WeatherData;
}

export const SunTimeline = ({ weather }: SunTimelineProps) => {
  if (!weather.sys.sunrise || !weather.sys.sunset) return null;

  const sunrise = new Date(weather.sys.sunrise * 1000);
  const sunset = new Date(weather.sys.sunset * 1000);
  const now = new Date();
  const totalDaylight = sunset.getTime() - sunrise.getTime();
  const elapsed = now.getTime() - sunrise.getTime();
  const progress = Math.max(0, Math.min(100, (elapsed / totalDaylight) * 100));

  const isDay = now >= sunrise && now <= sunset;

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Sun Position</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sunrise className="h-5 w-5 text-yellow-500" />
              <div>
                <div className="font-semibold">Sunrise</div>
                <div className="text-sm text-muted-foreground">{format(sunrise, "h:mm a")}</div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Sunset className="h-5 w-5 text-orange-500" />
              <div className="text-right">
                <div className="font-semibold">Sunset</div>
                <div className="text-sm text-muted-foreground">{format(sunset, "h:mm a")}</div>
              </div>
            </div>
          </div>

          {/* Timeline visualization */}
          <div className="relative h-24 bg-gradient-to-r from-blue-400 via-yellow-400 to-orange-500 rounded-lg overflow-hidden">
            {/* Sun position indicator */}
            <div
              className="absolute top-1/2 transform -translate-y-1/2 -translate-x-1/2 transition-all duration-500"
              style={{ left: `${progress}%` }}
            >
              <div className="w-8 h-8 bg-yellow-300 rounded-full border-2 border-white shadow-lg flex items-center justify-center">
                <span className="text-xs">☀️</span>
              </div>
            </div>
            
            {/* Current time indicator */}
            <div
              className="absolute top-0 bottom-0 w-0.5 bg-white"
              style={{ left: `${progress}%` }}
            />
          </div>

          <div className="text-center text-sm text-muted-foreground">
            {isDay ? "Daytime" : "Nighttime"} • {Math.round(progress)}% through the day
          </div>
        </div>
      </CardContent>
    </Card>
  );
};


