<script setup lang="ts">
import BaseButton from './ui/BaseButton.vue'

defineProps<{
  message: string
}>()

defineEmits<{
  confirm: []
  cancel: []
}>()
</script>

<template>
  <div
    class="fixed inset-0 bg-black/50 flex items-center justify-center z-[1001] p-5"
    @click.self="$emit('cancel')"
  >
    <div class="bg-white rounded-2xl p-10 max-w-md w-full text-center shadow-2xl">
      <div class="w-20 h-20 mx-auto mb-6 bg-red-100 rounded-full flex items-center justify-center">
        <span class="text-5xl">⚠️</span>
      </div>
      <h3 class="text-2xl font-bold text-gray-800 mb-4">Confirmar Eliminación</h3>
      <p class="text-gray-600 mb-3 leading-relaxed text-lg">{{ message }}</p>
      <p class="text-red-600 font-semibold text-sm mb-8 bg-red-50 py-3 px-4 rounded-lg">
        Esta acción no se puede deshacer.
      </p>

      <div class="flex gap-4">
        <BaseButton
          variant="secondary"
          @click="$emit('cancel')"
          class="flex-1"
        >
          Cancelar
        </BaseButton>
        <BaseButton
          variant="danger"
          @click="$emit('confirm')"
          class="flex-1"
        >
          Eliminar
        </BaseButton>
      </div>
    </div>
  </div>
</template>
