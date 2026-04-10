<script setup>
import { useUiStore } from '@/stores/ui'
const ui = useUiStore()
ui.init()
</script>

<template>
    <RouterView />
</template>