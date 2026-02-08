<script setup lang="ts">
defineProps<{
  modelValue: string
  label: string
  type?: string
  placeholder?: string
  required?: boolean
  error?: string
  maxlength?: number
}>()

defineEmits<{
  'update:modelValue': [value: string]
  blur: []
}>()
</script>

<template>
  <div class="mb-6">
    <label class="block mb-2 font-bold text-gray-700 text-sm">
      {{ label }} <span v-if="required" class="text-red-500">*</span>
    </label>
    <input
      :type="type || 'text'"
      :value="modelValue"
      :placeholder="placeholder"
      :required="required"
      :maxlength="maxlength"
      @input="$emit('update:modelValue', ($event.target as HTMLInputElement).value)"
      @blur="$emit('blur')"
      class="w-full px-4 py-3 border-2 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all outline-none"
      :class="error ? 'border-red-400 bg-red-50' : 'border-gray-300'"
    />
    <span v-if="error" class="block mt-2 text-sm text-red-600 font-medium">
      {{ error }}
    </span>
  </div>
</template>
