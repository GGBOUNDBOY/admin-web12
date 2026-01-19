import type {UseFetchOptions} from '#app'
import {defu} from 'defu'
import type {ResponseData} from "~~/server/types/response-data";
import {useResponseResult} from "~/utils/use-response-result";

const useEventFetch = async <T>(url: string, options: UseFetchOptions<object> = {}, methodType: 'POST' | 'PUT' | 'DELETE' | 'GET') => {

    const headers = {}
    const defaults: UseFetchOptions<object> = {
        headers: headers,
        method: methodType,
    }
    const requestOptions = defu(options, defaults)
    const requestUrl = '/api/' + "mock" + url
    const {data} = await useCsrfFetch(requestUrl, requestOptions);
    const result = data.value as ResponseData<T>
    if (useResponseResult(result)) {
        return result.data
    }

    return {} as T
}

export const usePostEventFetch = async <T>(url: string, options: UseFetchOptions<object> = {}) => {
    return await useEventFetch<T>(url, options, 'POST')
}
export const useGetEventFetch = async <T>(url: string, options: UseFetchOptions<object> = {}) => {
    return await useEventFetch<T>(url, options, 'GET')
}
export const usePutEventFetch = async <T>(url: string, options: UseFetchOptions<object> = {}) => {
    return await useEventFetch<T>(url, options, 'PUT')
}
export const useDeleteEventFetch = async <T>(url: string, options: UseFetchOptions<object> = {}) => {
    return await useEventFetch<T>(url, options, 'DELETE')
}

export const useFormEventFetch = async <T>(url: string, options: UseFetchOptions<object> = {}) => {
    const defaults: UseFetchOptions<object> = {
        headers: {
            'Content-Type': 'multipart/form-data',
        },
    }
    const requestOptions = defu(options, defaults)
    return await useEventFetch<T>(url, requestOptions, 'POST')
}
