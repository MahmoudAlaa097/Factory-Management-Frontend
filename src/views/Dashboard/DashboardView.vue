<template>
  <div class="p-4 md:p-6 space-y-6">

    <PageHeader title="Dashboard" subtitle="Factory overview and live status" />

    <!-- Loading state -->
    <div v-if="loading" class="flex items-center justify-center py-20">
      <Loading />
    </div>

    <template v-else>

      <!-- KPI Cards -->
      <div class="grid grid-cols-2 gap-4 lg:grid-cols-4">

        <StatsCard
          title="Total Faults"
          :value="kpis.total_faults"
          duration="This period"
          iconBgColor="bg-blue-50 dark:bg-blue-900/20"
        >
          <svg class="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/>
          </svg>
        </StatsCard>

        <StatsCard
          title="Open Faults"
          :value="kpis.open_faults"
          duration="Needs attention"
          iconBgColor="bg-red-50 dark:bg-red-900/20"
        >
          <svg class="w-5 h-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
          </svg>
        </StatsCard>

        <StatsCard
          title="Resolved"
          :value="kpis.resolved_this_period"
          unit="m"
          duration="This period"
          iconBgColor="bg-green-50 dark:bg-green-900/20"
        >
          <svg class="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
          </svg>
        </StatsCard>

        <StatsCard
          title="Avg Resolution"
          :value="kpisFormatted.avg_resolution_time"
          duration="Average time"
          iconBgColor="bg-purple-50 dark:bg-purple-900/20"
        >
          <svg class="w-5 h-5 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
          </svg>
        </StatsCard>
      </div>

      <!-- Machines + Technicians row -->
      <div class="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <!-- Machines grid -->
        <MachineStatusGrid :machines="machines" />

        <!-- Technicians -->
        <TechniciansPanel :technicians="technicians" />
      </div>

      <!-- Activity -->
      <Activity
        :activity="activity"
        :statusColor="statusColor"
        :statusInitial="statusInitial"
        :statusBadge="statusBadge"
        :formatTime="formatTime"
      />
    </template>
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { useDashboard } from '@/composables/useDashboard'
import PageHeader from '@/components/common/PageHeader.vue'
import StatsCard from '@/components/dashboard/StatsCard.vue'
import Loading from '@/components/ui/Loading.vue'
import MachineStatusGrid from '@/components/dashboard/MachineStatusGrid.vue'
import TechniciansPanel from '@/components/dashboard/TechniciansPanel.vue'
import Activity from '@/components/dashboard/Activity.vue'

const {
  loading,
  kpis,
  machines,
  technicians,
  activity,
  kpisFormatted,
  fetchAll,
  statusColor,
  statusInitial,
  statusBadge,
  formatTime,
} = useDashboard()

onMounted(fetchAll)
</script>
