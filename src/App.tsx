import React, { useMemo, useState } from 'react';
import { Shield, Swords, Users } from 'lucide-react';
import { CounterFinderPage } from './components/CounterFinderPage';
import { HeroDossierModal } from './components/HeroDossierModal';
import { MyRosterPage } from './components/MyRosterPage';
import { HEROES, HERO_MAP, STARTER_HERO_IDS } from './data/heroesIndex';
import { ALL_PET_IDS, PET_PROFILES } from './data/petMeta';

type TabId = 'finder' | 'roster';

const ROSTER_STORAGE_KEY = 'hwde_my_roster_v1';
const PETS_STORAGE_KEY = 'hwde_my_pets_v1';
const ONLY_OWNED_STORAGE_KEY = 'hwde_only_owned_v1';
const ENEMY_TEAM_STORAGE_KEY = 'hwde_enemy_team_v1';

const DEFAULT_ROSTER = [
  ...new Set([
    ...STARTER_HERO_IDS,
    'sebastian',
    'isaac',
    'corvus',
    'morrigan',
    'iris',
    'helios',
    'andvari',
    'amira',
    'dorian',
  ]),
];

function loadIdList(
  key: string,
  fallback: string[],
  isValid: (id: string) => boolean
): string[] {
  try {
    const raw = localStorage.getItem(key);
    if (raw === null) return fallback;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed.filter((id) => typeof id === 'string' && isValid(id));
    }
  } catch {
    // ignore storage errors
  }
  return fallback;
}

function saveIdList(key: string, list: string[]): void {
  try {
    localStorage.setItem(key, JSON.stringify(list));
  } catch {
    // ignore storage errors
  }
}

function loadSavedOnlyOwned(): boolean {
  try {
    return localStorage.getItem(ONLY_OWNED_STORAGE_KEY) === 'true';
  } catch {
    return false;
  }
}

export const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabId>('finder');
  const [enemyTeam, setEnemyTeamState] = useState<string[]>(() =>
    loadIdList(ENEMY_TEAM_STORAGE_KEY, [], (id) => Boolean(HERO_MAP[id])).slice(0, 5)
  );
  const [ownedHeroes, setOwnedHeroesState] = useState<string[]>(() =>
    loadIdList(ROSTER_STORAGE_KEY, DEFAULT_ROSTER, (id) => Boolean(HERO_MAP[id]))
  );
  const [ownedPets, setOwnedPetsState] = useState<string[]>(() =>
    loadIdList(PETS_STORAGE_KEY, ALL_PET_IDS, (id) => Boolean(PET_PROFILES[id]))
  );
  const [onlyOwned, setOnlyOwnedState] = useState<boolean>(loadSavedOnlyOwned);
  const [inspectedHeroId, setInspectedHeroId] = useState<string | null>(null);

  const setEnemyTeam = (next: string[]) => {
    const trimmed = next.slice(0, 5);
    setEnemyTeamState(trimmed);
    saveIdList(ENEMY_TEAM_STORAGE_KEY, trimmed);
  };

  const handleToggleEnemy = (heroId: string) => {
    setEnemyTeamState((prev) => {
      let next: string[];
      if (prev.includes(heroId)) {
        next = prev.filter((id) => id !== heroId);
      } else if (prev.length >= 5) {
        return prev;
      } else {
        next = [...prev, heroId];
      }
      saveIdList(ENEMY_TEAM_STORAGE_KEY, next);
      return next;
    });
  };

  const setOwnedHeroes = (next: string[]) => {
    const unique = [...new Set(next)].filter((id) => Boolean(HERO_MAP[id]));
    setOwnedHeroesState(unique);
    saveIdList(ROSTER_STORAGE_KEY, unique);
  };

  const handleToggleOwned = (heroId: string) => {
    setOwnedHeroesState((prev) => {
      const next = prev.includes(heroId)
        ? prev.filter((id) => id !== heroId)
        : [...prev, heroId];
      saveIdList(ROSTER_STORAGE_KEY, next);
      return next;
    });
  };

  const setOwnedPets = (next: string[]) => {
    const unique = [...new Set(next)].filter((id) => Boolean(PET_PROFILES[id]));
    setOwnedPetsState(unique);
    saveIdList(PETS_STORAGE_KEY, unique);
  };

  const handleToggleOwnedPet = (petId: string) => {
    setOwnedPetsState((prev) => {
      const next = prev.includes(petId)
        ? prev.filter((id) => id !== petId)
        : [...prev, petId];
      saveIdList(PETS_STORAGE_KEY, next);
      return next;
    });
  };

  const handleToggleOnlyOwned = () => {
    setOnlyOwnedState((prev) => {
      const next = !prev;
      try {
        localStorage.setItem(ONLY_OWNED_STORAGE_KEY, String(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  };

  const inspectedHero = useMemo(
    () => (inspectedHeroId ? HERO_MAP[inspectedHeroId] ?? null : null),
    [inspectedHeroId]
  );

  return (
    <div className="min-h-screen flex flex-col">
      {/* Minimal Sticky Top Navigation (2 pages: Counter & My Heroes) */}
      <header className="sticky top-0 z-40 border-b border-slate-800/90 bg-[#090d17]/90 backdrop-blur-md">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => setActiveTab('finder')}
            className="flex items-center gap-2.5 text-left cursor-pointer"
          >
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-400 to-orange-600 p-0.5">
              <div className="w-full h-full rounded-[6px] bg-[#0d1322] flex items-center justify-center text-amber-400">
                <Shield className="w-4 h-4" />
              </div>
            </div>
            <div>
              <div className="font-display text-sm font-bold text-amber-100 leading-tight">
                Dominion Counter
              </div>
              <div className="text-[9px] font-semibold uppercase tracking-widest text-amber-400/75">
                Hero Wars: Dominion Era
              </div>
            </div>
          </button>

          <nav className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setActiveTab('finder')}
              className={`inline-flex items-center gap-2 whitespace-nowrap px-3.5 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer ${
                activeTab === 'finder'
                  ? 'bg-amber-500/20 border-amber-400/50 text-amber-100'
                  : 'border-transparent text-slate-300 hover:bg-slate-800/70 hover:text-white'
              }`}
            >
              <Swords className="w-3.5 h-3.5" />
              Counter
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('roster')}
              className={`inline-flex items-center gap-2 whitespace-nowrap px-3.5 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer ${
                activeTab === 'roster'
                  ? 'bg-emerald-500/20 border-emerald-400/50 text-emerald-100'
                  : 'border-transparent text-slate-300 hover:bg-slate-800/70 hover:text-white'
              }`}
            >
              <Users className="w-3.5 h-3.5" />
              My Heroes
              <span className="px-1.5 py-0.5 rounded-md text-[10px] bg-slate-800 text-slate-300">
                {ownedHeroes.length}/{HEROES.length}
              </span>
            </button>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full px-4 sm:px-6 py-6">
        {activeTab === 'finder' ? (
          <CounterFinderPage
            enemyTeam={enemyTeam}
            onToggleEnemy={handleToggleEnemy}
            onSetEnemyTeam={setEnemyTeam}
            ownedHeroes={ownedHeroes}
            ownedPets={ownedPets}
            onlyOwned={onlyOwned}
            onToggleOnlyOwned={handleToggleOnlyOwned}
            onOpenRoster={() => setActiveTab('roster')}
            onInspectHero={setInspectedHeroId}
          />
        ) : (
          <MyRosterPage
            ownedHeroes={ownedHeroes}
            onToggleOwned={handleToggleOwned}
            onSetOwnedHeroes={setOwnedHeroes}
            ownedPets={ownedPets}
            onToggleOwnedPet={handleToggleOwnedPet}
            onSetOwnedPets={setOwnedPets}
            onGoToCounterFinder={() => setActiveTab('finder')}
          />
        )}
      </main>

      {/* Hero Details Modal (opens if user clicks a hero in Counter Teams) */}
      <HeroDossierModal
        hero={inspectedHero}
        onClose={() => setInspectedHeroId(null)}
        onSelectHero={setInspectedHeroId}
        isOwned={inspectedHero ? ownedHeroes.includes(inspectedHero.id) : false}
        onToggleOwned={handleToggleOwned}
        isEnemy={inspectedHero ? enemyTeam.includes(inspectedHero.id) : false}
        onToggleEnemy={handleToggleEnemy}
        enemyFull={enemyTeam.length >= 5}
      />
    </div>
  );
};

export default App;
