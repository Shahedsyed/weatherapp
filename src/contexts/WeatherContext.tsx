import { createContext, useContext, useState, useEffect, ReactNode } from "react";

interface WeatherSettings {
  units: "metric" | "imperial";
  visibleWidgets: string[];
  lastCity: string | null;
}

interface WeatherContextType {
  settings: WeatherSettings;
  updateUnits: (units: "metric" | "imperial") => void;
  toggleWidget: (widget: string) => void;
  saveLastCity: (city: string) => void;
}

const WeatherContext = createContext<WeatherContextType | undefined>(undefined);

const DEFAULT_SETTINGS: WeatherSettings = {
  units: "metric",
  visibleWidgets: ["humidity", "wind", "pressure", "feels-like", "uv-index", "visibility"],
  lastCity: null,
};

export const WeatherProvider = ({ children }: { children: ReactNode }) => {
  const [settings, setSettings] = useState<WeatherSettings>(() => {
    const saved = localStorage.getItem("weather-settings");
    return saved ? JSON.parse(saved) : DEFAULT_SETTINGS;
  });

  useEffect(() => {
    localStorage.setItem("weather-settings", JSON.stringify(settings));
  }, [settings]);

  const updateUnits = (units: "metric" | "imperial") => {
    setSettings(prev => ({ ...prev, units }));
  };

  const toggleWidget = (widget: string) => {
    setSettings(prev => ({
      ...prev,
      visibleWidgets: prev.visibleWidgets.includes(widget)
        ? prev.visibleWidgets.filter(w => w !== widget)
        : [...prev.visibleWidgets, widget],
    }));
  };

  const saveLastCity = (city: string) => {
    setSettings(prev => ({ ...prev, lastCity: city }));
  };

  return (
    <WeatherContext.Provider value={{ settings, updateUnits, toggleWidget, saveLastCity }}>
      {children}
    </WeatherContext.Provider>
  );
};

export const useWeatherSettings = () => {
  const context = useContext(WeatherContext);
  if (!context) throw new Error("useWeatherSettings must be used within WeatherProvider");
  return context;
};
