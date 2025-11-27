import { useState, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, MapPin, Loader2, Star } from "lucide-react";
import axios from "axios";
import { cn } from "@/lib/utils";
import { useFavorites } from "@/hooks/useFavorites";
import { toast } from "@/hooks/use-toast";
import { getCurrentPosition, isGeolocationAvailable } from "@/utils/geolocation";

interface City {
  id: number;
  name: string;
  country: string;
  latitude: number;
  longitude: number;
}

interface CityAutocompleteProps {
  onSearch: (city: string) => void;
  onLocationSelect: (lat: number, lon: number) => void;
  isLoading: boolean;
}

export const CityAutocomplete = ({ onSearch, onLocationSelect, isLoading }: CityAutocompleteProps) => {
  const [city, setCity] = useState("");
  const [suggestions, setSuggestions] = useState<City[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [isSearching, setIsSearching] = useState(false);
  const [isGettingLocation, setIsGettingLocation] = useState(false);
  const { isFavorite, addFavorite, removeFavorite } = useFavorites();

  useEffect(() => {
    const searchCities = async () => {
      if (city.length < 2) {
        setSuggestions([]);
        return;
      }

      setIsSearching(true);
      try {
        const response = await axios.get(
          `https://wft-geo-db.p.rapidapi.com/v1/geo/cities`,
          {
            params: {
              namePrefix: city,
              limit: 5,
              sort: "-population",
            },
            headers: {
              "X-RapidAPI-Key": "demo", // Users should replace with their key
              "X-RapidAPI-Host": "wft-geo-db.p.rapidapi.com",
            },
          }
        );
        setSuggestions(response.data.data || []);
      } catch (error) {
        // Fallback: just use the typed city name
        setSuggestions([]);
      } finally {
        setIsSearching(false);
      }
    };

    const debounce = setTimeout(searchCities, 300);
    return () => clearTimeout(debounce);
  }, [city]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (city.trim()) {
      onSearch(city.trim());
      setShowSuggestions(false);
      setCity(""); // Clear input after search
    }
  };

  const handleSuggestionClick = (suggestion: City) => {
    setCity(`${suggestion.name}, ${suggestion.country}`);
    onLocationSelect(suggestion.latitude, suggestion.longitude);
    setShowSuggestions(false);
  };

  const handleFavoriteClick = (e: React.MouseEvent, suggestion: City) => {
    e.stopPropagation();
    const favorite = isFavorite(suggestion.name, suggestion.country);
    if (favorite) {
      removeFavorite(suggestion.name, suggestion.country);
      toast({
        title: "Removed from favorites",
        description: `${suggestion.name}, ${suggestion.country} has been removed from your favorites.`,
      });
    } else {
      addFavorite({
        name: suggestion.name,
        country: suggestion.country,
        lat: suggestion.latitude,
        lon: suggestion.longitude,
      });
      toast({
        title: "Added to favorites",
        description: `${suggestion.name}, ${suggestion.country} has been added to your favorites.`,
      });
    }
  };

  const handleUseLocation = async () => {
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
      onLocationSelect(result.latitude, result.longitude);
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
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-2xl mx-auto mb-8 relative">
      <div className="flex gap-2">
        <div className="relative flex-1">
          <Input
            type="text"
            placeholder="Search for a city..."
            value={city}
            onChange={(e) => {
              setCity(e.target.value);
              setShowSuggestions(true);
            }}
            onFocus={() => setShowSuggestions(true)}
            disabled={isLoading}
            className="text-lg pr-10"
          />
          {isSearching && (
            <Loader2 className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 animate-spin text-muted-foreground" />
          )}
          {showSuggestions && suggestions.length > 0 && (
            <div className="absolute top-full mt-2 w-full bg-card border rounded-lg shadow-lg z-50 max-h-60 overflow-y-auto">
              {suggestions.map((suggestion) => {
                const favorite = isFavorite(suggestion.name, suggestion.country);
                return (
                  <div
                    key={suggestion.id}
                    className="flex items-center justify-between px-4 py-3 hover:bg-accent transition-colors"
                  >
                    <button
                      type="button"
                      onClick={() => handleSuggestionClick(suggestion)}
                      className="flex items-center gap-2 flex-1 text-left"
                    >
                      <MapPin className="h-4 w-4 text-muted-foreground" />
                      <span>
                        {suggestion.name}, {suggestion.country}
                      </span>
                    </button>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className={cn("h-8 w-8", favorite ? "text-yellow-500 hover:text-yellow-600" : "")}
                      onClick={(e) => handleFavoriteClick(e, suggestion)}
                    >
                      <Star className={cn("h-4 w-4", favorite ? "fill-current" : "")} />
                    </Button>
                  </div>
                );
              })}
            </div>
          )}
        </div>
        <Button 
          type="button" 
          onClick={handleUseLocation} 
          variant="outline" 
          disabled={isLoading || isGettingLocation}
          title="Use current location"
        >
          {isGettingLocation ? (
            <Loader2 className="h-5 w-5 animate-spin" />
          ) : (
            <MapPin className="h-5 w-5" />
          )}
        </Button>
        <Button type="submit" disabled={isLoading || !city.trim()}>
          <Search className="h-5 w-5" />
        </Button>
      </div>
    </form>
  );
};
