import { useState } from "react";
import axios from "axios";
import { WeatherData, ForecastData, HourlyForecastData } from "@/types/weather";
import { WEATHER_API_KEY, WEATHER_API_BASE_URL } from "@/config/api";
import { toast } from "@/hooks/use-toast";
import { useWeatherCache } from "./useWeatherCache";

export const useWeather = () => {
  const [currentWeather, setCurrentWeather] = useState<WeatherData | null>(null);
  const [forecast, setForecast] = useState<ForecastData | null>(null);
  const [hourlyForecast, setHourlyForecast] = useState<HourlyForecastData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { getCache, setCache } = useWeatherCache();

  const fetchWeatherByCoords = async (lat: number, lon: number, units: string = "metric") => {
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
      const [weatherResponse, forecastResponse, hourlyResponse] = await Promise.all([
        axios.get<WeatherData>(`${WEATHER_API_BASE_URL}/weather`, {
          params: { lat, lon, appid: WEATHER_API_KEY, units },
        }),
        axios.get<ForecastData>(`${WEATHER_API_BASE_URL}/forecast`, {
          params: { lat, lon, appid: WEATHER_API_KEY, units },
        }),
        axios.get(`${WEATHER_API_BASE_URL}/forecast`, {
          params: { lat, lon, appid: WEATHER_API_KEY, units, cnt: 24 },
        }),
      ]);

      setCurrentWeather(weatherResponse.data);
      setForecast(forecastResponse.data);
      setHourlyForecast(hourlyResponse.data);
      setError(null);

      const cacheKey = `${lat},${lon}`;
      setCache(cacheKey, {
        current: weatherResponse.data,
        forecast: forecastResponse.data,
        hourly: hourlyResponse.data,
      });
    } catch (err) {
      if (axios.isAxiosError(err)) {
        setError("Failed to fetch weather data. Please try again.");
        toast({
          title: "Error",
          description: "Failed to fetch weather data. Please try again.",
          variant: "destructive",
        });
      }
      setCurrentWeather(null);
      setForecast(null);
      setHourlyForecast(null);
    } finally {
      setIsLoading(false);
    }
  };

  const fetchWeather = async (city: string, units: string = "metric") => {
    const cachedData = getCache(city);
    if (cachedData) {
      setCurrentWeather(cachedData.current);
      setForecast(cachedData.forecast);
      setHourlyForecast(cachedData.hourly);
      return;
    }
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
      const [weatherResponse, forecastResponse, hourlyResponse] = await Promise.all([
        axios.get<WeatherData>(`${WEATHER_API_BASE_URL}/weather`, {
          params: { q: city, appid: WEATHER_API_KEY, units },
        }),
        axios.get<ForecastData>(`${WEATHER_API_BASE_URL}/forecast`, {
          params: { q: city, appid: WEATHER_API_KEY, units },
        }),
        axios.get(`${WEATHER_API_BASE_URL}/forecast`, {
          params: { q: city, appid: WEATHER_API_KEY, units, cnt: 24 },
        }),
      ]);

      setCurrentWeather(weatherResponse.data);
      setForecast(forecastResponse.data);
      setHourlyForecast(hourlyResponse.data);
      setError(null);

      setCache(city, {
        current: weatherResponse.data,
        forecast: forecastResponse.data,
        hourly: hourlyResponse.data,
      });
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
      setHourlyForecast(null);
    } finally {
      setIsLoading(false);
    }
  };

  return {
    currentWeather,
    forecast,
    hourlyForecast,
    isLoading,
    error,
    fetchWeather,
    fetchWeatherByCoords,
  };
};
