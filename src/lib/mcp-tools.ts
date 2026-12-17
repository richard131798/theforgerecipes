import type { McpToolDef } from '@mf/core/mcp';
import { SITE } from '../config/site';
import { ORES, RECIPES, ACTIVE_CODES, simulateForge } from '../data/forge';

export const SITE_MCP_QUERIES: string[] = [
  'What are the best weapon and armor recipes in The Forge Roblox?',
  'List active codes and ore multipliers for The Forge on Roblox',
];

export const SITE_MCP_TOOLS: McpToolDef[] = [
  {
    name: 'simulate_forge_recipe',
    description: 'Calculate weighted ore multiplier, gear class, rarity, and activated traits for a custom ore mix in The Forge (Roblox).',
    inputSchema: {
      type: 'object',
      properties: {
        category: { type: 'string', description: 'Weapon or Armor (default: Weapon)' },
        ingredients: {
          type: 'array',
          description: 'List of { oreSlug, count } objects. Available oreSlugs: ' + ORES.map((o) => o.slug).join(', '),
          items: { type: 'object' },
        },
      },
      required: ['ingredients'],
    },
    handler: async (args: Record<string, unknown>) => {
      const cat = String(args.category || 'Weapon') === 'Armor' ? 'Armor' : 'Weapon';
      const ing = Array.isArray(args.ingredients) ? (args.ingredients as { oreSlug: string; count: number }[]) : [];
      return {
        category: cat,
        result: simulateForge(ing, cat),
        activeCodes: ACTIVE_CODES,
        url: `${SITE.url}/`,
      };
    },
  },
  {
    name: 'list_meta_recipes',
    description: 'Return top S+ and S tier meta weapon and armor forging recipes for The Forge on Roblox.',
    inputSchema: { type: 'object', properties: {} },
    handler: async () => ({
      recipes: RECIPES.map((r) => ({
        name: r.name,
        tier: r.tier,
        category: r.category,
        gearClass: r.gearClass,
        ingredients: r.ingredients,
        simulation: simulateForge(r.ingredients, r.category),
        url: `${SITE.url}/recipes/${r.slug}/`,
      })),
      activeCodes: ACTIVE_CODES,
    }),
  },
];
