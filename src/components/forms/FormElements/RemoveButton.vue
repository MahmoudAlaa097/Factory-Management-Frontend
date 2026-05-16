<template>
  <button
    type="button"
    class="flex items-center justify-center gap-2 h-9 w-full rounded-lg border border-red-200 bg-transparent px-4 text-sm font-medium text-red-500 shadow-theme-xs transition hover:bg-red-50 hover:border-red-400 focus:outline-hidden focus:ring-3 focus:ring-red-500/10 dark:border-red-500/30 dark:text-red-400 dark:hover:bg-red-500/10 dark:hover:border-red-500/50"
    @click="emit('click')"
  >
    <svg
      xmlns="http://www.w3.org/2000/svg"
      class="h-4 w-4"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      stroke-width="2"
    >
      <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
    {{ label }}
  </button>
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    label?: string
  }>(),
  {
    label: 'Remove'
  }
)

const emit = defineEmits<{
  (e: 'click'): void
}>()
</script>
