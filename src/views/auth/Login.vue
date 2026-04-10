<script setup>
import { useI18n } from 'vue-i18n'
import { useAuth } from '@/composables/useAuth'
import { useUiStore } from '@/stores/ui'
import AppLogo from '@/components/common/AppLogo.vue'
import FormInput from '@/components/ui/FormInput.vue'
import ThemeLangControls from '@/components/auth/ThemeLangControls.vue'

const { t } = useI18n()
const ui = useUiStore()
const { username, password, loading, errors, serverError, login } = useAuth()
</script>

<template>
    <div
        class="min-h-screen flex items-center justify-center bg-surface transition-colors duration-300"
        style="padding: 1.5rem;"
        :class="ui.isRTL() ? 'font-cairo' : 'font-inter'"
        :dir="ui.isRTL() ? 'rtl' : 'ltr'"
    >
        <!-- Card -->
        <div
            class="bg-card border border-card-border rounded-2xl flex flex-col"
            style="width: 100%; max-width: 440px; padding: 2rem 2.5rem 2.5rem; box-shadow: var(--card-shadow);"
        >
            <ThemeLangControls />

            <div class="flex justify-center">
                <AppLogo />
            </div>

            <h1 class="text-2xl font-bold text-text-primary text-center" style="margin-bottom: 0.375rem;">
                {{ t('login.title') }}
            </h1>
            <p class="text-sm text-text-secondary text-center" style="margin-bottom: 2rem;">
                {{ t('login.subtitle') }}
            </p>

            <!-- Server error -->
            <div
                v-if="serverError"
                class="w-full flex items-center gap-2 text-error text-sm rounded-lg"
                style="background: var(--error-bg); border: 1px solid var(--error-border); padding: 0.75rem 1rem; margin-bottom: 1rem;"
            >
                <span class="material-symbols-outlined text-lg shrink-0">error</span>
                {{ serverError }}
            </div>

            <!-- Form -->
            <form style="display: flex; flex-direction: column; gap: 1.25rem;" @submit.prevent="login">

                <FormInput
                    v-model="username"
                    type="text"
                    :label="t('login.username')"
                    :placeholder="t('login.usernamePH')"
                    :error="errors.username"
                    autocomplete="username"
                />

                <FormInput
                    v-model="password"
                    type="password"
                    :label="t('login.password')"
                    :placeholder="t('login.passwordPH')"
                    :error="errors.password"
                    autocomplete="current-password"
                />

                <button
                    type="submit"
                    class="w-full bg-accent hover:bg-accent-hover text-white font-bold rounded-lg transition-all duration-200 active:scale-[0.98] disabled:opacity-65 disabled:cursor-not-allowed"
                    style="height: 3rem; margin-top: 0.5rem; box-shadow: 0 4px 14px rgba(59, 130, 246, 0.25);"
                    :disabled="loading"
                >
                    <span v-if="!loading">{{ t('login.submit') }}</span>
                    <span v-else class="flex items-center justify-center gap-2">
                        <span class="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin inline-block"></span>
                        {{ t('login.submitting') }}
                    </span>
                </button>

            </form>

            <div class="flex justify-center" style="margin-top: 1.25rem;">
                <a
                    href="#"
                    class="text-sm font-medium text-accent hover:opacity-75 hover:underline transition-opacity"
                >
                    {{ t('login.forgot') }}
                </a>
            </div>

        </div>

        <!-- Background deco -->
        <div
            class="fixed bottom-0 left-0 w-full flex gap-12 justify-center items-end h-40 pointer-events-none"
            style="opacity: 0.03; color: var(--deco-color);"
            aria-hidden="true"
        >
            <span class="material-symbols-outlined" style="font-size: 7.5rem;">precision_manufacturing</span>
            <span class="material-symbols-outlined" style="font-size: 10rem;">conveyor_belt</span>
            <span class="material-symbols-outlined" style="font-size: 8.75rem;">forklift</span>
            <span class="material-symbols-outlined" style="font-size: 7.5rem;">warehouse</span>
        </div>

    </div>
</template>
