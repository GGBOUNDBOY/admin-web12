import {defineWrappedHandler} from "~~/server/utils/use-wrapped-handler";
import {Authentication} from "~~/server/types/authentication";
import {RESULT_CODE_ERROR_C0000, SUCCESS} from "~~/server/types/constant";
import {ResponseData} from "~~/server/types/response-data";

export default defineWrappedHandler(() => {
    const isSuccess = Math.random() >= 0.5
    if (isSuccess) {
        return new ResponseData<Authentication>(
            SUCCESS, "", new Authentication("token", "bare", "2026-09-09 11:11:11")
        );
    } else {
        return new ResponseData<Authentication>(
            RESULT_CODE_ERROR_C0000, "", new Authentication(null, null, null)
        );
    }
})
