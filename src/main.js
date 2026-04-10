import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { createI18n } from 'vue-i18n'

import App    from './App.vue'
import router from './router'

import ar from './locales/ar.json'
import en from './locales/en.json'

import './assets/main.css'

const pinia = createPinia()

const i18n = createI18n({
    legacy: false,
    locale: localStorage.getItem('locale') || 'ar',
    fallbackLocale: 'en',
    messages: { ar, en },
})

const app = createApp(App)

app.use(pinia)
app.use(router)
app.use(i18n)

// Init stores after pinia is registered
import { useAuthStore } from './stores/auth'
import { useUiStore }   from './stores/ui'

const auth = useAuthStore()
const ui   = useUiStore()

auth.initAuth()
ui.init()

app.mount('#app')