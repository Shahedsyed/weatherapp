import { Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useFavorites } from "@/hooks/useFavorites";
import { WeatherData } from "@/types/weather";

interface FavoriteButtonProps {
  weather: WeatherData;
}

export const FavoriteButton = ({ weather }: FavoriteButtonProps) => {
  const { isFavorite, addFavorite, removeFavorite } = useFavorites();
  const favorite = isFavorite(weather.name, weather.sys.country);

  const handleToggle = () => {
    if (favorite) {
      removeFavorite(weather.name, weather.sys.country);
    } else {
      addFavorite({
        name: weather.name,
        country: weather.sys.country,
      });
    }
  };

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={handleToggle}
      className={favorite ? "text-yellow-500 hover:text-yellow-600" : ""}
    >
      <Star className={`h-5 w-5 ${favorite ? "fill-current" : ""}`} />
    </Button>
  );
};


