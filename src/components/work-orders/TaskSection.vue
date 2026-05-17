<template>
  <div class="grid grid-cols-1 md:grid-cols-2 gap-4">

    <div class="md:col-span-2">
      <InputField
        label="Task Title"
        placeholder="Describe the task"
        :modelValue="form.task.task_title"
        @update:modelValue="form.task.task_title = $event"
      />
    </div>

    <AppCombobox
      label="Tag"
      placeholder="e.g. BRC, Complementary..."
      :modelValue="form.task.task_tag ?? ''"
      :options="tags"
      @update:modelValue="form.task.task_tag = $event || null"
    />

  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import InputField from '@/components/forms/FormElements/InputField.vue'
import AppCombobox from '@/components/forms/FormElements/AppCombobox.vue'
import { WorkOrderService } from '@/services/workOrderServices'
import type { useWorkOrderForm } from '@/composables/useWorkOrderForm'

defineProps<{
  form: Omit<ReturnType<typeof useWorkOrderForm>, 'type'>
}>()

const tags = ref<string[]>([])

onMounted(async () => {
  try {
    const res = await WorkOrderService.getTags()
    tags.value = res.data.data
  } catch {
    tags.value = []
  }
})
</script>
