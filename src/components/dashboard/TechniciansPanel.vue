<template>
  <div class="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-900">
    <h2 class="text-base font-semibold text-gray-800 dark:text-white mb-4">Technicians</h2>
    <div v-if="technicians.length === 0" class="text-sm text-gray-400 text-center py-6">No technicians data</div>
    <div v-else class="space-y-4">
      <div
        v-for="tech in technicians"
        :key="tech.id"
        class="flex flex-col gap-2 rounded-xl border border-gray-100 p-3 dark:border-gray-800"
      >
        <div class="flex items-center justify-between">
          <span class="text-sm font-medium text-gray-800 dark:text-white truncate">{{ tech.name }}</span>
          <span
            :class="[
              'ml-2 shrink-0 rounded-full px-2 py-0.5 text-xs font-medium',
              tech.active_faults > 0
                ? 'bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400'
                : 'bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400'
            ]"
          >
            {{ tech.active_faults }} active
          </span>
        </div>
        <div class="grid grid-cols-3 gap-1 text-xs text-gray-400">
          <div class="flex flex-col">
            <span class="font-medium text-gray-700 dark:text-gray-300">{{ tech.resolved_this_month }}</span>
            <span>Resolved</span>
          </div>
          <div class="flex flex-col">
            <span class="font-medium text-gray-700 dark:text-gray-300">{{ tech.avg_resolution_time ?? '—' }}m</span>
            <span>Avg Res.</span>
          </div>
          <div class="flex flex-col">
            <span class="font-medium text-gray-700 dark:text-gray-300">{{ tech.avg_response_time ?? '—' }}m</span>
            <span>Avg Resp.</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
  interface Technician {
    id: number
    name: string
    active_faults: number
    resolved_this_month: number
    avg_resolution_time: number | null
    avg_response_time: number | null
  }

  interface TechniciansPanelProps {
    technicians: Technician[]
  }

  defineProps<TechniciansPanelProps>()
</script>
