<template>
  <div class="grid grid-cols-1 md:grid-cols-2 gap-4">

    <AppSelect
      label="Division"
      placeholder="Select division"
      :modelValue="selectedDivisionId"
      :options="divisionOptions"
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

    <div class="md:col-span-2">
      <AppMultiSelect
        label="Technicians"
        placeholder="Select technicians"
        :modelValue="form.base.technician_ids"
        :options="technicianOptions"
        @update:modelValue="form.base.technician_ids = $event"
      />
    </div>

    <InputField
      label="Start Time"
      type="datetime-local"
      :modelValue="form.base.start_time"
      @update:modelValue="form.base.start_time = $event"
    />

    <InputField
      label="End Time"
      type="datetime-local"
      :modelValue="form.base.end_time ?? ''"
      @update:modelValue="form.base.end_time = $event || null"
    />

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
import { MachineService, EmployeeService, DivisionService } from '@/services/workOrderServices'
import type { useWorkOrderForm } from '@/composables/useWorkOrderForm'

const props = defineProps<{
  form: Omit<ReturnType<typeof useWorkOrderForm>, 'type'>
}>()

// ── Divisions (leaf only — no parent role) ────────────────────
const allDivisions = ref<{ id: number; name: string; parent_division_id: number | null }[]>([])
const loadingDivisions = ref(false)
const selectedDivisionId = ref<number | null>(null)

const parentIds = computed(() =>
  new Set(allDivisions.value.map(d => d.parent_division_id).filter(Boolean))
)

const divisionOptions = computed(() =>
  allDivisions.value
    .filter(d => !parentIds.value.has(d.id))  // leaf: not a parent of anyone
    .map(d => ({ value: d.id, label: d.name }))
)

// ── Machines (filtered by selected division) ──────────────────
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

// ── Fetch on mount ────────────────────────────────────────────
onMounted(async () => {
  loadingDivisions.value = true
  loadingMachines.value = true
  try {
    const [divRes, machRes, techRes] = await Promise.all([
      DivisionService.getAll(),
      MachineService.getAll(),
      EmployeeService.getTechnicians(),
    ])
    allDivisions.value = divRes.data?.data ?? []
    allMachines.value = machRes.data?.data ?? []
    technicians.value = techRes.data?.data ?? []
  } catch (e) {
    console.error('WorkOrderBaseFields fetch error:', e)
  } finally {
    loadingDivisions.value = false
    loadingMachines.value = false
  }
})
</script>
