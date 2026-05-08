<template>
  <div class="p-4 md:p-6 space-y-6">

    <!-- Page header -->
    <div>
      <h1 class="text-2xl font-semibold text-gray-800 dark:text-white/90">Dashboard</h1>
      <p class="text-sm text-gray-500 dark:text-gray-400 mt-1">Factory overview and live status</p>
    </div>

    <!-- Loading state -->
    <div v-if="loading" class="flex items-center justify-center py-20">
      <svg class="animate-spin h-8 w-8 text-brand-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
        <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
        <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
      </svg>
    </div>

    <template v-else>

      <!-- KPI Cards -->
      <div class="grid grid-cols-2 gap-4 lg:grid-cols-4">

        <div class="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-900">
          <div class="flex items-center justify-between mb-3">
            <span class="text-sm text-gray-500 dark:text-gray-400">Total Faults</span>
            <span class="flex h-9 w-9 items-center justify-center rounded-full bg-blue-50 dark:bg-blue-900/20">
              <svg class="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/>
              </svg>
            </span>
          </div>
          <p class="text-3xl font-bold text-gray-800 dark:text-white">{{ kpis.total_faults }}</p>
          <p class="text-xs text-gray-400 mt-1">This period</p>
        </div>

        <div class="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-900">
          <div class="flex items-center justify-between mb-3">
            <span class="text-sm text-gray-500 dark:text-gray-400">Open Faults</span>
            <span class="flex h-9 w-9 items-center justify-center rounded-full bg-red-50 dark:bg-red-900/20">
              <svg class="w-5 h-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
              </svg>
            </span>
          </div>
          <p class="text-3xl font-bold text-gray-800 dark:text-white">{{ kpis.open_faults }}</p>
          <p class="text-xs text-gray-400 mt-1">Needs attention</p>
        </div>

        <div class="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-900">
          <div class="flex items-center justify-between mb-3">
            <span class="text-sm text-gray-500 dark:text-gray-400">Resolved</span>
            <span class="flex h-9 w-9 items-center justify-center rounded-full bg-green-50 dark:bg-green-900/20">
              <svg class="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
              </svg>
            </span>
          </div>
          <p class="text-3xl font-bold text-gray-800 dark:text-white">{{ kpis.resolved_this_period }}</p>
          <p class="text-xs text-gray-400 mt-1">This period</p>
        </div>

        <div class="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-900">
          <div class="flex items-center justify-between mb-3">
            <span class="text-sm text-gray-500 dark:text-gray-400">Avg Resolution</span>
            <span class="flex h-9 w-9 items-center justify-center rounded-full bg-purple-50 dark:bg-purple-900/20">
              <svg class="w-5 h-5 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
              </svg>
            </span>
          </div>
          <p class="text-3xl font-bold text-gray-800 dark:text-white">
            {{ kpis.avg_resolution_time ? `${kpis.avg_resolution_time}m` : '—' }}
          </p>
          <p class="text-xs text-gray-400 mt-1">Average time</p>
        </div>

      </div>

      <!-- Machines + Technicians row -->
      <div class="grid grid-cols-1 gap-6 xl:grid-cols-3">

        <!-- Machines grid -->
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

        <!-- Technicians -->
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

      </div>

      <!-- Activity -->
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
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import api from '@/services/api'

const loading = ref(true)
const kpis = ref({
  total_faults: 0,
  open_faults: 0,
  resolved_this_period: 0,
  avg_resolution_time: null,
  most_faulty_machine: null,
})
const machines = ref([])
const technicians = ref([])
const activity = ref([])

const fetchAll = async () => {
  loading.value = true
  try {
    const [kpisRes, machinesRes, techsRes, activityRes] = await Promise.all([
      api.get('/v1/dashboard/kpis'),
      api.get('/v1/dashboard/machines'),
      api.get('/v1/dashboard/technicians'),
      api.get('/v1/dashboard/activity'),
    ])
    kpis.value = kpisRes.data.data
    machines.value = machinesRes.data.data
    technicians.value = techsRes.data.data
    activity.value = activityRes.data.data.data
  } catch (err) {
    console.error('Dashboard fetch error:', err)
  } finally {
    loading.value = false
  }
}

const statusColor = (status) => {
  const map = {
    open: 'bg-red-500',
    in_progress: 'bg-yellow-500',
    resolved: 'bg-green-500',
    operator_accepted: 'bg-blue-500',
    maintenance_approved: 'bg-purple-500',
    closed: 'bg-gray-500',
  }
  return map[status] ?? 'bg-gray-400'
}

const statusInitial = (status) => {
  const map = {
    open: 'O',
    in_progress: 'P',
    resolved: 'R',
    operator_accepted: 'A',
    maintenance_approved: 'M',
    closed: 'C',
  }
  return map[status] ?? '?'
}

const statusBadge = (status) => {
  const map = {
    open: 'bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400',
    in_progress: 'bg-yellow-100 text-yellow-600 dark:bg-yellow-900/30 dark:text-yellow-400',
    resolved: 'bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400',
    operator_accepted: 'bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400',
    maintenance_approved: 'bg-purple-100 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400',
    closed: 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400',
  }
  return map[status] ?? 'bg-gray-100 text-gray-600'
}

const formatTime = (datetime) => {
  if (!datetime) return ''
  const date = new Date(datetime)
  return date.toLocaleString('en-GB', {
    day: '2-digit', month: 'short', year: 'numeric',
    hour: '2-digit', minute: '2-digit',
  })
}

onMounted(fetchAll)
</script>
