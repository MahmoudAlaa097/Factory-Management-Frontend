import { defineStore } from 'pinia'
import { ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'

export const useUiStore = defineStore('ui', () => {
    const theme  = ref(localStorage.getItem('theme')  || 'dark')
    const locale = ref(localStorage.getItem('locale') || 'ar')

    const isDark = () => theme.value === 'dark'
    const isRTL  = () => locale.value === 'ar'

    const toggleTheme  = () => { theme.value  = theme.value  === 'dark' ? 'light' : 'dark' }
    const toggleLocale = () => { locale.value = locale.value === 'ar'   ? 'en'    : 'ar'   }

    const applyTheme = (val) => {
        document.documentElement.classList.toggle('dark',  val === 'dark')
        document.documentElement.classList.toggle('light', val === 'light')
    }

    const applyLocale = (val) => {
        document.documentElement.setAttribute('dir',  val === 'ar' ? 'rtl' : 'ltr')
        document.documentElement.setAttribute('lang', val)
    }

    watch(theme,  (val) => { localStorage.setItem('theme',  val); applyTheme(val)  })
    watch(locale, (val) => {
        localStorage.setItem('locale', val)
        applyLocale(val)

        // ← Sync vue-i18n
        try {
            const { locale: i18nLocale } = useI18n()
            i18nLocale.value = val
        } catch {}
    })

    const init = () => { applyTheme(theme.value); applyLocale(locale.value) }

    return { theme, locale, isDark, isRTL, toggleTheme, toggleLocale, init }
})