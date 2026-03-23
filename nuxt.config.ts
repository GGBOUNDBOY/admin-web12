// https://nuxt.com/docs/api/configuration/nuxt-config
// @ts-ignore
export default defineNuxtConfig({
  experimental: {
    renderJsonPayload: false // bypass hydration payload checks
  },
  devServer: {
    host: '0.0.0.0',
    port: 3000,
    cors: true,
  },
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: [
    '@nuxt/eslint',
    '@nuxt/fonts',
    '@nuxt/hints',
    '@nuxt/icon',
    '@nuxt/image',
    '@nuxt/test-utils',
    'vuetify-nuxt-module',
    '@pinia/nuxt',
    'pinia-plugin-persistedstate/nuxt',
    'nuxt-snackbar',
    '@nuxtjs/i18n',
    'nuxt-zod-i18n',
    'nuxt-csurf',
    'dayjs-nuxt',
  ],
  fonts: {
    provider: 'bunny',
  },
  image: {
    inject: true,
    quality: 100,
    dir: 'assets/images',
    format: [
      'webp',
      'gif',
      'jpeg',
      'png',
      'jpg'
    ],
    screens:{
      'xs': 320,
      'sm': 640,
      'md': 768,
      'lg': 1024,
      'xl': 1280,
      'xxl': 1536,
      '2xl': 1536
    },
    domains:[], // 允许图片来源的域名
    presets: {
      avatar: {
        modifiers: {
          format: 'jpg',
          width: 50,
          height: 50
        }
      }
    },
    densities: [1, 2, 3]
  },
  vuetify: {
    moduleOptions: {
      ssrClientHints: {
        prefersColorScheme: false,
        prefersColorSchemeOptions: {
          useBrowserThemeOnly: true,
        },
      },
    },
    vuetifyOptions: {
      labComponents: true,
      directives: true,
    },
  },
  piniaPluginPersistedstate: {
    key: '%id',
    storage: 'cookies',
    cookieOptions: {
      sameSite: 'Strict',
    },
    debug: true,
  },
  pinia: {
  },
  i18n: {
    locales:
        [
          {
            code: 'en',
            language: 'en',
            file: 'en-us.json',
          },
          {
            code: 'zh-cn',
            language: 'zh-cn',
            file: 'zh-cn.json',
          },
        ],
    defaultLocale: 'zh-cn',
    strategy: 'no_prefix',
    detectBrowserLanguage: {
      useCookie: true,
      alwaysRedirect: true,
      cookieKey: 'language',
      cookieCrossOrigin: true,
      redirectOn: 'root',
    },
    experimental: {
      localeDetector: './i18n.ts',
    },
  },
  ssr: false,
  routeRules: {
    '/__nuxt_hydration': {
      csurf: false
    }
  },
  csurf: {
    https: process.env.NODE_ENV === 'production',
    cookieKey: 'csrf-token',
    cookie: {
      path: '/',
      httpOnly: process.env.NODE_ENV !== 'production',
      sameSite: 'strict',
      secure: process.env.NODE_ENV === 'production',
    },
    methodsToProtect: ['POST', 'PUT', 'DELETE'],
    encryptSecret: 'Wf9FnEYqZmR4JWV1x06w15fdzDb50g==',
    addCsrfTokenToEventCtx: true,
    headerName: 'csrf-token'
  },
  dayjs: {
    locales: ['zh-cn', 'en'],
    plugins: ['relativeTime', 'utc', 'timezone'],
    defaultLocale: 'zh-cn',
    defaultTimezone: 'Asia/Shanghai',
  },
  runtimeConfig: {
    serverUrl: process.env.SERVER_HOST,
    clientCode: process.env.CLIENT_CODE,
    clientSecret: process.env.CLIENT_SECRET,
    public: {
      saePublicKey: process.env.PUBLIC_KEY,
      serverMethod: process.env.SERVER_METHOD,
    },
  },
  snackbar: {
    top: true,
    center: true,
    duration: 2000
  },
})