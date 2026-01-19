import {NotificationType} from "~/types/notification-type";
import {RESULT_CODE_ERROR_C0000, SUCCESS} from "~~/server/types/constant";
import type {ResponseData} from "~~/server/types/response-data";

const useNotificationType = (code: string): NotificationType => {
    switch (code) {
        case SUCCESS: {
            return NotificationType.SUCCESS
        }
        case RESULT_CODE_ERROR_C0000: {
            return NotificationType.ERROR
        }
        default: {
            return NotificationType.WARNING
        }
    }
}
export const useResponseNotification =  <T>(responseResult: ResponseData<T>) => {
    return {
        type: useNotificationType(responseResult?.code),
        text: responseResult?.message,
    }
}

export const useInfoNotification = (text: string) => {
    return {
        type: NotificationType.INFO,
        text: text,
    }
}

export const useWarningNotification = (text: string) => {
    return {
        type: NotificationType.WARNING,
        text: text,
    }
}
export const useErrorNotification = (text: string) => {
    return {
        type: NotificationType.ERROR,
        text: text,
    }
}
export const useSuccessNotification = (text: string) => {
    return {
        type: NotificationType.SUCCESS,
        text: text,
    }
}
