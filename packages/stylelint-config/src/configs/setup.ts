import { configs, defineStylistic } from '@stylistic/stylelint-plugin'
import { defineConfig as defineStylelintConfig } from 'stylelint-define-config'

export const setup = defineStylelintConfig({
  extends: [
    'stylelint-config-standard-scss',
    'stylelint-config-standard-vue/scss'
  ],
  plugins: [
    '@stylistic/stylelint-plugin'
  ],
  languageOptions: {
    directionality: {
      block: 'top-to-bottom',
      inline: 'left-to-right'
    }
  },
  rules: {
    ...defineStylistic({
      syntax: 'scss',
      rules: {
        ...configs.recommendedRules,
        indentation: 2
      }
    })
  },
  overrides: [
    {
      files: [
        '**/*.sass'
      ],
      customSyntax: 'postcss-sass'
    }
  ]
})

export default setup
