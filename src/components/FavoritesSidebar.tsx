import { X, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useFavorites } from "@/hooks/useFavorites";
import { useWeather } from "@/hooks/useWeather";
import { useWeatherSettings } from "@/contexts/WeatherContext";
import { Star } from "lucide-react";

export const FavoritesSidebar = () => {
  const { favorites, removeFavorite } = useFavorites();
  const { fetchWeather } = useWeather();
  const { settings } = useWeatherSettings();

  const handleCityClick = (city: { name: string; country: string; lat?: number; lon?: number }) => {
    if (city.lat && city.lon) {
      // Use coordinates if available
      fetchWeather(city.name, settings.units);
    } else {
      fetchWeather(city.name, settings.units);
    }
  };

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline" size="sm">
          <Star className="h-4 w-4 mr-2" />
          Favorites ({favorites.length})
        </Button>
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Favorite Cities</SheetTitle>
        </SheetHeader>
        <ScrollArea className="h-[calc(100vh-100px)] mt-4">
          {favorites.length === 0 ? (
            <div className="text-center text-muted-foreground py-8">
              <Star className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>No favorite cities yet.</p>
              <p className="text-sm mt-2">Add cities using the star button on weather cards.</p>
            </div>
          ) : (
            <div className="space-y-2">
              {favorites.map((city, index) => (
                <div
                  key={`${city.name}-${city.country}-${index}`}
                  className="flex items-center justify-between p-3 border rounded-lg hover:bg-accent transition-colors"
                >
                  <button
                    onClick={() => handleCityClick(city)}
                    className="flex items-center gap-2 flex-1 text-left"
                  >
                    <MapPin className="h-4 w-4 text-muted-foreground" />
                    <div>
                      <div className="font-medium">{city.name}</div>
                      <div className="text-sm text-muted-foreground">{city.country}</div>
                    </div>
                  </button>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => removeFavorite(city.name, city.country)}
                    className="h-8 w-8"
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>
          )}
        </ScrollArea>
      </SheetContent>
    </Sheet>
  );
};


