import js from '@eslint/js'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import { defineConfig, globalIgnores } from 'eslint/config'
import globals from 'globals'
import { readdirSync } from 'node:fs'
import tseslint from 'typescript-eslint'

/** Las mismas fronteras que ArchitectureTest cuida en el backend: una funcionalidad no usa otra. */
const funcionalidades = readdirSync(new URL('./src/features', import.meta.url))
const fronteras = funcionalidades.map((nombre) => ({
  files: [`src/features/${nombre}/**`],
  rules: {
    'no-restricted-imports': [
      'error',
      {
        patterns: [
          {
            group: ['@/app/*', '@/features/*', `!@/features/${nombre}`, '../*'],
            message: 'Una funcionalidad no usa otra ni a app: lo que comparten va en ui, lib, api o session.',
          },
        ],
      },
    ],
  },
}))

export default defineConfig([
  globalIgnores(['dist', 'src/api/schema.d.ts']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [js.configs.recommended, tseslint.configs.strict, reactHooks.configs.flat.recommended, reactRefresh.configs.vite],
    languageOptions: { globals: globals.browser },
  },
  {
    files: ['src/{ui,lib,api,session}/**'],
    rules: {
      'no-restricted-imports': [
        'error',
        { patterns: [{ group: ['@/app/*', '@/features/*'], message: 'Lo común no depende de una pantalla.' }] },
      ],
    },
  },
  {
    // Un solo lugar llama a la red: ahí van la sesión, los errores y los tiempos de espera.
    files: ['src/**/*.{ts,tsx}'],
    ignores: ['src/api/http.ts', 'src/**/*.test.{ts,tsx}', 'src/test/**'],
    rules: { 'no-restricted-globals': ['error', { name: 'fetch', message: 'Usa api, de @/api/client.' }] },
  },
  ...fronteras,
])
