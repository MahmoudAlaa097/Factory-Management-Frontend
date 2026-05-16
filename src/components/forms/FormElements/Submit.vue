<template>
  <div class="pt-2">
    <button
      class="h-11 w-full rounded-lg bg-brand-500 px-6 text-sm font-medium text-white shadow-theme-xs transition hover:bg-brand-600 focus:outline-hidden focus:ring-3 focus:ring-brand-500/30 disabled:opacity-50 disabled:cursor-not-allowed dark:bg-brand-600 dark:hover:bg-brand-500"
      :disabled="loading"
      @click="emit('submit')"
    >
      <span v-if="!loading">{{ label }}</span>
      <span v-else class="flex items-center justify-center gap-2">
        <svg
          class="h-4 w-4 animate-spin"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle
            class="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            stroke-width="4"
          />
          <path
            class="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
          />
        </svg>
        Submitting...
      </span>
    </button>
  </div>
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    label?: string
    loading?: boolean
  }>(),
  {
    label: 'Submit Work Order',
    loading: false
  }
)

const emit = defineEmits<{
  (e: 'submit'): void
}>()
</script>
