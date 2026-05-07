import L from 'leaflet';
import { Cloud, Home, MapPin, MoreVertical, RefreshCcw, TriangleAlert } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { MapContainer, Marker, Popup, TileLayer, useMap } from 'react-leaflet';
import { FavoriteCity } from './components/FavoriteCity/FavoriteCity';
import { ForecastList } from './components/ForecastList/ForecastList';
import { Search } from './components/Search/Search';
import { WeatherCard } from './components/WeatherCard/WeatherCard';
import { useLocation } from './hooks/useLocation';
import { useWeather } from './hooks/useWeather';
import { useWeatherContext } from './hooks/useWeatherContext';
import { formatTemperature } from './utils/format';

const DEFAULT_CITY = 'Shanghai';

export default function App() {
  const { favorites, addFavorite, removeFavorite, isFavorite } = useWeatherContext();
  const { weather, isLoading, error, searchByCity, searchByCoordinates } = useWeather();
  const { getLocation, isLocating, locationError } = useLocation();
  const initialCity = useRef(favorites[0] ?? DEFAULT_CITY);

  useEffect(() => {
    void searchByCity(initialCity.current).catch(() => undefined);
  }, [searchByCity]);

  async function handleLocate() {
    const coordinates = await getLocation();
    await searchByCoordinates(coordinates);
  }

  const activeCity = weather?.current.city ?? '';
  const activeIsFavorite = activeCity ? isFavorite(activeCity) : false;

  return (
    <main className="min-h-dvh overflow-x-hidden bg-[#102345] text-white">
      <header className="border-b border-white/8 bg-[#173b63]">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-3 px-4 py-3 sm:px-6 lg:flex-row lg:items-center lg:px-8">
          <Search isLoading={isLoading} isLocating={isLocating} onSearch={searchByCity} onLocate={() => void handleLocate().catch(() => undefined)} />

          <div className="flex min-h-12 items-center gap-3 rounded-lg border border-white/15 bg-white/8 px-4 text-sm text-white shadow-[0_12px_30px_rgba(0,0,0,0.15)]">
            <span className="font-semibold">{weather?.current.city ?? '定位中'}</span>
            <Cloud aria-hidden="true" className="h-5 w-5 text-sky-200" />
            <span>{weather ? formatTemperature(weather.current.temperature) : '--'}</span>
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-blue-500 text-white" title="蓝色预警表示一般级别天气风险">
              <TriangleAlert aria-hidden="true" className="h-4 w-4" />
            </span>
            <button className="flex h-10 w-10 items-center justify-center rounded-lg text-white/75 transition hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-sky-300" type="button" aria-label="更多操作">
              <MoreVertical aria-hidden="true" className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto flex w-full max-w-7xl flex-col gap-5 px-4 py-6 sm:px-6 lg:px-8">
        <section className="grid gap-4 lg:grid-cols-2">
          <PromoCard title="天气预报查询" description="城市天气、未来预报、定位与收藏管理" />
          <PromoCard title="OpenWeatherMap 数据" description="实时接口、异常提示与本地短期缓存" />
        </section>

        {(error || locationError) && (
          <div className="rounded-lg border border-rose-300/40 bg-rose-500/15 p-4 text-sm text-rose-50" role="alert">
            {error ?? locationError}
          </div>
        )}

        {isLoading && !weather ? (
          <section className="rounded-lg border border-white/10 bg-[#1d3155] p-8 text-center shadow-[0_18px_50px_rgba(0,0,0,0.22)]">
            <RefreshCcw aria-hidden="true" className="mx-auto h-8 w-8 animate-spin text-sky-200" />
            <p className="mt-3 text-sm text-blue-100">正在获取天气数据...</p>
          </section>
        ) : null}

        {weather ? (
          <>
            <div className="flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-2 text-2xl font-semibold">
                <MapPin aria-hidden="true" className="h-6 w-6 text-blue-200" />
                <span>{weather.current.city}</span>
              </div>
              <button className="flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-white/8 text-white transition hover:bg-white/15 focus:outline-none focus:ring-2 focus:ring-sky-300" type="button" aria-label="返回首页">
                <Home aria-hidden="true" className="h-5 w-5" />
              </button>
              <span className="inline-flex min-h-10 items-center gap-2 rounded-full bg-blue-500 px-4 text-sm font-semibold text-white shadow-[0_10px_24px_rgba(59,130,246,0.25)]">
                <TriangleAlert aria-hidden="true" className="h-4 w-4" />
                大风 - 蓝色预警
              </span>
            </div>

            <div className="grid gap-6 xl:grid-cols-[375px_1fr]">
              <WeatherCard
                weather={weather.current}
                isFavorite={activeIsFavorite}
                onToggleFavorite={() => {
                  if (activeIsFavorite) {
                    removeFavorite(activeCity);
                  } else {
                    addFavorite(activeCity);
                  }
                }}
              />
              <AlertMap city={weather.current.city} lat={weather.current.coordinates.lat} lon={weather.current.coordinates.lon} />
            </div>

            <FavoriteCity favorites={favorites} onSelect={searchByCity} onRemove={removeFavorite} />
            <ForecastList forecast={weather.forecast} />
          </>
        ) : null}
      </div>
    </main>
  );
}

function PromoCard({ title, description }: { title: string; description: string }) {
  return (
    <article className="flex min-h-24 items-center justify-between gap-4 rounded-lg border border-white/12 bg-white px-4 py-3 text-slate-950 shadow-[0_18px_50px_rgba(0,0,0,0.18)]">
      <div>
        <p className="text-base font-bold">{title}</p>
        <p className="mt-1 text-sm text-slate-500">{description}</p>
      </div>
      <span className="rounded-md border border-slate-200 px-2 py-1 text-xs text-slate-500">应用</span>
    </article>
  );
}

type MapLayer = 'rain' | 'temperature' | 'wind' | 'alert';
type WarningLevel = 'blue' | 'yellow' | 'orange' | 'red';

interface WeatherWarningMarker {
  id: string;
  latOffset: number;
  lonOffset: number;
  category: MapLayer;
  level: WarningLevel;
  title: string;
  area: string;
  description: string;
  publishedAt: string;
}

interface PositionedWarning extends WeatherWarningMarker {
  lat: number;
  lon: number;
}

const mapLayers: Array<{ id: MapLayer; label: string; title: string; bar: string }> = [
  { id: 'rain', label: '水滴', title: '降水图层', bar: '短时降水 - 局部关注' },
  { id: 'temperature', label: '温度', title: '温度图层', bar: '温度变化 - 分布预览' },
  { id: 'wind', label: '风力', title: '风力图层', bar: '大风 - 蓝色预警' },
  { id: 'alert', label: '预警', title: '综合预警图层', bar: '多类型天气预警' },
];

const warningMarkerTemplates: WeatherWarningMarker[] = [
  {
    id: 'wind-blue-1',
    latOffset: 0.22,
    lonOffset: -0.35,
    category: 'wind',
    level: 'blue',
    title: '大风蓝色预警',
    area: '北部山区',
    description: '预计局地阵风增强，户外高空作业和临时搭建物需注意防风。',
    publishedAt: '2026-05-07 19:50',
  },
  {
    id: 'rain-yellow-1',
    latOffset: -0.12,
    lonOffset: -0.42,
    category: 'rain',
    level: 'yellow',
    title: '暴雨黄色预警',
    area: '西部乡镇',
    description: '短时强降水概率升高，低洼路段可能出现积水。',
    publishedAt: '2026-05-07 19:40',
  },
  {
    id: 'wind-blue-2',
    latOffset: 0.16,
    lonOffset: -0.08,
    category: 'wind',
    level: 'blue',
    title: '大风蓝色预警',
    area: '城区周边',
    description: '平均风力偏强，骑行、露营和水面活动需谨慎。',
    publishedAt: '2026-05-07 19:50',
  },
  {
    id: 'temp-orange-1',
    latOffset: -0.24,
    lonOffset: 0.04,
    category: 'temperature',
    level: 'orange',
    title: '高温橙色预警',
    area: '南部谷地',
    description: '午后体感温度较高，请减少长时间户外暴晒。',
    publishedAt: '2026-05-07 18:30',
  },
  {
    id: 'rain-blue-1',
    latOffset: 0.08,
    lonOffset: 0.28,
    category: 'rain',
    level: 'blue',
    title: '雷雨大风蓝色预警',
    area: '东部片区',
    description: '局地可能伴有雷电和短时阵风，注意临近预报。',
    publishedAt: '2026-05-07 19:20',
  },
  {
    id: 'wind-yellow-1',
    latOffset: 0.26,
    lonOffset: 0.48,
    category: 'wind',
    level: 'yellow',
    title: '大风黄色预警',
    area: '东北部',
    description: '阵风强度较高，建议收好阳台易坠物。',
    publishedAt: '2026-05-07 19:10',
  },
  {
    id: 'alert-blue-1',
    latOffset: -0.08,
    lonOffset: 0.58,
    category: 'alert',
    level: 'blue',
    title: '地质灾害蓝色风险提示',
    area: '东部山区',
    description: '连续降水后山区道路需注意落石和滑坡风险。',
    publishedAt: '2026-05-07 17:55',
  },
];

function AlertMap({ city, lat, lon }: { city: string; lat: number; lon: number }) {
  const [activeLayer, setActiveLayer] = useState<MapLayer>('wind');
  const selectedLayer = mapLayers.find((layer) => layer.id === activeLayer) ?? mapLayers[2];
  const warnings = useMemo<PositionedWarning[]>(
    () =>
      warningMarkerTemplates.map((warning) => ({
        ...warning,
        lat: lat + warning.latOffset,
        lon: lon + warning.lonOffset,
      })),
    [lat, lon],
  );
  const visibleWarnings = useMemo(() => {
    if (activeLayer === 'alert') {
      return warnings;
    }

    return warnings.filter((warning) => warning.category === activeLayer);
  }, [activeLayer, warnings]);
  const tintClass = activeLayer === 'temperature' ? 'bg-rose-400/10' : activeLayer === 'rain' ? 'bg-sky-400/10' : activeLayer === 'wind' ? 'bg-blue-500/10' : 'bg-yellow-300/10';
  const mapUrl = `https://www.openstreetmap.org/?mlat=${lat}&mlon=${lon}#map=9/${lat}/${lon}`;

  return (
    <section className="overflow-hidden rounded-lg border border-white/10 bg-[#21395f] shadow-[0_18px_50px_rgba(0,0,0,0.22)]">
      <div className="relative h-[340px] overflow-hidden bg-[#eef4ee]">
        <MapContainer className="h-full w-full" center={[lat, lon]} zoom={9} scrollWheelZoom attributionControl={false}>
          <RecenterMap lat={lat} lon={lon} />
          <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" attribution="&copy; OpenStreetMap contributors" />
          <Marker position={[lat, lon]} icon={cityIcon}>
            <Popup>
              <strong>{city}</strong>
              <br />
              当前查询城市
            </Popup>
          </Marker>
          {visibleWarnings.map((warning) => (
            <Marker key={warning.id} position={[warning.lat, warning.lon]} icon={createWarningIcon(warning.level)}>
              <Popup>
                <div className="min-w-52">
                  <p className="text-xs text-slate-500">{warning.area}</p>
                  <strong>{warning.title}</strong>
                  <p className="mt-2 text-sm leading-5 text-slate-700">{warning.description}</p>
                  <p className="mt-2 text-xs text-slate-500">发布时间：{warning.publishedAt}</p>
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
        <div className={`pointer-events-none absolute inset-0 z-[400] ${tintClass}`} />

        <div className="absolute left-4 top-4 z-[500] flex overflow-hidden rounded-lg bg-[#314363]/95 text-white shadow-lg">
          {mapLayers.map((layer) => (
            <button
              className={`flex h-12 min-w-14 items-center justify-center border-r border-white/10 px-3 text-sm font-semibold last:border-r-0 focus:outline-none focus:ring-2 focus:ring-sky-300 ${
                activeLayer === layer.id ? 'bg-yellow-400 text-slate-950' : 'hover:bg-white/10'
              }`}
              type="button"
              key={layer.id}
              aria-pressed={activeLayer === layer.id}
              onClick={() => setActiveLayer(layer.id)}
              title={layer.title}
            >
              {layer.id === 'alert' ? <TriangleAlert aria-hidden="true" className="h-5 w-5" /> : layer.label}
            </button>
          ))}
        </div>

        <div className="absolute right-4 top-4 z-[500] rounded-lg bg-white/95 px-3 py-2 text-sm font-semibold text-slate-800 shadow-lg">{selectedLayer.title}</div>
      </div>

      <div className="flex flex-col gap-3 bg-blue-600 px-4 py-3 text-white sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-3 font-semibold">
          <TriangleAlert aria-hidden="true" className="h-5 w-5" />
          {selectedLayer.bar}
          <span className="text-sm font-normal text-blue-100">预警点已绑定地图坐标</span>
        </div>
        <button
          className="h-10 rounded-lg px-3 text-sm font-semibold transition hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-sky-200"
          type="button"
          onClick={() => window.open(mapUrl, '_blank', 'noopener,noreferrer')}
        >
          打开地图
        </button>
      </div>
    </section>
  );
}

function RecenterMap({ lat, lon }: { lat: number; lon: number }) {
  const map = useMap();

  useEffect(() => {
    map.setView([lat, lon], map.getZoom(), { animate: true });
  }, [lat, lon, map]);

  return null;
}

const cityIcon = L.divIcon({
  className: 'weather-city-marker',
  html: '<span class="weather-city-dot"></span>',
  iconSize: [22, 22],
  iconAnchor: [11, 11],
  popupAnchor: [0, -12],
});

function createWarningIcon(level: WarningLevel) {
  return L.divIcon({
    className: 'weather-warning-marker',
    html: `<span class="weather-warning-icon weather-warning-${level}">!</span>`,
    iconSize: [32, 32],
    iconAnchor: [16, 16],
    popupAnchor: [0, -16],
  });
}
