export class Authentication {
    accessToken: string | null
    tokenType: string | null
    expireDate: string | null

    constructor(_accessToken: string | null, _tokenType: string | null, _expireDate: string | null) {
        this.accessToken = _accessToken
        this.tokenType = _tokenType
        this.expireDate = _expireDate
    }
}
