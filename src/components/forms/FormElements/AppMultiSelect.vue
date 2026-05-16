<template>
  <div>
    <label
      v-if="label"
      class="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400"
    >
      {{ label }}
    </label>

    <!-- Selected chips + dropdown trigger -->
    <div
      @click="toggleOpen"
      class="dark:bg-dark-900 relative min-h-[44px] w-full cursor-pointer rounded-lg border border-gray-300 bg-transparent px-3 py-2 text-sm shadow-theme-xs focus-within:border-brand-300 focus-within:ring-3 focus-within:ring-brand-500/10 dark:border-gray-700 dark:bg-gray-900 dark:focus-within:border-brand-800"
      :class="isOpen ? 'border-brand-300 ring-3 ring-brand-500/10 dark:border-brand-800' : ''"
    >
      <!-- Chips -->
      <div class="flex flex-wrap gap-1.5">
        <span
          v-for="id in modelValue"
          :key="id"
          class="inline-flex items-center gap-1 rounded-md bg-brand-50 px-2 py-0.5 text-xs font-medium text-brand-700 dark:bg-brand-900/30 dark:text-brand-300"
        >
          {{ labelFor(id) }}
          <button
            type="button"
            @click.stop="remove(id)"
            class="ml-0.5 text-brand-400 hover:text-brand-600 dark:hover:text-brand-200"
          >
            <svg class="h-3 w-3" viewBox="0 0 20 20" fill="currentColor">
              <path d="M6.28 5.22a.75.75 0 00-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 101.06 1.06L10 11.06l3.72 3.72a.75.75 0 101.06-1.06L11.06 10l3.72-3.72a.75.75 0 00-1.06-1.06L10 8.94 6.28 5.22z" />
            </svg>
          </button>
        </span>

        <!-- Placeholder -->
        <span
          v-if="modelValue.length === 0"
          class="py-0.5 text-gray-400 dark:text-white/30"
        >
          {{ placeholder ?? 'Select options' }}
        </span>
      </div>

      <!-- Chevron -->
      <div class="pointer-events-none absolute inset-y-0 right-3 flex items-center">
        <svg
          class="h-4 w-4 text-gray-400 transition-transform dark:text-white/30"
          :class="isOpen ? 'rotate-180' : ''"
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

    <!-- Dropdown -->
    <div
      v-if="isOpen"
      class="absolute z-50 mt-1 max-h-56 w-full overflow-auto rounded-lg border border-gray-200 bg-white py-1 shadow-lg dark:border-gray-700 dark:bg-gray-900"
    >
      <div
        v-if="options.length === 0"
        class="px-4 py-2 text-sm text-gray-400 dark:text-white/30"
      >
        No options available
      </div>

      <button
        v-for="option in options"
        :key="option.value"
        type="button"
        @click.stop="toggle(option.value as number)"
        class="flex w-full items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 dark:text-white/80 dark:hover:bg-gray-800"
        :class="isSelected(option.value as number) ? 'bg-brand-50 text-brand-700 dark:bg-brand-900/20 dark:text-brand-300' : ''"
      >
        <!-- Checkmark -->
        <span class="flex h-4 w-4 items-center justify-center">
          <svg
            v-if="isSelected(option.value as number)"
            class="h-3.5 w-3.5 text-brand-600"
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            <path
              fill-rule="evenodd"
              d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z"
              clip-rule="evenodd"
            />
          </svg>
        </span>
        {{ option.label }}
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { onClickOutside } from '@vueuse/core'
import type { SelectOption } from './AppSelect.vue'

const props = defineProps<{
  modelValue: number[]
  options: SelectOption[]
  label?: string
  placeholder?: string
}>()

const emit = defineEmits<{
  'update:modelValue': [value: number[]]
}>()

const isOpen = ref(false)
const container = ref<HTMLElement | null>(null)

onClickOutside(container, () => { isOpen.value = false })

const toggleOpen = () => { isOpen.value = !isOpen.value }

const isSelected = (value: number) => props.modelValue.includes(value)

const labelFor = (id: number) =>
  props.options.find(o => o.value === id)?.label ?? String(id)

const toggle = (value: number) => {
  const current = [...props.modelValue]
  const idx = current.indexOf(value)
  if (idx === -1) current.push(value)
  else current.splice(idx, 1)
  emit('update:modelValue', current)
}

const remove = (value: number) => {
  emit('update:modelValue', props.modelValue.filter(v => v !== value))
}
</script>
