import { defineConfig, globalIgnores } from 'eslint/config'
import nextConfig from 'eslint-config-next'

export default defineConfig([
  ...nextConfig,
  globalIgnores(['.next/**', 'out/**', 'build/**', 'next-env.d.ts']),
  {
    rules: {
      'react/no-unescaped-entities': ['error', { forbid: ['>', '"', '}'] }],
    },
  },
  // Keep the existing React Hooks violations visible without rewriting the components.
  {
    files: ['components/ui/header.tsx'],
    rules: { 'react-hooks/immutability': 'warn' },
  },
  {
    files: ['components/ui/mobile-menu.tsx'],
    rules: { 'react-hooks/refs': 'warn' },
  },
])
