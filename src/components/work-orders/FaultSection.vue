<template>
  <div class="space-y-4">
    <h3 class="text-sm font-semibold text-gray-700 dark:text-gray-300">
      Affected Components
    </h3>

    <div
      v-for="(row, index) in form.fault.affected_components"
      :key="index"
      class="grid grid-cols-1 md:grid-cols-2 gap-3 rounded-lg border border-gray-200 p-3 dark:border-gray-700"
    >
      <AppSelect
        label="Section"
        placeholder="Select section"
        :modelValue="row.section_id || null"
        :options="sectionOptions"
        @update:modelValue="onSectionChange(index, $event as number)"
      />

      <AppSelect
        label="Component"
        placeholder="Select component"
        :modelValue="row.component_id || null"
        :options="componentOptionsFor(index)"
        :disabled="!row.section_id || loadingComponents[index]"
        @update:modelValue="row.component_id = $event as number"
      />

      <div class="md:col-span-2 flex justify-end">
        <RemoveButton @click="form.removeFaultComponent(index)" />
      </div>
    </div>

    <AddButton label="Add Component" @click="addRow" />
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import AppSelect from '@/components/forms/FormElements/AppSelect.vue'
import AddButton from '@/components/forms/FormElements/AddButton.vue'
import RemoveButton from '@/components/forms/FormElements/RemoveButton.vue'
import { MachineService, MachineSectionService } from '@/services/workOrderServices'
import type { useWorkOrderForm } from '@/composables/useWorkOrderForm'
import type { SelectOption } from '@/components/forms/FormElements/AppSelect.vue'

const props = defineProps<{
  form: Omit<ReturnType<typeof useWorkOrderForm>, 'type'>
  machineId: number | null
}>()

// ── Sections ──────────────────────────────────────────────────
const sectionOptions = ref<SelectOption[]>([])

// ── Components per row ────────────────────────────────────────
const componentsByRow = ref<Record<number, SelectOption[]>>({})
const loadingComponents = ref<Record<number, boolean>>({})

// ── Load sections when machineId changes ──────────────────────
const loadSections = async (machineId: number) => {
  const res = await MachineService.getSections(machineId)
  sectionOptions.value = res.data.data.map(s => ({ value: s.id, label: s.name }))
}

watch(
  () => props.machineId,
  (id) => {
    if (id) {
      loadSections(id)
    } else {
      sectionOptions.value = []
      componentsByRow.value = {}
    }
  },
  { immediate: true }
)

// ── On section selected for a row ─────────────────────────────
const onSectionChange = async (index: number, sectionId: number) => {
  props.form.fault.affected_components[index].section_id = sectionId
  props.form.fault.affected_components[index].component_id = 0
  componentsByRow.value[index] = []

  loadingComponents.value[index] = true
  try {
    const res = await MachineSectionService.getComponents(sectionId)
    componentsByRow.value[index] = res.data.data.map(c => ({ value: c.id, label: c.name }))
  } finally {
    loadingComponents.value[index] = false
  }
}

const componentOptionsFor = (index: number): SelectOption[] =>
  componentsByRow.value[index] ?? []

// ── Add row ───────────────────────────────────────────────────
const addRow = () => props.form.addFaultComponent(0, 0)
</script>
