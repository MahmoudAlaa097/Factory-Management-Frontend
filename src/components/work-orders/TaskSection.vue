<template>
  <div class="grid grid-cols-1 md:grid-cols-2 gap-4">

    <InputField
      label="Task Title"
      placeholder="Describe the task"
      :modelValue="form.task.task_title"
      @update:modelValue="form.task.task_title = $event"
    />

    <AppSelect
      label="Division"
      placeholder="Select division"
      :modelValue="form.task.division_id"
      :options="divisionOptions"
      @update:modelValue="form.task.division_id = $event as number | null"
    />

  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import InputField from '@/components/forms/FormElements/InputField.vue'
import AppSelect from '@/components/forms/FormElements/AppSelect.vue'
import { DivisionService } from '@/services/workOrderServices'
import type { useWorkOrderForm } from '@/composables/useWorkOrderForm'

defineProps<{
  form: Omit<ReturnType<typeof useWorkOrderForm>, 'type'>
}>()

const divisions = ref<{ id: number; name: string }[]>([])

const divisionOptions = computed(() =>
  divisions.value.map(d => ({ value: d.id, label: d.name }))
)

onMounted(async () => {
  const res = await DivisionService.getAll()
  divisions.value = res.data.data
})
</script>
