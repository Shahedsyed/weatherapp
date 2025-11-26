import { WeatherData } from "@/types/weather";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Droplets, Wind, Gauge, Thermometer, Eye, Sun } from "lucide-react";
import { useWeatherSettings } from "@/contexts/WeatherContext";

interface CurrentWeatherProps {
  data: WeatherData;
}

const WIDGET_CONFIG = [
  { id: "humidity", icon: Droplets, label: "Humidity", getValue: (d: WeatherData) => `${d.main.humidity}%` },
  { id: "wind", icon: Wind, label: "Wind Speed", getValue: (d: WeatherData) => `${d.wind.speed} m/s` },
  { id: "pressure", icon: Gauge, label: "Pressure", getValue: (d: WeatherData) => `${d.main.pressure} hPa` },
  { id: "feels-like", icon: Thermometer, label: "Feels Like", getValue: (d: WeatherData) => `${Math.round(d.main.feels_like)}°` },
  { id: "visibility", icon: Eye, label: "Visibility", getValue: (d: WeatherData) => `${((d as any).visibility || 0) / 1000} km` },
  { id: "uv-index", icon: Sun, label: "UV Index", getValue: () => "N/A" },
];

export const CurrentWeather = ({ data }: CurrentWeatherProps) => {
  const { settings } = useWeatherSettings();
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
              <div className="text-6xl font-bold">
                {Math.round(data.main.temp)}°{settings.units === "metric" ? "C" : "F"}
              </div>
              <div className="text-xl text-muted-foreground capitalize">
                {data.weather[0].description}
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 pt-4 border-t">
          {WIDGET_CONFIG.filter(widget => settings.visibleWidgets.includes(widget.id)).map(
            ({ id, icon: Icon, label, getValue }) => (
              <div key={id} className="flex items-center gap-2">
                <Icon className="h-5 w-5 text-muted-foreground" />
                <div>
                  <div className="text-sm text-muted-foreground">{label}</div>
                  <div className="text-lg font-semibold">{getValue(data)}</div>
                </div>
              </div>
            )
          )}
        </div>
      </CardContent>
    </Card>
  );
};
