import React, { useMemo, useState } from 'react';
import { Search, Trash2, X } from 'lucide-react';
import { HEROES } from '../data/heroesIndex';
import { HeroAvatar } from './HeroAvatar';

interface MyRosterPageProps {
  ownedHeroes: string[];
  onToggleOwned: (heroId: string) => void;
  onSetOwnedHeroes: (heroIds: string[]) => void;
  onGoToCounterFinder: () => void;
}

export const MyRosterPage: React.FC<MyRosterPageProps> = ({
  ownedHeroes,
  onToggleOwned,
  onSetOwnedHeroes,
  onGoToCounterFinder,
}) => {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<'all' | 'owned' | 'missing'>('all');

  const ownedSet = useMemo(() => new Set(ownedHeroes), [ownedHeroes]);

  const filteredHeroes = useMemo(() => {
    const q = search.trim().toLowerCase();
    return HEROES.filter((h) => {
      const matchesQuery =
        !q ||
        h.name.toLowerCase().includes(q) ||
        h.id.includes(q) ||
        (h.id === 'eva' && 'eve'.includes(q));
      if (!matchesQuery) return false;
      if (filter === 'owned' && !ownedSet.has(h.id)) return false;
      if (filter === 'missing' && ownedSet.has(h.id)) return false;
      return true;
    });
  }, [search, filter, ownedSet]);

  return (
    <div className="max-w-5xl mx-auto space-y-5">
      <section className="rounded-2xl border border-slate-800 bg-[#0e1422] p-5 shadow-xl space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h1 className="font-display text-lg sm:text-xl font-bold text-amber-100">
              My Heroes ({ownedHeroes.length} / {HEROES.length})
            </h1>
            <p className="text-xs text-slate-400">
              Tap heroes you own. Changes are saved automatically in your browser.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => onSetOwnedHeroes(HEROES.map((h) => h.id))}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-emerald-500/15 border border-emerald-500/35 text-emerald-300 hover:bg-emerald-500/25 transition cursor-pointer"
            >
              Select All
            </button>
            <button
              type="button"
              onClick={() => onSetOwnedHeroes([])}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-rose-500/10 border border-rose-500/30 text-rose-300 hover:bg-rose-500/20 transition cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              Clear
            </button>
            <button
              type="button"
              onClick={onGoToCounterFinder}
              className="px-3.5 py-1.5 rounded-lg text-xs font-bold bg-amber-500 text-slate-950 hover:bg-amber-400 transition cursor-pointer"
            >
              Done
            </button>
          </div>
        </div>

        {/* Search + Filter */}
        <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search heroes..."
              className="w-full pl-10 pr-8 py-2 rounded-xl bg-slate-950/85 border border-slate-800 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-amber-500/50"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-200 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-1.5">
            {(['all', 'owned', 'missing'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setFilter(tab)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize border transition cursor-pointer ${
                  filter === tab
                    ? 'bg-emerald-500/20 border-emerald-400/50 text-emerald-200'
                    : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200'
                }`}
              >
                {tab === 'all'
                  ? `All (${HEROES.length})`
                  : tab === 'owned'
                  ? `Owned (${ownedHeroes.length})`
                  : `Missing (${HEROES.length - ownedHeroes.length})`}
              </button>
            ))}
          </div>
        </div>

        {/* Large Portrait Hero Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-3 pt-1">
          {filteredHeroes.map((hero) => {
            const isOwned = ownedSet.has(hero.id);
            return (
              <button
                key={hero.id}
                type="button"
                onClick={() => onToggleOwned(hero.id)}
                className={`group block w-full rounded-xl transition cursor-pointer ${
                  isOwned
                    ? 'ring-2 ring-emerald-500/80 shadow-[0_0_18px_rgba(16,185,129,0.2)]'
                    : 'opacity-55 hover:opacity-100'
                }`}
              >
                <HeroAvatar
                  hero={hero}
                  size="fluid"
                  owned={isOwned}
                  showOwnedBadge
                  showNameOverlay
                  variant={isOwned ? 'ally' : 'default'}
                />
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
};
