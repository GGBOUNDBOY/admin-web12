import type { H3Event } from 'h3'
import {HEADER_ACCEPT_LANGUAGE} from "~~/server/types/constant";

export default defineI18nLocaleDetector((event: H3Event, config: { defaultLocale: string }) => {
  const query = tryQueryLocale(event, { lang: '' })
  if (query) {
    return query.toString()
  }
  const key = useRuntimeConfig().public.languageCookieKey as string
  const cookie = tryCookieLocale(event, { lang: '', name: key })
  if (cookie) {
    return cookie.toString().toLowerCase()
  }
  const header = tryHeaderLocale(event, { lang: '', name: HEADER_ACCEPT_LANGUAGE })
  if (header) {
    return header.toString().toLowerCase()
  }

  return config.defaultLocale
})
