import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useWeatherSettings } from "@/contexts/WeatherContext";

interface HourlyData {
  dt: number;
  main: {
    temp: number;
  };
  weather: Array<{
    icon: string;
    description: string;
  }>;
}

interface HourlyForecastProps {
  data: HourlyData[];
}

export const HourlyForecast = ({ data }: HourlyForecastProps) => {
  const { settings } = useWeatherSettings();
  
  // Show all 24 hours (1-hour intervals)
  const hourlyData = data.slice(0, 24);

  return (
    <Card>
      <CardHeader>
        <CardTitle>1-Hour Forecast (24 Hours)</CardTitle>
      </CardHeader>
      <CardContent>
        <ScrollArea className="w-full">
          <div className="flex gap-4 pb-4">
            {hourlyData.map((hour) => {
              const time = new Date(hour.dt * 1000);
              const timeStr = time.toLocaleTimeString("en-US", {
                hour: "numeric",
                hour12: true,
              });
              const iconUrl = `https://openweathermap.org/img/wn/${hour.weather[0].icon}@2x.png`;

              return (
                <div
                  key={hour.dt}
                  className="flex flex-col items-center min-w-[80px] p-3 rounded-lg bg-secondary/50"
                >
                  <div className="text-sm font-medium mb-1">{timeStr}</div>
                  <img src={iconUrl} alt={hour.weather[0].description} className="w-12 h-12" />
                  <div className="text-lg font-semibold">
                    {Math.round(hour.main.temp)}°{settings.units === "metric" ? "C" : "F"}
                  </div>
                </div>
              );
            })}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
};
