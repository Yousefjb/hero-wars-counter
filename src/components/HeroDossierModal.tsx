import React, { useEffect } from 'react';
import {
  Check,
  Layers,
  Plus,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Swords,
  X,
} from 'lucide-react';
import { HERO_MAP } from '../data/heroesIndex';
import { SYNERGY_COMBOS } from '../data/synergyCombos';
import type { HeroFull } from '../types/hero';
import { HeroAvatar, POSITION_SHORT, STAT_BADGE_STYLE } from './HeroAvatar';

interface HeroDossierModalProps {
  hero: HeroFull | null;
  onClose: () => void;
  onSelectHero: (heroId: string) => void;
  isOwned: boolean;
  onToggleOwned: (heroId: string) => void;
  isEnemy: boolean;
  onToggleEnemy: (heroId: string) => void;
  enemyFull: boolean;
}

export const HeroDossierModal: React.FC<HeroDossierModalProps> = ({
  hero,
  onClose,
  onSelectHero,
  isOwned,
  onToggleOwned,
  isEnemy,
  onToggleEnemy,
  enemyFull,
}) => {
  useEffect(() => {
    if (!hero) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [hero, onClose]);

  if (!hero) return null;

  const relatedCombos = SYNERGY_COMBOS.filter((c) => c.heroes.includes(hero.id));

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-fadeIn"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`${hero.name} Tactical Dossier`}
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl border border-amber-500/25 bg-[#0e1422] shadow-[0_24px_80px_rgba(0,0,0,0.85)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Hero Banner with Epic Art */}
        <div className="relative overflow-hidden border-b border-slate-800/90 px-6 py-6">
          {hero.epicArtUrl && (
            <img
              src={hero.epicArtUrl}
              alt=""
              referrerPolicy="no-referrer"
              className="pointer-events-none absolute right-0 top-0 h-full w-2/3 object-cover object-top opacity-20 [mask-image:linear-gradient(to_left,black,transparent)]"
            />
          )}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0e1422] via-[#0e1422]/85 to-transparent" />

          <button
            onClick={onClose}
            aria-label="Close hero details"
            className="absolute top-4 right-4 z-10 p-2 rounded-xl bg-slate-900/80 border border-slate-700/70 text-slate-300 hover:text-white hover:border-slate-500 transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="relative z-10 flex flex-col sm:flex-row sm:items-center gap-5">
            <HeroAvatar hero={hero} size="lg" owned={isOwned} showOwnedBadge />
            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2 mb-1.5">
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-amber-100 tracking-wide">
                  {hero.name}
                </h2>
                <span className="px-2 py-0.5 rounded-md text-xs font-extrabold bg-amber-500/20 text-amber-300 border border-amber-500/40">
                  Tier {hero.meta.tier}
                </span>
                <span
                  className={`px-2 py-0.5 rounded-md text-xs font-semibold border ${
                    STAT_BADGE_STYLE[hero.mainStat] ?? 'bg-slate-800 text-slate-300 border-slate-700'
                  }`}
                >
                  {hero.mainStat}
                </span>
                <span className="px-2 py-0.5 rounded-md text-xs font-semibold bg-slate-800/90 text-slate-300 border border-slate-700">
                  {POSITION_SHORT[hero.position]} Line
                </span>
                {hero.roles.map((r) => (
                  <span
                    key={r}
                    className="px-2 py-0.5 rounded-md text-xs font-medium bg-indigo-500/15 text-indigo-200 border border-indigo-500/30"
                  >
                    {r}
                  </span>
                ))}
              </div>

              <p className="text-sm text-slate-300 leading-relaxed max-w-2xl mb-4">
                {hero.meta.summary}
              </p>

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  onClick={() => onToggleOwned(hero.id)}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold border transition cursor-pointer ${
                    isOwned
                      ? 'bg-emerald-500/20 border-emerald-500/50 text-emerald-200 hover:bg-emerald-500/30'
                      : 'bg-slate-800/90 border-slate-700 text-slate-200 hover:border-emerald-500/50 hover:text-emerald-200'
                  }`}
                >
                  {isOwned ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  {isOwned ? 'Owned in My Roster' : 'Add to My Roster'}
                </button>

                <button
                  onClick={() => onToggleEnemy(hero.id)}
                  disabled={!isEnemy && enemyFull}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold border transition cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed ${
                    isEnemy
                      ? 'bg-rose-500/25 border-rose-500/60 text-rose-200 hover:bg-rose-500/35'
                      : 'bg-slate-800/90 border-slate-700 text-slate-200 hover:border-rose-500/50 hover:text-rose-200'
                  }`}
                >
                  <Swords className="w-4 h-4" />
                  {isEnemy
                    ? 'Remove from Enemy Team'
                    : enemyFull
                    ? 'Enemy Team Full (5/5)'
                    : 'Add to Enemy Team'}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Main Body */}
        <div className="p-6 space-y-6">
          {/* Counters & Countered By Two-Column Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Strong Against */}
            <div className="rounded-xl border border-emerald-500/25 bg-emerald-950/15 p-4">
              <div className="flex items-center gap-2 mb-3">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <h3 className="text-sm font-bold uppercase tracking-wider text-emerald-300">
                  Strong Against ({hero.meta.counters.length})
                </h3>
              </div>
              {hero.meta.counters.length === 0 ? (
                <p className="text-xs text-slate-400">
                  General utility hero without narrow single-target counters.
                </p>
              ) : (
                <div className="space-y-2.5 max-h-72 overflow-y-auto pr-1">
                  {hero.meta.counters.map((rel) => {
                    const target = HERO_MAP[rel.targetId];
                    if (!target) return null;
                    return (
                      <div
                        key={rel.targetId}
                        onClick={() => onSelectHero(target.id)}
                        className="flex items-start gap-3 p-2.5 rounded-lg bg-slate-900/75 border border-slate-800 hover:border-emerald-500/40 transition cursor-pointer"
                      >
                        <HeroAvatar hero={target} size="xs" />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2 mb-0.5">
                            <span className="text-xs font-bold text-slate-100">
                              {target.name}
                            </span>
                            <span
                              className={`px-1.5 py-0.5 rounded text-[10px] font-bold uppercase ${
                                rel.strength === 'hard'
                                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                                  : 'bg-sky-500/15 text-sky-300 border border-sky-500/30'
                              }`}
                            >
                              {rel.strength} counter
                            </span>
                          </div>
                          <p className="text-xs text-slate-400 leading-snug">
                            {rel.reason}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Countered By */}
            <div className="rounded-xl border border-rose-500/25 bg-rose-950/15 p-4">
              <div className="flex items-center gap-2 mb-3">
                <ShieldAlert className="w-4 h-4 text-rose-400" />
                <h3 className="text-sm font-bold uppercase tracking-wider text-rose-300">
                  Countered By ({hero.counteredBy.length})
                </h3>
              </div>
              {hero.counteredBy.length === 0 ? (
                <p className="text-xs text-slate-400">
                  No major direct hard counters recorded — focus on countering their teammates.
                </p>
              ) : (
                <div className="space-y-2.5 max-h-72 overflow-y-auto pr-1">
                  {hero.counteredBy.map((rel) => {
                    const attacker = HERO_MAP[rel.targetId];
                    if (!attacker) return null;
                    return (
                      <div
                        key={rel.targetId}
                        onClick={() => onSelectHero(attacker.id)}
                        className="flex items-start gap-3 p-2.5 rounded-lg bg-slate-900/75 border border-slate-800 hover:border-rose-500/40 transition cursor-pointer"
                      >
                        <HeroAvatar hero={attacker} size="xs" />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2 mb-0.5">
                            <span className="text-xs font-bold text-slate-100">
                              {attacker.name}
                            </span>
                            <span
                              className={`px-1.5 py-0.5 rounded text-[10px] font-bold uppercase ${
                                rel.strength === 'hard'
                                  ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                                  : 'bg-amber-500/15 text-amber-300 border border-amber-500/30'
                              }`}
                            >
                              {rel.strength} counter
                            </span>
                          </div>
                          <p className="text-xs text-slate-400 leading-snug">
                            {rel.reason}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          {/* Synergy Combos involving this hero */}
          {relatedCombos.length > 0 && (
            <div className="rounded-xl border border-amber-500/25 bg-amber-950/10 p-4">
              <div className="flex items-center gap-2 mb-3">
                <Layers className="w-4 h-4 text-amber-400" />
                <h3 className="text-sm font-bold uppercase tracking-wider text-amber-300">
                  Winning Hero Combinations ({relatedCombos.length})
                </h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {relatedCombos.map((combo) => (
                  <div
                    key={combo.id}
                    className="rounded-lg bg-slate-900/80 border border-slate-800 p-3 space-y-2"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-bold text-amber-200">{combo.name}</span>
                      <span className="text-[10px] font-bold uppercase px-1.5 py-0.5 rounded bg-amber-500/15 text-amber-300 border border-amber-500/30">
                        {combo.archetype}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      {combo.heroes.map((hid) => {
                        const h = HERO_MAP[hid];
                        if (!h) return null;
                        return (
                          <button
                            key={hid}
                            onClick={() => onSelectHero(hid)}
                            className="cursor-pointer hover:scale-105 transition"
                            title={h.name}
                          >
                            <HeroAvatar hero={h} size="xs" />
                          </button>
                        );
                      })}
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      <span className="text-emerald-400 font-semibold">Beats: </span>
                      {combo.beatsReason}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Dominion Era Patronage Pets & Skills */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            <div className="lg:col-span-2 rounded-xl border border-slate-800 bg-slate-900/50 p-4">
              <div className="flex items-center gap-2 mb-3">
                <Sparkles className="w-4 h-4 text-sky-400" />
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-200">
                  Dominion Era Skills
                </h3>
              </div>
              <div className="space-y-3">
                {hero.skills.map((skill, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-3 p-2.5 rounded-lg bg-slate-950/60 border border-slate-800/80"
                  >
                    {skill.iconUrl && (
                      <img
                        src={skill.iconUrl}
                        alt={skill.name}
                        referrerPolicy="no-referrer"
                        className="w-10 h-10 rounded-lg border border-slate-700 shrink-0 object-cover"
                      />
                    )}
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-slate-100 mb-0.5">
                        {skill.name}
                      </div>
                      <p className="text-xs text-slate-400 leading-relaxed whitespace-pre-line">
                        {skill.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              {/* Patronage Pets */}
              {hero.patronagePets.length > 0 && (
                <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-4">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300 mb-3">
                    Compatible Patronage Pets
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {hero.patronagePets.map((pet) => (
                      <div
                        key={pet.id}
                        className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg bg-slate-950/80 border border-slate-800"
                      >
                        {pet.iconUrl && (
                          <img
                            src={pet.iconUrl}
                            alt={pet.name}
                            referrerPolicy="no-referrer"
                            className="w-6 h-6 rounded-full object-cover"
                          />
                        )}
                        <span className="text-xs font-semibold text-slate-200">
                          {pet.name}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Key Max Stats */}
              <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-4">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300 mb-3">
                  Max Stats Snapshot
                </h3>
                <div className="grid grid-cols-2 gap-2">
                  {Object.entries(hero.maxStats)
                    .slice(0, 8)
                    .map(([k, v]) => (
                      <div
                        key={k}
                        className="px-2.5 py-1.5 rounded-lg bg-slate-950/70 border border-slate-800/70"
                      >
                        <div className="text-[10px] text-slate-400 truncate">{k}</div>
                        <div className="text-xs font-bold text-amber-200">
                          {typeof v === 'number' ? v.toLocaleString() : v}
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
