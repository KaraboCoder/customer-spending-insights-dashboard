import { USERS } from '@/constants/users'
import type { AuthCredentials, AuthUser } from '@/types/auth'

const FETCH_DELAY_MS = 300

export async function login(credentials: AuthCredentials): Promise<AuthUser> {
  const user = USERS.find(
    (item) =>
      item.email === credentials.email &&
      item.password === credentials.password,
  )

  if (!user) {
    return new Promise((_, reject) => {
      setTimeout(
        () => reject(new Error('Invalid email or password')),
        FETCH_DELAY_MS,
      )
    })
  }

  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        id: user.id,
        name: user.name,
        email: user.email,
      })
    }, FETCH_DELAY_MS)
  })
}
