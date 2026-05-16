<template>
  <div class="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-900">
          <div class="flex items-center justify-between mb-3">
            <span class="text-sm text-gray-500 dark:text-gray-400">{{ title }}</span>
            <span
              class="flex h-9 w-9 items-center justify-center rounded-full"
              :class="iconBgColor">
              <slot />
            </span>
          </div>
          <p class="text-3xl font-bold text-gray-800 dark:text-white">{{ value }}</p>
          <p class="text-xs text-gray-400 mt-1">{{ duration }}{{ unit ? ` (${unit})` : ''}}</p>
        </div>
</template>

<script setup lang="ts">
  interface StatsCardProps {
    title: string;
    value: string | number;
    unit?: string;
    duration: string;
    iconBgColor: string;
  }

  defineProps<StatsCardProps>()
</script>
