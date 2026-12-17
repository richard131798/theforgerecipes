# TheForgeRecipes

Interactive anvil forging simulator, best weapon & armor recipes, 16 ore multipliers & trait thresholds, and working Roblox codes for The Forge.

**Live Web App:** [https://theforgerecipes.com/](https://theforgerecipes.com/)

## Key Highlights
- **Free & Browser-First**: Runs directly in the browser with zero signup required.
- **Fast Edge Delivery**: Built with Astro static generation and Cloudflare Workers.
- **Read-Only MCP Server**: Exposes a public Streamable HTTP Model Context Protocol endpoint at `https://theforgerecipes.com/mcp` (server card: `https://theforgerecipes.com/mcp/server-card`).

## Local Development
```bash
npm install
npm run dev
npm run build
```

## Configuration
Copy `wrangler.toml` / `wrangler.jsonc` placeholders (`YOUR_CLOUDFLARE_ACCOUNT_ID`, `YOUR_D1_DATABASE_ID`) to your own Cloudflare account before deploying.

---
Website: https://theforgerecipes.com/
