import { bindings, defineConfig } from 'cf/config';

export default defineConfig({
  accountId: 'YOUR_CLOUDFLARE_ACCOUNT_ID',
  worker: {
    name: 'theforgerecipes',
    entrypoint: './src/worker.ts',
    compatibilityDate: '2026-11-30',
    domains: ['theforgerecipes.com', 'www.theforgerecipes.com'],
    assets: {
      runWorkerFirst: true,
      notFoundHandling: '404-page',
    },
    env: {
      ASSETS: bindings.assets(),
      DB: bindings.d1({
        id: 'c77c248d-474e-47f2-b10c-0ad803dcfc8e',
        name: 'theforgerecipes-db',
      }),
      ADMIN_PASSWORD: bindings.secret(),
      SESSION_SECRET: bindings.secret(),
      RESEND_API_KEY: bindings.secret(),
      // CREEM_WEBHOOK_SECRET: bindings.secret(), // Uncomment & bind real whsec_... in .env.secrets when Creem Live is enabled
    },
  },
});
