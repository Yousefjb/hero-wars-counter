import React, { useMemo, useState } from 'react';
import { Check, Search, Sparkles, Trash2, X } from 'lucide-react';
import { HEROES, PET_MAP } from '../data/heroesIndex';
import { ALL_PET_IDS, PET_PROFILES } from '../data/petMeta';
import { HeroAvatar } from './HeroAvatar';

interface MyRosterPageProps {
  ownedHeroes: string[];
  onToggleOwned: (heroId: string) => void;
  onSetOwnedHeroes: (heroIds: string[]) => void;
  ownedPets: string[];
  onToggleOwnedPet: (petId: string) => void;
  onSetOwnedPets: (petIds: string[]) => void;
  onGoToCounterFinder: () => void;
}

export const MyRosterPage: React.FC<MyRosterPageProps> = ({
  ownedHeroes,
  onToggleOwned,
  onSetOwnedHeroes,
  ownedPets,
  onToggleOwnedPet,
  onSetOwnedPets,
  onGoToCounterFinder,
}) => {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<'all' | 'owned' | 'missing'>('all');

  const ownedSet = useMemo(() => new Set(ownedHeroes), [ownedHeroes]);
  const ownedPetSet = useMemo(() => new Set(ownedPets), [ownedPets]);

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
      {/* My Violet+ Patronage Pets */}
      <section className="rounded-2xl border border-slate-800 bg-[#0e1422] p-5 shadow-xl space-y-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-base sm:text-lg font-bold text-amber-100 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-400" />
              My Patronage Pets ({ownedPets.length} / {ALL_PET_IDS.length})
            </h2>
            <p className="text-xs text-slate-400">
              Select pets you have at Violet+ rank for patronage. Used when “My Heroes Only” is on.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onSetOwnedPets(ALL_PET_IDS)}
              className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-emerald-500/15 border border-emerald-500/35 text-emerald-300 hover:bg-emerald-500/25 transition cursor-pointer"
            >
              All Pets
            </button>
            <button
              type="button"
              onClick={() => onSetOwnedPets([])}
              className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-slate-900 border border-slate-700 text-slate-400 hover:text-rose-300 transition cursor-pointer"
            >
              Clear
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
          {ALL_PET_IDS.map((pid) => {
            const pet = PET_PROFILES[pid];
            const icon = PET_MAP[pid]?.iconUrl;
            const isOwned = ownedPetSet.has(pid);

            return (
              <button
                key={pid}
                type="button"
                onClick={() => onToggleOwnedPet(pid)}
                title={`${pet.name} — ${pet.patronageSkill} (${pet.bonusStats}): ${pet.patronageEffect}`}
                className={`flex items-center gap-2.5 p-2 rounded-xl border text-left transition cursor-pointer ${
                  isOwned
                    ? 'bg-amber-500/12 border-amber-400/50 text-amber-100'
                    : 'bg-slate-950/60 border-slate-800 text-slate-400 opacity-60 hover:opacity-100'
                }`}
              >
                {icon && (
                  <img
                    src={icon}
                    alt={pet.name}
                    referrerPolicy="no-referrer"
                    className="w-9 h-9 rounded-full object-cover shrink-0 border border-slate-700"
                  />
                )}
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-1">
                    <span className="text-xs font-bold truncate">{pet.name}</span>
                    {isOwned && (
                      <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0 stroke-[3]" />
                    )}
                  </div>
                  <div className="text-[10px] text-slate-400 truncate">
                    {pet.bonusStats}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* My Heroes Grid */}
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
