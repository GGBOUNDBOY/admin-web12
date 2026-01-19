import type { EventHandler, EventHandlerRequest } from 'h3'
import { consola } from 'consola'
import {RESULT_CODE_ERROR_C0000,I18N_PREFIX} from "../types/constant"
import {ResponseData} from "../types/response-data"

export const defineWrappedHandler = <T extends EventHandlerRequest, D>(
    handler: EventHandler<T, D>,
): EventHandler<T, D> =>
    defineEventHandler<T>(async (event) => {
        try {
            consola.debug('请求接口路径', event.path)
            const response = await handler(event)
            consola.debug('请求接口正常结果', response)
            return response
        }
        catch (err) {
            consola.error('请求接口异常结果', err)
            const t = await useTranslation(event)
            return new ResponseData(RESULT_CODE_ERROR_C0000, err, t(I18N_PREFIX + RESULT_CODE_ERROR_C0000))
        }
    })
