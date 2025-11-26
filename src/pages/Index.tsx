import { useEffect } from "react";
import { SearchBar } from "@/components/SearchBar";
import { CurrentWeather } from "@/components/CurrentWeather";
import { Forecast } from "@/components/Forecast";
import { useWeather } from "@/hooks/useWeather";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Loader2, AlertCircle } from "lucide-react";

const Index = () => {
  const { currentWeather, forecast, isLoading, error, fetchWeather } = useWeather();

  // Load default city on mount
  useEffect(() => {
    fetchWeather("London");
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-secondary/20 to-background py-8 px-4">
      <div className="container mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-5xl font-bold mb-2 bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
            Weather Dashboard
          </h1>
          <p className="text-muted-foreground">
            Get real-time weather information for any city
          </p>
        </header>

        <SearchBar onSearch={fetchWeather} isLoading={isLoading} />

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
