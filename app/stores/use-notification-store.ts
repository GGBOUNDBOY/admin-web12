import type {ResponseData} from "~~/server/types/response-data";

export const useNotificationStore = defineStore('notification-store',
    {
        state: () => ({
            messages: [{}],
        }),
        getters: {
            getMessages: state => state.messages || [],
        },
        actions: {
            setNotificationMessage<T>(data: ResponseData<T>) {
                if (data) {
                    this.messages.push(data)
                }
            },
            clear() {
                this.messages = []
            },
        },
        persist: false,
    })
