import './assets/main.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { createI18n } from 'vue-i18n'
import VueApexCharts from 'vue3-apexcharts'

import App from './App.vue'
import router from './router'

import ar from './locales/ar.json'
import en from './locales/en.json'

const app = createApp(App)
const pinia = createPinia()

const i18n = createI18n({
  legacy: false,
  locale: localStorage.getItem('locale') || 'ar',
  fallbackLocale: 'en',
  messages: { ar, en },
})

// Order matters: pinia must be first
app.use(pinia)
app.use(router)
app.use(i18n)
app.use(VueApexCharts)

// Init stores after pinia is registered
import { useAuthStore } from './stores/auth'
import { useUiStore } from './stores/ui'

const auth = useAuthStore()
const ui = useUiStore()

auth.initAuth()
ui.init()

app.mount('#app')
