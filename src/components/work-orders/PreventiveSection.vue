<template>
  <div class="space-y-4">
    <InputField
      label="Maintenance Type"
      placeholder="2W 2K 4K 6K 8K"
      :modelValue="form.preventive.maintenance_type"
      @update:modelValue="form.preventive.maintenance_type = $event"
    />
  </div>
</template>

<script setup lang="ts">
import InputField from '@/components/forms/FormElements/InputField.vue'
import type { useWorkOrderForm } from '@/composables/useWorkOrderForm'

defineProps<{
  form: Omit<ReturnType<typeof useWorkOrderForm>, 'type'>
}>()
</script>
