import type { EslintConfigName, EslintFlatConfigItem } from '#eslint-config/utils'

import { composer as defineFlatConfigs } from 'eslint-flat-config-utils'
import eslintPluginJsdoc, { configs as jsdocConfigs } from 'eslint-plugin-jsdoc'

export const playwright = () => defineFlatConfigs<EslintFlatConfigItem, EslintConfigName>(
  {
    name: 'nuxt-monorepo-template/jsdoc',
    plugins: {
      jsdoc: eslintPluginJsdoc
    },
    rules: {
      ...jsdocConfigs['flat/contents-typescript-error'].rules,
      ...jsdocConfigs['flat/logical-typescript-error'].rules,
      ...jsdocConfigs['flat/stylistic-typescript-error'].rules,
      'jsdoc/check-indentation': [
        'error',
        {
          allowIndentedSections: true
        }
      ]
    }
  }
)
