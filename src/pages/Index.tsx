import { useEffect } from "react";
import { CityAutocomplete } from "@/components/CityAutocomplete";
import { CurrentWeather } from "@/components/CurrentWeather";
import { Forecast } from "@/components/Forecast";
import { HourlyForecast } from "@/components/HourlyForecast";
import { ThemeToggle } from "@/components/ThemeToggle";
import { UnitToggle } from "@/components/UnitToggle";
import { WidgetSettings } from "@/components/WidgetSettings";
import { useWeather } from "@/hooks/useWeather";
import { useWeatherSettings } from "@/contexts/WeatherContext";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Loader2, AlertCircle } from "lucide-react";
import { getWeatherTheme } from "@/utils/weatherThemes";

const Index = () => {
  const { currentWeather, forecast, hourlyForecast, isLoading, error, fetchWeather, fetchWeatherByCoords } = useWeather();
  const { settings, saveLastCity } = useWeatherSettings();

  useEffect(() => {
    const lastCity = settings.lastCity || "London";
    fetchWeather(lastCity, settings.units);
  }, []);

  useEffect(() => {
    if (currentWeather) {
      saveLastCity(currentWeather.name);
    }
  }, [currentWeather]);

  const handleSearch = (city: string) => {
    fetchWeather(city, settings.units);
  };

  const handleLocationSelect = (lat: number, lon: number) => {
    fetchWeatherByCoords(lat, lon, settings.units);
  };

  const weatherTheme = currentWeather
    ? getWeatherTheme(currentWeather.weather[0].main, new Date().getHours() < 6 || new Date().getHours() > 18)
    : null;

  return (
    <div
      className={`min-h-screen py-8 px-4 transition-all duration-1000 ${
        weatherTheme ? `bg-gradient-to-br ${weatherTheme.gradient}` : "bg-gradient-to-br from-background via-secondary/20 to-background"
      }`}
    >
      <div className="container mx-auto">
        <header className="text-center mb-8">
          <div className="flex justify-center items-center gap-4 mb-4">
            <h1 className="text-5xl font-bold bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              Weather Dashboard
            </h1>
          </div>
          <p className="text-muted-foreground mb-4">
            Get real-time weather information for any city
          </p>
          <div className="flex justify-center items-center gap-2">
            <ThemeToggle />
            <UnitToggle />
            <WidgetSettings />
          </div>
        </header>

        <CityAutocomplete
          onSearch={handleSearch}
          onLocationSelect={handleLocationSelect}
          isLoading={isLoading}
        />

        {/* Loading State */}
        {isLoading && (
          <div className="flex flex-col items-center justify-center py-12">
            <Loader2 className="h-12 w-12 animate-spin text-primary mb-4" />
            <p className="text-muted-foreground">Fetching weather data...</p>
          </div>
        )}

        {/* Error State */}
        {error && !isLoading && (
          <Alert variant="destructive" className="max-w-2xl mx-auto mb-6">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        {/* Success State */}
        {!isLoading && !error && currentWeather && forecast && (
          <div className="space-y-6">
            <CurrentWeather data={currentWeather} />
            {hourlyForecast && <HourlyForecast data={hourlyForecast.list} />}
            <Forecast data={forecast} />
          </div>
        )}

        {/* Initial Empty State */}
        {!isLoading && !error && !currentWeather && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">
              Search for a city to see the weather forecast
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Index;
