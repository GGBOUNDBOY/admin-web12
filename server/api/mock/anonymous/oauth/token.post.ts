import {defineWrappedHandler} from "~~/server/utils/use-wrapped-handler";
import {Authentication} from "~~/server/types/authentication";
import {RESULT_CODE_ERROR_C0000, SUCCESS} from "~~/server/types/constant";
import {ResponseData} from "~~/server/types/response-data";
import dayjs from 'dayjs';

export default defineWrappedHandler(() => {
    const expireDateTimeString = dayjs().hour(23).minute(59).second(59).format('YYYY-MM-DD HH:mm:ss');
    return new ResponseData<Authentication>(
        SUCCESS, "", new Authentication("token", "bare", expireDateTimeString)
    );
})
