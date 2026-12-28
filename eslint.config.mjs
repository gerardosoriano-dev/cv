import js from '@eslint/js'
import globals from 'globals'

export default [
  { ignores: ['applications/**', 'exports/**', 'dist/**'] },
  js.configs.recommended,
  {
    files: ['app.js', 'content.js'],
    languageOptions: { sourceType: 'script', globals: globals.browser },
  },
  {
    files: ['app.js'],
    languageOptions: { globals: { profile: 'readonly' } },
  },
  {
    files: ['**/*.mjs'],
    languageOptions: { globals: globals.nodeBuiltin },
  },
]
