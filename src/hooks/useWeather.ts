import { useCallback, useState } from 'react';
import { getWeatherByCity, getWeatherByCoordinates } from '../api/weather';
import type { Coordinates, WeatherBundle } from '../types/weather';

export function useWeather() {
  const [weather, setWeather] = useState<WeatherBundle | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const run = useCallback(async (loader: () => Promise<WeatherBundle>) => {
    setIsLoading(true);
    setError(null);

    try {
      const data = await loader();
      setWeather(data);
      return data;
    } catch (err) {
      const message = err instanceof Error ? err.message : '请求失败，请稍后重试。';
      setError(message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const searchByCity = useCallback(
    (city: string) => {
      return run(() => getWeatherByCity(city));
    },
    [run],
  );

  const searchByCoordinates = useCallback(
    (coordinates: Coordinates) => {
      return run(() => getWeatherByCoordinates(coordinates));
    },
    [run],
  );

  return {
    weather,
    isLoading,
    error,
    searchByCity,
    searchByCoordinates,
  };
}
