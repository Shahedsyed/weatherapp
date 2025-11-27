import { useState } from "react";
import axios from "axios";
import { WeatherData, ForecastData, HourlyForecastData, WeatherAlert, AirQualityData } from "@/types/weather";
import { WEATHER_API_KEY, WEATHER_API_BASE_URL } from "@/config/api";
import { toast } from "@/hooks/use-toast";
import { useWeatherCache } from "./useWeatherCache";

export const useWeather = () => {
  const [currentWeather, setCurrentWeather] = useState<WeatherData | null>(null);
  const [forecast, setForecast] = useState<ForecastData | null>(null);
  const [hourlyForecast, setHourlyForecast] = useState<HourlyForecastData | null>(null);
  const [alerts, setAlerts] = useState<WeatherAlert[] | null>(null);
  const [airQuality, setAirQuality] = useState<AirQualityData | null>(null);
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
      const [weatherResponse, forecastResponse, hourlyResponse, aqiResponse] = await Promise.allSettled([
        axios.get<WeatherData>(`${WEATHER_API_BASE_URL}/weather`, {
          params: { lat, lon, appid: WEATHER_API_KEY, units },
        }),
        axios.get<ForecastData>(`${WEATHER_API_BASE_URL}/forecast`, {
          params: { lat, lon, appid: WEATHER_API_KEY, units },
        }),
        axios.get(`${WEATHER_API_BASE_URL}/forecast`, {
          params: { lat, lon, appid: WEATHER_API_KEY, units, cnt: 24 },
        }),
        axios.get<AirQualityData>(`http://api.openweathermap.org/data/2.5/air_pollution`, {
          params: { lat, lon, appid: WEATHER_API_KEY },
        }),
      ]);

      if (weatherResponse.status === "fulfilled") {
        setCurrentWeather(weatherResponse.value.data);
        setAlerts((weatherResponse.value.data as any).alerts || null);
      }
      if (forecastResponse.status === "fulfilled") {
        setForecast(forecastResponse.value.data);
      }
      if (hourlyResponse.status === "fulfilled") {
        setHourlyForecast(hourlyResponse.value.data);
      }
      if (aqiResponse.status === "fulfilled") {
        setAirQuality(aqiResponse.value.data);
      }
      setError(null);

      if (weatherResponse.status === "fulfilled" && forecastResponse.status === "fulfilled" && hourlyResponse.status === "fulfilled") {
        const cacheKey = `${lat},${lon}`;
        setCache(cacheKey, {
          current: weatherResponse.value.data,
          forecast: forecastResponse.value.data,
          hourly: hourlyResponse.value.data,
        });
      }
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
    if (!WEATHER_API_KEY || WEATHER_API_KEY === 'YOUR_API_KEY') {
      toast({
        title: "API Key Missing",
        description: "Please add your OpenWeatherMap API key in src/config/api.ts",
        variant: "destructive",
      });
      setError("API Key Missing - Please add your OpenWeatherMap API key");
      return;
    }

    const cachedData = getCache(city);
    if (cachedData) {
      setCurrentWeather(cachedData.current);
      setForecast(cachedData.forecast);
      setHourlyForecast(cachedData.hourly);
      setError(null);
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

      const weatherData = weatherResponse.data;
      setCurrentWeather(weatherData);
      setAlerts((weatherData as any).alerts || null);
      setForecast(forecastResponse.data);
      setHourlyForecast(hourlyResponse.data);
      setError(null);

      // Fetch AQI if coordinates are available
      if (weatherData.coord) {
        try {
          const aqiResponse = await axios.get<AirQualityData>(`http://api.openweathermap.org/data/2.5/air_pollution`, {
            params: { lat: weatherData.coord.lat, lon: weatherData.coord.lon, appid: WEATHER_API_KEY },
          });
          setAirQuality(aqiResponse.data);
        } catch {
          // AQI fetch failed, but continue
        }
      }

      setCache(city, {
        current: weatherResponse.data,
        forecast: forecastResponse.data,
        hourly: hourlyResponse.data,
      });
    } catch (err) {
      if (axios.isAxiosError(err)) {
        const status = err.response?.status;
        const errorMessage = err.response?.data?.message || err.message;
        
        if (status === 401) {
          setError("Invalid API Key. Please check your OpenWeatherMap API key.");
          toast({
            title: "Invalid API Key",
            description: "Your API key is invalid or not activated yet. Please check your API key in src/config/api.ts",
            variant: "destructive",
          });
        } else if (status === 404) {
          setError("City not found. Please try another city.");
          toast({
            title: "City Not Found",
            description: "Please check the city name and try again.",
            variant: "destructive",
          });
        } else if (status === 429) {
          setError("Too many requests. Please wait a moment and try again.");
          toast({
            title: "Rate Limit Exceeded",
            description: "You've made too many requests. Please wait a moment.",
            variant: "destructive",
          });
        } else if (status === 400) {
          setError("Invalid request. Please check the city name.");
          toast({
            title: "Invalid Request",
            description: errorMessage || "Please check the city name and try again.",
            variant: "destructive",
          });
        } else {
          setError(`Failed to fetch weather data: ${errorMessage || "Please try again."}`);
          toast({
            title: "Error",
            description: errorMessage || "Failed to fetch weather data. Please check your API key and try again.",
            variant: "destructive",
          });
        }
      } else {
        setError("Network error. Please check your internet connection.");
        toast({
          title: "Network Error",
          description: "Please check your internet connection and try again.",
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

  return {
    currentWeather,
    forecast,
    hourlyForecast,
    alerts,
    airQuality,
    isLoading,
    error,
    fetchWeather,
    fetchWeatherByCoords,
  };
};
