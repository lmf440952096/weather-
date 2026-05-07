import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { WeatherContext, type WeatherContextValue } from './weather-context';

const FAVORITES_KEY = 'weather:favorites';

function normalizeCity(city: string): string {
  return city.trim();
}

export function WeatherProvider({ children }: { children: ReactNode }) {
  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      return JSON.parse(localStorage.getItem(FAVORITES_KEY) ?? '[]') as string[];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
  }, [favorites]);

  const value = useMemo<WeatherContextValue>(
    () => ({
      favorites,
      addFavorite: (city) => {
        const normalized = normalizeCity(city);
        if (!normalized) {
          return;
        }

        setFavorites((current) => (current.some((item) => item.toLowerCase() === normalized.toLowerCase()) ? current : [normalized, ...current].slice(0, 8)));
      },
      removeFavorite: (city) => {
        setFavorites((current) => current.filter((item) => item.toLowerCase() !== city.toLowerCase()));
      },
      isFavorite: (city) => favorites.some((item) => item.toLowerCase() === city.toLowerCase()),
    }),
    [favorites],
  );

  return <WeatherContext.Provider value={value}>{children}</WeatherContext.Provider>;
}
