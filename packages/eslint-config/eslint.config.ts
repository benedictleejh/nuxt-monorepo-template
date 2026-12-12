import { createEslintConfig } from '@nuxt-monorepo-template/eslint-config'

export default createEslintConfig({
  features: {
    vue: false,
    playwright: false
  }
})
