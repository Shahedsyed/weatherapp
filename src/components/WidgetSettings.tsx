import { Settings } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Checkbox } from "@/components/ui/checkbox";
import { useWeatherSettings } from "@/contexts/WeatherContext";

const AVAILABLE_WIDGETS = [
  { id: "humidity", label: "Humidity" },
  { id: "wind", label: "Wind Speed" },
  { id: "pressure", label: "Pressure" },
  { id: "feels-like", label: "Feels Like" },
  { id: "uv-index", label: "UV Index" },
  { id: "visibility", label: "Visibility" },
];

export const WidgetSettings = () => {
  const { settings, toggleWidget } = useWeatherSettings();

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline" size="icon" className="rounded-full">
          <Settings className="h-5 w-5" />
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Customize Widgets</DialogTitle>
          <DialogDescription>
            Choose which weather information to display
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-4">
          {AVAILABLE_WIDGETS.map((widget) => (
            <div key={widget.id} className="flex items-center space-x-2">
              <Checkbox
                id={widget.id}
                checked={settings.visibleWidgets.includes(widget.id)}
                onCheckedChange={() => toggleWidget(widget.id)}
              />
              <label
                htmlFor={widget.id}
                className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
              >
                {widget.label}
              </label>
            </div>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
};
