import { fileURLToPath } from 'node:url'

import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    environment: 'node',
    include: ['**/*.test.ts'],
    exclude: ['node_modules', '.next', 'e2e'],
    coverage: {
      provider: 'v8',
      include: [
        'lib/utils/sm2.ts',
        'lib/data/block.ts',
        'lib/data/chat-rate-limit.ts',
        'lib/evaluation/fallback.ts',
        'lib/prompts/code-evaluation.ts',
        'lib/prompts/capstone-evaluation.ts',
        'lib/prompts/concept-explainer.ts',
      ],
      reporter: ['text', 'html'],
    },
  },
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./', import.meta.url)),
    },
  },
})
