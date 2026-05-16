import { ref, reactive, computed } from 'vue'
import { useAuthStore } from '@/stores/auth'
import { WorkOrderService } from '@/services/workOrderServices'
import type {
  WorkOrderType,
  FaultWorkOrder,
  PreventiveWorkOrder,
  TaskWorkOrder,
} from '@/types/work-order'

export function useWorkOrderForm() {
  const auth = useAuthStore()

  // ── Type ────────────────────────────────────────────────────
  const type = ref<WorkOrderType>('fault')

  // ── Base fields ─────────────────────────────────────────────
  const base = reactive({
    machine_id: null as number | null,
    technician_ids: [] as number[],
    start_time: '',
    end_time: null as string | null,
    notes: '',
  })

  // ── Fault fields ────────────────────────────────────────────
  const fault = reactive({
    affected_components: [] as { section_id: number; component_id: number }[],
  })

  // ── Preventive fields ───────────────────────────────────────
  const preventive = reactive({
    maintenance_type: '',
    is_finished: false,
  })

  // ── Task fields ─────────────────────────────────────────────
  const task = reactive({
    task_title: '',           // matches backend field name
    division_id: null as number | null,
  })

  // ── Helpers ─────────────────────────────────────────────────
  function addFaultComponent(section_id: number, component_id: number) {
    fault.affected_components.push({ section_id, component_id })
  }

  function removeFaultComponent(index: number) {
    fault.affected_components.splice(index, 1)
  }

  // ── Payload ─────────────────────────────────────────────────
  const payload = computed(() => {
    const basePayload = {
      ...base,
      type: type.value,
      logged_by: (auth.user as any)?.employee?.id ?? null,  // employee.id from auth response
    }

    if (type.value === 'fault') {
      return {
        ...basePayload,
        affected_components: fault.affected_components,
      } as FaultWorkOrder
    }

    if (type.value === 'preventive') {
      return { ...basePayload, ...preventive } as PreventiveWorkOrder
    }

    return { ...basePayload, ...task } as TaskWorkOrder
  })

  // ── Submit state ────────────────────────────────────────────
  const isSubmitting = ref(false)
  const errors = ref<Record<string, string[]>>({})
  const successMessage = ref<string | null>(null)

  async function submit() {
    isSubmitting.value = true
    errors.value = {}
    successMessage.value = null

    try {
      await WorkOrderService.store(payload.value)
      successMessage.value = 'Work order logged successfully.'
      reset()
    } catch (err: unknown) {
      if (
        err &&
        typeof err === 'object' &&
        'response' in err &&
        (err as { response?: { status?: number; data?: { errors?: Record<string, string[]> } } })
          .response?.status === 422
      ) {
        errors.value =
          (err as { response: { data: { errors: Record<string, string[]> } } })
            .response.data.errors ?? {}
      } else {
        errors.value = { general: ['An unexpected error occurred. Please try again.'] }
      }
    } finally {
      isSubmitting.value = false
    }
  }

  // ── Reset ───────────────────────────────────────────────────
  function reset() {
    type.value = 'fault'

    base.machine_id = null
    base.technician_ids = []
    base.start_time = ''
    base.end_time = null
    base.notes = ''

    fault.affected_components = []

    preventive.maintenance_type = ''
    preventive.is_finished = false

    task.task_title = ''
    task.division_id = null

    errors.value = {}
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
