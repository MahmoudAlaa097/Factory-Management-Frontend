import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { AuthService } from '@/services/auth'

export function useLogin() {
  const router = useRouter()
  const auth = useAuthStore()

  const loading = ref(false)
  const error = ref('')

  const login = async (username: string, password: string) => {
    loading.value = true
    error.value = ''

    try {
      const { data } = await AuthService.login(username, password)

      auth.setAuth({
        token: data.data.token,
        user: data.data.user,
      })

      router.push({ name: 'Dashboard' })
    } catch (e: any) {
      error.value =
        e.response?.status === 401
          ? 'Invalid credentials'
          : 'Something went wrong'
    } finally {
      loading.value = false
    }
  }

  return { login, loading, error }
}
