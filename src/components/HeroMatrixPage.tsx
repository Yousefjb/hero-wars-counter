import React, { useMemo, useState } from 'react';
import { BookOpen, Search, ShieldAlert, ShieldCheck, X } from 'lucide-react';
import { HEROES, HERO_MAP } from '../data/heroesIndex';
import { HeroAvatar, POSITION_SHORT, STAT_BADGE_STYLE } from './HeroAvatar';

interface HeroMatrixPageProps {
  ownedHeroes: string[];
  onInspectHero: (heroId: string) => void;
}

const ROLE_FILTERS = ['All', 'Tank', 'Warrior', 'Marksman', 'Mage', 'Support', 'Control', 'Healer'];

export const HeroMatrixPage: React.FC<HeroMatrixPageProps> = ({
  ownedHeroes,
  onInspectHero,
}) => {
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('All');
  const [tierFilter, setTierFilter] = useState<'All' | 'S' | 'A' | 'B' | 'C'>('All');

  const ownedSet = useMemo(() => new Set(ownedHeroes), [ownedHeroes]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return HEROES.filter((h) => {
      if (q) {
        const matchesName = h.name.toLowerCase().includes(q) || h.id.includes(q);
        const matchesSummary = h.meta.summary.toLowerCase().includes(q);
        const matchesCounterTarget = h.meta.counters.some((c) =>
          HERO_MAP[c.targetId]?.name.toLowerCase().includes(q)
        );
        if (!matchesName && !matchesSummary && !matchesCounterTarget) return false;
      }
      if (roleFilter !== 'All' && !h.roles.includes(roleFilter)) return false;
      if (tierFilter !== 'All' && h.meta.tier !== tierFilter) return false;
      return true;
    });
  }, [search, roleFilter, tierFilter]);

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-amber-500/25 bg-gradient-to-b from-[#131a2b] to-[#0e1422] p-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
          <div className="flex items-start gap-3">
            <div className="p-2.5 rounded-xl bg-amber-500/15 border border-amber-500/35 text-amber-300">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <h1 className="font-display text-xl sm:text-2xl font-bold text-amber-100">
                Hero Counter Encyclopedia ({HEROES.length} Heroes)
              </h1>
              <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
                Browse every Hero Wars: Dominion Era hero, see who they hard-counter and who shuts them down, or search a hero name to find all their counters.
              </p>
            </div>
          </div>

          <div className="relative w-full md:w-80 shrink-0">
            <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search hero, mechanic, or target..."
              className="w-full pl-9 pr-8 py-2 rounded-xl bg-slate-950/85 border border-slate-800 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-amber-500/50"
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
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5">
            {ROLE_FILTERS.map((r) => (
              <button
                key={r}
                onClick={() => setRoleFilter(r)}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold border transition cursor-pointer ${
                  roleFilter === r
                    ? 'bg-amber-500/20 border-amber-400/50 text-amber-200'
                    : 'bg-slate-900/70 border-slate-800 text-slate-400 hover:text-slate-200'
                }`}
              >
                {r}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1.5">
            {(['All', 'S', 'A', 'B', 'C'] as const).map((tier) => (
              <button
                key={tier}
                onClick={() => setTierFilter(tier)}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold border transition cursor-pointer ${
                  tierFilter === tier
                    ? 'bg-sky-500/20 border-sky-400/50 text-sky-200'
                    : 'bg-slate-900/70 border-slate-800 text-slate-400 hover:text-slate-200'
                }`}
              >
                {tier === 'All' ? 'All Tiers' : `Tier ${tier}`}
              </button>
            ))}
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map((hero) => {
          const topCounters = hero.meta.counters.slice(0, 4);
          const topWeak = hero.counteredBy.slice(0, 4);

          return (
            <article
              key={hero.id}
              onClick={() => onInspectHero(hero.id)}
              className="group rounded-2xl border border-slate-800/90 bg-[#0e1422] p-4 hover:border-amber-500/45 hover:bg-[#11192a] transition cursor-pointer flex flex-col justify-between gap-3"
            >
              <div>
                <div className="flex items-start gap-3.5 mb-2.5">
                  <HeroAvatar
                    hero={hero}
                    size="md"
                    owned={ownedSet.has(hero.id)}
                    showOwnedBadge
                    showPosition
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <h2 className="text-base font-bold text-slate-100 group-hover:text-amber-200 truncate">
                        {hero.name}
                      </h2>
                      <span className="px-1.5 py-0.5 rounded text-[10px] font-extrabold bg-amber-500/15 text-amber-300 border border-amber-500/35">
                        Tier {hero.meta.tier}
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center gap-1.5 mt-1">
                      <span
                        className={`px-1.5 py-0.5 rounded text-[10px] font-semibold border ${
                          STAT_BADGE_STYLE[hero.mainStat] ?? ''
                        }`}
                      >
                        {hero.mainStat}
                      </span>
                      <span className="px-1.5 py-0.5 rounded text-[10px] font-medium bg-slate-800 text-slate-300">
                        {POSITION_SHORT[hero.position]}
                      </span>
                      <span className="text-[11px] text-slate-400">
                        {hero.roles.join(' / ')}
                      </span>
                    </div>
                  </div>
                </div>

                <p className="text-xs text-slate-300 leading-relaxed line-clamp-2 mb-3">
                  {hero.meta.summary}
                </p>
              </div>

              <div className="space-y-2 pt-2.5 border-t border-slate-800/80">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-emerald-400 shrink-0">
                    <ShieldCheck className="w-3 h-3" /> Beats:
                  </span>
                  {topCounters.length > 0 ? (
                    topCounters.map((c) => {
                      const t = HERO_MAP[c.targetId];
                      if (!t) return null;
                      return (
                        <span
                          key={c.targetId}
                          className={`px-1.5 py-0.5 rounded text-[10px] font-semibold ${
                            c.strength === 'hard'
                              ? 'bg-emerald-500/15 text-emerald-200 border border-emerald-500/30'
                              : 'bg-slate-800 text-slate-300'
                          }`}
                        >
                          {t.name}
                        </span>
                      );
                    })
                  ) : (
                    <span className="text-[10px] text-slate-500">Flex utility</span>
                  )}
                </div>

                <div className="flex items-center gap-2 flex-wrap">
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-rose-400 shrink-0">
                    <ShieldAlert className="w-3 h-3" /> Weak vs:
                  </span>
                  {topWeak.length > 0 ? (
                    topWeak.map((c) => {
                      const t = HERO_MAP[c.targetId];
                      if (!t) return null;
                      return (
                        <span
                          key={c.targetId}
                          className={`px-1.5 py-0.5 rounded text-[10px] font-semibold ${
                            c.strength === 'hard'
                              ? 'bg-rose-500/15 text-rose-200 border border-rose-500/30'
                              : 'bg-slate-800 text-slate-300'
                          }`}
                        >
                          {t.name}
                        </span>
                      );
                    })
                  ) : (
                    <span className="text-[10px] text-slate-500">Few direct counters</span>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};
