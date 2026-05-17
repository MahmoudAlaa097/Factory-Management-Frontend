import { ref, reactive, computed } from 'vue'
import { useAuthStore } from '@/stores/auth'
import { WorkOrderService } from '@/services/workOrderServices'
import type {
  WorkOrderType,
  RequesterType,

  FaultWorkOrder,
  PreventiveWorkOrder,
  TaskWorkOrder,
} from '@/types/work-order'

export function useWorkOrderForm() {
  const auth = useAuthStore()

  const type = ref<WorkOrderType>('fault')

  const base = reactive({
    machine_id:       null as number | null,
    technician_ids:   [] as number[],
    date:             new Date().toISOString().split('T')[0],  // today as default
    duration_minutes: null as number | null,
    notes:            '',
  })

  const fault = reactive({
    affected_components: [] as { section_id: number; component_id: number }[],
  })

  const preventive = reactive({
    maintenance_type: '',
  })

  const task = reactive({
    task_title:     '',
    task_tag:       null as string | null,
    requester_type: null as RequesterType | null,
    requester_id:   null as number | null,
  })

  function addFaultComponent(section_id: number, component_id: number) {
    fault.affected_components.push({ section_id, component_id })
  }

  function removeFaultComponent(index: number) {
    fault.affected_components.splice(index, 1)
  }

  const payload = computed(() => {
    const basePayload = {
      ...base,
      type:      type.value,
      logged_by: (auth.user as any)?.employee?.id ?? null,
    }

    if (type.value === 'fault') {
      return { ...basePayload, affected_components: fault.affected_components } as FaultWorkOrder
    }

    if (type.value === 'preventive') {
      return { ...basePayload, ...preventive } as PreventiveWorkOrder
    }

    // task — strip machine_id
    const { machine_id, ...taskBase } = basePayload
    return { ...taskBase, ...task } as TaskWorkOrder
  })

  const isSubmitting   = ref(false)
  const errors         = ref<Record<string, string[]>>({})
  const successMessage = ref<string | null>(null)

  async function submit() {
    isSubmitting.value   = true
    errors.value         = {}
    successMessage.value = null

    try {
      await WorkOrderService.store(payload.value)
      successMessage.value = 'Work order logged successfully.'
      reset()
    } catch (err: unknown) {
      if (err && typeof err === 'object' && 'response' in err && (err as any).response?.status === 422) {
        errors.value = (err as any).response.data.errors ?? {}
      } else {
        errors.value = { general: ['An unexpected error occurred. Please try again.'] }
      }
    } finally {
      isSubmitting.value = false
    }
  }

  function reset() {
    type.value = 'fault'
    base.machine_id       = null
    base.technician_ids   = []
    base.date             = new Date().toISOString().split('T')[0]
    base.duration_minutes = null
    base.notes            = ''
    fault.affected_components = []
    preventive.maintenance_type = ''
    task.task_title     = ''
    task.task_tag   = null
    task.requester_type = null
    task.requester_id   = null
    errors.value         = {}
    successMessage.value = null
  }

  return {
    type,
    base,
    fault,
    preventive,
    task,
    payload,
    addFaultComponent,
    removeFaultComponent,
    isSubmitting,
    errors,
    successMessage,
    submit,
    reset,
  }
}
