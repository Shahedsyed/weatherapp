import { WeatherData } from "@/types/weather";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Droplets, Wind, Gauge } from "lucide-react";

interface CurrentWeatherProps {
  data: WeatherData;
}

export const CurrentWeather = ({ data }: CurrentWeatherProps) => {
  const iconUrl = `https://openweathermap.org/img/wn/${data.weather[0].icon}@4x.png`;

  return (
    <Card className="w-full max-w-2xl mx-auto mb-6">
      <CardHeader>
        <CardTitle className="text-2xl">
          {data.name}, {data.sys.country}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <img src={iconUrl} alt={data.weather[0].description} className="w-32 h-32" />
            <div>
              <div className="text-6xl font-bold">{Math.round(data.main.temp)}°C</div>
              <div className="text-xl text-muted-foreground capitalize">
                {data.weather[0].description}
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 border-t">
          <div className="flex items-center gap-2">
            <Droplets className="h-5 w-5 text-muted-foreground" />
            <div>
              <div className="text-sm text-muted-foreground">Humidity</div>
              <div className="text-lg font-semibold">{data.main.humidity}%</div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Wind className="h-5 w-5 text-muted-foreground" />
            <div>
              <div className="text-sm text-muted-foreground">Wind Speed</div>
              <div className="text-lg font-semibold">{data.wind.speed} m/s</div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Gauge className="h-5 w-5 text-muted-foreground" />
            <div>
              <div className="text-sm text-muted-foreground">Pressure</div>
              <div className="text-lg font-semibold">{data.main.pressure} hPa</div>
            </div>
          </div>
          <div>
            <div className="text-sm text-muted-foreground">Feels Like</div>
            <div className="text-lg font-semibold">{Math.round(data.main.feels_like)}°C</div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
