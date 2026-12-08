import type { PresetEnemyTeam, SynergyCombo } from '../types/hero';

/**
 * Curated Hero Wars: Dominion Era (Web/PC) Hero Combinations & Synergy Cores.
 * Explicitly captures when a COMBINATION of heroes beats specific enemies or archetypes.
 */
export const SYNERGY_COMBOS: SynergyCombo[] = [
  {
    id: 'dante-nebula-iris',
    name: 'Dante + Nebula + Iris',
    shortCode: 'DNI',
    heroes: ['dante', 'nebula', 'iris'],
    tier: 'S',
    archetype: 'Dodge & Soul Burst',
    description:
      'Dominion Era’s signature offensive engine: Dante dodges in front while Nebula supercharges both Dante’s spears and Iris’s Expose Soul pure-damage nuke.',
    beatsHeroes: ['astaroth', 'aurora', 'mushy_and_shroom', 'julius', 'cleaver', 'rufus'],
    beatsTags: ['high_armor', 'dodge', 'physical_damage'],
    beatsReason:
      'Nebula-boosted Iris melts any frontline tank via Expose Soul pure damage while Dante’s Dodge aura neuters physical threats.',
    counteredBy: ['corvus', 'isaac', 'amira', 'folio', 'lyria'],
    recommendedPet: 'cain',
  },
  {
    id: 'dante-nebula-heidi',
    name: 'Dante + Nebula + Heidi',
    shortCode: 'DNH',
    heroes: ['dante', 'nebula', 'heidi'],
    tier: 'S',
    archetype: 'Pure-Damage Dodge',
    description:
      'Double-Dodge evasion core where Nebula amplifies Heidi’s unblockable pure poison DoTs to melt dodge, shield, and anti-magic teams alike.',
    beatsHeroes: ['dante', 'aurora', 'isaac', 'rufus', 'julius', 'astaroth'],
    beatsTags: ['dodge', 'anti_magic', 'shielding', 'high_armor'],
    beatsReason:
      'Pure toxins bypass Dodge, Armor, Magic Defense, and Isaac’s capacitor simultaneously—crushing enemy Dante and JJI defenses.',
    counteredBy: ['corvus', 'lyria', 'polaris', 'phobos'],
    recommendedPet: 'cain',
  },
  {
    id: 'orion-augustus',
    name: 'Orion + Augustus',
    shortCode: 'OA',
    heroes: ['orion', 'augustus'],
    tier: 'S',
    archetype: 'Superconductive Magic',
    description:
      'Orion provides non-stop team-wide Magic Penetration while Augustus’s Superconductivity shreds Magic Defense and drops 40% max-HP Lightning Rods.',
    beatsHeroes: ['dante', 'julius', 'mushy_and_shroom', 'astaroth', 'corvus', 'guus'],
    beatsTags: ['dodge', 'high_armor', 'shielding'],
    beatsReason:
      'Overwhelms high-HP tanks and Dodge lines with massive Magic Penetration + max-HP magic blasts that cannot be dodged.',
    counteredBy: ['isaac', 'rufus', 'cornelius', 'phobos', 'folio'],
    recommendedPet: 'khorus',
  },
  {
    id: 'jji-progress',
    name: 'Julius + Judge + Isaac',
    shortCode: 'JJI',
    heroes: ['julius', 'judge', 'isaac'],
    tier: 'S',
    archetype: 'Shield & Anti-Magic Wall',
    description:
      'Unbreakable shielding trio: Judge & Julius chain massive barriers that heal and cleanse debuffs on break, while Isaac shuts down all enemy magic.',
    beatsHeroes: ['orion', 'augustus', 'iris', 'amira', 'satori', 'lars', 'krista', 'polaris', 'dante', 'keira'],
    beatsTags: ['magic_damage', 'control', 'multi_hit'],
    beatsReason:
      'Completely smothers magic and debuff teams under infinite shields, debuff cleanses, and Tes’Lin Overdrive silences.',
    counteredBy: ['heidi', 'lyria', 'lara_croft', 'yasmine', 'tristan'],
    recommendedPet: 'axel',
  },
  {
    id: 'kayla-aidan',
    name: 'Kayla + Aidan',
    shortCode: 'K+A',
    heroes: ['kayla', 'aidan'],
    tier: 'S',
    archetype: 'Chaos Dive & Revive',
    description:
      'Sibling engine: Kayla dives deep into the enemy backline with physical + pure fire while Aidan shields, shares HP, and revives her if she falls.',
    beatsHeroes: ['iris', 'augustus', 'orion', 'martha', 'rufus', 'folio', 'cornelius'],
    beatsTags: ['magic_damage', 'heavy_heal'],
    beatsReason:
      'Bypasses enemy frontline tanks completely to incinerate fragile backline carries while outlasting burst via shared HP and revives.',
    counteredBy: ['morrigan', 'corvus', 'cascade', 'celeste', 'lian'],
    recommendedPet: 'axel',
  },
  {
    id: 'corvus-morrigan',
    name: 'Corvus + Morrigan',
    shortCode: 'Undead',
    heroes: ['corvus', 'morrigan'],
    tier: 'S',
    archetype: 'Undead Anti-Revive & Altar',
    description:
      'Corvus’s Altar of Souls melts multi-hit attackers while Morrigan heals/buffs Undead defenses and permanently blocks all enemy resurrections.',
    beatsHeroes: ['kayla', 'aidan', 'astaroth', 'rufus', 'yasmine', 'keira', 'iris', 'heidi'],
    beatsTags: ['resurrection', 'multi_hit', 'backline_diver'],
    beatsReason:
      'Hard-counters Kayla+Aidan, Astaroth, and multi-hit carries simultaneously by blocking revives and punishing every hit with pure Altar damage.',
    counteredBy: ['celeste', 'amira', 'dante', 'augustus'],
    recommendedPet: 'axel',
  },
  {
    id: 'corvus-morrigan-iris',
    name: 'Corvus + Morrigan + Iris',
    shortCode: 'CMI',
    heroes: ['corvus', 'morrigan', 'iris'],
    tier: 'S',
    archetype: 'Full Undead Core',
    description:
      'Classic Dominion Era Undead trio: Corvus buffs Undead attack and lowers defenses, Morrigan blocks revives, and Iris erases the frontline with Expose Soul.',
    beatsHeroes: ['astaroth', 'kayla', 'aidan', 'dante', 'rufus', 'mushy_and_shroom', 'yasmine'],
    beatsTags: ['resurrection', 'high_armor', 'multi_hit'],
    beatsReason:
      'Combines anti-revive, Altar retaliation, and Undead-buffed Expose Soul pure damage to shred tanky revive defenses.',
    counteredBy: ['isaac', 'corvus', 'folio', 'phobos', 'amira'],
    recommendedPet: 'axel',
  },
  {
    id: 'lyria-sebastian',
    name: 'Lyria + Sebastian',
    shortCode: 'Anti-Dodge',
    heroes: ['lyria', 'sebastian'],
    tier: 'S',
    archetype: 'Anti-Dodge Physical Crit',
    description:
      'Lyria strips enemy Dodge with Shackles of Doom and grants vampirism, while Sebastian blocks control and adds huge pure damage to every crit.',
    beatsHeroes: ['dante', 'aurora', 'heidi', 'polaris', 'elmir', 'folio', 'jorgen'],
    beatsTags: ['dodge', 'control'],
    beatsReason:
      'Shreds Dominion Era Dodge meta teams (Dante/Aurora/Heidi) by stripping their Dodge while blocking counter-control.',
    counteredBy: ['helios', 'amira', 'corvus'],
    recommendedPet: 'albus',
  },
  {
    id: 'mushy-alvanor-mojo',
    name: 'Mushy & Shroom + Alvanor + Mojo',
    shortCode: 'Nature',
    heroes: ['mushy_and_shroom', 'alvanor', 'mojo'],
    tier: 'S',
    archetype: 'Nature Grove Snowball',
    description:
      'Alvanor blocks 100% of basic attacks and double-heals Grove Keepers to activate Mushy’s copies at lightning speed while Mojo’s Hex amplifies all damage.',
    beatsHeroes: ['keira', 'daredevil', 'ishmael', 'dante', 'karkh', 'yasmine'],
    beatsTags: ['physical_damage', 'multi_hit', 'high_armor'],
    beatsReason:
      'Nullifies physical auto-attackers under Alvanor’s Forest Canopy while flooding the arena with Shroom clones and Hex damage.',
    counteredBy: ['celeste', 'cascade', 'isaac', 'iris', 'rufus', 'amira'],
    recommendedPet: 'axel',
  },
  {
    id: 'fart-honor',
    name: 'Fafnir + Artemis + Tristan',
    shortCode: 'FART',
    heroes: ['fafnir', 'artemis', 'tristan'],
    tier: 'A',
    archetype: 'Physical Arrow Burst',
    description:
      'Tristan provides massive Armor Penetration, Fafnir shields and supercharges Artemis’s Physical Attack, turning Deadly Shower into a team-wipe.',
    beatsHeroes: ['rufus', 'isaac', 'astaroth', 'satori', 'cornelius', 'julius'],
    beatsTags: ['anti_magic', 'high_magic_def', 'high_armor'],
    beatsReason:
      'Overwhelms anti-magic walls (Isaac/Rufus) and armored frontlines with stacked Armor Penetration and Fafnir-boosted arrow storms.',
    counteredBy: ['helios', 'amira', 'corvus', 'lian', 'dante'],
    recommendedPet: 'fenris',
  },
  {
    id: 'odh-classic',
    name: 'Orion + Dorian + Helios',
    shortCode: 'ODH',
    heroes: ['orion', 'dorian', 'helios'],
    tier: 'A',
    archetype: 'Anti-Crit Magic Vampirism',
    description:
      'Orion feeds Magic Penetration to Helios while Dorian’s Vampirism aura keeps both mages healing to full as Flaming Retribution deletes crit teams.',
    beatsHeroes: ['yasmine', 'sebastian', 'jet', 'ishmael', 'daredevil', 'artemis', 'jhu', 'lara_croft', 'lyria'],
    beatsTags: ['crit_reliant', 'physical_damage'],
    beatsReason:
      'The ultimate hard-counter combo against critical-hit physical teams—every enemy crit triggers Orion-penetrated Flaming Retribution while Dorian heals the mages.',
    counteredBy: ['isaac', 'rufus', 'phobos', 'cornelius', 'satori'],
    recommendedPet: 'merlin',
  },
  {
    id: 'krista-lars-cascade',
    name: 'Krista + Lars + Cascade',
    shortCode: 'Water Twins',
    heroes: ['krista', 'lars', 'cascade'],
    tier: 'A',
    archetype: 'Water Mark & Anti-Heal',
    description:
      'Cascade floods enemies with Water Marks, 50% anti-heal, and anti-revive while Lars drags the entire team across Krista’s Frozen Needles.',
    beatsHeroes: ['astaroth', 'kayla', 'aidan', 'mushy_and_shroom', 'guus', 'dante'],
    beatsTags: ['resurrection', 'heavy_heal', 'dodge'],
    beatsReason:
      'Triple Water Mark synergy amplifies magic damage explosively while shutting down resurrection and healing engines.',
    counteredBy: ['isaac', 'rufus', 'andvari', 'sebastian'],
    recommendedPet: 'khorus',
  },
  {
    id: 'polaris-arachne',
    name: 'Polaris + Arachne',
    shortCode: 'Perma-Freeze',
    heroes: ['polaris', 'arachne'],
    tier: 'S',
    archetype: 'Extended Stun-Lock Control',
    description:
      'Polaris’s Northern Lights extends Arachne’s fast Hyper Jump stuns by 60% and adds True Freeze to strip enemy Dodge and lock down the entire team.',
    beatsHeroes: ['dante', 'aurora', 'heidi', 'amira', 'folio', 'iris', 'aidan'],
    beatsTags: ['dodge', 'damage_carry'],
    beatsReason:
      'Chained 60%-extended stuns + True Freeze disable Dodge and keep enemy carries permanently locked out of casting.',
    counteredBy: ['sebastian', 'isaac', 'julius'],
    recommendedPet: 'mara',
  },
  {
    id: 'karkh-faceless',
    name: 'K’arkh + Faceless',
    shortCode: 'K’arkh',
    heroes: ['karkh', 'faceless'],
    tier: 'A',
    archetype: 'Knock-Up Execution',
    description:
      'Faceless’s Power Throw launches enemies airborne to trigger K’arkh’s double-damage Deadly Tendrils and copies K’arkh’s ultimate at double power.',
    beatsHeroes: ['rufus', 'orion', 'iris', 'keira', 'augustus'],
    beatsTags: ['anti_magic', 'high_magic_def'],
    beatsReason:
      'Explosive physical knock-up chain deletes squishy backlines and magic tanks before they can stabilize.',
    counteredBy: ['andvari', 'satori', 'jorgen', 'lian', 'guus'],
    recommendedPet: 'fenris',
  },
  {
    id: 'sebastian-jet',
    name: 'Sebastian + Jet',
    shortCode: 'Blender',
    heroes: ['sebastian', 'jet'],
    tier: 'A',
    archetype: 'Crit + Pure Damage Amplifier',
    description:
      'Jet grants Critical Hit Chance to every hero on your team so Sebastian’s Striking Solo adds massive bonus pure damage to every attack.',
    beatsHeroes: ['rufus', 'isaac', 'astaroth', 'polaris', 'jorgen', 'martha'],
    beatsTags: ['anti_magic', 'control', 'high_armor'],
    beatsReason:
      'Turns any physical carry (Keira, Dante, K’arkh, Lara, Lyria) into an unstoppable pure-crit blender while Ode to Serenity blocks control.',
    counteredBy: ['helios', 'amira', 'corvus'],
    recommendedPet: 'albus',
  },
  {
    id: 'guus-lara-sebastian',
    name: 'Guus + Lara Croft + Sebastian',
    shortCode: 'GLS',
    heroes: ['guus', 'lara_croft', 'sebastian'],
    tier: 'S',
    archetype: 'Hyper-Crit Sustain',
    description:
      'Guus keeps the team unkillable with Golden Feathers & Guardian Goose while Sebastian blocks debuffs and turbocharges Lara’s 300% crit bursts.',
    beatsHeroes: ['isaac', 'rufus', 'jorgen', 'polaris', 'yasmine', 'karkh'],
    beatsTags: ['anti_magic', 'control', 'backline_diver'],
    beatsReason:
      'Combines clutch anti-burst saves with debuff immunity and blistering physical/pure crit damage.',
    counteredBy: ['helios', 'amira', 'celeste', 'cascade'],
    recommendedPet: 'albus',
  },
  {
    id: 'amira-jorgen-faceless',
    name: 'Amira + Jorgen + Faceless',
    shortCode: 'AJF',
    heroes: ['amira', 'jorgen', 'faceless'],
    tier: 'S',
    archetype: 'Energy-Lock Control Burst',
    description:
      'Jorgen freezes enemy energy while Amira punishes crits/Agility cores and Faceless doubles Amira’s Careless Wish or Jorgen’s lockdown.',
    beatsHeroes: ['dante', 'yasmine', 'artemis', 'sebastian', 'ishmael', 'lara_croft', 'aidan'],
    beatsTags: ['crit_reliant', 'dodge', 'physical_damage'],
    beatsReason:
      'Starves enemies of energy while turning physical crit teams’ strengths into fumbles and wiping them with double Careless Wish.',
    counteredBy: ['isaac', 'rufus', 'sebastian', 'folio', 'phobos'],
    recommendedPet: 'axel',
  },
  {
    id: 'heidi-dorian-nebula',
    name: 'Heidi + Nebula + Dorian',
    shortCode: 'HND',
    heroes: ['heidi', 'nebula', 'dorian'],
    tier: 'S',
    archetype: 'Immortal Pure Poison',
    description:
      'Nebula supercharges Heidi’s pure poison damage while Dorian’s Vampirism aura heals Heidi back to full even against Corvus’s Altar.',
    beatsHeroes: ['dante', 'corvus', 'isaac', 'rufus', 'julius', 'aurora'],
    beatsTags: ['dodge', 'anti_magic', 'shielding', 'anti_multihit'],
    beatsReason:
      'Solves Heidi’s main weakness (Corvus Altar) through Dorian’s Vampirism while Nebula-boosted pure toxins melt every defense in the game.',
    counteredBy: ['celeste', 'lyria', 'polaris', 'cleaver'],
    recommendedPet: 'albus',
  },
  {
    id: 'isaac-sebastian-nebula',
    name: 'Isaac + Sebastian + Nebula',
    shortCode: 'ISN',
    heroes: ['isaac', 'sebastian', 'nebula'],
    tier: 'S',
    archetype: 'Anti-Magic Control Shield',
    description:
      'The ultimate Dominion Era utility backbone: Isaac absorbs magic & silences, Sebastian blocks all debuffs/stuns, and Nebula amplifies adjacent carries.',
    beatsHeroes: ['orion', 'augustus', 'amira', 'polaris', 'satori', 'iris', 'lars', 'folio', 'jorgen'],
    beatsTags: ['magic_damage', 'control', 'bonus_energy'],
    beatsReason:
      'Simultaneously shuts down enemy mages, silences casters, blocks 15 debuffs, and turbocharges a physical carry.',
    counteredBy: ['heidi', 'yasmine', 'lyria', 'helios'],
    recommendedPet: 'axel',
  },
  {
    id: 'cleaver-peppy',
    name: 'Cleaver + Peppy',
    shortCode: 'Clappy',
    heroes: ['cleaver', 'peppy'],
    tier: 'A',
    archetype: 'Hook & Boldness Explosion',
    description:
      'Peppy places Boldness on Cleaver so his self-damaging Putrefaction triggers nonstop AoE magic explosions while Rusty Hook yanks backliners in.',
    beatsHeroes: ['martha', 'iris', 'dorian', 'dante', 'amira'],
    beatsTags: ['heavy_heal', 'dodge'],
    beatsReason:
      'Drags fragile backliners into nonstop Boldness magic AoE that ignores Dodge and disables healing.',
    counteredBy: ['andvari', 'isaac', 'rufus', 'sebastian'],
    recommendedPet: 'axel',
  },
  {
    id: 'folio-phobos',
    name: 'Folio + Phobos',
    shortCode: 'Mage-Drain',
    heroes: ['folio', 'phobos'],
    tier: 'A',
    archetype: 'Anti-Mage Stat & Energy Lock',
    description:
      'Folio steals the enemy carry mage’s Intelligence while Phobos paralyzes and drains energy from the highest-Magic-Attack threat.',
    beatsHeroes: ['iris', 'augustus', 'amira', 'orion', 'satori', 'lars'],
    beatsTags: ['magic_damage', 'damage_carry'],
    beatsReason:
      'Double-targets the enemy’s primary mage carry—stripping their Intelligence, draining their energy, and stunning them for 6.6 seconds.',
    counteredBy: ['sebastian', 'isaac', 'rufus', 'kayla'],
    recommendedPet: 'khorus',
  },
  {
    id: 'elmir-daredevil-dorian',
    name: 'Elmir + Daredevil + Dorian',
    shortCode: 'E3D',
    heroes: ['elmir', 'daredevil', 'dorian'],
    tier: 'A',
    archetype: 'Backline Bullet Storm',
    description:
      'Elmir jumps behind Daredevil to trigger her Firefight bonus shots, provides huge Armor Penetration, and sits inside Dorian’s Vampirism aura.',
    beatsHeroes: ['rufus', 'isaac', 'astaroth', 'corvus'],
    beatsTags: ['anti_magic', 'high_armor'],
    beatsReason:
      'Relentless physical bullet storm with Armor Pen and Vampirism tears down magic-defense tanks rapidly.',
    counteredBy: ['helios', 'amira', 'alvanor', 'dante'],
    recommendedPet: 'fenris',
  },
  {
    id: 'satori-celeste-astaroth',
    name: 'Satori + Celeste + Astaroth',
    shortCode: 'SCA',
    heroes: ['satori', 'celeste', 'astaroth'],
    tier: 'A',
    archetype: 'Anti-Energy & Anti-Heal',
    description:
      'Astaroth protects and revives frontline Satori, Celeste blocks enemy healing and boosts Magic Attack, and Satori detonates Fox Fire Marks on energy-heavy foes.',
    beatsHeroes: ['orion', 'jorgen', 'karkh', 'alvanor', 'mushy_and_shroom', 'martha', 'polaris'],
    beatsTags: ['bonus_energy', 'heavy_heal'],
    beatsReason:
      'Punishes bonus-energy engines with lethal Fox Fire Marks while Celeste shuts down enemy sustain.',
    counteredBy: ['isaac', 'sebastian', 'rufus', 'nebula', 'julius', 'cornelius'],
    recommendedPet: 'axel',
  },
  {
    id: 'yasmine-sebastian-fafnir',
    name: 'Yasmine + Sebastian + Fafnir',
    shortCode: 'YSF',
    heroes: ['yasmine', 'sebastian', 'fafnir'],
    tier: 'S',
    archetype: 'Protected Assassin Burst',
    description:
      'Fafnir wraps Yasmine in a massive Runic Shield + Physical Attack buff while Sebastian blocks stuns/charms and stacks pure crit damage.',
    beatsHeroes: ['iris', 'augustus', 'orion', 'rufus', 'isaac', 'aidan', 'martha'],
    beatsTags: ['magic_damage', 'anti_magic', 'heavy_heal'],
    beatsReason:
      'Protects Yasmine from early disruption so she teleports into enemy mages and deletes them with shielded pure-crit bursts.',
    counteredBy: ['helios', 'corvus', 'amira', 'guus'],
    recommendedPet: 'cain',
  },
  {
    id: 'cascade-augustus-orion',
    name: 'Cascade + Augustus + Orion',
    shortCode: 'Storm-Flood',
    heroes: ['cascade', 'augustus', 'orion'],
    tier: 'S',
    archetype: 'Anti-Revive Magic Blitz',
    description:
      'Cascade applies Water Marks, 50% anti-heal, and anti-revive while Orion provides Magic Pen and Augustus melts high-HP tanks with Superconductivity.',
    beatsHeroes: ['astaroth', 'kayla', 'aidan', 'mushy_and_shroom', 'dante', 'julius', 'guus'],
    beatsTags: ['resurrection', 'heavy_heal', 'dodge', 'high_armor'],
    beatsReason:
      'Combines unstoppable magic penetration with Water Mark bonus damage and anti-revive downpours.',
    counteredBy: ['isaac', 'rufus', 'cornelius', 'phobos'],
    recommendedPet: 'khorus',
  },
  {
    id: 'rufus-morrigan-corvus',
    name: 'Rufus + Corvus + Morrigan',
    shortCode: 'Immortal-Wall',
    heroes: ['rufus', 'corvus', 'morrigan'],
    tier: 'A',
    archetype: 'Anti-Magic & Anti-AoE Fortress',
    description:
      'Double frontline fortress: Rufus makes the team immune to magic bursts while Corvus’s Altar + Morrigan punish multi-hit dives and block revives.',
    beatsHeroes: ['orion', 'augustus', 'iris', 'kayla', 'aidan', 'lars', 'krista', 'heidi'],
    beatsTags: ['magic_damage', 'multi_hit', 'resurrection'],
    beatsReason:
      'Shuts down magic AoE and Chaos revive teams from both angles—magic cannot kill Rufus and ticks melt enemies on Corvus’s Altar.',
    counteredBy: ['dante', 'lyria', 'artemis', 'lara_croft', 'qing_mao'],
    recommendedPet: 'axel',
  },
  {
    id: 'electra-fluffy-somna',
    name: 'Electra + Fluffy + Somna',
    shortCode: 'EFS',
    heroes: ['electra', 'fluffy', 'somna'],
    tier: 'S',
    archetype: '2026 Defense Fortress',
    description:
      'Premier 2026 Dominion Era defensive wall: Electra redirects damage into her massive HP pool, Fluffy reflects basic attacks and revives allies, and Somna sleeps/sheeps attackers.',
    beatsHeroes: ['kayla', 'keira', 'yasmine', 'ishmael', 'daredevil', 'adam', 'jhu'],
    beatsTags: ['physical_damage', 'multi_hit', 'backline_diver'],
    beatsReason:
      'Punishes aggressive physical & diving teams from every angle—reflected basic attacks, damage redirection, team revives, and sleep/sheep lockdown.',
    counteredBy: ['morrigan', 'corvus', 'sebastian', 'augustus', 'eva', 'celeste'],
    recommendedPet: 'axel',
  },
  {
    id: 'electra-byrna',
    name: 'Electra + Byrna',
    shortCode: 'Bear-Wall',
    heroes: ['electra', 'byrna'],
    tier: 'S',
    archetype: 'Infinite Max-HP Tank Wall',
    description:
      'Byrna binds her Guardian Spirit bear directly to Electra while converting heals into permanent max HP—creating an almost unkillable frontline sponge.',
    beatsHeroes: ['dante', 'kayla', 'karkh', 'yasmine', 'jhu'],
    beatsTags: ['physical_damage', 'backline_diver'],
    beatsReason:
      'Redirects team damage to Electra and splits it again onto Byrna’s bear while stacking massive permanent max Health.',
    counteredBy: ['celeste', 'augustus', 'eva', 'cascade', 'jorgen'],
    recommendedPet: 'oliver',
  },
  {
    id: 'wodryn-karkh',
    name: 'Wodryn + K’arkh',
    shortCode: 'Root-Throw',
    heroes: ['wodryn', 'karkh'],
    tier: 'S',
    archetype: 'Pure-Shield Knock-Up Core',
    description:
      'Wodryn’s critical basic attacks knock enemies airborne to trigger K’arkh’s double-damage Deadly Tendrils while Canopy Grace blocks up to 80% of pure damage.',
    beatsHeroes: ['heidi', 'iris', 'sebastian', 'rufus', 'orion', 'eva'],
    beatsTags: ['pure_damage', 'anti_magic'],
    beatsReason:
      'Combines 80% pure-damage shielding with frequent airborne knock-ups that unleash K’arkh’s lethal Tendrils.',
    counteredBy: ['andvari', 'amira', 'helios', 'dante', 'augustus'],
    recommendedPet: 'fenris',
  },
  {
    id: 'eva-dante-sebastian',
    name: 'Eva + Dante + Sebastian',
    shortCode: 'Sniper-Dodge',
    heroes: ['eva', 'dante', 'sebastian'],
    tier: 'S',
    archetype: 'Long-Range Marksmen Unity',
    description:
      'Dante knocks enemies further away to maximize Eva’s 400% Marksmen Unity distance scaling while Sebastian blocks control and adds pure crit bursts.',
    beatsHeroes: ['electra', 'byrna', 'astaroth', 'mushy_and_shroom', 'rufus', 'dante', 'somna'],
    beatsTags: ['high_armor', 'dodge', 'control'],
    beatsReason:
      'Dante’s knockback increases the distance to Eva’s snipes while undodgeable 25% max-HP Impossible Shots erase mega-HP tanks.',
    counteredBy: ['cleaver', 'kayla', 'jorgen', 'alvanor', 'fluffy'],
    recommendedPet: 'cain',
  },
  {
    id: 'byrna-electra-polaris',
    name: 'Electra + Byrna + Polaris',
    shortCode: 'Frost-Bear',
    heroes: ['electra', 'byrna', 'polaris'],
    tier: 'S',
    archetype: 'Control & Sustain Wall',
    description:
      'Electra & Byrna’s bear stall the frontline indefinitely while Polaris locks down enemies with True Freeze and disables Dodge.',
    beatsHeroes: ['dante', 'aurora', 'heidi', 'kayla', 'adam', 'yasmine'],
    beatsTags: ['dodge', 'backline_diver'],
    beatsReason:
      'Outlasts burst dives behind Electra/Byrna while Polaris freezes Dodge cores solid.',
    counteredBy: ['sebastian', 'celeste', 'isaac', 'augustus', 'eva'],
    recommendedPet: 'khorus',
  },
];

/**
 * Popular Hero Wars: Dominion Era meta enemy defense teams for 1-click testing.
 */
export const PRESET_ENEMY_TEAMS: PresetEnemyTeam[] = [
  {
    id: 'preset-dante-iris',
    name: 'Dante Tank + Iris',
    badge: 'Top PvP Meta',
    description: 'Classic Dominion Era Arena defense featuring Dante frontline dodge, Nebula boost, Sebastian shield, Iris burst & Dorian aura.',
    heroes: ['dante', 'nebula', 'sebastian', 'iris', 'dorian'],
  },
  {
    id: 'preset-jji',
    name: 'JJI Shield Wall',
    badge: 'Anti-Magic',
    description: 'Julius, Judge & Isaac shielding core paired with Sebastian and Ginger/Lara for relentless barriers and silences.',
    heroes: ['julius', 'judge', 'isaac', 'sebastian', 'ginger'],
  },
  {
    id: 'preset-kayla-aidan',
    name: 'Kayla & Aidan Chaos',
    badge: 'Backline Dive',
    description: 'Astaroth tanking for Kayla’s lethal backline dive, Aidan’s shields & revives, plus Tristan and Fafnir.',
    heroes: ['astaroth', 'tristan', 'kayla', 'aidan', 'fafnir'],
  },
  {
    id: 'preset-augustus-orion',
    name: 'Augustus + Orion Blitz',
    badge: 'Magic Shred',
    description: 'Aurora & Cascade protecting Orion and Augustus for explosive Superconductivity magic bursts.',
    heroes: ['aurora', 'cascade', 'nebula', 'orion', 'augustus'],
  },
  {
    id: 'preset-nature-mushy',
    name: 'Mushy & Alvanor Nature',
    badge: 'Healing Snowball',
    description: 'Alvanor blocks basic attacks while Mushy & Shroom, Mojo, and Aidan flood the arena with clones and spores.',
    heroes: ['mushy_and_shroom', 'alvanor', 'mojo', 'guus', 'aidan'],
  },
  {
    id: 'preset-fart',
    name: 'FART Physical Burst',
    badge: 'Crit Arrows',
    description: 'Luther diving ahead of Tristan, Artemis, Fafnir & Martha for explosive physical crit arrow storms.',
    heroes: ['luther', 'tristan', 'artemis', 'fafnir', 'martha'],
  },
  {
    id: 'preset-yasmine-crit',
    name: 'Yasmine Assassin Core',
    badge: 'Crit Execution',
    description: 'Astaroth, Yasmine, Sebastian, Fafnir & Guus protecting Yasmine’s lethal Dance of Death crits.',
    heroes: ['astaroth', 'yasmine', 'sebastian', 'guus', 'fafnir'],
  },
  {
    id: 'preset-polaris-control',
    name: 'Polaris Freeze Control',
    badge: 'Stun Lock',
    description: 'Dante + Arachne + Polaris + Amira + Aidan chaining True Freeze stuns and heavy magic bursts.',
    heroes: ['dante', 'arachne', 'amira', 'polaris', 'aidan'],
  },
  {
    id: 'preset-undead-cmi',
    name: 'Corvus + Morrigan + Iris',
    badge: 'Undead Core',
    description: 'Undead Altar & anti-revive core backed by Iris, Phobos, and Dorian.',
    heroes: ['corvus', 'morrigan', 'iris', 'phobos', 'dorian'],
  },
  {
    id: 'preset-karkh',
    name: 'Classic K’arkh Knock-up',
    badge: 'Displacement',
    description: 'Astaroth, K’arkh, Nebula, Faceless & Martha executing massive airborne Tendril bursts.',
    heroes: ['astaroth', 'karkh', 'nebula', 'faceless', 'martha'],
  },
];
