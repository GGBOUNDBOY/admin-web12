// 后端返回的统一结构体
export class ResponseData<T> {
    code: string
    message: string
    data: T

    constructor(_code: string, _message: string, _data: T) {
        this.data = _data
        this.code = _code
        this.message = _message
    }
}
