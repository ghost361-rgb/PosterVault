import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import { TiltPosterCard } from '../components/TiltPosterCard';
import { useStore } from '../context/StoreContext';
import { CATEGORIES } from '../data/catalog';
import type { PosterCategory } from '../types/store';
import { filterPosters } from '../utils/commerce';

const ALL_FILTERS: Array<PosterCategory | 'All'> = ['All', ...CATEGORIES];

function parseCategoryParam(raw: string | null): PosterCategory | 'All' {
  if (!raw) return 'All';
  return (CATEGORIES as string[]).includes(raw) ? (raw as PosterCategory) : 'All';
}

export function ShopPage() {
  const { posters } = useStore();
  const [searchParams, setSearchParams] = useSearchParams();
  const [selectedCategory, setSelectedCategory] = useState<PosterCategory | 'All'>(() =>
    parseCategoryParam(searchParams.get('category')),
  );
  const [query, setQuery] = useState(() => searchParams.get('q') ?? '');

  useEffect(() => {
    setSelectedCategory(parseCategoryParam(searchParams.get('category')));
  }, [searchParams]);

  const handleCategoryChange = (next: PosterCategory | 'All') => {
    setSelectedCategory(next);
    const nextParams = new URLSearchParams(searchParams);
    if (next === 'All') {
      nextParams.delete('category');
    } else {
      nextParams.set('category', next);
    }
    setSearchParams(nextParams, { replace: true });
  };

  const filtered = useMemo(
    () => filterPosters(posters, selectedCategory, query),
    [posters, selectedCategory, query],
  );

  const resetFilters = () => {
    setQuery('');
    handleCategoryChange('All');
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
      <div className="flex flex-col gap-6 border-b border-white/[0.08] pb-8 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h1 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Shop Posters
          </h1>
          <p className="mt-2 text-sm text-[#9CA3AF] sm:text-base">
            Every design comes framed in A4 (Rs 1,500), A3 (Rs 2,200), or A2 (Rs 3,200).
          </p>
        </div>

        {/* Live Search Bar */}
        <div className="relative w-full lg:max-w-sm">
          <label htmlFor="shop-search" className="sr-only">
            Search posters
          </label>
          <Search
            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#9CA3AF]"
            aria-hidden="true"
          />
          <input
            id="shop-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by title or theme..."
            className="h-11 w-full rounded-lg border border-white/[0.1] bg-[#12121A] pr-10 pl-10 text-sm text-white placeholder:text-[#6B7280] transition-colors focus:border-[#00B4FF] focus:outline-none focus:ring-2 focus:ring-[#00B4FF]/25"
          />
          {query ? (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search"
              className="absolute top-1/2 right-2.5 inline-flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-md text-[#9CA3AF] hover:text-white"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          ) : null}
        </div>
      </div>

      {/* Category Filter Buttons */}
      <div
        role="group"
        aria-label="Filter posters by category"
        className="mt-6 flex flex-wrap items-center gap-2"
      >
        {ALL_FILTERS.map((cat) => {
          const active = selectedCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => handleCategoryChange(cat)}
              aria-pressed={active}
              className={`h-10 rounded-full border px-4 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00B4FF] sm:text-sm ${
                active
                  ? 'border-[#00B4FF] bg-[#00B4FF] font-semibold text-[#051018]'
                  : 'border-white/[0.1] bg-[#12121A] text-[#D1D5DB] hover:border-white/25 hover:text-white'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Result Count */}
      <p
        data-testid="shop-results-count"
        className="mt-6 text-xs text-[#9CA3AF] tabular-nums"
      >
        Showing {filtered.length} of {posters.length}{' '}
        {posters.length === 1 ? 'poster' : 'posters'}
        {selectedCategory !== 'All' ? ` in ${selectedCategory}` : ''}
        {query.trim() ? ` matching “${query.trim()}”` : ''}
      </p>

      {/* Poster Grid or Empty State */}
      {filtered.length > 0 ? (
        <div
          data-testid="shop-poster-grid"
          className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7"
        >
          {filtered.map((poster) => (
            <TiltPosterCard key={poster.id} poster={poster} />
          ))}
        </div>
      ) : (
        <div className="mt-10 rounded-xl border border-white/[0.08] bg-[#12121A] px-6 py-16 text-center">
          <h2 className="font-display text-lg font-semibold text-white">
            No matching posters
          </h2>
          <p className="mt-2 text-sm text-[#9CA3AF]">
            Try clearing your search or switching back to all collections.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-6 inline-flex h-11 items-center rounded-lg bg-[#00B4FF] px-5 text-sm font-semibold text-[#051018] transition-colors hover:bg-[#29C2FF]"
          >
            Reset filters
          </button>
        </div>
      )}
    </div>
  );
}
