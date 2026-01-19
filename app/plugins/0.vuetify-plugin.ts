import type { ThemeDefinition } from 'vuetify'

/**
 * vuetifyjs加载插件
 * https://vuetifyjs.com/
 */
export default defineNuxtPlugin((nuxtApp) => {
  // 定义主题
  const customTheme: ThemeDefinition = {
    dark: false,
  }
  // 加载主题
  nuxtApp.hook('vuetify:before-create', ({ vuetifyOptions }) => {
    vuetifyOptions.theme = {
      defaultTheme: 'customTheme',
      themes: {
        customTheme,
      },
    }
  })
})
