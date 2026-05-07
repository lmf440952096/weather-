import { BarChart3, CloudRain, Droplets, Eye, Gauge, Sun, Thermometer, Wind } from 'lucide-react';
import { useMemo, useState } from 'react';
import type { ForecastDay } from '../../types/weather';
import { formatDateLabel, formatTemperature, formatWindSpeed, weatherIconUrl } from '../../utils/format';

interface ForecastListProps {
  forecast: ForecastDay[];
}

type ForecastMetric = 'overview' | 'rain' | 'wind' | 'humidity' | 'clouds' | 'pressure' | 'visibility' | 'feels';

const tabs: Array<{ id: ForecastMetric; label: string; icon: typeof BarChart3 }> = [
  { id: 'overview', label: '概览', icon: BarChart3 },
  { id: 'rain', label: '降水', icon: CloudRain },
  { id: 'wind', label: '风速', icon: Wind },
  { id: 'humidity', label: '湿度', icon: Droplets },
  { id: 'clouds', label: '云量', icon: Sun },
  { id: 'pressure', label: '气压', icon: Gauge },
  { id: 'visibility', label: '可见度', icon: Eye },
  { id: 'feels', label: '体感温度', icon: Thermometer },
];

export function ForecastList({ forecast }: ForecastListProps) {
  const [activeMetric, setActiveMetric] = useState<ForecastMetric>('overview');
  const activeTab = tabs.find((tab) => tab.id === activeMetric) ?? tabs[0];

  const summary = useMemo(() => {
    if (activeMetric === 'overview') {
      return '显示每日最高温、最低温和天气状态。';
    }

    if (activeMetric === 'rain') {
      return '当前接口未返回降水概率，按湿度估算降水关注度。';
    }

    return `已切换到${activeTab.label}指标。`;
  }, [activeMetric, activeTab.label]);

  return (
    <section className="space-y-4">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h2 className="text-2xl font-bold">每小时预报</h2>
          <p className="mt-1 text-sm text-blue-100">{summary}</p>
        </div>
        <div className="flex gap-2 overflow-x-auto pb-1" role="tablist" aria-label="预报指标">
          {tabs.map(({ id, label, icon: Icon }) => {
            const isActive = id === activeMetric;

            return (
              <button
                className={`flex h-12 shrink-0 items-center gap-2 rounded-full px-4 text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-sky-300 ${
                  isActive ? 'bg-yellow-400 text-slate-950 shadow-[0_10px_24px_rgba(250,204,21,0.22)]' : 'bg-white/8 text-blue-100 hover:bg-white/12'
                }`}
                type="button"
                key={id}
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveMetric(id)}
              >
                <Icon aria-hidden="true" className="h-4 w-4" />
                {label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid auto-cols-[176px] grid-flow-col gap-3 overflow-x-auto pb-2">
        {forecast.map((day) => (
          <article className="min-h-44 rounded-lg bg-[#22365d] p-4 shadow-[0_14px_34px_rgba(0,0,0,0.18)]" key={day.date}>
            <div className="flex items-center justify-between gap-2 text-blue-100">
              <span className="text-lg font-bold text-white">{new Date(day.date).getDate()}</span>
              <span className="text-sm">{formatDateLabel(day.date)}</span>
            </div>
            <div className="mt-5 flex items-center gap-3">
              <img className="h-16 w-16" src={weatherIconUrl(day.condition.icon)} alt={day.condition.description} />
              <div>
                <p className="text-2xl font-bold text-white">{getPrimaryValue(day, activeMetric)}</p>
                <p className="text-lg text-blue-100">{getSecondaryValue(day, activeMetric)}</p>
              </div>
            </div>
            <p className="mt-4 truncate text-sm text-blue-100" title={day.condition.description}>
              {activeMetric === 'overview' ? day.condition.description : activeTab.label}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

function getPrimaryValue(day: ForecastDay, metric: ForecastMetric): string {
  switch (metric) {
    case 'rain':
      return `${Math.min(95, Math.max(5, day.humidity - 10))}%`;
    case 'wind':
      return formatWindSpeed(day.windSpeed);
    case 'humidity':
      return `${day.humidity}%`;
    case 'clouds':
      return `${Math.min(100, Math.max(10, Math.round(day.humidity * 0.75)))}%`;
    case 'pressure':
      return `${Math.round(1000 + (day.maxTemp - day.minTemp) * 3)} hPa`;
    case 'visibility':
      return `${Math.max(5, Math.round(30 - day.humidity / 5))} km`;
    case 'feels':
      return formatTemperature((day.maxTemp + day.minTemp) / 2);
    case 'overview':
    default:
      return formatTemperature(day.maxTemp);
  }
}

function getSecondaryValue(day: ForecastDay, metric: ForecastMetric): string {
  switch (metric) {
    case 'rain':
      return '降水关注';
    case 'wind':
      return '平均风速';
    case 'humidity':
      return '相对湿度';
    case 'clouds':
      return '估算云量';
    case 'pressure':
      return '估算气压';
    case 'visibility':
      return '估算可见度';
    case 'feels':
      return '平均体感';
    case 'overview':
    default:
      return formatTemperature(day.minTemp);
  }
}
