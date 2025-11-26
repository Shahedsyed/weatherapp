import { useState, useEffect } from "react";

interface CachedWeather {
  data: any;
  timestamp: number;
  city: string;
}

const CACHE_KEY = "weather-cache";
const CACHE_DURATION = 10 * 60 * 1000; // 10 minutes

export const useWeatherCache = () => {
  const getCache = (city: string): any | null => {
    const cached = localStorage.getItem(`${CACHE_KEY}-${city}`);
    if (!cached) return null;

    const parsedCache: CachedWeather = JSON.parse(cached);
    const isExpired = Date.now() - parsedCache.timestamp > CACHE_DURATION;

    if (isExpired) {
      localStorage.removeItem(`${CACHE_KEY}-${city}`);
      return null;
    }

    return parsedCache.data;
  };

  const setCache = (city: string, data: any) => {
    const cache: CachedWeather = {
      data,
      timestamp: Date.now(),
      city,
    };
    localStorage.setItem(`${CACHE_KEY}-${city}`, JSON.stringify(cache));
  };

  const clearCache = () => {
    Object.keys(localStorage).forEach(key => {
      if (key.startsWith(CACHE_KEY)) {
        localStorage.removeItem(key);
      }
    });
  };

  return { getCache, setCache, clearCache };
};
