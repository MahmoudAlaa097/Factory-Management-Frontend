import api from '@/services/api'

export const MachineService = {
  getAll() {
    return api.get<{ data: { id: number; number: number; division_id: number }[] }>('/v1/machines', {
      params: { per_page: 100 },
    })
  },
  getSections(machineId: number) {
    return api.get<{ data: { id: number; name: string }[] }>(
      `/v1/machines/${machineId}/sections`
    )
  },
}

export const EmployeeService = {
  getTechnicians() {
    return api.get<{ data: { id: number; name: string; code: number }[] }>(
      '/v1/employees',
      { params: { 'filter[role]': 'technician', 'filter[is_active]': 1, per_page: 100 } }
    )
  },
}

export const DivisionService = {
  getAll() {
    return api.get<{ data: { id: number; name: string; parent_division_id: number | null }[] }>(
      '/v1/divisions',
      { params: { per_page: 100 } }
    )
  },
}

export const ManagementService = {
  getAll() {
    return api.get<{ data: { id: number; type: string }[] }>(
      '/v1/managements',
      { params: { per_page: 100 } }
    )
  },
}

export const MachineSectionService = {
  getComponents(sectionId: number) {
    return api.get<{ data: { id: number; name: string }[] }>(
      `/v1/machine-sections/${sectionId}/components`
    )
  },
}

export const WorkOrderService = {
  store(payload: unknown) {
    return api.post('/v1/work-orders', payload)
  },
  index(params?: Record<string, unknown>) {
    return api.get('/v1/work-orders', { params })
  },
  show(id: number) {
    return api.get(`/v1/work-orders/${id}`)
  },
  getTags() {
    return api.get<{ data: string[] }>('/v1/work-orders/tags')
  },
}
