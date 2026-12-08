import heroesRaw from './heroesData.json';
import { HERO_META } from './heroMeta';
import type { CounterRelation, HeroBase, HeroFull, PatronagePet } from '../types/hero';

const baseHeroes = heroesRaw as unknown as HeroBase[];

// Collect reverse counters (counteredBy) automatically from HERO_META
const reverseMap: Record<string, CounterRelation[]> = {};
for (const h of baseHeroes) {
  reverseMap[h.id] = [];
}

for (const [attackerId, meta] of Object.entries(HERO_META)) {
  for (const rel of meta.counters) {
    if (reverseMap[rel.targetId]) {
      reverseMap[rel.targetId].push({
        targetId: attackerId,
        strength: rel.strength,
        reason: rel.reason,
      });
    }
  }
}

// Sort reverse counters so hard counters appear first
for (const list of Object.values(reverseMap)) {
  list.sort((a, b) => {
    if (a.strength !== b.strength) return a.strength === 'hard' ? -1 : 1;
    return a.targetId.localeCompare(b.targetId);
  });
}

function resolveAssetUrl(url: string | null): string | null {
  if (!url) return null;
  if (url.startsWith('/heroes/')) {
    return `${import.meta.env.BASE_URL}${url.slice(1)}`;
  }
  return url;
}

export const HEROES: HeroFull[] = baseHeroes.map((h) => {
  const meta = HERO_META[h.id] ?? {
    damageType: 'physical',
    tier: 'B',
    canTank: h.roles.includes('Tank'),
    isCarry: h.roles.includes('Marksman') || h.roles.includes('Mage') || h.roles.includes('Warrior'),
    isSustain: h.roles.includes('Healer') || h.roles.includes('Support'),
    tags: [],
    summary: h.positionLabel,
    counters: [],
  };

  return {
    ...h,
    avatarUrl: resolveAssetUrl(h.avatarUrl),
    epicArtUrl: resolveAssetUrl(h.epicArtUrl),
    meta,
    counteredBy: reverseMap[h.id] ?? [],
  };
});

export const HERO_MAP: Record<string, HeroFull> = Object.fromEntries(
  HEROES.map((h) => [h.id, h])
);

// Extract official pet icon URLs from heroesData.json
const petIconLookup: Record<string, PatronagePet> = {};
for (const h of baseHeroes) {
  for (const p of h.patronagePets) {
    if (!petIconLookup[p.id]) {
      petIconLookup[p.id] = p;
    }
  }
}

export const PET_MAP: Record<string, PatronagePet> = petIconLookup;

export const POSITION_ORDER: Record<string, number> = {
  front_line: 0,
  middle_line: 1,
  back_line: 2,
};

/**
 * Sorts a team of hero IDs into tactical Hero Wars battlefield order:
 * Frontline first (or Backline -> Frontline when reversed for display).
 */
export function sortTeamByPosition(heroIds: string[]): string[] {
  return [...heroIds].sort((a, b) => {
    const ha = HERO_MAP[a];
    const hb = HERO_MAP[b];
    if (!ha || !hb) return 0;
    const posDiff = (POSITION_ORDER[ha.position] ?? 1) - (POSITION_ORDER[hb.position] ?? 1);
    if (posDiff !== 0) return posDiff;
    // Tanks first within front_line
    const aTank = ha.roles.includes('Tank') ? 0 : 1;
    const bTank = hb.roles.includes('Tank') ? 0 : 1;
    if (aTank !== bTank) return aTank - bTank;
    return ha.name.localeCompare(hb.name);
  });
}

export const STARTER_HERO_IDS = [
  'astaroth',
  'galahad',
  'aurora',
  'thea',
  'phobos',
  'keira',
  'ginger',
  'maya',
  'dante',
  'jorgen',
  'faceless',
  'orion',
  'nebula',
  'celeste',
  'martha',
];

export const POPULAR_META_HERO_IDS = [
  'astaroth',
  'aurora',
  'corvus',
  'julius',
  'rufus',
  'dante',
  'nebula',
  'sebastian',
  'isaac',
  'judge',
  'iris',
  'heidi',
  'amira',
  'augustus',
  'orion',
  'kayla',
  'aidan',
  'morrigan',
  'celeste',
  'dorian',
  'martha',
  'guus',
  'lyria',
  'polaris',
  'folio',
  'cascade',
  'yasmine',
  'fafnir',
  'tristan',
  'artemis',
  'jorgen',
  'faceless',
  'phobos',
  'helios',
  'andvari',
  'mushy_and_shroom',
  'alvanor',
  'mojo',
];
