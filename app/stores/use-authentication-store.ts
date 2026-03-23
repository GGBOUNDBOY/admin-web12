import type {Authentication} from "~~/server/types/authentication";

const DEFAULT_AUTHENTICATE: Authentication = {
    accessToken: '',
    tokenType: '',
    expireDate: '',
}
export const useAuthenticationStore = defineStore('authentication-store',
    {
        state: () => ({...DEFAULT_AUTHENTICATE}),
        getters: {
            getAuthentication: state => {
                if (!state.expireDate) {
                    return ''
                }
                const expireTime = new Date(state.expireDate).getTime()
                const currentTime = new Date().getTime()
                if (!!state.accessToken && expireTime > currentTime) {
                    return state.tokenType + ' ' + state.accessToken;
                }
                return '';
            },
            isAuthentication: state => {
                if (!state.expireDate) {
                    return false
                }
                const expireTime = new Date(state.expireDate).getTime()
                const currentTime = new Date().getTime()
                return !!state.accessToken && expireTime > currentTime
            },
        },
        actions: {
            setAuthentication(authentication: Authentication | null | undefined) {
                if (authentication) {
                    this.accessToken = authentication.accessToken
                    this.tokenType = authentication.tokenType
                    this.expireDate = authentication.expireDate
                }
            },
            clearAuthentication() {
                this.accessToken = ''
                this.tokenType = ''
                this.expireDate = ''
            },
        },
        persist: true,
    })
