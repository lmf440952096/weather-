export interface Coordinates {
  lat: number;
  lon: number;
}

export interface WeatherCondition {
  id: number;
  main: string;
  description: string;
  icon: string;
}

export interface CurrentWeather {
  city: string;
  country: string;
  temperature: number;
  feelsLike: number;
  humidity: number;
  windSpeed: number;
  pressure: number;
  visibility: number;
  condition: WeatherCondition;
  coordinates: Coordinates;
  updatedAt: number;
}

export interface ForecastDay {
  date: string;
  minTemp: number;
  maxTemp: number;
  humidity: number;
  windSpeed: number;
  condition: WeatherCondition;
}

export interface WeatherBundle {
  current: CurrentWeather;
  forecast: ForecastDay[];
}

export interface OpenWeatherCurrentResponse {
  name: string;
  dt: number;
  visibility?: number;
  coord: Coordinates;
  sys: {
    country: string;
  };
  main: {
    temp: number;
    feels_like: number;
    humidity: number;
    pressure: number;
  };
  wind: {
    speed: number;
  };
  weather: WeatherCondition[];
}

export interface OpenWeatherForecastResponse {
  list: Array<{
    dt: number;
    dt_txt: string;
    main: {
      temp_min: number;
      temp_max: number;
      humidity: number;
    };
    wind: {
      speed: number;
    };
    weather: WeatherCondition[];
  }>;
}
