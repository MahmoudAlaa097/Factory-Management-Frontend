import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import api from '@/services/api'

export const useAuthStore = defineStore('auth', () => {
    const token = ref(localStorage.getItem('token') || null)
    const user  = ref(JSON.parse(localStorage.getItem('user') || 'null'))

    const isAuthenticated = computed(() => !!token.value)
    const userRole        = computed(() => user.value?.role || null)
    const userManagement  = computed(() => user.value?.management || null)

    const setAuth = (data) => {
        token.value = data.token
        user.value  = data.user
        localStorage.setItem('token', data.token)
        localStorage.setItem('user',  JSON.stringify(data.user))
        api.defaults.headers.common['Authorization'] = `Bearer ${data.token}`
    }

    const clearAuth = () => {
        token.value = null
        user.value  = null
        localStorage.removeItem('token')
        localStorage.removeItem('user')
        delete api.defaults.headers.common['Authorization']
    }

    const initAuth = () => {
        if (token.value) {
            api.defaults.headers.common['Authorization'] = `Bearer ${token.value}`
        }
    }

    return { token, user, isAuthenticated, userRole, userManagement, setAuth, clearAuth, initAuth }
})