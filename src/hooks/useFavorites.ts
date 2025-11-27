import { useState, useEffect } from "react";

export interface FavoriteCity {
  name: string;
  country: string;
  lat?: number;
  lon?: number;
}

const STORAGE_KEY = "weather-favorites";

export const useFavorites = () => {
  const [favorites, setFavorites] = useState<FavoriteCity[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
  }, [favorites]);

  const addFavorite = (city: FavoriteCity) => {
    setFavorites(prev => {
      const exists = prev.some(f => f.name === city.name && f.country === city.country);
      if (exists) return prev;
      return [...prev, city];
    });
  };

  const removeFavorite = (cityName: string, country: string) => {
    setFavorites(prev => prev.filter(f => !(f.name === cityName && f.country === country)));
  };

  const isFavorite = (cityName: string, country: string) => {
    return favorites.some(f => f.name === cityName && f.country === country);
  };

  return {
    favorites,
    addFavorite,
    removeFavorite,
    isFavorite,
  };
};


