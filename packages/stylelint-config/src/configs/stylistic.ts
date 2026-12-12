import { defineStylistic } from '@stylistic/stylelint-plugin'
import { defineConfig as defineStylelintConfig } from 'stylelint-define-config'

export const stylistic = defineStylelintConfig({
  rules: {
    ...defineStylistic({
      syntax: 'scss',
      rules: {
        // Function
        'function-comma-newline-before': 'never-multi-line',

        // Value list
        'value-list-comma-newline-before': 'never-multi-line',

        // Declaration block
        'declaration-block-semicolon-newline-before': 'never-multi-line',
        'declaration-block-trailing-semicolon': undefined, // Not needed in Sass

        // Block
        // Sass does not use braces
        'block-closing-brace-newline-before': undefined,
        'block-closing-brace-space-after': undefined,
        'block-opening-brace-newline-before': undefined,
        'block-opening-brace-space-before': undefined,

        // Selector list
        'selector-list-comma-newline-before': 'never-multi-line',
        'selector-list-comma-space-after': 'always-single-line',

        // Media query list
        'media-query-list-comma-newline-before': 'never-multi-line',

        // At-rule
        'at-rule-name-newline-after': undefined,
        'at-rule-semicolon-space-before': undefined,

        // Named grid areas
        'named-grid-areas-alignment': [
          true,
          {
            alignQuotes: true
          }
        ],

        // General / Sheet
        'linebreaks': undefined,
        'unicode-bom': undefined
      }
    })
  }
})

export default stylistic
