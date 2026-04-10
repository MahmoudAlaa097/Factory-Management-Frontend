import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useAuthStore } from '@/stores/auth'
import api from '@/services/api'

export function useAuth() {
    const router = useRouter()
    const auth   = useAuthStore()
    const { t }  = useI18n()

    const username    = ref('')
    const password    = ref('')
    const loading     = ref(false)
    const errors      = ref({})
    const serverError = ref('')

    const validate = () => {
        errors.value = {}
        if (!username.value) errors.value.username = t('login.errorUsername')
        if (!password.value) errors.value.password = t('login.errorPassword')
        return Object.keys(errors.value).length === 0
    }

    const login = async () => {
        serverError.value = ''
        if (!validate()) return

        loading.value = true
        try {
            const { data } = await api.post('/login', {
                username: username.value,
                password: password.value,
            })

            auth.setAuth(data.data)
            router.push({ name: 'dashboard' })
        } catch (err) {
            if (err.response?.status === 422) {
                errors.value = err.response.data.errors ?? {}
            } else if (err.response?.status === 401) {
                serverError.value = t('login.errorInvalid')
            } else {
                serverError.value = t('login.errorServer')
            }
        } finally {
            loading.value = false
        }
    }

    return { username, password, loading, errors, serverError, login }
}
