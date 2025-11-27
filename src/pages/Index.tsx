import { useEffect, useState } from "react";
import { CityAutocomplete } from "@/components/CityAutocomplete";
import { CurrentWeather } from "@/components/CurrentWeather";
import { Forecast } from "@/components/Forecast";
import { HourlyForecast } from "@/components/HourlyForecast";
import { ThemeToggle } from "@/components/ThemeToggle";
import { UnitToggle } from "@/components/UnitToggle";
import { WidgetSettings } from "@/components/WidgetSettings";
import { FavoritesSidebar } from "@/components/FavoritesSidebar";
import { VoiceSearch } from "@/components/VoiceSearch";
import { WeatherAlerts } from "@/components/WeatherAlerts";
import { DailyTips } from "@/components/DailyTips";
import { WindCompass } from "@/components/WindCompass";
import { SunTimeline } from "@/components/SunTimeline";
import { AirQuality } from "@/components/AirQuality";
import { WeatherComparison } from "@/components/WeatherComparison";
import { WeatherMap } from "@/components/WeatherMap";
import { AIWeatherChatbot } from "@/components/AIWeatherChatbot";
import { WeatherAnimations } from "@/components/WeatherAnimations";
import { useWeather } from "@/hooks/useWeather";
import { useWeatherSettings } from "@/contexts/WeatherContext";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Loader2, AlertCircle, RefreshCw, MapPin } from "lucide-react";
import { getWeatherTheme } from "@/utils/weatherThemes";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { getCurrentPosition, isGeolocationAvailable } from "@/utils/geolocation";
import { toast } from "@/hooks/use-toast";

const Index = () => {
  const { currentWeather, forecast, hourlyForecast, alerts, airQuality, isLoading, error, fetchWeather, fetchWeatherByCoords } = useWeather();
  const { settings, saveLastCity } = useWeatherSettings();
  const [autoRefresh, setAutoRefresh] = useState(true);
  const [currentCity, setCurrentCity] = useState<string>("");
  const [isGettingLocation, setIsGettingLocation] = useState(false);

  // Geo-location auto-detect on app open
  useEffect(() => {
    const initializeLocation = async () => {
      if (isGeolocationAvailable()) {
        const result = await getCurrentPosition();
        if (result.success && result.latitude && result.longitude) {
          fetchWeatherByCoords(result.latitude, result.longitude, settings.units);
        } else {
          // Fallback to last city or default
          const lastCity = settings.lastCity || "London";
          fetchWeather(lastCity, settings.units);
          setCurrentCity(lastCity);
          if (result.error) {
            // Only show error if user hasn't explicitly denied permission
            // Don't show error on initial load to avoid annoying users
            console.log("Location error:", result.error);
          }
        }
      } else {
        const lastCity = settings.lastCity || "London";
        fetchWeather(lastCity, settings.units);
        setCurrentCity(lastCity);
      }
    };

    initializeLocation();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Auto-refresh every 10 minutes
  useEffect(() => {
    if (!autoRefresh || !currentWeather) return;

    const interval = setInterval(() => {
      if (currentCity) {
        fetchWeather(currentCity, settings.units);
      } else if (currentWeather.coord) {
        fetchWeatherByCoords(currentWeather.coord.lat, currentWeather.coord.lon, settings.units);
      }
    }, 600000); // 10 minutes

    return () => clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoRefresh, currentCity, currentWeather?.coord?.lat, currentWeather?.coord?.lon, settings.units]);

  useEffect(() => {
    if (currentWeather) {
      saveLastCity(currentWeather.name);
      setCurrentCity(currentWeather.name);
    }
  }, [currentWeather, saveLastCity]);

  const handleSearch = (city: string) => {
    setCurrentCity(city);
    fetchWeather(city, settings.units);
  };

  const handleLocationSelect = (lat: number, lon: number) => {
    setCurrentCity("");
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
          <div className="flex justify-center items-center gap-2 flex-wrap">
            <ThemeToggle />
            <UnitToggle />
            <WidgetSettings />
            <FavoritesSidebar />
            <VoiceSearch onSearch={handleSearch} />
            <Button
              variant="outline"
              size="sm"
              onClick={() => setAutoRefresh(!autoRefresh)}
              className={autoRefresh ? "bg-primary/10" : ""}
            >
              <RefreshCw className={`h-4 w-4 mr-2 ${autoRefresh ? "animate-spin" : ""}`} />
              Auto-refresh
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={async () => {
                if (!isGeolocationAvailable()) {
                  toast({
                    title: "Geolocation Not Supported",
                    description: "Your browser doesn't support geolocation. Please search for a city manually.",
                    variant: "destructive",
                  });
                  return;
                }

                setIsGettingLocation(true);
                const result = await getCurrentPosition();

                if (result.success && result.latitude && result.longitude) {
                  handleLocationSelect(result.latitude, result.longitude);
                  toast({
                    title: "Location Found",
                    description: "Weather data updated for your current location.",
                  });
                } else {
                  toast({
                    title: "Location Error",
                    description: result.error || "Unable to get your location. Please try again or search for a city.",
                    variant: "destructive",
                  });
                }
                setIsGettingLocation(false);
              }}
              disabled={isGettingLocation || isLoading}
            >
              {isGettingLocation ? (
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
              ) : (
                <MapPin className="h-4 w-4 mr-2" />
              )}
              My Location
            </Button>
          </div>
        </header>

        <div className="max-w-4xl mx-auto mb-6">
          <CityAutocomplete
            onSearch={handleSearch}
            onLocationSelect={handleLocationSelect}
            isLoading={isLoading}
          />
        </div>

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
          <>
            <WeatherAnimations weather={currentWeather} />
            <div className="space-y-6 relative z-10">
              {alerts && <WeatherAlerts alerts={alerts} />}
              <CurrentWeather data={currentWeather} />
              {hourlyForecast && <HourlyForecast data={hourlyForecast.list} />}
              <Forecast data={forecast} />
              
              <Tabs defaultValue="details" className="w-full max-w-4xl mx-auto">
                <TabsList className="grid w-full grid-cols-4">
                  <TabsTrigger value="details">Details</TabsTrigger>
                  <TabsTrigger value="map">Map</TabsTrigger>
                  <TabsTrigger value="compare">Compare</TabsTrigger>
                  <TabsTrigger value="ai">AI Assistant</TabsTrigger>
                </TabsList>
                <TabsContent value="details" className="space-y-6 mt-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <WindCompass weather={currentWeather} />
                    <SunTimeline weather={currentWeather} />
                  </div>
                  {airQuality && <AirQuality data={airQuality} />}
                  <DailyTips weather={currentWeather} />
                </TabsContent>
                <TabsContent value="map" className="mt-6">
                  <WeatherMap onLocationSelect={handleLocationSelect} />
                </TabsContent>
                <TabsContent value="compare" className="mt-6">
                  <WeatherComparison />
                </TabsContent>
                <TabsContent value="ai" className="mt-6">
                  <AIWeatherChatbot weather={currentWeather} forecast={forecast} />
                </TabsContent>
              </Tabs>
            </div>
          </>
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
