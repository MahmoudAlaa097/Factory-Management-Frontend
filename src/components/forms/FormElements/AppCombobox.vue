<template>
  <div ref="container" class="relative">
    <label
      v-if="label"
      class="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400"
    >
      {{ label }}
    </label>

    <input
      :value="modelValue"
      @input="onInput"
      @focus="isOpen = true"
      @keydown.escape="isOpen = false"
      @keydown.enter.prevent="selectHighlighted"
      @keydown.arrow-down.prevent="moveDown"
      @keydown.arrow-up.prevent="moveUp"
      :placeholder="placeholder ?? 'Type or select...'"
      class="dark:bg-dark-900 h-11 w-full rounded-lg border border-gray-300 bg-transparent px-4 py-2.5 text-sm text-gray-800 shadow-theme-xs placeholder:text-gray-400 focus:border-brand-300 focus:outline-hidden focus:ring-3 focus:ring-brand-500/10 dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30 dark:focus:border-brand-800"
    />

    <!-- Dropdown suggestions -->
    <ul
      v-if="isOpen && filtered.length"
      class="absolute z-50 mt-1 max-h-48 w-full overflow-auto rounded-lg border border-gray-200 bg-white py-1 shadow-lg dark:border-gray-700 dark:bg-gray-900"
    >
      <li
        v-for="(option, index) in filtered"
        :key="option"
        @mousedown.prevent="select(option)"
        class="cursor-pointer px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 dark:text-white/80 dark:hover:bg-gray-800"
        :class="index === highlightedIndex ? 'bg-brand-50 text-brand-700 dark:bg-brand-900/20 dark:text-brand-300' : ''"
      >
        {{ option }}
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { onClickOutside } from '@vueuse/core'

const props = defineProps<{
  modelValue: string
  options: string[]
  label?: string
  placeholder?: string
}>()

const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()

const isOpen          = ref(false)
const highlightedIndex = ref(-1)
const container       = ref<HTMLElement | null>(null)

onClickOutside(container, () => { isOpen.value = false })

const filtered = computed(() => {
  if (!props.modelValue) return props.options
  return props.options.filter(o =>
    o.toLowerCase().includes(props.modelValue.toLowerCase())
  )
})

const onInput = (e: Event) => {
  emit('update:modelValue', (e.target as HTMLInputElement).value)
  isOpen.value = true
  highlightedIndex.value = -1
}

const select = (value: string) => {
  emit('update:modelValue', value)
  isOpen.value = false
}

const selectHighlighted = () => {
  if (highlightedIndex.value >= 0 && filtered.value[highlightedIndex.value]) {
    select(filtered.value[highlightedIndex.value])
  }
}

const moveDown = () => {
  highlightedIndex.value = Math.min(highlightedIndex.value + 1, filtered.value.length - 1)
}

const moveUp = () => {
  highlightedIndex.value = Math.max(highlightedIndex.value - 1, -1)
}
</script>
