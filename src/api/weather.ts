import type {
  Coordinates,
  CurrentWeather,
  ForecastDay,
  OpenWeatherCurrentResponse,
  OpenWeatherForecastResponse,
  WeatherBundle,
} from '../types/weather';

const API_BASE_URL = 'https://api.openweathermap.org/data/2.5';
const CACHE_TTL = 10 * 60 * 1000;
const apiKey = import.meta.env.VITE_OPENWEATHER_API_KEY as string | undefined;

class WeatherApiError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'WeatherApiError';
  }
}

async function request<T>(path: string, params: Record<string, string | number>): Promise<T> {
  if (!apiKey || apiKey === 'your_openweathermap_api_key') {
    throw new WeatherApiError('请先在 .env 中配置 VITE_OPENWEATHER_API_KEY。');
  }

  const url = new URL(`${API_BASE_URL}${path}`);
  url.searchParams.set('appid', apiKey);
  url.searchParams.set('units', 'metric');
  url.searchParams.set('lang', 'zh_cn');

  Object.entries(params).forEach(([key, value]) => {
    url.searchParams.set(key, String(value));
  });

  const response = await fetch(url);

  if (!response.ok) {
    if (response.status === 404) {
      throw new WeatherApiError('没有找到这个城市，请检查名称后重试。');
    }

    if (response.status === 401) {
      throw new WeatherApiError('OpenWeatherMap API Key 无效，请检查配置。');
    }

    throw new WeatherApiError('天气服务暂时不可用，请稍后再试。');
  }

  return response.json() as Promise<T>;
}

function mapCurrent(data: OpenWeatherCurrentResponse): CurrentWeather {
  return {
    city: data.name,
    country: data.sys.country,
    temperature: data.main.temp,
    feelsLike: data.main.feels_like,
    humidity: data.main.humidity,
    windSpeed: data.wind.speed,
    pressure: data.main.pressure,
    visibility: data.visibility ?? 0,
    condition: data.weather[0],
    coordinates: data.coord,
    updatedAt: data.dt * 1000,
  };
}

function mapForecast(data: OpenWeatherForecastResponse): ForecastDay[] {
  const grouped = data.list.reduce<Record<string, OpenWeatherForecastResponse['list']>>((acc, item) => {
    const day = item.dt_txt.slice(0, 10);
    acc[day] = [...(acc[day] ?? []), item];
    return acc;
  }, {});

  return Object.entries(grouped)
    .slice(0, 5)
    .map(([date, items]) => {
      const midday = items.find((item) => item.dt_txt.includes('12:00:00')) ?? items[Math.floor(items.length / 2)];

      return {
        date,
        minTemp: Math.min(...items.map((item) => item.main.temp_min)),
        maxTemp: Math.max(...items.map((item) => item.main.temp_max)),
        humidity: Math.round(items.reduce((sum, item) => sum + item.main.humidity, 0) / items.length),
        windSpeed: items.reduce((sum, item) => sum + item.wind.speed, 0) / items.length,
        condition: midday.weather[0],
      };
    });
}

function readCache(key: string): WeatherBundle | null {
  const raw = localStorage.getItem(key);
  if (!raw) {
    return null;
  }

  try {
    const cached = JSON.parse(raw) as { savedAt: number; value: WeatherBundle };
    if (Date.now() - cached.savedAt > CACHE_TTL) {
      localStorage.removeItem(key);
      return null;
    }

    return cached.value;
  } catch {
    localStorage.removeItem(key);
    return null;
  }
}

function writeCache(key: string, value: WeatherBundle): void {
  localStorage.setItem(key, JSON.stringify({ savedAt: Date.now(), value }));
}

async function buildBundle(currentParams: Record<string, string | number>, forecastParams: Record<string, string | number>): Promise<WeatherBundle> {
  const [current, forecast] = await Promise.all([
    request<OpenWeatherCurrentResponse>('/weather', currentParams),
    request<OpenWeatherForecastResponse>('/forecast', forecastParams),
  ]);

  return {
    current: mapCurrent(current),
    forecast: mapForecast(forecast),
  };
}

export async function getWeatherByCity(city: string): Promise<WeatherBundle> {
  const normalizedCity = city.trim();
  const cacheKey = `weather:city:${normalizedCity.toLowerCase()}`;
  const cached = readCache(cacheKey);

  if (cached) {
    return cached;
  }

  const value = await buildBundle({ q: normalizedCity }, { q: normalizedCity });
  writeCache(cacheKey, value);
  return value;
}

export async function getWeatherByCoordinates({ lat, lon }: Coordinates): Promise<WeatherBundle> {
  const cacheKey = `weather:geo:${lat.toFixed(2)},${lon.toFixed(2)}`;
  const cached = readCache(cacheKey);

  if (cached) {
    return cached;
  }

  const value = await buildBundle({ lat, lon }, { lat, lon });
  writeCache(cacheKey, value);
  return value;
}
