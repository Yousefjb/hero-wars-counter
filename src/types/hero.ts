export type PositionSlug = 'front_line' | 'middle_line' | 'back_line';

export type MainStat = 'Strength' | 'Agility' | 'Intelligence';

export type HeroRole =
  | 'Tank'
  | 'Warrior'
  | 'Marksman'
  | 'Mage'
  | 'Support'
  | 'Control'
  | 'Healer';

export type DamageType = 'physical' | 'magic' | 'pure' | 'hybrid' | 'support';

export type HeroTag =
  | 'magic_damage'
  | 'physical_damage'
  | 'pure_damage'
  | 'crit_reliant'
  | 'dodge'
  | 'resurrection'
  | 'heavy_heal'
  | 'control'
  | 'shielding'
  | 'multi_hit'
  | 'backline_diver'
  | 'displacement'
  | 'bonus_energy'
  | 'summoner'
  | 'high_armor'
  | 'high_magic_def'
  | 'anti_magic'
  | 'anti_crit'
  | 'anti_dodge'
  | 'anti_heal'
  | 'anti_revive'
  | 'anti_control'
  | 'anti_displacement'
  | 'anti_multihit'
  | 'anti_energy'
  | 'anti_armor'
  | 'tank_viable'
  | 'damage_carry'
  | 'sustain'
  | 'buffer';

export interface HeroSkill {
  name: string;
  description: string;
  iconUrl: string | null;
}

export interface HeroArtifact {
  name: string;
  iconUrl: string | null;
  bonuses: { name: string; value: string }[];
}

export interface PatronagePet {
  id: string;
  name: string;
  iconUrl: string | null;
}

export interface HeroBase {
  id: string;
  name: string;
  avatarUrl: string | null;
  epicArtUrl: string | null;
  roles: string[];
  mainRole: string;
  subRole: string | null;
  position: PositionSlug;
  positionLabel: string;
  mainStat: MainStat;
  bio: string;
  maxStats: Record<string, number | string>;
  skills: HeroSkill[];
  artifacts: HeroArtifact[];
  patronagePets: PatronagePet[];
}

export interface CounterRelation {
  targetId: string;
  strength: 'hard' | 'soft';
  reason: string;
}

export interface HeroMetaProfile {
  damageType: DamageType;
  tier: 'S' | 'A' | 'B' | 'C';
  canTank: boolean;
  isCarry: boolean;
  isSustain: boolean;
  tags: HeroTag[];
  summary: string;
  counters: CounterRelation[];
}

export interface HeroFull extends HeroBase {
  meta: HeroMetaProfile;
  /** Computed reverse counters: heroes who counter this hero */
  counteredBy: CounterRelation[];
}

export interface SynergyCombo {
  id: string;
  name: string;
  shortCode: string;
  heroes: string[];
  tier: 'S' | 'A' | 'B';
  archetype: string;
  description: string;
  beatsHeroes: string[];
  beatsTags: HeroTag[];
  beatsReason: string;
  counteredBy: string[];
  recommendedPet: string;
}

export interface PresetEnemyTeam {
  id: string;
  name: string;
  badge: string;
  description: string;
  heroes: string[];
}

export interface CounterMatchDetail {
  ourHeroId: string;
  enemyHeroId: string;
  strength: 'hard' | 'soft';
  reason: string;
}

export interface TeamWarning {
  ourHeroId: string;
  enemyHeroId: string;
  strength: 'hard' | 'soft';
  reason: string;
}

export interface ArchetypeThreat {
  tag: HeroTag;
  label: string;
  count: number;
  heroIds: string[];
  recommendedCounterHint: string;
}

export interface HeroPatronageAssignment {
  heroId: string;
  petId: string;
  petName: string;
  skillName: string;
  reason: string;
  bonusScore: number;
}

export interface SuggestedCounterTeam {
  id: string;
  archetypeName: string;
  heroes: string[]; // ordered front_line -> middle_line -> back_line
  score: number;
  matchupPercent: number;
  rating: 'S+' | 'S' | 'A+' | 'A' | 'B';
  activeCombos: SynergyCombo[];
  counterMatches: CounterMatchDetail[];
  archetypeNeutralized: string[];
  warnings: TeamWarning[];
  patronage: Record<string, HeroPatronageAssignment>;
  recommendedPet: {
    id: string;
    name: string;
    reason: string;
  };
  ownedCount: number;
  missingHeroIds: string[];
}
