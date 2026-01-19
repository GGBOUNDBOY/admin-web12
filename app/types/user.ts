export class User {
  id: string | null
  nickName: string | null
  email: string | null
  avatar: string | null

  constructor(_id: string | null, _nickName: string | null, _email: string | null, _avatar: string | null) {
    this.id = _id
    this.nickName = _nickName
    this.email = _email
    this.avatar = _avatar
  }
}
