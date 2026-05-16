import api from '@/services/api'

export const AuthService = {
  login(username: string, password: string) {
    return api.post('/login', { username, password })
  }
}
