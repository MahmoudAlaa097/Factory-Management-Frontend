<script setup>
import { ref } from 'vue'

const props = defineProps({
    label:        { type: String, required: true },
    modelValue:   { type: String, default: '' },
    type:         { type: String, default: 'text' },
    placeholder:  { type: String, default: '' },
    error:        { type: String, default: '' },
    autocomplete: { type: String, default: 'off' },
})

const emit = defineEmits(['update:modelValue'])

const showPassword = ref(false)

const inputType = () => {
    if (props.type !== 'password') return props.type
    return showPassword.value ? 'text' : 'password'
}
</script>

<template>
    <div style="display: flex; flex-direction: column; gap: 0.375rem; width: 100%;">

        <label class="text-xs font-semibold uppercase tracking-wider text-text-label">
            {{ label }}
        </label>

        <div style="position: relative;">
            <input
                :value="modelValue"
                :type="inputType()"
                :placeholder="placeholder"
                :autocomplete="autocomplete"
                class="w-full bg-input text-input-text rounded-lg text-sm outline-none transition-all duration-200"
                :class="error
                    ? 'ring-2 ring-error'
                    : 'ring-1 ring-input-ring focus:ring-2 focus:ring-input-focus'"
                style="
                    height: 3rem;
                    padding: 0 1rem;
                    padding-inline-end: 2.75rem;
                    font-family: inherit;
                    direction: ltr;
                    text-align: left;
                "
                :style="{ paddingInlineEnd: type === 'password' ? '2.75rem' : '1rem' }"
                dir="ltr"
                @input="emit('update:modelValue', $event.target.value)"
            />

            <button
                v-if="type === 'password'"
                type="button"
                class="transition-colors flex items-center"
                style="
                    position: absolute;
                    right: 0.75rem;
                    top: 50%;
                    transform: translateY(-50%);
                    background: none;
                    border: none;
                    cursor: pointer;
                    color: var(--toggle-icon);
                    padding: 0;
                "
                @click="showPassword = !showPassword"
            >
                <span class="material-symbols-outlined" style="font-size: 1.25rem;">
                    {{ showPassword ? 'visibility_off' : 'visibility' }}
                </span>
            </button>
        </div>

        <span v-if="error" class="text-xs text-error">{{ error }}</span>

    </div>
</template>
