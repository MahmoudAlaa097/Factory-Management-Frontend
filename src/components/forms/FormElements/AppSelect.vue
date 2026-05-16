<template>
  <div>
    <label
      v-if="label"
      class="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400"
    >
      {{ label }}
    </label>

    <div class="relative">
      <select
        :value="modelValue"
        @change="onChange"
        :disabled="disabled"
        class="dark:bg-dark-900 h-11 w-full appearance-none rounded-lg border border-gray-300 bg-transparent px-4 py-2.5 pr-10 text-sm text-gray-800 shadow-theme-xs focus:border-brand-300 focus:outline-hidden focus:ring-3 focus:ring-brand-500/10 disabled:cursor-not-allowed disabled:opacity-50 dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:focus:border-brand-800"
        :class="modelValue === null || modelValue === '' ? 'text-gray-400 dark:text-white/30' : ''"
      >
        <option value="" disabled selected hidden>{{ placeholder ?? 'Select an option' }}</option>
        <option
          v-for="option in options"
          :key="option.value"
          :value="option.value"
        >
          {{ option.label }}
        </option>
      </select>

      <!-- Chevron icon -->
      <div class="pointer-events-none absolute inset-y-0 right-3 flex items-center">
        <svg
          class="h-4 w-4 text-gray-400 dark:text-white/30"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 20 20"
          fill="currentColor"
        >
          <path
            fill-rule="evenodd"
            d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
            clip-rule="evenodd"
          />
        </svg>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
export interface SelectOption {
  value: number | string
  label: string
}

const props = defineProps<{
  modelValue: number | string | null
  options: SelectOption[]
  label?: string
  placeholder?: string
  disabled?: boolean
}>()

const emit = defineEmits<{
  'update:modelValue': [value: number | string | null]
}>()

const onChange = (e: Event) => {
  const raw = (e.target as HTMLSelectElement).value
  // preserve numeric values as numbers
  const asNumber = Number(raw)
  emit('update:modelValue', raw === '' ? null : isNaN(asNumber) ? raw : asNumber)
}
</script>
