<template>
  <div class="xl:col-span-2 rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-900">
    <div class="flex items-center justify-between mb-4">
      <h2 class="text-base font-semibold text-gray-800 dark:text-white">Machine Status</h2>
      <div class="flex items-center gap-3 text-xs text-gray-400">
        <span class="flex items-center gap-1">
          <span class="inline-block h-2 w-2 rounded-full bg-green-500"></span> Healthy
        </span>
        <span class="flex items-center gap-1">
          <span class="inline-block h-2 w-2 rounded-full bg-yellow-500"></span> Warning
        </span>
        <span class="flex items-center gap-1">
          <span class="inline-block h-2 w-2 rounded-full bg-red-500"></span> Critical
        </span>
      </div>
    </div>
    <div class="grid grid-cols-5 gap-2 sm:grid-cols-8 lg:grid-cols-10">
      <router-link
        v-for="machine in machines"
        :key="machine.id"
        :to="`/machines/${machine.id}`"
        :title="`Machine #${machine.number} — ${machine.division}`"
        :class="[
          'flex flex-col items-center justify-center rounded-xl border p-2 text-xs font-medium transition hover:scale-105',
          machine.status === 'critical'
            ? 'border-red-300 bg-red-50 text-red-600 dark:border-red-800 dark:bg-red-900/20 dark:text-red-400'
            : machine.status === 'warning'
            ? 'border-yellow-300 bg-yellow-50 text-yellow-600 dark:border-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400'
            : 'border-green-200 bg-green-50 text-green-700 dark:border-green-800 dark:bg-green-900/20 dark:text-green-400'
        ]"
      >
        <span class="text-base font-bold">{{ machine.number }}</span>
        <span
          :class="[
            'mt-1 inline-block h-1.5 w-1.5 rounded-full',
            machine.status === 'critical' ? 'bg-red-500' : machine.status === 'warning' ? 'bg-yellow-500' : 'bg-green-500'
          ]"
        ></span>
      </router-link>
    </div>
  </div>
</template>

<script setup lang="ts">
  interface Machine {
    id: number;
    number: number;
    status: string;
    division: string;
  }

  interface MachineStatusGridProps {
    machines: Machine[]
  }

  defineProps<MachineStatusGridProps>()
</script>
