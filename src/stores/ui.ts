import { defineStore } from 'pinia'
import { ref, watch } from 'vue'

type Theme = 'dark' | 'light'
type Locale = 'ar' | 'en'

export const useUiStore = defineStore('ui', () => {
  const theme = ref<Theme>(
    (localStorage.getItem('theme') as Theme) || 'dark',
  )
  const locale = ref<Locale>(
    (localStorage.getItem('locale') as Locale) || 'ar',
  )

  const isDark = () => theme.value === 'dark'
  const isRTL = () => locale.value === 'ar'

  const toggleTheme = () => {
    theme.value = theme.value === 'dark' ? 'light' : 'dark'
  }
  const toggleLocale = () => {
    locale.value = locale.value === 'ar' ? 'en' : 'ar'
  }

  const applyTheme = (val: Theme) => {
    document.documentElement.classList.toggle('dark', val === 'dark')
    document.documentElement.classList.toggle('light', val === 'light')
  }

  const applyLocale = (val: Locale) => {
    document.documentElement.setAttribute('dir', val === 'ar' ? 'rtl' : 'ltr')
    document.documentElement.setAttribute('lang', val)
  }

  watch(theme, (val) => {
    localStorage.setItem('theme', val)
    applyTheme(val)
  })

  watch(locale, (val) => {
    localStorage.setItem('locale', val)
    applyLocale(val)
  })

  // Call once on app boot to apply persisted preferences
  const init = () => {
    applyTheme(theme.value)
    applyLocale(locale.value)
  }

  return {
    theme,
    locale,
    isDark,
    isRTL,
    toggleTheme,
    toggleLocale,
    init,
  }
})
