import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Lightbulb, Umbrella, Thermometer, Wind, Droplets, Sun } from "lucide-react";
import { WeatherData } from "@/types/weather";

interface DailyTipsProps {
  weather: WeatherData;
}

const getWeatherTips = (weather: WeatherData): { icon: any; tip: string }[] => {
  const tips: { icon: any; tip: string }[] = [];
  const main = weather.weather[0].main.toLowerCase();
  const temp = weather.main.temp;
  const humidity = weather.main.humidity;
  const windSpeed = weather.wind.speed;

  // Temperature-based tips
  if (temp > 30) {
    tips.push({ icon: Thermometer, tip: "It's hot! Stay hydrated and avoid prolonged sun exposure." });
  } else if (temp < 10) {
    tips.push({ icon: Thermometer, tip: "It's cold! Wear warm clothes and layer up." });
  }

  // Weather condition tips
  if (main.includes("rain") || main.includes("drizzle")) {
    tips.push({ icon: Umbrella, tip: "Don't forget an umbrella! Rain is expected." });
  }
  if (main.includes("snow")) {
    tips.push({ icon: Wind, tip: "Snow expected! Drive carefully and dress warmly." });
  }
  if (main.includes("thunderstorm")) {
    tips.push({ icon: Wind, tip: "Thunderstorm warning! Stay indoors and avoid open areas." });
  }
  if (main.includes("clear") || main.includes("sun")) {
    tips.push({ icon: Sun, tip: "Perfect weather! Great day for outdoor activities." });
  }

  // Humidity tips
  if (humidity > 80) {
    tips.push({ icon: Droplets, tip: "High humidity! It may feel warmer than it actually is." });
  }

  // Wind tips
  if (windSpeed > 10) {
    tips.push({ icon: Wind, tip: "Strong winds expected! Secure loose objects outdoors." });
  }

  // Default tip if none match
  if (tips.length === 0) {
    tips.push({ icon: Lightbulb, tip: "Enjoy your day! Check the weather regularly for updates." });
  }

  return tips;
};

export const DailyTips = ({ weather }: DailyTipsProps) => {
  const tips = getWeatherTips(weather);

  return (
    <Card className="w-full max-w-2xl mx-auto mb-6">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Lightbulb className="h-5 w-5" />
          Daily Tips
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {tips.map((tip, index) => {
            const Icon = tip.icon;
            return (
              <div key={index} className="flex items-start gap-3 p-3 bg-accent rounded-lg">
                <Icon className="h-5 w-5 mt-0.5 text-primary" />
                <p className="text-sm">{tip.tip}</p>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
};


