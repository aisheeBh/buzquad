import Gun from 'gun/gun'
import 'gun/sea'
import 'gun/lib/webrtc'

export const gun = Gun({ peers: [] })
export const user = gun.user()

export function createOrGetUser(alias, pass) {
  return new Promise((resolve, reject) => {
    user.auth(alias, pass, ack => {
      if (ack.err) {
        user.create(alias, pass, () => {
          user.auth(alias, pass, d => resolve(d))
        })
      } else resolve(ack)
    })
  })
}
