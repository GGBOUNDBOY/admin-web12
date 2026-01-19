import type { H3Event } from 'h3'
import defu from 'defu'
import { consola } from 'consola'

const { serverHost } = useRuntimeConfig()
export const useGetRequest
    = async (event: H3Event) => {
      const url = serverHost + event.context.Api
      const query = getQuery(event)
      const options: object = {
        method: 'GET',
        headers: header(event, {}),
        query: query,
      }
      consola.debug('useGetRequest,请求地址:', url)
      consola.debug('useGetRequest,请求参数:', options)
      return await event.$fetch(url, options)
    }
export const usePostRequest
    = async (event: H3Event) => {
      const body = await readBody(event)
      const query = getQuery(event)
      const url = serverHost + event.context.Api
      const options: object = {
        method: 'POST',
        headers: header(event, {}),
        body: body,
        query: query,
      }
      consola.debug('usePostRequest,请求地址:', url)
      consola.debug('usePostRequest,请求参数:', options)
      return await event.$fetch(url, options)
    }
export const usePutRequest
    = async (event: H3Event) => {
      const body = await readBody(event)
      const query = getQuery(event)
      const url = serverHost + event.context.Api
      const options: object = {
        method: 'PUT',
        headers: header(event, {}),
        body: body,
        query: query,
      }

      consola.debug('usePutRequest,请求地址:', url)
      consola.debug('usePutRequest,请求参数:', options)
      return await event.$fetch(url, options)
    }
export const useDeleteRequest
    = async (event: H3Event) => {
      const body = await readBody(event)
      const query = getQuery(event)
      const { serverHost } = useRuntimeConfig()
      const url = serverHost + event.context.Api
      const options: object = {
        method: 'DELETE',
        header: header(event, {}),
        body: body,
        query: query,
      }
      consola.debug('useDeleteRequest,请求地址:', url)
      consola.debug('useDeleteRequest,请求参数:', options)
      return await event.$fetch(url, options)
    }
export const useFormRequest
    = async (event: H3Event) => {
      const formData = await readBody(event)
      const query = getQuery(event)
      const params = defu(formData, event.context.params)
      const url = serverHost + event.context.Api
      const options: object = {
        method: 'POST',
        params: params,
        query: query,
        headers: header(event, { 'Content-Type': 'multipart/form-data' }),
      }
      consola.debug('useFormRequest,请求地址:', url)
      consola.debug('useFormRequest,请求参数:', options)
      return await event.$fetch(url, options)
    }

const header = (event: H3Event, header: object) => {
  const clientHeaders = getHeaders(event)
  const cookieLanguage = getCookie(event, 'language_redirected')
  const headerLanguage = clientHeaders['accept-language']
  const language = headerLanguage || cookieLanguage
  return defu({ 'Accept': '*', 'Accept-Language': language }, header)
}
