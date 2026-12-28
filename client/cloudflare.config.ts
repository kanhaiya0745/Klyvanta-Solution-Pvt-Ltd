import { bindings, defineConfig } from 'cf/config';
import * as entrypoint from '../worker/index.ts' with { type: 'cf-worker' };

export default defineConfig({
  accountId: 'ef73901039af786c899b2a113c6d6943',
  worker: {
    name: 'klyvanta-solution-hvac',
    entrypoint,
    compatibilityDate: '2026-12-27',
    compatibilityFlags: ['nodejs_compat'],
    domains: ['klyvantasolutionpvtltd.com', 'www.klyvantasolutionpvtltd.com'],
    workersDev: true,
    assets: {
      notFoundHandling: 'single-page-application',
      runWorkerFirst: ['/api/*'],
    },
    observability: {
      enabled: true,
      logs: { enabled: true },
      traces: { enabled: true, headSamplingRate: 0.05 },
      issues: { enabled: true },
    },
    env: {
      ASSETS: bindings.assets(),
      DB: bindings.d1({
        id: '22269d1a-ff48-4061-bc7f-e609e047ff45',
        name: 'klyvanta-hvac-db',
      }),
    },
  },
});
