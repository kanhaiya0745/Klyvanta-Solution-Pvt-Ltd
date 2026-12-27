import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { cloudflare } from '@cloudflare/vite-plugin';

export default defineConfig(({ command, mode }) => {
  const useCloudflare =
    mode === 'cloudflare' || process.env.CLOUDFLARE_BUILD === '1' || command === 'build';

  return {
    plugins: [
      react(),
      tailwindcss(),
      ...(useCloudflare ? [cloudflare({ viteEnvironment: { name: 'worker' } })] : []),
    ],
    environments: {
      worker: {
        build: {
          sourcemap: true,
        },
      },
    },
    server: {
      port: 5173,
      proxy: {
        '/api': {
          target: 'http://localhost:5000',
          changeOrigin: true,
        },
      },
    },
  };
});
