import api from '@/services/api'

export const DashboardService = {
  getKPIs() {
    return api.get('/v1/dashboard/kpis')
  },

  getMachines() {
    return api.get('/v1/dashboard/machines')
  },

  getTechnicians() {
    return api.get('/v1/dashboard/technicians')
  },

  getActivity() {
    return api.get('/v1/dashboard/activity')
  }
}
