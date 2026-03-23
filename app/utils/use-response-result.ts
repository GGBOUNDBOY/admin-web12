import type {ResponseData} from "~~/server/types/response-data";
import {SUCCESS} from "~~/server/types/constant";

export const useResponseSuccess = <T>(responseResult: ResponseData<T>): boolean => {
    return !!responseResult && !!responseResult?.code && SUCCESS === responseResult?.code
}

