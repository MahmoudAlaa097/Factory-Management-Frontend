<template>
  <div class="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-900">
    <h2 class="text-base font-semibold text-gray-800 dark:text-white mb-4">Recent Activity</h2>
    <div v-if="activity.length === 0" class="text-sm text-gray-400 text-center py-6">No recent activity</div>
    <div v-else class="space-y-3">
      <div
        v-for="(item, i) in activity"
        :key="i"
        class="flex items-start gap-3 rounded-xl p-3 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition"
      >
        <span :class="['mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-white text-xs font-bold', statusColor(item.status)]">
          {{ statusInitial(item.status) }}
        </span>
        <div class="flex-1 min-w-0">
          <p class="text-sm text-gray-700 dark:text-gray-300">
            <span class="font-medium">Machine #{{ item.machine?.number }}</span> — {{ item.description }}
          </p>
          <p class="text-xs text-gray-400 mt-0.5">{{ item.reporter?.name }} · {{ formatTime(item.reported_at) }}</p>
        </div>
        <span :class="['shrink-0 rounded-full px-2 py-0.5 text-xs font-medium', statusBadge(item.status)]">
          {{ item.status.replace('_', ' ') }}
        </span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
  interface Activity {
    id: number
    description: string
    status: string
    reported_at: string
    machine: {
      id: number
      number: number
    }
    reporter: {
      id: number
      name: string
    }
  }

  interface ActivityPanelProps {
    activity: Activity[],
    statusColor: (status: string) => string,
    statusInitial: (status: string) => string,
    statusBadge: (status: string) => string,
    formatTime: (datetime: string) => string,
  }

  defineProps<ActivityPanelProps>()
</script>
