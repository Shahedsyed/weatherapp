import { Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useFavorites } from "@/hooks/useFavorites";
import { WeatherData } from "@/types/weather";
import { toast } from "@/hooks/use-toast";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface FavoriteButtonProps {
  weather: WeatherData;
}

export const FavoriteButton = ({ weather }: FavoriteButtonProps) => {
  const { isFavorite, addFavorite, removeFavorite } = useFavorites();
  const favorite = isFavorite(weather.name, weather.sys.country);

  const handleToggle = () => {
    if (favorite) {
      removeFavorite(weather.name, weather.sys.country);
      toast({
        title: "Removed from favorites",
        description: `${weather.name}, ${weather.sys.country} has been removed from your favorites.`,
      });
    } else {
      addFavorite({
        name: weather.name,
        country: weather.sys.country,
        lat: weather.coord?.lat,
        lon: weather.coord?.lon,
      });
      toast({
        title: "Added to favorites",
        description: `${weather.name}, ${weather.sys.country} has been added to your favorites.`,
      });
    }
  };

  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            variant="ghost"
            size="icon"
            onClick={handleToggle}
            className={favorite ? "text-yellow-500 hover:text-yellow-600" : ""}
            aria-label={favorite ? "Remove from favorites" : "Add to favorites"}
          >
            <Star className={`h-5 w-5 ${favorite ? "fill-current" : ""}`} />
          </Button>
        </TooltipTrigger>
        <TooltipContent>
          <p>{favorite ? "Remove from favorites" : "Add to favorites"}</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
};


