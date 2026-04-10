<script setup>
import { useI18n } from 'vue-i18n'
import { useUiStore } from '@/stores/ui'

const ui = useUiStore()
const { locale: i18nLocale } = useI18n()

const toggleLocale = () => {
    ui.toggleLocale()
    i18nLocale.value = ui.locale
}
</script>

<template>
    <!--
        In LTR (EN): controls sit on the RIGHT → justify-end
        In RTL (AR): the whole layout flips, so justify-end still puts them
                     visually on the LEFT (the inline-end side)
        Result: always visually in the top-end corner regardless of direction
    -->
    <div
        class="w-full flex items-center justify-end"
        style="margin-bottom: 1.5rem;"
    >
        <!-- Language switcher -->
        <div class="flex items-center bg-lang-pill rounded-full" style="padding: 0.25rem; gap: 0.125rem;">
            <button
                type="button"
                class="text-[10px] font-bold rounded-full transition-all duration-200"
                style="padding: 0.25rem 0.75rem;"
                :class="ui.locale === 'ar'
                    ? 'bg-lang-active text-lang-active-text'
                    : 'text-lang-inactive hover:text-text-primary'"
                @click="ui.locale !== 'ar' && toggleLocale()"
            >AR</button>
            <button
                type="button"
                class="text-[10px] font-bold rounded-full transition-all duration-200"
                style="padding: 0.25rem 0.75rem;"
                :class="ui.locale === 'en'
                    ? 'bg-lang-active text-lang-active-text'
                    : 'text-lang-inactive hover:text-text-primary'"
                @click="ui.locale !== 'en' && toggleLocale()"
            >EN</button>
        </div>

        <!-- Theme toggle switch -->
        <button
            type="button"
            role="switch"
            :aria-checked="ui.isDark()"
            style="
                margin-inline-start: 0.75rem;
                width: 3rem;
                height: 1.5rem;
                border-radius: 999px;
                border: none;
                cursor: pointer;
                position: relative;
                transition: background 0.3s;
                flex-shrink: 0;
            "
            :style="{ background: ui.isDark() ? '#1e3a5f' : '#cbd5e1' }"
            @click="ui.toggleTheme()"
        >
            <!-- Moon icon (dark mode indicator) -->
            <span
                class="material-symbols-outlined"
                style="
                    position: absolute;
                    top: 50%;
                    transform: translateY(-50%);
                    font-size: 0.75rem;
                    left: 0.3rem;
                    transition: opacity 0.3s;
                    font-variation-settings: 'FILL' 1, 'wght' 400, 'GRAD' 0, 'opsz' 24;
                    color: #adc6ff;
                "
                :style="{ opacity: ui.isDark() ? 1 : 0 }"
            >dark_mode</span>

            <!-- Sun icon (light mode indicator) -->
            <span
                class="material-symbols-outlined"
                style="
                    position: absolute;
                    top: 50%;
                    transform: translateY(-50%);
                    font-size: 0.75rem;
                    right: 0.3rem;
                    transition: opacity 0.3s;
                    font-variation-settings: 'FILL' 1, 'wght' 400, 'GRAD' 0, 'opsz' 24;
                    color: #f59e0b;
                "
                :style="{ opacity: ui.isDark() ? 0 : 1 }"
            >light_mode</span>

            <!-- Knob -->
            <span
                style="
                    position: absolute;
                    top: 50%;
                    width: 1.1rem;
                    height: 1.1rem;
                    border-radius: 50%;
                    background: white;
                    box-shadow: 0 1px 4px rgba(0,0,0,0.3);
                    transition: left 0.3s;
                "
                :style="{
                    left: ui.isDark() ? '1.65rem' : '0.2rem',
                    transform: 'translateY(-50%)',
                }"
            ></span>
        </button>
    </div>
</template>
