import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
  // `dist/` (and `dist-legacy/`, the old-origin Pages build) are production
  // build output; `.vite/` is Vite's dev-time dependency pre-bundle cache;
  // `.wrangler/` is what `wrangler dev` writes while running the Worker
  // locally. All contain transpiled vendor code we don't own and shouldn't
  // lint.
  globalIgnores(['dist', 'dist-legacy', '.vite', '.wrangler']),
  {
    files: ['**/*.{js,jsx}'],
    extends: [
      js.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      globals: globals.browser,
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
    rules: {
      // Honor the underscore-prefix convention for intentionally unused
      // bindings — e.g. `const { _name, _grade, ...rest } = obj` to strip
      // those keys when re-emitting `rest`.
      'no-unused-vars': [
        'error',
        {
          argsIgnorePattern: '^_',
          varsIgnorePattern: '^_',
          caughtErrorsIgnorePattern: '^_',
          destructuredArrayIgnorePattern: '^_',
        },
      ],
    },
  },
])
