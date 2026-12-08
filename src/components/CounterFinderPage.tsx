import React, { useMemo, useRef, useState } from 'react';
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Layers,
  Search,
  ShieldCheck,
  Swords,
  Trash2,
  Users,
  X,
} from 'lucide-react';
import { HEROES, HERO_MAP, PET_MAP, sortTeamByPosition } from '../data/heroesIndex';
import { suggestCounterTeams } from '../engine/counterEngine';
import type { SuggestedCounterTeam } from '../types/hero';
import { HeroAvatar } from './HeroAvatar';

interface CounterFinderPageProps {
  enemyTeam: string[];
  onToggleEnemy: (heroId: string) => void;
  onSetEnemyTeam: (heroIds: string[]) => void;
  ownedHeroes: string[];
  ownedPets: string[];
  onlyOwned: boolean;
  onToggleOnlyOwned: () => void;
  onOpenRoster: () => void;
  onInspectHero: (heroId: string) => void;
}

export const CounterFinderPage: React.FC<CounterFinderPageProps> = ({
  enemyTeam,
  onToggleEnemy,
  onSetEnemyTeam,
  ownedHeroes,
  ownedPets,
  onlyOwned,
  onToggleOnlyOwned,
  onOpenRoster,
  onInspectHero,
}) => {
  const [search, setSearch] = useState('');
  const [submittedEnemyTeam, setSubmittedEnemyTeam] = useState<string[] | null>(null);
  const [expandedCards, setExpandedCards] = useState<Record<string, boolean>>({});
  const scrollRowRef = useRef<HTMLDivElement>(null);
  const resultsRef = useRef<HTMLDivElement>(null);

  const ownedSet = useMemo(() => new Set(ownedHeroes), [ownedHeroes]);
  const orderedEnemies = useMemo(() => sortTeamByPosition(enemyTeam), [enemyTeam]);

  const filteredHeroes = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return HEROES;
    return HEROES.filter((h) => {
      if (h.name.toLowerCase().includes(q) || h.id.includes(q)) return true;
      if (h.id === 'eva' && 'eve'.includes(q)) return true;
      return false;
    });
  }, [search]);

  const isSelectionDirty = useMemo(() => {
    if (!submittedEnemyTeam) return false;
    if (submittedEnemyTeam.length !== enemyTeam.length) return true;
    const sortedA = [...submittedEnemyTeam].sort().join(',');
    const sortedB = [...enemyTeam].sort().join(',');
    return sortedA !== sortedB;
  }, [submittedEnemyTeam, enemyTeam]);

  const suggestedTeams: SuggestedCounterTeam[] = useMemo(() => {
    if (!submittedEnemyTeam || submittedEnemyTeam.length === 0) return [];
    return suggestCounterTeams({
      enemyIds: submittedEnemyTeam,
      ownedHeroIds: ownedHeroes,
      ownedPetIds: ownedPets,
      onlyOwned,
      maxTeams: 5,
    });
  }, [submittedEnemyTeam, ownedHeroes, ownedPets, onlyOwned]);

  const handleFindCounters = () => {
    if (enemyTeam.length === 0) return;
    setSubmittedEnemyTeam([...enemyTeam]);
    setExpandedCards({});
    setTimeout(() => {
      resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 50);
  };

  const handleClear = () => {
    onSetEnemyTeam([]);
    setSubmittedEnemyTeam(null);
  };

  const scrollRow = (dir: 'left' | 'right') => {
    if (!scrollRowRef.current) return;
    scrollRowRef.current.scrollBy({
      left: dir === 'left' ? -520 : 520,
      behavior: 'smooth',
    });
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Main Enemy Picker Card */}
      <section className="rounded-2xl border border-slate-800 bg-[#0e1422] p-5 sm:p-6 shadow-xl space-y-5">
        {/* Top Row: Title + Clear */}
        <div className="flex items-center justify-between gap-3">
          <div>
            <h1 className="font-display text-lg sm:text-xl font-bold text-amber-100">
              Select Enemy Team
            </h1>
            <p className="text-xs text-slate-400">
              Pick up to 5 enemy heroes, then press Counter.
            </p>
          </div>
          {enemyTeam.length > 0 && (
            <button
              onClick={handleClear}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-rose-300 bg-rose-500/10 border border-rose-500/30 hover:bg-rose-500/20 transition cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              Clear
            </button>
          )}
        </div>

        {/* 5 Large Enemy Portrait Slots */}
        <div className="grid grid-cols-5 gap-2.5 sm:gap-4">
          {[0, 1, 2, 3, 4].map((idx) => {
            const hid = orderedEnemies[idx];
            const hero = hid ? HERO_MAP[hid] : null;

            if (!hero) {
              return (
                <div
                  key={idx}
                  className="aspect-[3/4] rounded-xl border-2 border-dashed border-slate-700/80 bg-slate-950/40 flex flex-col items-center justify-center text-slate-500"
                >
                  <span className="text-sm font-bold text-slate-600">{idx + 1}</span>
                  <span className="text-[11px] mt-0.5 hidden sm:inline">Enemy</span>
                </div>
              );
            }

            return (
              <div key={hero.id} className="group relative">
                <button
                  type="button"
                  onClick={() => onToggleEnemy(hero.id)}
                  className="w-full block cursor-pointer"
                  title={`Click to remove ${hero.name}`}
                >
                  <HeroAvatar
                    hero={hero}
                    size="fluid"
                    variant="enemy"
                    showPosition
                    showNameOverlay
                  />
                </button>
                <button
                  type="button"
                  onClick={() => onToggleEnemy(hero.id)}
                  aria-label={`Remove ${hero.name}`}
                  className="absolute top-1.5 right-1.5 p-1 rounded-lg bg-black/75 text-slate-200 hover:text-rose-300 hover:bg-rose-950/90 transition cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            );
          })}
        </div>

        {/* Search + Large Scrolling Row of Heroes */}
        <div className="space-y-3 pt-1">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search hero to add to enemy team..."
              className="w-full pl-10 pr-9 py-2.5 rounded-xl bg-slate-950/85 border border-slate-800 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-amber-500/50 transition"
            />
            {search && (
              <button
                onClick={() => setSearch('')}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-200 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Horizontal Scrolling Hero Strip with Large Portraits */}
          <div className="relative flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollRow('left')}
              aria-label="Scroll heroes left"
              className="hidden sm:flex shrink-0 w-9 h-36 sm:h-40 rounded-xl bg-slate-900/90 border border-slate-800 items-center justify-center text-slate-300 hover:text-amber-200 hover:border-amber-500/40 transition cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div
              ref={scrollRowRef}
              className="flex-1 flex gap-3 overflow-x-auto pb-2.5 pt-1 px-1 scroll-smooth"
            >
              {filteredHeroes.length === 0 ? (
                <div className="w-full py-10 text-center text-xs text-slate-500">
                  No heroes found matching "{search}"
                </div>
              ) : (
                filteredHeroes.map((hero) => {
                  const isSelected = enemyTeam.includes(hero.id);
                  const isDisabled = !isSelected && enemyTeam.length >= 5;

                  return (
                    <button
                      key={hero.id}
                      type="button"
                      onClick={() => onToggleEnemy(hero.id)}
                      disabled={isDisabled}
                      className={`group shrink-0 w-28 sm:w-32 rounded-xl transition cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${
                        isSelected ? 'scale-[0.98]' : ''
                      }`}
                    >
                      <HeroAvatar
                        hero={hero}
                        size="fluid"
                        selected={isSelected}
                        variant={isSelected ? 'enemy' : 'default'}
                        showNameOverlay
                      />
                    </button>
                  );
                })
              )}
            </div>

            <button
              type="button"
              onClick={() => scrollRow('right')}
              aria-label="Scroll heroes right"
              className="hidden sm:flex shrink-0 w-9 h-36 sm:h-40 rounded-xl bg-slate-900/90 border border-slate-800 items-center justify-center text-slate-300 hover:text-amber-200 hover:border-amber-500/40 transition cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Bottom Action Bar: My Heroes Toggle + COUNTER Button */}
        <div className="pt-3 border-t border-slate-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              type="button"
              role="switch"
              aria-checked={onlyOwned}
              onClick={onToggleOnlyOwned}
              className={`inline-flex items-center gap-3 px-3.5 py-2 rounded-xl border text-xs font-semibold transition cursor-pointer ${
                onlyOwned
                  ? 'bg-emerald-500/15 border-emerald-400/55 text-emerald-100'
                  : 'bg-slate-900 border-slate-700 text-slate-300 hover:border-slate-600'
              }`}
            >
              <span>My Heroes Only ({ownedHeroes.length})</span>
              <div
                className={`relative w-9 h-5 rounded-full transition-colors ${
                  onlyOwned ? 'bg-emerald-500' : 'bg-slate-700'
                }`}
              >
                <span
                  className={`absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white shadow transition-transform ${
                    onlyOwned ? 'translate-x-4' : 'translate-x-0'
                  }`}
                />
              </div>
            </button>

            <button
              type="button"
              onClick={onOpenRoster}
              className="text-xs font-semibold text-slate-400 hover:text-amber-300 underline underline-offset-4 transition cursor-pointer"
            >
              Edit My Heroes
            </button>
          </div>

          <button
            type="button"
            onClick={handleFindCounters}
            disabled={enemyTeam.length === 0}
            className="inline-flex items-center justify-center gap-2 px-7 py-2.5 rounded-xl text-sm font-extrabold bg-gradient-to-r from-amber-500 to-amber-400 text-slate-950 shadow-[0_0_24px_rgba(245,158,11,0.28)] hover:from-amber-400 hover:to-amber-300 disabled:opacity-40 disabled:shadow-none disabled:cursor-not-allowed transition cursor-pointer"
          >
            <Swords className="w-4 h-4" />
            {isSelectionDirty ? 'Update Counters' : 'Counter'}
          </button>
        </div>
      </section>

      {/* Results Section: Suggested Counter Teams */}
      {submittedEnemyTeam && submittedEnemyTeam.length > 0 && (
        <section ref={resultsRef} className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 px-1">
            <h2 className="font-display text-lg font-bold text-amber-100 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-emerald-400" />
              Counter Teams
              {onlyOwned && (
                <span className="text-xs font-sans font-bold px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/35 text-emerald-300">
                  From Your Heroes
                </span>
              )}
            </h2>
            {isSelectionDirty && (
              <span className="text-xs text-amber-300">
                Enemy team changed — press <strong>Update Counters</strong> to refresh.
              </span>
            )}
          </div>

          {onlyOwned && ownedHeroes.length < 5 ? (
            <div className="rounded-2xl border border-amber-500/35 bg-amber-950/15 p-8 text-center space-y-3">
              <Users className="w-8 h-8 text-amber-400 mx-auto" />
              <p className="text-sm text-slate-200">
                You need at least <strong>5 owned heroes</strong> to build counter teams from your roster (currently {ownedHeroes.length}).
              </p>
              <button
                onClick={onOpenRoster}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold bg-amber-500 text-slate-950 hover:bg-amber-400 transition cursor-pointer"
              >
                Set My Heroes
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {suggestedTeams.map((team, idx) => {
                const isExpanded = Boolean(expandedCards[team.id]);
                const visibleMatches = isExpanded
                  ? team.counterMatches
                  : team.counterMatches.slice(0, 3);
                const pet = PET_MAP[team.recommendedPet.id];

                return (
                  <article
                    key={team.id}
                    className={`rounded-2xl border p-4 sm:p-5 transition ${
                      idx === 0
                        ? 'border-emerald-500/45 bg-gradient-to-b from-[#111e24] to-[#0e1422]'
                        : 'border-slate-800 bg-[#0e1422]'
                    }`}
                  >
                    {/* Header Row */}
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                      <div className="flex items-center gap-2.5">
                        <span
                          className={`px-2 py-0.5 rounded-md text-xs font-extrabold ${
                            idx === 0
                              ? 'bg-amber-500/20 text-amber-200 border border-amber-400/45'
                              : 'bg-slate-800 text-slate-300'
                          }`}
                        >
                          #{idx + 1}
                        </span>
                        <h3 className="text-sm sm:text-base font-bold text-slate-100">
                          {team.archetypeName}
                        </h3>
                        <span className="text-xs font-bold text-emerald-400">
                          {team.matchupPercent}%
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        <span
                          className={`px-2 py-0.5 rounded-full text-[11px] font-bold border ${
                            team.ownedCount === 5
                              ? 'bg-emerald-500/15 border-emerald-500/35 text-emerald-300'
                              : 'bg-slate-800/90 border-slate-700 text-amber-300'
                          }`}
                        >
                          {team.ownedCount}/5 Owned
                        </span>

                        {pet && (
                          <div
                            title={`Active Team Pet — ${team.recommendedPet.reason}`}
                            className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/35"
                          >
                            {pet.iconUrl && (
                              <img
                                src={pet.iconUrl}
                                alt={pet.name}
                                referrerPolicy="no-referrer"
                                className="w-5 h-5 rounded-full object-cover"
                              />
                            )}
                            <span className="text-[11px] text-slate-400 hidden sm:inline">
                              Team Pet:
                            </span>
                            <span className="text-xs font-bold text-amber-200">
                              {pet.name}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* 5 Large Counter Hero Portraits + Individual Patronage Pets */}
                    <div className="grid grid-cols-5 gap-2.5 sm:gap-4 mb-4">
                      {team.heroes.map((hid) => {
                        const h = HERO_MAP[hid];
                        if (!h) return null;
                        const isOwned = ownedSet.has(hid);
                        const pat = team.patronage[hid];
                        const patPet = pat ? PET_MAP[pat.petId] : null;
                        return (
                          <div key={hid} className="flex flex-col gap-1.5">
                            <button
                              type="button"
                              onClick={() => onInspectHero(hid)}
                              className="group block w-full cursor-pointer"
                              title={`Inspect ${h.name}`}
                            >
                              <HeroAvatar
                                hero={h}
                                size="fluid"
                                variant="ally"
                                owned={isOwned}
                                showOwnedBadge={!onlyOwned && isOwned}
                                showMissingOverlay={!onlyOwned && !isOwned}
                                showPosition
                                showNameOverlay
                              />
                            </button>

                            {pat && patPet ? (
                              <div
                                title={`${pat.petName} (${pat.skillName}): ${pat.reason}`}
                                className="flex items-center justify-center gap-1.5 px-1.5 py-1 rounded-lg bg-slate-950/90 border border-slate-800 hover:border-amber-500/40 transition"
                              >
                                {patPet.iconUrl && (
                                  <img
                                    src={patPet.iconUrl}
                                    alt={pat.petName}
                                    referrerPolicy="no-referrer"
                                    className="w-4 h-4 sm:w-5 sm:h-5 rounded-full object-cover shrink-0"
                                  />
                                )}
                                <span className="text-[10px] sm:text-[11px] font-semibold text-amber-200 truncate">
                                  {pat.petName}
                                </span>
                              </div>
                            ) : (
                              <div className="flex items-center justify-center px-1.5 py-1 rounded-lg bg-slate-950/50 border border-slate-800/60 text-[10px] text-slate-500">
                                No Pet
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>

                    {/* Expanded Patronage Pet Skill Breakdown */}
                    {isExpanded && Object.keys(team.patronage).length > 0 && (
                      <div className="mb-3 p-3 rounded-xl bg-slate-950/70 border border-slate-800/90 space-y-1.5">
                        <div className="text-[10px] font-bold uppercase tracking-wider text-amber-300">
                          Patronage Pet Assignments (Unique per Hero)
                        </div>
                        {team.heroes.map((hid) => {
                          const h = HERO_MAP[hid];
                          const pat = team.patronage[hid];
                          if (!h || !pat) return null;
                          return (
                            <div key={hid} className="text-xs text-slate-300 leading-snug">
                              <strong className="text-emerald-200">{h.name}</strong>{' '}
                              <span className="text-slate-500">←</span>{' '}
                              <strong className="text-amber-200">{pat.petName}</strong>{' '}
                              <span className="text-slate-400">({pat.skillName}):</span>{' '}
                              {pat.reason}
                            </div>
                          );
                        })}
                      </div>
                    )}

                    {/* Active Combo Note */}
                    {team.activeCombos.length > 0 && (
                      <div className="mb-2.5 flex items-start gap-2 px-3 py-2 rounded-xl bg-sky-500/10 border border-sky-500/20 text-xs text-slate-200">
                        <Layers className="w-3.5 h-3.5 text-sky-400 shrink-0 mt-0.5" />
                        <span>
                          <strong className="text-sky-200">
                            Combo ({team.activeCombos[0].name}):
                          </strong>{' '}
                          {team.activeCombos[0].beatsReason}
                        </span>
                      </div>
                    )}

                    {/* Concise Counter Reasons */}
                    {visibleMatches.length > 0 && (
                      <div className="space-y-1.5">
                        {visibleMatches.map((m, mIdx) => {
                          const our = HERO_MAP[m.ourHeroId];
                          const foe = HERO_MAP[m.enemyHeroId];
                          if (!our || !foe) return null;
                          return (
                            <div
                              key={`${m.ourHeroId}-${m.enemyHeroId}-${mIdx}`}
                              className="flex items-start gap-2 text-xs text-slate-300"
                            >
                              <span
                                className={`shrink-0 mt-0.5 px-1.5 py-0.5 rounded text-[9px] font-bold uppercase ${
                                  m.strength === 'hard'
                                    ? 'bg-emerald-500/20 text-emerald-300'
                                    : 'bg-sky-500/15 text-sky-300'
                                }`}
                              >
                                {m.strength}
                              </span>
                              <p className="leading-snug">
                                <strong className="text-emerald-200">{our.name}</strong> →{' '}
                                <strong className="text-rose-300">{foe.name}:</strong>{' '}
                                {m.reason}
                              </p>
                            </div>
                          );
                        })}

                        {(team.counterMatches.length > 3 || Object.keys(team.patronage).length > 0) && (
                          <button
                            type="button"
                            onClick={() =>
                              setExpandedCards((prev) => ({
                                ...prev,
                                [team.id]: !prev[team.id],
                              }))
                            }
                            className="inline-flex items-center gap-1 text-xs font-semibold text-amber-300 hover:text-amber-200 pt-1 cursor-pointer"
                          >
                            {isExpanded ? (
                              <>
                                <ChevronUp className="w-3.5 h-3.5" /> Show less
                              </>
                            ) : (
                              <>
                                <ChevronDown className="w-3.5 h-3.5" /> Patronage details
                                {team.counterMatches.length > 3
                                  ? ` & +${team.counterMatches.length - 3} more counters`
                                  : ''}
                              </>
                            )}
                          </button>
                        )}
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          )}
        </section>
      )}
    </div>
  );
};
