import { useContext } from 'react';
import { WeatherContext } from '../context/weather-context';

export function useWeatherContext() {
  const context = useContext(WeatherContext);

  if (!context) {
    throw new Error('useWeatherContext must be used inside WeatherProvider.');
  }

  return context;
}
