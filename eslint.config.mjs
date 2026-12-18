import neostandard from 'neostandard'
import react from 'eslint-plugin-react'
import reactHooks from 'eslint-plugin-react-hooks'
import reactNative from 'eslint-plugin-react-native'
import globals from 'globals'

export default [
  ...neostandard({ ignores: ['node_modules/**', '.expo/**', 'dist/**'] }),
  react.configs.flat.recommended,
  react.configs.flat['jsx-runtime'],
  {
    plugins: {
      'react-hooks': reactHooks,
      'react-native': reactNative
    },
    languageOptions: {
      globals: {
        ...globals.browser,
        ...reactNative.environments['react-native'].globals
      }
    },
    settings: {
      react: { version: 'detect' }
    },
    rules: {
      ...reactHooks.configs.recommended.rules,
      'react/prop-types': 'off'
    }
  }
]
