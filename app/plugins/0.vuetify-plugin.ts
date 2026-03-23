import type { ThemeDefinition } from 'vuetify'

/**
 * vuetifyjs加载插件
 * https://vuetifyjs.com/
 */
export default defineNuxtPlugin((nuxtApp) => {
  const customTheme: ThemeDefinition = {
    dark: false,
  }
  nuxtApp.hook('vuetify:before-create', ({ vuetifyOptions }) => {
    vuetifyOptions.theme = {
      defaultTheme: 'customTheme',
      themes: {
        customTheme,
      },
    }
  })
})
