export type OreRarity = 'Common' | 'Uncommon' | 'Rare' | 'Epic' | 'Legendary' | 'Mythical' | 'Boss';

export interface ForgeOre {
  slug: string;
  name: string;
  rarity: OreRarity;
  region: string;
  multiplier: number;
  traitTarget: 'Weapon' | 'Armor' | 'Both' | 'None';
  traitThresholdPct: number;
  traitName: string;
  traitEffect: string;
  colorHex: string;
  pickaxeReq: string;
}

export interface ForgeRecipe {
  slug: string;
  name: string;
  category: 'Weapon' | 'Armor';
  gearClass: string;
  tier: 'S+ Meta' | 'S Tier' | 'A Tier' | 'Starter';
  ingredients: { oreSlug: string; count: number }[];
  playstyle: string;
  whyItWorks: string;
  skipIf: string;
}

export interface ForgeCode {
  code: string;
  reward: string;
  status: 'Active' | 'Check';
  verifiedDate: string;
}

export const ACTIVE_CODES: ForgeCode[] = [
  { code: 'IMOUTOFCODEIDEAS', reward: '15× Race Rerolls + 1,000× Twilight Shards', status: 'Active', verifiedDate: 'Dec 2026' },
  { code: 'DUNGEONSHOTFIX', reward: 'Free Rerolls + Golem Snacks & Mastery Scrolls', status: 'Active', verifiedDate: 'Dec 2026' },
  { code: '34BBH65F', reward: 'Free Rerolls & Mastery Scrolls', status: 'Active', verifiedDate: 'Dec 2026' },
];

export const ORES: ForgeOre[] = [
  { slug: 'gargantuan', name: 'Gargantuan', rarity: 'Boss', region: 'Frost Peak (Large Ice Crystal)', multiplier: 25.0, traitTarget: 'Weapon', traitThresholdPct: 15, traitName: 'Cataclysmic Nova', traitEffect: 'Extreme multiplier + high-chance AoE frost-fire explosion and burn DoT ticks.', colorHex: '#DEFF20', pickaxeReq: 'Endgame / Raid Pickaxe' },
  { slug: 'yeti-heart', name: 'Yeti Heart', rarity: 'Boss', region: 'Frost Boss Drop', multiplier: 9.2, traitTarget: 'Weapon', traitThresholdPct: 15, traitName: 'Glacial Frenzy', traitEffect: '+25% Attack Speed and target-slowing frost shockwaves on critical hits.', colorHex: '#53B1FF', pickaxeReq: 'Boss Drop' },
  { slug: 'golem-heart', name: 'Golem Heart', rarity: 'Boss', region: 'Volcanic Boss Drop', multiplier: 8.8, traitTarget: 'Both', traitThresholdPct: 15, traitName: 'Titan Core', traitEffect: '+22% Crit Damage on weapons or +35% Max HP shield on heavy armor.', colorHex: '#FFCE21', pickaxeReq: 'Boss Drop' },
  { slug: 'darkryte', name: 'Darkryte', rarity: 'Mythical', region: 'Volcanic Depths', multiplier: 6.3, traitTarget: 'Armor', traitThresholdPct: 20, traitName: 'Shadow Phase', traitEffect: '15% chance when hit to phase into shadow and completely dodge the attack.', colorHex: '#A855F7', pickaxeReq: 'Volcanic Pickaxe+' },
  { slug: 'iceite', name: 'Iceite', rarity: 'Mythical', region: 'Frost Cavern', multiplier: 5.9, traitTarget: 'Both', traitThresholdPct: 20, traitName: 'Permafrost Lock', traitEffect: '25% chance to chill enemies by 35% movement speed for 3 seconds.', colorHex: '#38BDF8', pickaxeReq: 'Frost Pickaxe+' },
  { slug: 'demonite', name: 'Demonite', rarity: 'Mythical', region: 'Volcanic Rock', multiplier: 5.5, traitTarget: 'Both', traitThresholdPct: 20, traitName: 'Hellfire Retaliation', traitEffect: '15% chance to burn on hit + 25% chance to retaliate-burn attackers when struck.', colorHex: '#C81B3A', pickaxeReq: 'Volcanic Pickaxe' },
  { slug: 'magmaite', name: 'Magmaite', rarity: 'Legendary', region: 'Volcanic Rock', multiplier: 5.0, traitTarget: 'Weapon', traitThresholdPct: 20, traitName: 'Magma Detonation', traitEffect: '35% chance on hit to trigger an AoE explosion dealing +50% bonus damage.', colorHex: '#D53B00', pickaxeReq: 'Obsidian Pickaxe+' },
  { slug: 'fireite', name: 'Fireite', rarity: 'Legendary', region: 'Volcanic Rock', multiplier: 4.5, traitTarget: 'Weapon', traitThresholdPct: 20, traitName: 'Ember Scorch', traitEffect: '30% chance on hit to inflict a burn dealing 20% weapon damage over 2s.', colorHex: '#F97316', pickaxeReq: 'Obsidian Pickaxe' },
  { slug: 'rivalite', name: 'Rivalite', rarity: 'Legendary', region: 'Highland Veins', multiplier: 4.1, traitTarget: 'Weapon', traitThresholdPct: 20, traitName: 'Duelist Edge', traitEffect: 'Grants +20% Critical Hit Chance on forged weapons.', colorHex: '#F5A623', pickaxeReq: 'Mythril Pickaxe+' },
  { slug: 'obsidian', name: 'Obsidian', rarity: 'Epic', region: 'Volcanic Rim', multiplier: 3.6, traitTarget: 'Armor', traitThresholdPct: 20, traitName: 'Obsidian Bulwark', traitEffect: 'Grants +30% Flat Defense bonus on forged armor pieces.', colorHex: '#6366F1', pickaxeReq: 'Cobalt Pickaxe+' },
  { slug: 'mythril', name: 'Mythril', rarity: 'Epic', region: 'Crystal Ridge', multiplier: 3.2, traitTarget: 'Both', traitThresholdPct: 25, traitName: 'Featherweight Alloy', traitEffect: '+12% swing speed on heavy weapons and +10% stamina regen on armor.', colorHex: '#2DD4BF', pickaxeReq: 'Steel Pickaxe+' },
  { slug: 'cobalt', name: 'Cobalt', rarity: 'Rare', region: 'World 2 Caverns', multiplier: 2.6, traitTarget: 'Weapon', traitThresholdPct: 25, traitName: 'Arc Conduct', traitEffect: '15% chance to chain minor shock damage to 1 nearby enemy.', colorHex: '#0070D1', pickaxeReq: 'Iron Pickaxe+' },
  { slug: 'amethyst', name: 'Amethyst', rarity: 'Rare', region: 'Crystal Mines', multiplier: 2.3, traitTarget: 'Armor', traitThresholdPct: 25, traitName: 'Resonant Ward', traitEffect: '+15% elemental damage resistance against volcanic and frost mobs.', colorHex: '#C084FC', pickaxeReq: 'Iron Pickaxe' },
  { slug: 'titanium', name: 'Titanium', rarity: 'Uncommon', region: 'World 1–2 Border', multiplier: 1.9, traitTarget: 'None', traitThresholdPct: 100, traitName: 'Reinforced Frame', traitEffect: 'Clean mid-game multiplier filler without diluting primary trait slots.', colorHex: '#94A3B8', pickaxeReq: 'Iron Pickaxe' },
  { slug: 'gold', name: 'Gold Ore', rarity: 'Uncommon', region: 'World 1 Mines', multiplier: 1.5, traitTarget: 'None', traitThresholdPct: 100, traitName: 'Gilded Polish', traitEffect: 'Boosts sell value of crafted gear when farming gold.', colorHex: '#FACC15', pickaxeReq: 'Stone Pickaxe+' },
  { slug: 'iron', name: 'Iron Ore', rarity: 'Common', region: 'Starter Island', multiplier: 1.1, traitTarget: 'None', traitThresholdPct: 100, traitName: 'Basic Forging', traitEffect: 'Reliable starter ore to learn anvil timing and craft your first sword.', colorHex: '#CBD5E1', pickaxeReq: 'Starter Pickaxe' },
];

export const ORE_MAP = new Map(ORES.map((o) => [o.slug, o]));

export const RECIPES: ForgeRecipe[] = [
  {
    slug: 'gargantuan-magma-greatsword',
    name: 'Cataclysm Gargantuan Greatsword',
    category: 'Weapon',
    gearClass: 'Colossal Greatsword',
    tier: 'S+ Meta',
    ingredients: [{ oreSlug: 'gargantuan', count: 6 }, { oreSlug: 'magmaite', count: 5 }, { oreSlug: 'rivalite', count: 4 }, { oreSlug: 'yeti-heart', count: 3 }],
    playstyle: 'Endgame raid boss deletion with stacked AoE explosions and +20% crit.',
    whyItWorks: 'Gargantuan drives an extreme base multiplier while Magmaite (27.8%) and Rivalite (22.2%) both clear their 20% trait thresholds cleanly.',
    skipIf: 'You have not unlocked Frost Peak raids yet — build Magmaite + Demonite first.',
  },
  {
    slug: 'magmaite-demonite-cleaver',
    name: 'Volcanic Magma-Demonite Greatsword',
    category: 'Weapon',
    gearClass: 'Greatsword',
    tier: 'S+ Meta',
    ingredients: [{ oreSlug: 'magmaite', count: 6 }, { oreSlug: 'demonite', count: 5 }, { oreSlug: 'rivalite', count: 4 }],
    playstyle: 'Best non-boss volcanic weapon for clearing mob waves and dungeon speedruns.',
    whyItWorks: 'Combines Magmaite’s 35% AoE blast (+50% dmg) with Demonite burn and Rivalite +20% crit chance.',
    skipIf: 'You want a fast dagger moveset instead of heavy greatsword swings.',
  },
  {
    slug: 'darkryte-obsidian-titan-plate',
    name: 'Shadow Bulwark Titan Chestplate',
    category: 'Armor',
    gearClass: 'Heavy Chestplate',
    tier: 'S+ Meta',
    ingredients: [{ oreSlug: 'darkryte', count: 8 }, { oreSlug: 'obsidian', count: 5 }, { oreSlug: 'demonite', count: 5 }],
    playstyle: 'Unkillable endgame tank armor combining 15% full dodge with +30% defense.',
    whyItWorks: 'Darkryte (44%) maximizes multiplier & Shadow Phase dodge while Obsidian (27.8%) locks in +30% Defense and Demonite adds burn retaliation.',
    skipIf: 'You are building a pure glass-cannon speedrunner set.',
  },
  {
    slug: 'yeti-iceite-frost-katana',
    name: 'Permafrost Yeti Speed Blade',
    category: 'Weapon',
    gearClass: 'Longsword',
    tier: 'S Tier',
    ingredients: [{ oreSlug: 'yeti-heart', count: 4 }, { oreSlug: 'iceite', count: 4 }, { oreSlug: 'rivalite', count: 3 }],
    playstyle: 'High-DPS crit + attack-speed blade that permanently slows bosses.',
    whyItWorks: 'Yeti Heart +25% attack speed pairs with Iceite’s 35% slow and Rivalite’s +20% crit chance.',
    skipIf: 'You prefer single-hit AoE burst over rapid combo attacks.',
  },
  {
    slug: 'fireite-magmaite-twin-daggers',
    name: 'Inferno Twin Daggers',
    category: 'Weapon',
    gearClass: 'Dagger',
    tier: 'S Tier',
    ingredients: [{ oreSlug: 'magmaite', count: 2 }, { oreSlug: 'fireite', count: 2 }, { oreSlug: 'rivalite', count: 2 }],
    playstyle: 'Fastest proc-rate weapon in the game — triggers burn and AoE blasts constantly.',
    whyItWorks: 'Keeping total ore count at 6 guarantees the Dagger class while giving every ore 33% share for 100% trait eligibility.',
    skipIf: 'You want maximum raw single-swing reach for crowd control.',
  },
  {
    slug: 'golem-darkryte-raid-helm',
    name: 'Titan Shadow Raid Helmet',
    category: 'Armor',
    gearClass: 'Helmet',
    tier: 'S Tier',
    ingredients: [{ oreSlug: 'golem-heart', count: 2 }, { oreSlug: 'darkryte', count: 3 }, { oreSlug: 'obsidian', count: 2 }],
    playstyle: 'Compact 7-ore endgame helmet stacking Max HP shield + 15% shadow dodge.',
    whyItWorks: 'High-multiplier boss + mythical blend with zero wasted common filler.',
    skipIf: 'You do not have Golem Heart boss drops yet.',
  },
  {
    slug: 'fireite-rivalite-midgame-sword',
    name: 'Scorching Duelist Longsword',
    category: 'Weapon',
    gearClass: 'Longsword',
    tier: 'A Tier',
    ingredients: [{ oreSlug: 'fireite', count: 4 }, { oreSlug: 'rivalite', count: 4 }, { oreSlug: 'mythril', count: 2 }],
    playstyle: 'Best accessible volcanic-entry weapon before farming Mythical veins.',
    whyItWorks: 'Fireite burn + Rivalite +20% crit + Mythril light weight make dungeon farming effortless.',
    skipIf: 'You already have Magmaite or Demonite stocked in your inventory.',
  },
  {
    slug: 'obsidian-mythril-leggings',
    name: 'Obsidian Agility Leggings',
    category: 'Armor',
    gearClass: 'Leggings',
    tier: 'A Tier',
    ingredients: [{ oreSlug: 'obsidian', count: 4 }, { oreSlug: 'mythril', count: 4 }, { oreSlug: 'amethyst', count: 3 }],
    playstyle: 'Balanced mid-game defense with stamina regen and elemental resistance.',
    whyItWorks: 'Clears Obsidian (+30% Def), Mythril (+10% Stamina), and Amethyst (+15% Elemental Res) in 11 ores.',
    skipIf: 'You already unlocked Darkryte in Volcanic Depths.',
  },
  {
    slug: 'cobalt-mythril-starter-blade',
    name: 'Storm-Edge World 2 Sword',
    category: 'Weapon',
    gearClass: 'Sword',
    tier: 'Starter',
    ingredients: [{ oreSlug: 'cobalt', count: 4 }, { oreSlug: 'mythril', count: 3 }, { oreSlug: 'titanium', count: 2 }],
    playstyle: 'Fast, cheap World 2 progression blade to break into Volcanic Rim.',
    whyItWorks: 'Cobalt chain-shock clears early caves quickly without burning rare ores.',
    skipIf: 'You are already mining Legendary volcanic ores.',
  },
  {
    slug: 'iron-gold-starter-dagger',
    name: 'Gilded Starter Dagger',
    category: 'Weapon',
    gearClass: 'Dagger',
    tier: 'Starter',
    ingredients: [{ oreSlug: 'gold', count: 3 }, { oreSlug: 'iron', count: 2 }],
    playstyle: 'First 10-minute craft to test the anvil and farm early gold.',
    whyItWorks: '5 ores lock in Dagger speed while Gold boosts early resale value.',
    skipIf: 'You already own an Iron or Cobalt Pickaxe.',
  },
];

export interface ForgeSimulation {
  totalOres: number;
  gearClass: string;
  multiplier: number;
  rarityLabel: OreRarity;
  activeTraits: { ore: ForgeOre; sharePct: number }[];
  inactiveTraits: { ore: ForgeOre; sharePct: number }[];
}

export function simulateForge(
  ingredients: { oreSlug: string; count: number }[],
  category: 'Weapon' | 'Armor' = 'Weapon'
): ForgeSimulation {
  const valid = ingredients
    .map((x) => ({ ore: ORE_MAP.get(x.oreSlug), count: Math.max(0, x.count) }))
    .filter((x): x is { ore: ForgeOre; count: number } => Boolean(x.ore && x.count > 0));

  const totalOres = valid.reduce((s, x) => s + x.count, 0);
  if (totalOres === 0) {
    return { totalOres: 0, gearClass: category === 'Weapon' ? 'Empty Anvil' : 'Empty Mold', multiplier: 0, rarityLabel: 'Common', activeTraits: [], inactiveTraits: [] };
  }

  const weightedSum = valid.reduce((s, x) => s + x.ore.multiplier * x.count, 0);
  const multiplier = Number((weightedSum / totalOres).toFixed(2));

  const gearClass =
    category === 'Weapon'
      ? totalOres <= 6 ? 'Dagger' : totalOres <= 11 ? 'Longsword' : totalOres <= 16 ? 'Greatsword' : 'Colossal Greatsword'
      : totalOres <= 7 ? 'Helmet' : totalOres <= 12 ? 'Leggings' : totalOres <= 17 ? 'Chestplate' : 'Heavy Titan Plate';

  const rarityLabel: OreRarity =
    multiplier >= 8.5 ? 'Boss' : multiplier >= 5.4 ? 'Mythical' : multiplier >= 4.0 ? 'Legendary' : multiplier >= 3.0 ? 'Epic' : multiplier >= 2.2 ? 'Rare' : multiplier >= 1.5 ? 'Uncommon' : 'Common';

  const activeTraits: { ore: ForgeOre; sharePct: number }[] = [];
  const inactiveTraits: { ore: ForgeOre; sharePct: number }[] = [];

  for (const item of valid) {
    if (item.ore.traitTarget === 'None') continue;
    const matchesCat = item.ore.traitTarget === 'Both' || item.ore.traitTarget === category;
    if (!matchesCat) continue;
    const sharePct = Math.round((item.count / totalOres) * 100);
    if (sharePct >= item.ore.traitThresholdPct) activeTraits.push({ ore: item.ore, sharePct });
    else inactiveTraits.push({ ore: item.ore, sharePct });
  }

  return { totalOres, gearClass, multiplier, rarityLabel, activeTraits, inactiveTraits };
}
