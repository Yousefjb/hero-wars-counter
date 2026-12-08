import React, { useMemo, useState } from 'react';
import { Layers, Search, ShieldAlert, ShieldCheck, X } from 'lucide-react';
import { HERO_MAP, PET_MAP } from '../data/heroesIndex';
import { SYNERGY_COMBOS } from '../data/synergyCombos';
import { HeroAvatar } from './HeroAvatar';

interface CombosGuidePageProps {
  ownedHeroes: string[];
  onInspectHero: (heroId: string) => void;
}

export const CombosGuidePage: React.FC<CombosGuidePageProps> = ({
  ownedHeroes,
  onInspectHero,
}) => {
  const [search, setSearch] = useState('');
  const [onlyBuildable, setOnlyBuildable] = useState(false);

  const ownedSet = useMemo(() => new Set(ownedHeroes), [ownedHeroes]);

  const filteredCombos = useMemo(() => {
    const q = search.trim().toLowerCase();
    return SYNERGY_COMBOS.filter((combo) => {
      if (onlyBuildable && !combo.heroes.every((h) => ownedSet.has(h))) {
        return false;
      }
      if (!q) return true;
      const inName = combo.name.toLowerCase().includes(q) || combo.archetype.toLowerCase().includes(q);
      const inDesc = combo.description.toLowerCase().includes(q) || combo.beatsReason.toLowerCase().includes(q);
      const inHeroes = combo.heroes.some((id) => HERO_MAP[id]?.name.toLowerCase().includes(q));
      const inBeats = combo.beatsHeroes.some((id) => HERO_MAP[id]?.name.toLowerCase().includes(q));
      return inName || inDesc || inHeroes || inBeats;
    });
  }, [search, onlyBuildable, ownedSet]);

  const buildableCount = useMemo(
    () => SYNERGY_COMBOS.filter((c) => c.heroes.every((h) => ownedSet.has(h))).length,
    [ownedSet]
  );

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-sky-500/25 bg-gradient-to-b from-[#111a2d] to-[#0e1422] p-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="p-2.5 rounded-xl bg-sky-500/15 border border-sky-500/35 text-sky-300">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <h1 className="font-display text-xl sm:text-2xl font-bold text-amber-100">
                Hero Combinations & Synergy Counters ({SYNERGY_COMBOS.length})
              </h1>
              <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
                In Hero Wars: Dominion Era, 2- and 3-hero combinations unlock synergies that dismantle entire enemy archetypes.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="relative w-full sm:w-64">
              <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search combo or target..."
                className="w-full pl-9 pr-8 py-2 rounded-xl bg-slate-950/85 border border-slate-800 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-sky-500/50"
              />
              {search && (
                <button
                  onClick={() => setSearch('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <button
              type="button"
              role="switch"
              aria-checked={onlyBuildable}
              onClick={() => setOnlyBuildable((v) => !v)}
              className={`inline-flex items-center gap-2.5 px-3.5 py-2 rounded-xl border text-xs font-bold transition cursor-pointer ${
                onlyBuildable
                  ? 'bg-emerald-500/20 border-emerald-400/60 text-emerald-100'
                  : 'bg-slate-900 border-slate-700 text-slate-300 hover:border-sky-400/50'
              }`}
            >
              <span>Buildable with My Roster ({buildableCount})</span>
              <div
                className={`relative w-9 h-4.5 rounded-full transition-colors ${
                  onlyBuildable ? 'bg-emerald-500' : 'bg-slate-700'
                }`}
              >
                <span
                  className={`absolute top-0.5 left-0.5 w-3.5 h-3.5 rounded-full bg-white transition-transform ${
                    onlyBuildable ? 'translate-x-4.5' : 'translate-x-0'
                  }`}
                />
              </div>
            </button>
          </div>
        </div>
      </section>

      {filteredCombos.length === 0 ? (
        <div className="rounded-2xl border border-slate-800 bg-[#0e1422] p-10 text-center">
          <p className="text-sm text-slate-400">
            No hero combinations match your current filter. Try turning off the roster filter or clearing search.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {filteredCombos.map((combo) => {
            const ownedCount = combo.heroes.filter((h) => ownedSet.has(h)).length;
            const isFullOwned = ownedCount === combo.heroes.length;
            const pet = PET_MAP[combo.recommendedPet];

            return (
              <article
                key={combo.id}
                className="rounded-2xl border border-slate-800/90 bg-[#0e1422] p-5 hover:border-sky-500/40 transition flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <h2 className="text-base font-bold text-amber-100">{combo.name}</h2>
                        <span className="px-1.5 py-0.5 rounded text-[10px] font-extrabold bg-amber-500/20 text-amber-300 border border-amber-500/40">
                          Tier {combo.tier}
                        </span>
                      </div>
                      <span className="text-xs font-medium text-sky-300">
                        {combo.archetype}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${
                          isFullOwned
                            ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300'
                            : 'bg-slate-800 border-slate-700 text-slate-400'
                        }`}
                      >
                        {ownedCount}/{combo.heroes.length} Owned
                      </span>
                      {pet && (
                        <div
                          title={`Recommended Pet: ${pet.name}`}
                          className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-slate-900 border border-slate-800"
                        >
                          {pet.iconUrl && (
                            <img
                              src={pet.iconUrl}
                              alt={pet.name}
                              referrerPolicy="no-referrer"
                              className="w-4 h-4 rounded-full object-cover"
                            />
                          )}
                          <span className="text-[10px] font-semibold text-amber-200">
                            {pet.name}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Combo Heroes */}
                  <div className="flex flex-wrap items-center gap-2.5">
                    {combo.heroes.map((hid) => {
                      const h = HERO_MAP[hid];
                      if (!h) return null;
                      const owned = ownedSet.has(hid);
                      return (
                        <button
                          key={hid}
                          onClick={() => onInspectHero(hid)}
                          className="flex items-center gap-2 px-2.5 py-1.5 rounded-xl bg-slate-950/75 border border-slate-800 hover:border-amber-400/50 transition cursor-pointer"
                        >
                          <HeroAvatar
                            hero={h}
                            size="xs"
                            owned={owned}
                            showOwnedBadge
                          />
                          <span className="text-xs font-bold text-slate-100">{h.name}</span>
                        </button>
                      );
                    })}
                  </div>

                  <p className="text-xs text-slate-300 leading-relaxed">
                    {combo.description}
                  </p>

                  <div className="p-3 rounded-xl bg-emerald-950/20 border border-emerald-500/25">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-emerald-400 mb-1 flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5" /> Why This Combination Wins
                    </div>
                    <p className="text-xs text-slate-200 leading-relaxed">
                      {combo.beatsReason}
                    </p>
                  </div>
                </div>

                {/* Beats & Countered By chips */}
                <div className="space-y-2 pt-3 border-t border-slate-800/80">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400 mr-1">
                      Crushes:
                    </span>
                    {combo.beatsHeroes.map((id) => {
                      const t = HERO_MAP[id];
                      if (!t) return null;
                      return (
                        <button
                          key={id}
                          onClick={() => onInspectHero(id)}
                          className="px-2 py-0.5 rounded-md text-[11px] font-medium bg-emerald-500/15 border border-emerald-500/30 text-emerald-200 hover:bg-emerald-500/25 transition cursor-pointer"
                        >
                          {t.name}
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-rose-400 mr-1">
                      <ShieldAlert className="w-3 h-3" /> Countered by:
                    </span>
                    {combo.counteredBy.map((id) => {
                      const t = HERO_MAP[id];
                      if (!t) return null;
                      return (
                        <button
                          key={id}
                          onClick={() => onInspectHero(id)}
                          className="px-2 py-0.5 rounded-md text-[11px] font-medium bg-rose-500/15 border border-rose-500/30 text-rose-200 hover:bg-rose-500/25 transition cursor-pointer"
                        >
                          {t.name}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
