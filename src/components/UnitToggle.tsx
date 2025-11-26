import { useWeatherSettings } from "@/contexts/WeatherContext";
import { Button } from "@/components/ui/button";

export const UnitToggle = () => {
  const { settings, updateUnits } = useWeatherSettings();

  return (
    <div className="flex gap-1 bg-secondary rounded-lg p-1">
      <Button
        variant={settings.units === "metric" ? "default" : "ghost"}
        size="sm"
        onClick={() => updateUnits("metric")}
        className="rounded-md"
      >
        °C
      </Button>
      <Button
        variant={settings.units === "imperial" ? "default" : "ghost"}
        size="sm"
        onClick={() => updateUnits("imperial")}
        className="rounded-md"
      >
        °F
      </Button>
    </div>
  );
};
