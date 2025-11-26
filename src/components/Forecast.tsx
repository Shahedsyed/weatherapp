import { ForecastData } from "@/types/weather";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useWeatherSettings } from "@/contexts/WeatherContext";

interface ForecastProps {
  data: ForecastData;
}

export const Forecast = ({ data }: ForecastProps) => {
  const { settings } = useWeatherSettings();
  // Get one forecast per day (around noon)
  const dailyForecasts = data.list.filter((item) => 
    item.dt_txt.includes("12:00:00")
  ).slice(0, 5);

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle>5-Day Forecast</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {dailyForecasts.map((forecast) => {
            const date = new Date(forecast.dt * 1000);
            const dayName = date.toLocaleDateString('en-US', { weekday: 'short' });
            const iconUrl = `https://openweathermap.org/img/wn/${forecast.weather[0].icon}@2x.png`;

            return (
              <div key={forecast.dt} className="text-center">
                <div className="font-semibold mb-2">{dayName}</div>
                <img src={iconUrl} alt={forecast.weather[0].description} className="w-16 h-16 mx-auto" />
                <div className="text-sm capitalize text-muted-foreground mb-2">
                  {forecast.weather[0].description}
                </div>
                <div className="font-semibold">
                  {Math.round(forecast.main.temp_max)}° / {Math.round(forecast.main.temp_min)}°
                  {settings.units === "metric" ? "C" : "F"}
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
};
