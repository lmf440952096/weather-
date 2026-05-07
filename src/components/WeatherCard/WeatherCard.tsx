import { Heart, MessageSquare, Navigation, Thermometer, Wind } from 'lucide-react';
import type { ReactNode } from 'react';
import type { CurrentWeather } from '../../types/weather';
import { formatTemperature, formatVisibility, formatWindSpeed, weatherIconUrl } from '../../utils/format';

interface WeatherCardProps {
  weather: CurrentWeather;
  isFavorite: boolean;
  onToggleFavorite: () => void;
}

export function WeatherCard({ weather, isFavorite, onToggleFavorite }: WeatherCardProps) {
  return (
    <section className="rounded-lg bg-[#22365d] p-5 text-white shadow-[0_18px_50px_rgba(0,0,0,0.22)]">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold">当前天气</h2>
          <p className="mt-1 text-sm text-blue-100">
            {new Intl.DateTimeFormat('zh-CN', {
              hour: '2-digit',
              minute: '2-digit',
            }).format(weather.updatedAt)}
          </p>
        </div>
        <div className="flex gap-2">
          <button
            className="flex h-10 items-center gap-2 rounded-lg bg-white/10 px-3 text-sm text-blue-100 transition hover:bg-white/15 focus:outline-none focus:ring-2 focus:ring-sky-300"
            type="button"
            aria-label="反馈天气情况"
          >
            <MessageSquare aria-hidden="true" className="h-4 w-4" />
            反馈
          </button>
          <button
            className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 text-blue-100 transition hover:bg-white/15 focus:outline-none focus:ring-2 focus:ring-sky-300"
            type="button"
            onClick={onToggleFavorite}
            aria-pressed={isFavorite}
            aria-label={isFavorite ? '取消收藏城市' : '收藏城市'}
            title={isFavorite ? '取消收藏' : '收藏'}
          >
            <Heart aria-hidden="true" className={`h-5 w-5 ${isFavorite ? 'fill-yellow-300 text-yellow-300' : ''}`} />
          </button>
        </div>
      </div>

      <div className="mt-7 flex items-center gap-4">
        <img className="h-24 w-24 drop-shadow-[0_12px_18px_rgba(147,197,253,0.25)]" src={weatherIconUrl(weather.condition.icon)} alt={weather.condition.description} />
        <div>
          <p className="text-7xl font-semibold leading-none">{formatTemperature(weather.temperature)}</p>
          <p className="mt-2 text-2xl font-bold">{weather.condition.description}</p>
        </div>
      </div>

      <dl className="mt-7 grid grid-cols-2 gap-x-5 gap-y-6">
        <Metric label="空气质量" value="42" accent />
        <Metric icon={<Wind aria-hidden="true" className="h-4 w-4" />} label="风速" value={formatWindSpeed(weather.windSpeed)} />
        <Metric label="湿度" value={`${weather.humidity}%`} />
        <Metric icon={<Thermometer aria-hidden="true" className="h-4 w-4" />} label="体感温度" value={formatTemperature(weather.feelsLike)} />
        <Metric label="能见度" value={formatVisibility(weather.visibility)} />
        <Metric label="气压" value={`${weather.pressure} hPa`} />
        <Metric icon={<Navigation aria-hidden="true" className="h-4 w-4" />} label="坐标" value={`${weather.coordinates.lat.toFixed(2)}, ${weather.coordinates.lon.toFixed(2)}`} />
        <Metric label="露点" value={formatTemperature(weather.temperature - (100 - weather.humidity) / 5)} />
      </dl>
    </section>
  );
}

function Metric({ label, value, icon, accent }: { label: string; value: string; icon?: ReactNode; accent?: boolean }) {
  return (
    <div className="min-w-0">
      <dt className="flex items-center gap-1.5 text-sm font-medium text-blue-100/80">
        {icon}
        {label}
      </dt>
      <dd className="mt-1 flex items-center gap-1.5 break-words text-lg font-bold text-white">
        {accent ? <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" /> : null}
        {value}
      </dd>
    </div>
  );
}
