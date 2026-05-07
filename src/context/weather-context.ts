import { createContext } from 'react';

export interface WeatherContextValue {
  favorites: string[];
  addFavorite: (city: string) => void;
  removeFavorite: (city: string) => void;
  isFavorite: (city: string) => boolean;
}

export const WeatherContext = createContext<WeatherContextValue | null>(null);
