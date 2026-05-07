import { Star, X } from 'lucide-react';

interface FavoriteCityProps {
  favorites: string[];
  onSelect: (city: string) => void;
  onRemove: (city: string) => void;
}

export function FavoriteCity({ favorites, onSelect, onRemove }: FavoriteCityProps) {
  return (
    <section className="rounded-lg border border-white/10 bg-white/6 p-4">
      <div className="flex items-center justify-between gap-3">
        <h2 className="flex items-center gap-2 text-lg font-bold text-white">
          <Star aria-hidden="true" className="h-5 w-5 text-yellow-300" />
          收藏城市
        </h2>
        <span className="text-sm text-blue-100">{favorites.length}/8</span>
      </div>

      {favorites.length === 0 ? (
        <p className="mt-3 rounded-lg border border-dashed border-white/15 bg-white/5 p-4 text-sm text-blue-100">查询城市后可收藏，常用城市会显示在这里。</p>
      ) : (
        <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
          {favorites.map((city) => (
            <span className="inline-flex min-h-11 shrink-0 items-center overflow-hidden rounded-full bg-white/10" key={city}>
              <button className="h-11 px-4 text-sm font-semibold text-white transition hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-sky-300" type="button" onClick={() => onSelect(city)}>
                {city}
              </button>
              <button
                className="flex h-11 w-11 items-center justify-center border-l border-white/10 text-blue-100 transition hover:bg-white/10 hover:text-rose-100 focus:outline-none focus:ring-2 focus:ring-sky-300"
                type="button"
                onClick={() => onRemove(city)}
                aria-label={`移除收藏城市 ${city}`}
                title="移除"
              >
                <X aria-hidden="true" className="h-4 w-4" />
              </button>
            </span>
          ))}
        </div>
      )}
    </section>
  );
}
