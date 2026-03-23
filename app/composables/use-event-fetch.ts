import type {UseFetchOptions} from '#app'
import {defu} from 'defu'
import type {ResponseData} from "~~/server/types/response-data";
import {useResponseSuccess} from "~/utils/use-response-result";
import {useNotificationStore} from "../stores/use-notification-store";

/**
 *
 * @param url        请求地址
 * @param options    配置
 * @param methodType 请求类型
 * @param notification 是否直接弹框提示
 */
const useEventFetch = async <T>(url: string, options: UseFetchOptions<object> = {}, methodType: 'POST' | 'PUT' | 'DELETE' | 'GET',notification: boolean) => {
    const headers = {}
    const defaults: UseFetchOptions<object> = {
        headers: headers,
        method: methodType,
    }
    const requestOptions = defu(options, defaults)
    const requestType = useRuntimeConfig().public.serverMethod;
    const requestUrl = '/api/' + requestType + url
    const {data} = await useCsrfFetch(requestUrl, requestOptions);
    const result = data.value as ResponseData<T>
    if (useResponseSuccess(result)) {
        return result
    }
    if(!notification){
        return result
    }
    const notificationStore=useNotificationStore();
    notificationStore.addMessage(result)
    return {} as T
}

/**
 * POST 请求,错误信息不直接弹框提示
 * @param url        请求地址
 * @param options    配置
 */
export const usePostEventFetch = async <T>(url: string, options: UseFetchOptions<object> = {}) => {
    return await useEventFetch<T>(url, options, 'POST',false)
}
/**
 * GET 请求,错误信息不直接弹框提示
 * @param url        请求地址
 * @param options    配置
 */
export const useGetEventFetch = async <T>(url: string, options: UseFetchOptions<object> = {}) => {
    return await useEventFetch<T>(url, options, 'GET',false)
}
/**
 * PUT 请求,错误信息不直接弹框提示
 * @param url        请求地址
 * @param options    配置
 */
export const usePutEventFetch = async <T>(url: string, options: UseFetchOptions<object> = {}) => {
    return await useEventFetch<T>(url, options, 'PUT',false)
}
/**
 * DELETE 请求,错误信息不直接弹框提示
 * @param url        请求地址
 * @param options    配置
 */
export const useDeleteEventFetch = async <T>(url: string, options: UseFetchOptions<object> = {}) => {
    return await useEventFetch<T>(url, options, 'DELETE',false)
}
/**
 * Form 请求,错误信息不直接弹框提示
 * @param url        请求地址
 * @param options    配置
 */
export const useFormEventFetch = async <T>(url: string, options: UseFetchOptions<object> = {}) => {
    const defaults: UseFetchOptions<object> = {
        headers: {
            'Content-Type': 'multipart/form-data',
        },
    }
    const requestOptions = defu(options, defaults)
    return await useEventFetch<T>(url, requestOptions, 'POST',false)
}

/**
 * POST 请求,错误信息直接弹框提示
 * @param url        请求地址
 * @param options    配置
 */
export const usePostEventFetchNotification = async <T>(url: string, options: UseFetchOptions<object> = {}) => {
    return await useEventFetch<T>(url, options, 'POST',true)
}

/**
 * GET 请求,错误信息直接弹框提示
 * @param url        请求地址
 * @param options    配置
 */
export const useGetEventFetchNotification = async <T>(url: string, options: UseFetchOptions<object> = {}) => {
    return await useEventFetch<T>(url, options, 'GET',true)
}

/**
 * PUT 请求,错误信息直接弹框提示
 * @param url        请求地址
 * @param options    配置
 */
export const usePutEventFetchNotification = async <T>(url: string, options: UseFetchOptions<object> = {}) => {
    return await useEventFetch<T>(url, options, 'PUT',true)
}

/**
 * DELETE 请求,错误信息直接弹框提示
 * @param url        请求地址
 * @param options    配置
 */
export const useDeleteEventFetchNotification = async <T>(url: string, options: UseFetchOptions<object> = {}) => {
    return await useEventFetch<T>(url, options, 'DELETE',true)
}


/**
 * FORM 请求,错误信息直接弹框提示
 * @param url        请求地址
 * @param options    配置
 */
export const useFormEventFetchNotification = async <T>(url: string, options: UseFetchOptions<object> = {}) => {
    const defaults: UseFetchOptions<object> = {
        headers: {
            'Content-Type': 'multipart/form-data',
        },
    }
    const requestOptions = defu(options, defaults)
    return await useEventFetch<T>(url, requestOptions, 'POST',true)
}


