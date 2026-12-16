import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  plugins: [react()],
  test: {
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json-summary'],
      include: ['src/lib/**'],
      thresholds: { statements: 100, branches: 96, functions: 100, lines: 100 },
    },
    
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./vitest.setup.ts'],
    // 60s: instrumentação de coverage (elevação onda 11) desacelera o
    // teste de interface além dos 15s originais.
    testTimeout: 60000,
    hookTimeout: 60000,
  },
});
