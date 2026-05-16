<template>
  <div>
    <h1 class="text-2xl font-semibold text-gray-800 dark:text-white/90">{{ title }}</h1>
    <p class="text-sm text-gray-500 dark:text-gray-400 mt-1">{{ subtitle }}</p>
  </div>
</template>

<script setup lang="ts">
  interface PageHeaderProps {
    title: string;
    subtitle: string;
  }

  defineProps<PageHeaderProps>()
</script>
