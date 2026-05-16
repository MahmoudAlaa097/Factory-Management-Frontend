<template>
  <button
    type="button"
    class="flex items-center justify-center gap-2 h-11 w-full rounded-lg border border-dashed border-gray-300 bg-transparent px-4 text-sm font-medium text-gray-600 shadow-theme-xs transition hover:border-brand-400 hover:text-brand-500 focus:outline-hidden focus:ring-3 focus:ring-brand-500/10 dark:border-gray-700 dark:text-gray-400 dark:hover:border-brand-600 dark:hover:text-brand-400"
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
      <path stroke-linecap="round" stroke-linejoin="round" d="M12 4v16m8-8H4" />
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
    label: 'Add'
  }
)

const emit = defineEmits<{
  (e: 'click'): void
}>()
</script>
