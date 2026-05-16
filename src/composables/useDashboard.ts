import { ref, onMounted, computed } from 'vue'
import api from '@/services/api'
import type { FaultStatus } from '@/types/dashboard'
import { formatMinutes } from '@/utils/format'
import { DashboardService } from '@/services/dashboard'

export function useDashboard() {
  const loading = ref(true)
  const kpis = ref({
    total_faults: 0,
    open_faults: 0,
    resolved_this_period: 0,
    avg_resolution_time: null,
    most_faulty_machine: null,
  })

  const kpisFormatted = computed(() => ({
    total_faults: kpis.value.total_faults,
    open_faults: kpis.value.open_faults,
    resolved_this_period: kpis.value.resolved_this_period,
    avg_resolution_time: formatMinutes(kpis.value.avg_resolution_time)
  }))

  const machines = ref([])
  const technicians = ref([])
  const activity = ref([])

  const fetchAll = async () => {
    loading.value = true
    try {
      const [kpisRes, machinesRes, techsRes, activityRes] = await Promise.all([
        DashboardService.getKPIs(),
        DashboardService.getMachines(),
        DashboardService.getTechnicians(),
        DashboardService.getActivity(),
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

  const statusColor = (status: FaultStatus) => {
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

  const statusInitial = (status: FaultStatus) => {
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

  const statusBadge = (status: FaultStatus) => {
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

  const formatTime = (datetime: string | null | undefined): string => {
    if (!datetime) return ''
    const date = new Date(datetime)
    return date.toLocaleString('en-GB', {
      day: '2-digit', month: 'short', year: 'numeric',
      hour: '2-digit', minute: '2-digit',
    })
  }

  return {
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
    formatTime
  }
}
