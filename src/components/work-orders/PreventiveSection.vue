<template>
  <div class="space-y-4">
    <InputField
      label="Maintenance Type"
      placeholder="e.g. Lubrication, Inspection"
      :modelValue="form.preventive.maintenance_type"
      @update:modelValue="form.preventive.maintenance_type = $event"
    />

    <label class="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
      <input
        type="checkbox"
        :checked="form.preventive.is_finished"
        @change="form.preventive.is_finished = ($event.target as HTMLInputElement).checked"
        class="h-4 w-4 rounded border-gray-300 text-brand-600 focus:ring-brand-500"
      />
      Mark as Finished
    </label>
  </div>
</template>

<script setup lang="ts">
import InputField from '@/components/forms/FormElements/InputField.vue'
import type { useWorkOrderForm } from '@/composables/useWorkOrderForm'

defineProps<{
  form: Omit<ReturnType<typeof useWorkOrderForm>, 'type'>
}>()
</script>
