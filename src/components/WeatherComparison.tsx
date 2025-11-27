import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { GitCompare, Search } from "lucide-react";
import { useWeather } from "@/hooks/useWeather";
import { useWeatherSettings } from "@/contexts/WeatherContext";
import { Loader2 } from "lucide-react";

export const WeatherComparison = () => {
  const [city1, setCity1] = useState("");
  const [city2, setCity2] = useState("");
  const [weather1, setWeather1] = useState<any>(null);
  const [weather2, setWeather2] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const { fetchWeather } = useWeather();
  const { settings } = useWeatherSettings();

  const handleCompare = async () => {
    if (!city1 || !city2) return;
    setLoading(true);
    try {
      const { WEATHER_API_KEY, WEATHER_API_BASE_URL } = await import("@/config/api");
      // Fetch weather for both cities
      const response1 = await fetch(`${WEATHER_API_BASE_URL}/weather?q=${city1}&appid=${WEATHER_API_KEY}&units=${settings.units}`);
      const response2 = await fetch(`${WEATHER_API_BASE_URL}/weather?q=${city2}&appid=${WEATHER_API_KEY}&units=${settings.units}`);
      
      if (response1.ok && response2.ok) {
        const data1 = await response1.json();
        const data2 = await response2.json();
        setWeather1(data1);
        setWeather2(data2);
      }
    } catch (error) {
      console.error("Error comparing weather:", error);
    } finally {
      setLoading(false);
    }
  };

  const chartData = weather1 && weather2 ? [
    {
      name: "Temperature",
      [city1]: Math.round(weather1.main.temp),
      [city2]: Math.round(weather2.main.temp),
    },
    {
      name: "Feels Like",
      [city1]: Math.round(weather1.main.feels_like),
      [city2]: Math.round(weather2.main.feels_like),
    },
    {
      name: "Humidity",
      [city1]: weather1.main.humidity,
      [city2]: weather2.main.humidity,
    },
    {
      name: "Wind Speed",
      [city1]: weather1.wind.speed,
      [city2]: weather2.wind.speed,
    },
  ] : [];

  return (
    <Card className="w-full max-w-4xl mx-auto mb-6">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <GitCompare className="h-5 w-5" />
          Compare Weather
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="flex gap-2">
            <Input
              placeholder="City 1 (e.g., London)"
              value={city1}
              onChange={(e) => setCity1(e.target.value)}
            />
            <Input
              placeholder="City 2 (e.g., New York)"
              value={city2}
              onChange={(e) => setCity2(e.target.value)}
            />
            <Button onClick={handleCompare} disabled={loading || !city1 || !city2}>
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Search className="h-4 w-4" />}
            </Button>
          </div>

          {weather1 && weather2 && (
            <div className="mt-6">
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey={city1} fill="#8884d8" />
                  <Bar dataKey={city2} fill="#82ca9d" />
                </BarChart>
              </ResponsiveContainer>

              <div className="grid grid-cols-2 gap-4 mt-4">
                <div className="p-4 border rounded-lg">
                  <div className="font-semibold">{weather1.name}</div>
                  <div className="text-2xl font-bold mt-2">{Math.round(weather1.main.temp)}°</div>
                  <div className="text-sm text-muted-foreground">{weather1.weather[0].description}</div>
                </div>
                <div className="p-4 border rounded-lg">
                  <div className="font-semibold">{weather2.name}</div>
                  <div className="text-2xl font-bold mt-2">{Math.round(weather2.main.temp)}°</div>
                  <div className="text-sm text-muted-foreground">{weather2.weather[0].description}</div>
                </div>
              </div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

