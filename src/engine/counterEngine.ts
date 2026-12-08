import { HEROES, HERO_MAP, sortTeamByPosition } from '../data/heroesIndex';
import { SYNERGY_COMBOS } from '../data/synergyCombos';
import type {
  ArchetypeThreat,
  CounterMatchDetail,
  HeroFull,
  HeroTag,
  SuggestedCounterTeam,
  SynergyCombo,
  TeamWarning,
} from '../types/hero';

interface ThreatMeta {
  label: string;
  minCount: number;
  counterHint: string;
}

const THREAT_DEFINITIONS: Partial<Record<HeroTag, ThreatMeta>> = {
  magic_damage: {
    label: 'Heavy Magic Burst',
    minCount: 2,
    counterHint: 'Isaac, Rufus, Cornelius, Phobos, or Folio',
  },
  crit_reliant: {
    label: 'Critical Hit Engine',
    minCount: 1,
    counterHint: 'Helios (Flaming Retribution) or Amira (Crit Fumble)',
  },
  dodge: {
    label: 'High Dodge / Evasion',
    minCount: 1,
    counterHint: 'Lyria, Heidi (Pure), Polaris (True Freeze), or Magic burst',
  },
  resurrection: {
    label: 'Resurrection Mechanics',
    minCount: 1,
    counterHint: 'Morrigan (Necromancy) or Cascade (Hydrokinesis)',
  },
  heavy_heal: {
    label: 'Heavy Healing / Sustain',
    minCount: 2,
    counterHint: 'Celeste (Cursed Flame), Cascade, Biscuit pet, or Yasmine',
  },
  control: {
    label: 'Control / Stun Heavy',
    minCount: 2,
    counterHint: 'Sebastian (Ode to Serenity), Julius, or Khorus pet',
  },
  multi_hit: {
    label: 'Rapid Multi-Hit / AoE',
    minCount: 2,
    counterHint: 'Corvus (Altar of Souls), Lian (Charm), or Alvanor',
  },
  displacement: {
    label: 'Knock-up / Displacement',
    minCount: 1,
    counterHint: 'Andvari (Living Earth anchor)',
  },
  shielding: {
    label: 'Shield Wall',
    minCount: 2,
    counterHint: 'Heidi (Pure DoT), Iris (Expose Soul), or Augustus',
  },
  backline_diver: {
    label: 'Backline Assassin / Diver',
    minCount: 1,
    counterHint: 'Corvus, Guus (Guardian Goose), Dorian, or Aidan',
  },
  bonus_energy: {
    label: 'Bonus Energy Acceleration',
    minCount: 1,
    counterHint: 'Satori (Fox Fire Marks) or Jorgen',
  },
  anti_magic: {
    label: 'Anti-Magic Defense',
    minCount: 1,
    counterHint: 'Pure Physical carries (Dante, Lara, Artemis, Yasmine) or Heidi (Pure)',
  },
};

export function analyzeEnemyThreats(enemyIds: string[]): ArchetypeThreat[] {
  const enemies = enemyIds.map((id) => HERO_MAP[id]).filter(Boolean);
  if (enemies.length === 0) return [];

  const threats: ArchetypeThreat[] = [];
  for (const [tagKey, def] of Object.entries(THREAT_DEFINITIONS) as [HeroTag, ThreatMeta][]) {
    const matching = enemies.filter((e) => e.meta.tags.includes(tagKey));
    if (matching.length >= def.minCount) {
      threats.push({
        tag: tagKey,
        label: def.label,
        count: matching.length,
        heroIds: matching.map((m) => m.id),
        recommendedCounterHint: def.counterHint,
      });
    }
  }

  // Sort by significance (count + priority)
  threats.sort((a, b) => b.count - a.count);
  return threats.slice(0, 6);
}

export interface IndividualCounterPick {
  heroId: string;
  score: number;
  matches: CounterMatchDetail[];
  archetypeReasons: string[];
  warnings: TeamWarning[];
}

const ARCHETYPE_COUNTER_RULES: {
  ourTag: HeroTag;
  enemyTag: HeroTag;
  pointsPerEnemy: number;
  maxPoints: number;
  label: string;
}[] = [
  { ourTag: 'anti_magic', enemyTag: 'magic_damage', pointsPerEnemy: 12, maxPoints: 32, label: 'Shuts down enemy magic damage' },
  { ourTag: 'anti_crit', enemyTag: 'crit_reliant', pointsPerEnemy: 18, maxPoints: 34, label: 'Punishes enemy critical hits' },
  { ourTag: 'anti_dodge', enemyTag: 'dodge', pointsPerEnemy: 17, maxPoints: 30, label: 'Bypasses or strips enemy Dodge' },
  { ourTag: 'anti_revive', enemyTag: 'resurrection', pointsPerEnemy: 22, maxPoints: 34, label: 'Blocks enemy resurrections' },
  { ourTag: 'anti_heal', enemyTag: 'heavy_heal', pointsPerEnemy: 13, maxPoints: 26, label: 'Counters enemy healing sustain' },
  { ourTag: 'anti_control', enemyTag: 'control', pointsPerEnemy: 13, maxPoints: 28, label: 'Protects team from stuns & debuffs' },
  { ourTag: 'anti_displacement', enemyTag: 'displacement', pointsPerEnemy: 18, maxPoints: 28, label: 'Anchors allies against knock-ups & pulls' },
  { ourTag: 'anti_multihit', enemyTag: 'multi_hit', pointsPerEnemy: 12, maxPoints: 26, label: 'Punishes rapid multi-hit & AoE attacks' },
  { ourTag: 'anti_energy', enemyTag: 'bonus_energy', pointsPerEnemy: 15, maxPoints: 26, label: 'Punishes or stalls bonus energy gain' },
  { ourTag: 'anti_armor', enemyTag: 'high_armor', pointsPerEnemy: 10, maxPoints: 20, label: 'Shreds high-armor frontlines' },
  { ourTag: 'pure_damage', enemyTag: 'shielding', pointsPerEnemy: 8, maxPoints: 18, label: 'Pure damage cuts through shields & defenses' },
  { ourTag: 'pure_damage', enemyTag: 'dodge', pointsPerEnemy: 10, maxPoints: 20, label: 'Pure damage ignores Dodge' },
  { ourTag: 'physical_damage', enemyTag: 'anti_magic', pointsPerEnemy: 10, maxPoints: 20, label: 'Physical attacks bypass anti-magic barriers' },
];

export function scoreHeroAgainstEnemies(
  hero: HeroFull,
  enemyIds: string[]
): IndividualCounterPick {
  const enemies = enemyIds.map((id) => HERO_MAP[id]).filter(Boolean);
  let score = 0;
  const matches: CounterMatchDetail[] = [];
  const archetypeReasons: string[] = [];
  const warnings: TeamWarning[] = [];

  // 1. Direct counters (our hero -> enemy hero)
  for (const enemy of enemies) {
    const direct = hero.meta.counters.find((c) => c.targetId === enemy.id);
    if (direct) {
      const pts = direct.strength === 'hard' ? 34 : 16;
      // Bonus for countering enemy carries/tanks
      const priorityBonus = enemy.meta.isCarry ? 5 : enemy.meta.canTank ? 3 : 0;
      score += pts + priorityBonus;
      matches.push({
        ourHeroId: hero.id,
        enemyHeroId: enemy.id,
        strength: direct.strength,
        reason: direct.reason,
      });
    }
  }

  // 2. Archetype / mechanic alignment
  for (const rule of ARCHETYPE_COUNTER_RULES) {
    if (hero.meta.tags.includes(rule.ourTag)) {
      const matchingEnemies = enemies.filter((e) => e.meta.tags.includes(rule.enemyTag));
      if (matchingEnemies.length > 0) {
        const gained = Math.min(rule.maxPoints, matchingEnemies.length * rule.pointsPerEnemy);
        score += gained;
        archetypeReasons.push(rule.label);
      }
    }
  }

  // 3. Anti-self-counter check (enemy hero -> our hero)
  for (const enemy of enemies) {
    const threat = enemy.meta.counters.find((c) => c.targetId === hero.id);
    if (threat) {
      const penalty = threat.strength === 'hard' ? 30 : 11;
      score -= penalty;
      warnings.push({
        ourHeroId: hero.id,
        enemyHeroId: enemy.id,
        strength: threat.strength,
        reason: threat.reason,
      });
    }
  }

  // 4. Special Dominion Era cross-archetype penalties
  const enemyHasIsaac = enemyIds.includes('isaac');
  const enemyHasHelios = enemyIds.includes('helios');
  const enemyHasRufus = enemyIds.includes('rufus');
  const enemyMagicCount = enemies.filter((e) => e.meta.tags.includes('magic_damage')).length;

  if (enemyHasIsaac && hero.meta.damageType === 'magic' && !hero.meta.tags.includes('pure_damage')) {
    score -= 14;
  }
  if (enemyHasHelios && hero.meta.tags.includes('crit_reliant') && hero.meta.isCarry) {
    score -= 18;
  }
  if (enemyHasRufus && hero.meta.damageType === 'magic' && !hero.meta.tags.includes('anti_revive')) {
    score -= 10;
  }
  if (hero.id === 'rufus' && enemyMagicCount === 0 && enemies.length >= 2) {
    score -= 22; // Rufus is weak vs pure physical teams
  }
  if (hero.id === 'isaac' && enemyMagicCount === 0 && enemies.length >= 2) {
    score -= 14; // Isaac barely charges vs zero magic
  }

  // 5. Dominion Era Tier bonus
  const tierBonus: Record<string, number> = { S: 7, A: 4, B: 1, C: -2 };
  score += tierBonus[hero.meta.tier] ?? 0;

  return {
    heroId: hero.id,
    score,
    matches,
    archetypeReasons: [...new Set(archetypeReasons)],
    warnings,
  };
}

export function getTopIndividualCounters(
  enemyIds: string[],
  allowedHeroIds?: Set<string>,
  limit = 10
): IndividualCounterPick[] {
  if (enemyIds.length === 0) return [];
  const pool = HEROES.filter((h) => !allowedHeroIds || allowedHeroIds.has(h.id));
  return pool
    .map((h) => scoreHeroAgainstEnemies(h, enemyIds))
    .filter((p) => p.score > 10 || p.matches.length > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);
}

function chooseRecommendedPet(
  teamIds: string[],
  enemyIds: string[],
  activeCombos: SynergyCombo[]
): { id: string; name: string; reason: string } {
  const team = teamIds.map((id) => HERO_MAP[id]).filter(Boolean);
  const enemies = enemyIds.map((id) => HERO_MAP[id]).filter(Boolean);

  const enemyHealCount = enemies.filter((e) => e.meta.tags.includes('heavy_heal')).length;
  const enemyControlCount = enemies.filter((e) => e.meta.tags.includes('control')).length;
  const enemyMagicCount = enemies.filter((e) => e.meta.tags.includes('magic_damage')).length;
  const teamDodgeCount = team.filter((h) => h.meta.tags.includes('dodge')).length;
  const teamPureCount = team.filter((h) => h.meta.tags.includes('pure_damage')).length;
  const teamControlCount = team.filter((h) => h.meta.tags.includes('control')).length;

  if (enemyHealCount >= 2 || enemyIds.includes('mushy_and_shroom') || enemyIds.includes('guus')) {
    return {
      id: 'biscuit',
      name: 'Biscuit',
      reason: 'Frostbite storm blocks enemy healing across sustain-heavy defenders.',
    };
  }
  if (enemyControlCount >= 2 || enemyMagicCount >= 3 || enemyIds.includes('polaris')) {
    return {
      id: 'khorus',
      name: 'Khorus',
      reason: 'Magic shields absorb magic burst and reflect/block enemy control effects.',
    };
  }
  if (teamDodgeCount >= 2 || teamIds.includes('dante')) {
    return {
      id: 'cain',
      name: 'Cain',
      reason: 'Boosts team Dodge and accelerates energy gain whenever frontline dodges.',
    };
  }
  if (teamPureCount >= 2 || teamIds.includes('heidi') || teamIds.includes('sebastian')) {
    return {
      id: 'albus',
      name: 'Albus',
      reason: 'Amplifies pure damage across the team and blasts high-priority enemies.',
    };
  }
  if (teamControlCount >= 2 && (teamIds.includes('polaris') || teamIds.includes('arachne'))) {
    return {
      id: 'mara',
      name: 'Mara',
      reason: 'Extends stun and control durations to lock down the enemy team.',
    };
  }
  if (activeCombos.length > 0 && activeCombos[0].recommendedPet) {
    const petId = activeCombos[0].recommendedPet;
    const cap = petId.charAt(0).toUpperCase() + petId.slice(1);
    return {
      id: petId,
      name: cap,
      reason: `Optimal synergy pet for the ${activeCombos[0].name} core.`,
    };
  }
  return {
    id: 'axel',
    name: 'Axel',
    reason: 'Distributes lethal burst damage evenly across the team so nobody gets one-shot.',
  };
}

function evaluateCandidateTeam(
  heroIds: string[],
  enemyIds: string[],
  pickScoreMap: Map<string, IndividualCounterPick>,
  ownedSet: Set<string>
): SuggestedCounterTeam {
  const ordered = sortTeamByPosition(heroIds);
  const teamHeroes = ordered.map((id) => HERO_MAP[id]).filter(Boolean);
  const enemies = enemyIds.map((id) => HERO_MAP[id]).filter(Boolean);

  let totalScore = 0;
  const counterMatches: CounterMatchDetail[] = [];
  const rawWarnings: TeamWarning[] = [];
  const coveredEnemies = new Set<string>();
  const archetypeSet = new Set<string>();

  for (const h of teamHeroes) {
    const pick = pickScoreMap.get(h.id) ?? scoreHeroAgainstEnemies(h, enemyIds);
    totalScore += pick.score;
    for (const m of pick.matches) {
      counterMatches.push(m);
      coveredEnemies.add(m.enemyHeroId);
    }
    for (const a of pick.archetypeReasons) {
      archetypeSet.add(a);
    }
    for (const w of pick.warnings) {
      rawWarnings.push(w);
    }
  }

  // Mitigate certain warnings when our team contains the exact tactical answer!
  const hasDorian = ordered.includes('dorian');
  const hasMorriganOrCascade = ordered.includes('morrigan') || ordered.includes('cascade');
  const hasSebastian = ordered.includes('sebastian');

  const warnings = rawWarnings.filter((w) => {
    if (w.enemyHeroId === 'corvus' && hasDorian && (w.ourHeroId === 'heidi' || w.ourHeroId === 'iris' || w.ourHeroId === 'orion')) {
      totalScore += 18; // Dorian neutralizes Altar threat for vampirism carries!
      return false;
    }
    if (w.enemyHeroId === 'rufus' && hasMorriganOrCascade) {
      totalScore += 14;
      return false;
    }
    if (
      hasSebastian &&
      ['polaris', 'jorgen', 'arachne', 'lian', 'folio', 'phobos'].includes(w.enemyHeroId) &&
      w.strength === 'soft'
    ) {
      totalScore += 8;
      return false;
    }
    return true;
  });

  // Coverage bonus: rewarding countering multiple distinct enemies
  totalScore += coveredEnemies.size * 14;

  // Active Synergy Combos (sort largest / S-tier combos first so 3-hero cores headline!)
  const teamSet = new Set(ordered);
  const activeCombos = SYNERGY_COMBOS.filter((combo) =>
    combo.heroes.every((hid) => teamSet.has(hid))
  ).sort((a, b) => {
    if (b.heroes.length !== a.heroes.length) return b.heroes.length - a.heroes.length;
    if (a.tier !== b.tier) return a.tier === 'S' ? -1 : 1;
    return b.beatsHeroes.length - a.beatsHeroes.length;
  });

  for (const combo of activeCombos) {
    totalScore += combo.tier === 'S' ? 28 : 18;
    const beatenEnemies = enemies.filter((e) => combo.beatsHeroes.includes(e.id));
    totalScore += beatenEnemies.length * 14;

    // Penalize if the combo itself is directly countered by enemies
    const comboCounters = enemies.filter((e) => combo.counteredBy.includes(e.id));
    totalScore -= comboCounters.length * 12;
  }

  // Team Composition & Balance Validation
  const tankCount = teamHeroes.filter((h) => h.meta.canTank).length;
  const frontCount = teamHeroes.filter((h) => h.position === 'front_line').length;
  const carryCount = teamHeroes.filter((h) => h.meta.isCarry).length;
  const sustainCount = teamHeroes.filter((h) => h.meta.isSustain).length;
  const healerCount = teamHeroes.filter((h) => h.roles.includes('Healer')).length;

  // Must have frontline durability
  if (tankCount >= 1) {
    totalScore += 22;
  } else if (frontCount >= 1) {
    totalScore += 6;
  } else {
    totalScore -= 42;
  }

  // Avoid stacking 3+ pure tanks
  const pureTankCount = teamHeroes.filter((h) => h.roles.includes('Tank')).length;
  if (pureTankCount >= 3) totalScore -= 28;
  if (pureTankCount === 2 && carryCount < 1) totalScore -= 18;

  // Must have real damage output
  if (carryCount >= 1 && carryCount <= 3) {
    totalScore += 20;
  } else if (carryCount === 0) {
    totalScore -= 38;
  } else {
    totalScore -= 6;
  }

  // Sustain / protection check
  if (sustainCount >= 1) {
    totalScore += 16;
  } else {
    totalScore -= 18;
  }
  if (healerCount >= 3) {
    totalScore -= 18;
  }

  // Avoid putting 2 conflicting damage types with zero synergy vs Isaac/Rufus
  const hasAntiMagicPhysical =
    enemies.some((e) => e.id === 'isaac' || e.id === 'rufus') &&
    teamHeroes.every((h) => h.meta.damageType !== 'magic' || h.meta.tags.includes('pure_damage') || h.meta.tags.includes('anti_revive'));
  if (hasAntiMagicPhysical && enemies.some((e) => e.id === 'isaac' || e.id === 'rufus')) {
    totalScore += 16;
    archetypeSet.add('Cleanly avoids feeding enemy anti-magic defenses');
  }

  // Sort counter matches: hard first
  counterMatches.sort((a, b) => {
    if (a.strength !== b.strength) return a.strength === 'hard' ? -1 : 1;
    return a.ourHeroId.localeCompare(b.ourHeroId);
  });

  // Compute human-friendly Matchup % using a smooth saturating curve so #1-#5 differentiate cleanly
  const enemyScale = Math.max(1, enemies.length);
  const midpoint = 140 + enemyScale * 58;
  const ratio = Math.max(0, totalScore) / (Math.max(0, totalScore) + midpoint);
  const matchupPercent = Math.max(58, Math.min(97, Math.round(52 + ratio * 52)));

  let rating: SuggestedCounterTeam['rating'] = 'B';
  if (matchupPercent >= 92) rating = 'S+';
  else if (matchupPercent >= 86) rating = 'S';
  else if (matchupPercent >= 79) rating = 'A+';
  else if (matchupPercent >= 72) rating = 'A';

  // Archetype display title
  let archetypeName = 'Tactical Counter Squad';
  if (activeCombos.length > 0) {
    archetypeName = activeCombos[0].name;
  } else {
    const primaryCarry = teamHeroes.find((h) => h.meta.isCarry);
    const primaryCounter = counterMatches[0] ? HERO_MAP[counterMatches[0].ourHeroId] : null;
    if (primaryCounter && primaryCarry && primaryCounter.id !== primaryCarry.id) {
      archetypeName = `${primaryCounter.name} + ${primaryCarry.name} Counter Core`;
    } else if (primaryCarry) {
      archetypeName = `${primaryCarry.name} Counter Lineup`;
    }
  }

  const missingHeroIds = ordered.filter((id) => !ownedSet.has(id));
  const ownedCount = ordered.length - missingHeroIds.length;
  const recommendedPet = chooseRecommendedPet(ordered, enemyIds, activeCombos);

  return {
    id: ordered.join('-'),
    archetypeName,
    heroes: ordered,
    score: totalScore,
    matchupPercent,
    rating,
    activeCombos,
    counterMatches,
    archetypeNeutralized: [...archetypeSet].slice(0, 5),
    warnings,
    recommendedPet,
    ownedCount,
    missingHeroIds,
  };
}

/**
 * Greedily completes a seed list of heroes up to 5 heroes from the candidate pool,
 * preserving tank + carry + sustain balance and maximizing counter score + synergy.
 */
function completeTeamFromSeed(
  seedIds: string[],
  pool: HeroFull[],
  enemyIds: string[],
  pickScoreMap: Map<string, IndividualCounterPick>,
  excludeIds: Set<string> = new Set()
): string[] | null {
  const chosen = [...new Set(seedIds)].filter((id) => pool.some((h) => h.id === id));
  const chosenSet = new Set(chosen);

  while (chosen.length < 5) {
    const currentHeroes = chosen.map((id) => HERO_MAP[id]).filter(Boolean);
    const hasTank = currentHeroes.some((h) => h.meta.canTank);
    const hasCarry = currentHeroes.some((h) => h.meta.isCarry);
    const hasSustain = currentHeroes.some((h) => h.meta.isSustain);
    const pureTanks = currentHeroes.filter((h) => h.roles.includes('Tank')).length;
    const healers = currentHeroes.filter((h) => h.roles.includes('Healer')).length;
    const slotsLeft = 5 - chosen.length;

    let bestId: string | null = null;
    let bestDelta = -Infinity;

    for (const candidate of pool) {
      if (chosenSet.has(candidate.id) || excludeIds.has(candidate.id)) continue;

      const pick = pickScoreMap.get(candidate.id)!;
      let delta = pick.score;

      // Strong structural guidance when few slots remain
      if (!hasTank && candidate.meta.canTank) {
        delta += slotsLeft <= 2 ? 48 : 26;
      }
      if (!hasCarry && candidate.meta.isCarry) {
        delta += slotsLeft <= 2 ? 44 : 24;
      }
      if (!hasSustain && candidate.meta.isSustain) {
        delta += slotsLeft <= 2 ? 32 : 18;
      }

      // Discourage bloated roles
      if (pureTanks >= 1 && candidate.roles.includes('Tank')) delta -= 22;
      if (healers >= 2 && candidate.roles.includes('Healer')) delta -= 24;

      // Synergy bonus if adding candidate completes a combo!
      for (const combo of SYNERGY_COMBOS) {
        if (combo.heroes.includes(candidate.id)) {
          const otherMembersPresent = combo.heroes.filter(
            (hid) => hid !== candidate.id && chosenSet.has(hid)
          ).length;
          if (otherMembersPresent === combo.heroes.length - 1) {
            delta += combo.tier === 'S' ? 28 : 18;
            // Extra bonus if this combo directly beats an enemy
            if (combo.beatsHeroes.some((e) => enemyIds.includes(e))) {
              delta += 14;
            }
          } else if (otherMembersPresent >= 1) {
            delta += 8;
          }
        }
      }

      // Bonus for covering an enemy hero not yet countered by chosen team
      const alreadyCountered = new Set<string>();
      for (const id of chosen) {
        for (const m of pickScoreMap.get(id)?.matches ?? []) {
          alreadyCountered.add(m.enemyHeroId);
        }
      }
      for (const m of pick.matches) {
        if (!alreadyCountered.has(m.enemyHeroId)) {
          delta += m.strength === 'hard' ? 16 : 8;
        }
      }

      if (delta > bestDelta) {
        bestDelta = delta;
        bestId = candidate.id;
      }
    }

    if (!bestId) return null;
    chosen.push(bestId);
    chosenSet.add(bestId);
  }

  return chosen;
}

export interface SuggestOptions {
  enemyIds: string[];
  ownedHeroIds: string[];
  onlyOwned: boolean;
  maxTeams?: number;
}

export function suggestCounterTeams({
  enemyIds,
  ownedHeroIds,
  onlyOwned,
  maxTeams = 5,
}: SuggestOptions): SuggestedCounterTeam[] {
  if (enemyIds.length === 0) return [];

  const ownedSet = new Set(ownedHeroIds);
  const pool = onlyOwned
    ? HEROES.filter((h) => ownedSet.has(h.id))
    : HEROES;

  if (pool.length < 5) return [];

  const poolSet = new Set(pool.map((h) => h.id));

  // Precompute individual scores for every hero in the pool
  const pickScoreMap = new Map<string, IndividualCounterPick>();
  for (const h of pool) {
    pickScoreMap.set(h.id, scoreHeroAgainstEnemies(h, enemyIds));
  }

  const candidateTeamsMap = new Map<string, SuggestedCounterTeam>();

  const registerTeam = (teamIds: string[] | null) => {
    if (!teamIds || teamIds.length !== 5) return;
    const key = [...teamIds].sort().join('|');
    if (candidateTeamsMap.has(key)) return;
    const evaluated = evaluateCandidateTeam(teamIds, enemyIds, pickScoreMap, ownedSet);
    candidateTeamsMap.set(key, evaluated);
  };

  // Strategy 1: Seed from every viable Synergy Combo available in the allowed pool
  const viableCombos = SYNERGY_COMBOS.filter((c) => c.heroes.every((hid) => poolSet.has(hid)));
  const scoredCombos = viableCombos
    .map((combo) => {
      const memberScore = combo.heroes.reduce(
        (sum, hid) => sum + (pickScoreMap.get(hid)?.score ?? 0),
        0
      );
      const beatsCount = combo.beatsHeroes.filter((e) => enemyIds.includes(e)).length;
      const counterPenalty = combo.counteredBy.filter((e) => enemyIds.includes(e)).length;
      return {
        combo,
        rank: memberScore + beatsCount * 22 - counterPenalty * 16 + (combo.tier === 'S' ? 12 : 4),
      };
    })
    .sort((a, b) => b.rank - a.rank);

  for (const { combo } of scoredCombos.slice(0, 18)) {
    registerTeam(completeTeamFromSeed(combo.heroes, pool, enemyIds, pickScoreMap));
  }

  // Strategy 2: Seed from top individual counter anchors (vital when user has a custom/smaller roster!)
  const sortedPool = [...pool].sort(
    (a, b) => (pickScoreMap.get(b.id)?.score ?? 0) - (pickScoreMap.get(a.id)?.score ?? 0)
  );

  // Build pure optimal counter team + variations excluding top anchor to ensure diversity
  for (let i = 0; i < Math.min(8, sortedPool.length); i++) {
    registerTeam(completeTeamFromSeed([sortedPool[i].id], pool, enemyIds, pickScoreMap));
  }

  // Pair top counter tanks with top counter carries
  const topTanks = sortedPool.filter((h) => h.meta.canTank).slice(0, 5);
  const topCarries = sortedPool.filter((h) => h.meta.isCarry).slice(0, 5);
  for (const t of topTanks) {
    for (const c of topCarries) {
      if (t.id !== c.id) {
        registerTeam(completeTeamFromSeed([t.id, c.id], pool, enemyIds, pickScoreMap));
      }
    }
  }

  // Also try excluding the #1 most over-represented hero from a secondary pass to guarantee diverse options
  if (sortedPool.length >= 8) {
    const excludeTop = new Set([sortedPool[0].id]);
    registerTeam(completeTeamFromSeed([sortedPool[1].id], pool, enemyIds, pickScoreMap, excludeTop));
    if (sortedPool.length >= 10) {
      const excludeTopTwo = new Set([sortedPool[0].id, sortedPool[1].id]);
      registerTeam(completeTeamFromSeed([sortedPool[2].id], pool, enemyIds, pickScoreMap, excludeTopTwo));
    }
  }

  const allCandidates = [...candidateTeamsMap.values()].sort((a, b) => b.score - a.score);

  // Select Top N Diverse Teams (max 3 shared heroes between any two chosen teams; relax if small roster)
  const selected: SuggestedCounterTeam[] = [];
  const maxOverlap = pool.length <= 7 ? 4 : 3;

  for (const team of allCandidates) {
    const isTooSimilar = selected.some((existing) => {
      const overlap = team.heroes.filter((h) => existing.heroes.includes(h)).length;
      return overlap > maxOverlap;
    });
    if (!isTooSimilar) {
      selected.push(team);
      if (selected.length >= maxTeams) break;
    }
  }

  return selected;
}
