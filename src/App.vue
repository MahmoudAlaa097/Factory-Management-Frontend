<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import AdminLayout from '@/components/layout/AdminLayout.vue'
import FullScreenLayout from '@/components/layout/FullScreenLayout.vue'
import ThemeProvider from '@/components/layout/ThemeProvider.vue'
import SidebarProvider from '@/components/layout/SidebarProvider.vue'

const route = useRoute()
const isAuth = computed(() => route.meta.layout === 'auth')
</script>

<template>
  <ThemeProvider>
    <SidebarProvider>
      <FullScreenLayout v-if="isAuth">
        <RouterView />
      </FullScreenLayout>
      <AdminLayout v-else>
        <RouterView />
      </AdminLayout>
    </SidebarProvider>
  </ThemeProvider>
</template>
