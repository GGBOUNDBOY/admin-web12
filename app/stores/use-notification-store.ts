import type {ResponseData} from "~~/server/types/response-data";

const DEFAULT_RESPONSE_DATA: ResponseData = {
    code: '',
    message: '',
    data: {}
}
export const useNotificationStore = defineStore('notification-store',
    {
        state: () => ({
            messages: [DEFAULT_RESPONSE_DATA],
        }),
        getters: {
            getMessage: state => state.messages || [],
        },
        actions: {
            addMessage<T>(data: ResponseData<T>) {
                this.messages.push(data)
            },
            clear() {
                this.messages = []
            },
        },
        persist: false,
    })
