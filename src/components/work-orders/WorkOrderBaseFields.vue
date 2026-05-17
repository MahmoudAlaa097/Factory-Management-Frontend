<template>
  <div class="grid grid-cols-1 md:grid-cols-2 gap-4">

    <!-- Fault / Preventive: Division → Machine cascade -->
    <template v-if="type !== 'task'">
      <AppSelect
        label="Division"
        placeholder="Select division"
        :modelValue="selectedDivisionId"
        :options="leafDivisionOptions"
        :disabled="loadingDivisions"
        @update:modelValue="onDivisionChange($event as number | null)"
      />

      <AppSelect
        label="Machine"
        placeholder="Select a machine"
        :modelValue="form.base.machine_id"
        :options="machineOptions"
        :disabled="!selectedDivisionId || loadingMachines"
        @update:modelValue="form.base.machine_id = $event as number | null"
      />
    </template>

    <!-- Task: Requester type toggle + dynamic select -->
    <template v-else>
      <AppSelect
        label="Requested By"
        :modelValue="form.task.requester_type"
        :options="requesterTypeOptions"
        placeholder="Division or Management?"
        @update:modelValue="onRequesterTypeChange($event as 'division' | 'management' | null)"
      />

      <AppSelect
        label="Requester"
        placeholder="Select requester"
        :modelValue="form.task.requester_id"
        :options="requesterOptions"
        :disabled="!form.task.requester_type || loadingRequesters"
        @update:modelValue="form.task.requester_id = $event as number | null"
      />
    </template>

    <!-- Technicians -->
    <div class="md:col-span-2">
      <AppMultiSelect
        label="Technicians"
        placeholder="Select technicians"
        :modelValue="form.base.technician_ids"
        :options="technicianOptions"
        @update:modelValue="form.base.technician_ids = $event"
      />
    </div>

    <!-- Date -->
    <InputField
      label="Date"
      type="date"
      :modelValue="form.base.date"
      @update:modelValue="form.base.date = $event"
    />

    <!-- Duration -->
    <InputField
      label="Duration (minutes)"
      type="number"
      placeholder="e.g. 90"
      :modelValue="form.base.duration_minutes !== null ? String(form.base.duration_minutes) : ''"
      @update:modelValue="form.base.duration_minutes = Number($event) || null"
    />

    <!-- Notes -->
    <div class="md:col-span-2">
      <InputField
        label="Notes"
        placeholder="Optional notes"
        :modelValue="form.base.notes"
        @update:modelValue="form.base.notes = $event"
      />
    </div>

  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import InputField from '@/components/forms/FormElements/InputField.vue'
import AppSelect from '@/components/forms/FormElements/AppSelect.vue'
import AppMultiSelect from '@/components/forms/FormElements/AppMultiSelect.vue'
import { MachineService, EmployeeService, DivisionService, ManagementService } from '@/services/workOrderServices'
import type { useWorkOrderForm } from '@/composables/useWorkOrderForm'
import type { WorkOrderType } from '@/types/work-order'

const props = defineProps<{
  form: Omit<ReturnType<typeof useWorkOrderForm>, 'type'>
  type: WorkOrderType
}>()

// ── Divisions ─────────────────────────────────────────────────
const allDivisions = ref<{ id: number; name: string; parent_division_id: number | null }[]>([])
const loadingDivisions = ref(false)
const selectedDivisionId = ref<number | null>(null)

const parentIds = computed(() =>
  new Set(allDivisions.value.map(d => d.parent_division_id).filter(Boolean))
)

const leafDivisionOptions = computed(() =>
  allDivisions.value
    .filter(d => !parentIds.value.has(d.id))
    .map(d => ({ value: d.id, label: d.name }))
)

// ── Machines ──────────────────────────────────────────────────
const allMachines = ref<{ id: number; number: number; division_id: number }[]>([])
const loadingMachines = ref(false)

const machineOptions = computed(() =>
  allMachines.value
    .filter(m => m.division_id === selectedDivisionId.value)
    .map(m => ({ value: m.id, label: `Machine #${m.number}` }))
)

const onDivisionChange = (divisionId: number | null) => {
  selectedDivisionId.value = divisionId
  props.form.base.machine_id = null
}

// ── Technicians ──────────────────────────────────────────────
const technicians = ref<{ id: number; name: string; code: number }[]>([])

const technicianOptions = computed(() =>
  technicians.value.map(t => ({ value: t.id, label: `${t.name} (#${t.code})` }))
)

// ── Task requester ────────────────────────────────────────────
const managements = ref<{ id: number; type: string }[]>([])
const loadingRequesters = ref(false)

const requesterTypeOptions = [
  { value: 'division',   label: 'Division' },
  { value: 'management', label: 'Management' },
]

const requesterOptions = computed(() => {
  if (props.form.task.requester_type === 'division')   return leafDivisionOptions.value
  if (props.form.task.requester_type === 'management') return managements.value.map(m => ({ value: m.id, label: m.type }))
  return []
})

const onRequesterTypeChange = (value: 'division' | 'management' | null) => {
  props.form.task.requester_type = value
  props.form.task.requester_id   = null
}

// ── Fetch on mount ────────────────────────────────────────────
onMounted(async () => {
  loadingDivisions.value  = true
  loadingMachines.value   = true
  loadingRequesters.value = true
  try {
    const [divRes, machRes, techRes, mgmtRes] = await Promise.all([
      DivisionService.getAll(),
      MachineService.getAll(),
      EmployeeService.getTechnicians(),
      ManagementService.getAll(),
    ])
    allDivisions.value = divRes.data?.data  ?? []
    allMachines.value  = machRes.data?.data ?? []
    technicians.value  = techRes.data?.data ?? []
    managements.value  = mgmtRes.data?.data ?? []
  } catch (e) {
    console.error('WorkOrderBaseFields fetch error:', e)
  } finally {
    loadingDivisions.value  = false
    loadingMachines.value   = false
    loadingRequesters.value = false
  }
})
</script>
