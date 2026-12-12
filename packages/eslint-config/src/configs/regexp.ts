import type { EslintConfigName, EslintFlatConfigItem } from '#eslint-config/utils'

import { composer as defineFlatConfigs } from 'eslint-flat-config-utils'
import eslintPluginRegexp, { configs as regexpConfigs } from 'eslint-plugin-regexp'

export const playwright = () => defineFlatConfigs<EslintFlatConfigItem, EslintConfigName>(
  {
    name: 'nuxt-monorepo-template/jsdoc',
    plugins: {
      regexp: eslintPluginRegexp
    },
    rules: {
      ...regexpConfigs.all.rules
    }
  }
)
