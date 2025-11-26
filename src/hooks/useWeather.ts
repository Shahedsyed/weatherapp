import { useState } from "react";
import axios from "axios";
import { WeatherData, ForecastData } from "@/types/weather";
import { WEATHER_API_KEY, WEATHER_API_BASE_URL } from "@/config/api";
import { toast } from "@/hooks/use-toast";

export const useWeather = () => {
  const [currentWeather, setCurrentWeather] = useState<WeatherData | null>(null);
  const [forecast, setForecast] = useState<ForecastData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchWeather = async (city: string) => {
    if (!WEATHER_API_KEY || WEATHER_API_KEY === 'YOUR_API_KEY') {
      toast({
        title: "API Key Missing",
        description: "Please add your OpenWeatherMap API key in src/config/api.ts",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      // Fetch current weather
      const weatherResponse = await axios.get<WeatherData>(
        `${WEATHER_API_BASE_URL}/weather`,
        {
          params: {
            q: city,
            appid: WEATHER_API_KEY,
            units: 'metric',
          },
        }
      );

      // Fetch 5-day forecast
      const forecastResponse = await axios.get<ForecastData>(
        `${WEATHER_API_BASE_URL}/forecast`,
        {
          params: {
            q: city,
            appid: WEATHER_API_KEY,
            units: 'metric',
          },
        }
      );

      setCurrentWeather(weatherResponse.data);
      setForecast(forecastResponse.data);
      setError(null);
    } catch (err) {
      if (axios.isAxiosError(err)) {
        if (err.response?.status === 404) {
          setError("City not found. Please try another city.");
          toast({
            title: "City Not Found",
            description: "Please check the city name and try again.",
            variant: "destructive",
          });
        } else {
          setError("Failed to fetch weather data. Please try again.");
          toast({
            title: "Error",
            description: "Failed to fetch weather data. Please try again.",
            variant: "destructive",
          });
        }
      }
      setCurrentWeather(null);
      setForecast(null);
    } finally {
      setIsLoading(false);
    }
  };

  return {
    currentWeather,
    forecast,
    isLoading,
    error,
    fetchWeather,
  };
};
