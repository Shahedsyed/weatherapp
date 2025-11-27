import { createContext, useContext, useState, useEffect, ReactNode } from "react";

export interface FavoriteCity {
  name: string;
  country: string;
  lat?: number;
  lon?: number;
}

interface FavoritesContextType {
  favorites: FavoriteCity[];
  addFavorite: (city: FavoriteCity) => void;
  removeFavorite: (cityName: string, country: string) => void;
  isFavorite: (cityName: string, country: string) => boolean;
}

const FavoritesContext = createContext<FavoritesContextType | undefined>(undefined);

const STORAGE_KEY = "weather-favorites";

export const FavoritesProvider = ({ children }: { children: ReactNode }) => {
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

  return (
    <FavoritesContext.Provider value={{ favorites, addFavorite, removeFavorite, isFavorite }}>
      {children}
    </FavoritesContext.Provider>
  );
};

export const useFavorites = () => {
  const context = useContext(FavoritesContext);
  if (!context) throw new Error("useFavorites must be used within FavoritesProvider");
  return context;
};

