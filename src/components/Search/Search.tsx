import { LocateFixed, Search as SearchIcon } from 'lucide-react';
import { FormEvent, useState } from 'react';

interface SearchProps {
  isLoading: boolean;
  isLocating: boolean;
  onSearch: (city: string) => void;
  onLocate: () => void;
}

export function Search({ isLoading, isLocating, onSearch, onLocate }: SearchProps) {
  const [city, setCity] = useState('');

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = city.trim();

    if (value) {
      onSearch(value);
    }
  }

  return (
    <form className="flex w-full max-w-[350px] items-center gap-2 rounded-lg border border-white/15 bg-white/8 px-4 py-2 shadow-[0_12px_30px_rgba(0,0,0,0.15)]" onSubmit={handleSubmit}>
      <label className="sr-only" htmlFor="city-search">
        搜索位置
      </label>
      <input
        id="city-search"
        className="h-10 min-w-0 flex-1 bg-transparent text-base font-semibold text-white outline-none placeholder:text-blue-100/70"
        placeholder="搜索位置"
        value={city}
        onChange={(event) => setCity(event.target.value)}
        disabled={isLoading}
        autoComplete="address-level2"
      />
      <button
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-blue-100 transition hover:bg-white/10 hover:text-white focus:outline-none focus:ring-2 focus:ring-sky-300 disabled:cursor-not-allowed disabled:opacity-50"
        type="submit"
        disabled={isLoading || !city.trim()}
        aria-label={isLoading ? '正在查询' : '查询城市天气'}
        title="查询"
      >
        <SearchIcon aria-hidden="true" className="h-5 w-5" />
      </button>
      <button
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-blue-100 transition hover:bg-white/10 hover:text-white focus:outline-none focus:ring-2 focus:ring-sky-300 disabled:cursor-not-allowed disabled:opacity-50"
        type="button"
        onClick={onLocate}
        disabled={isLoading || isLocating}
        aria-label="使用当前位置查询天气"
        title="使用当前位置"
      >
        <LocateFixed aria-hidden="true" className="h-5 w-5" />
      </button>
    </form>
  );
}
