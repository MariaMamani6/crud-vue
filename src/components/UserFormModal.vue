<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import type { User, UserFormData } from '../types/User'
import BaseInput from './ui/BaseInput.vue'
import BaseButton from './ui/BaseButton.vue'

const props = defineProps<{
  user: User | null
  isEdit: boolean
}>()

const emit = defineEmits<{
  save: [userData: UserFormData]
  close: []
}>()

const formData = ref<UserFormData>({
  name: '',
  username: '',
  email: '',
  phone: ''
})

const errors = ref({
  name: '',
  username: '',
  email: '',
  phone: ''
})

onMounted(() => {
  if (props.user) {
    formData.value = {
      id: props.user.id,
      name: props.user.name || '',
      username: props.user.username || '',
      email: props.user.email || '',
      phone: props.user.phone || ''
    }
  }
})

const validateEmail = () => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!formData.value.email) {
    errors.value.email = 'El correo electrónico es obligatorio'
  } else if (!emailRegex.test(formData.value.email)) {
    errors.value.email = 'Por favor ingresa un correo electrónico válido'
  } else {
    errors.value.email = ''
  }
}

const validateForm = (): boolean => {
  let isValid = true

  if (!formData.value.name.trim()) {
    errors.value.name = 'El nombre es obligatorio'
    isValid = false
  } else if (formData.value.name.trim().length < 3) {
    errors.value.name = 'El nombre debe tener al menos 3 caracteres'
    isValid = false
  } else {
    errors.value.name = ''
  }

  if (!formData.value.username.trim()) {
    errors.value.username = 'El nombre de usuario es obligatorio'
    isValid = false
  } else if (formData.value.username.trim().length < 3) {
    errors.value.username = 'El nombre de usuario debe tener al menos 3 caracteres'
    isValid = false
  } else {
    errors.value.username = ''
  }

  validateEmail()
  if (errors.value.email) {
    isValid = false
  }

  if (!formData.value.phone.trim()) {
    errors.value.phone = 'El teléfono es obligatorio'
    isValid = false
  } else {
    errors.value.phone = ''
  }

  return isValid
}

const isFormValid = computed(() => {
  return (
    formData.value.name.trim() &&
    formData.value.username.trim() &&
    formData.value.email.trim() &&
    formData.value.phone.trim() &&
    !errors.value.email
  )
})

const handleSubmit = () => {
  if (validateForm()) {
    emit('save', formData.value)
  }
}
</script>

<template>
  <div
    class="fixed inset-0 bg-black/50 flex items-center justify-center z-[1000] p-5"
    @click.self="$emit('close')"
  >
    <div class="bg-white rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto shadow-2xl">
      <!-- Header -->
      <div class="p-6 bg-blue-600 text-white rounded-t-2xl">
        <div class="flex justify-between items-center">
          <h2 class="text-2xl font-bold">
            {{ isEdit ? 'Editar Usuario' : 'Agregar Usuario' }}
          </h2>
          <button
            @click="$emit('close')"
            class="w-10 h-10 flex items-center justify-center rounded-full hover:bg-white/20 transition-colors text-2xl"
          >
            ✕
          </button>
        </div>
      </div>

      <!-- Formulario -->
      <form @submit.prevent="handleSubmit" class="p-6">
        <BaseInput
          v-model="formData.name"
          label="Name"
          placeholder="Ej: Juan Pérez"
          :required="true"
          :maxlength="100"
          :error="errors.name"
        />

        <BaseInput
          v-model="formData.username"
          label="Username"
          placeholder="Ej: juan99"
          :required="true"
          :maxlength="50"
          :error="errors.username"
        />

        <BaseInput
          v-model="formData.email"
          label="Email"
          type="email"
          placeholder="Ej: juan@ejemplo.com"
          :required="true"
          :error="errors.email"
          @blur="validateEmail"
        />

        <BaseInput
          v-model="formData.phone"
          label="Phone"
          type="tel"
          placeholder="Ej: 953451212"
          :required="true"
          :maxlength="20"
          :error="errors.phone"
        />

        <!-- Botones -->
        <div class="flex gap-4 mt-8">
          <BaseButton
            variant="secondary"
            @click="$emit('close')"
            class="flex-1"
          >
            Cancelar
          </BaseButton>
          <BaseButton
            variant="primary"
            type="submit"
            :disabled="!isFormValid"
            class="flex-1"
          >
            {{ isEdit ? 'Guardar' : 'Crear' }}
          </BaseButton>
        </div>
      </form>
    </div>
  </div>
</template>
