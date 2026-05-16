<template>
  <div class="p-4 md:p-6 space-y-6">

    <PageHeader
      title="Work Order Entry"
      subtitle="Register faults, preventive maintenance, and tasks"
    />

    <ComponentCard title="Select Work Order Type">

      <!-- Type switch -->
      <AppSelect
        v-model="type"
        label="Work Order Type"
        class="w-full md:w-1/3"
        :options="typeOptions"
        placeholder="Select type"
      />

      <!-- Base fields -->
      <WorkOrderBaseFields :form="form" />

      <!-- Dynamic section -->
      <FaultSection
        v-if="type === 'fault'"
        :form="form"
        :machineId="form.base.machine_id"
      />
      <PreventiveSection v-if="type === 'preventive'" :form="form" />
      <TaskSection      v-if="type === 'task'"       :form="form" />

      <!-- Validation errors -->
      <div
        v-if="Object.keys(form.errors.value).length"
        class="rounded-lg border border-red-200 bg-red-50 p-4 dark:border-red-800 dark:bg-red-900/20"
      >
        <p class="mb-1 text-sm font-semibold text-red-700 dark:text-red-400">
          Please fix the following errors:
        </p>
        <ul class="list-disc pl-5 space-y-0.5">
          <li
            v-for="(messages, field) in form.errors.value"
            :key="field"
            class="text-sm text-red-600 dark:text-red-400"
          >
            <span class="font-medium capitalize">{{ String(field).replace('_', ' ') }}:</span>
            {{ messages[0] }}
          </li>
        </ul>
      </div>

      <!-- Success message -->
      <div
        v-if="form.successMessage.value"
        class="rounded-lg border border-green-200 bg-green-50 p-4 dark:border-green-800 dark:bg-green-900/20"
      >
        <p class="text-sm font-medium text-green-700 dark:text-green-400">
          {{ form.successMessage.value }}
        </p>
      </div>

      <!-- Submit -->
      <Submit
        @submit="form.submit"
        :loading="form.isSubmitting.value"
      />

    </ComponentCard>
  </div>
</template>

<script setup lang="ts">
import { useWorkOrderForm } from '@/composables/useWorkOrderForm'

import PageHeader        from '@/components/common/PageHeader.vue'
import ComponentCard     from '@/components/common/ComponentCard.vue'
import AppSelect         from '@/components/forms/FormElements/AppSelect.vue'
import WorkOrderBaseFields from '@/components/work-orders/WorkOrderBaseFields.vue'
import FaultSection      from '@/components/work-orders/FaultSection.vue'
import PreventiveSection from '@/components/work-orders/PreventiveSection.vue'
import TaskSection       from '@/components/work-orders/TaskSection.vue'
import Submit            from '@/components/forms/FormElements/Submit.vue'

const { type, ...form } = useWorkOrderForm()

const typeOptions = [
  { value: 'fault',      label: 'Fault' },
  { value: 'preventive', label: 'Preventive' },
  { value: 'task',       label: 'Task' },
]
</script>
