<script setup lang="ts">
defineProps<{
  variant?: 'primary' | 'secondary' | 'danger' | 'success'
  type?: 'button' | 'submit'
  disabled?: boolean
}>()
</script>

<template>
  <button
    :type="type || 'button'"
    :disabled="disabled"
    class="px-6 py-3 rounded-lg font-semibold transition-all disabled:opacity-50 disabled:cursor-not-allowed"
    :class="{
      'bg-blue-600 text-white hover:bg-blue-700': variant === 'primary' || !variant,
      'bg-gray-100 text-gray-700 hover:bg-gray-200 border-2 border-gray-200': variant === 'secondary',
      'bg-red-500 text-white hover:bg-red-600': variant === 'danger',
      'bg-green-500 text-white hover:bg-green-600': variant === 'success'
    }"
  >
    <slot />
  </button>
</template>
