<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useUsers } from './composables/useUsers'
import type { User, UserFormData } from './types/User'
import SearchBar from './components/SearchBar.vue'
import UserTable from './components/UserTable.vue'
import SkeletonTable from './components/ui/SkeletonTable.vue'
import UserFormModal from './components/UserFormModal.vue'
import ConfirmModal from './components/ConfirmModal.vue'
import BaseButton from './components/ui/BaseButton.vue'

const { users, loading, error, fetchUsers, addUser, updateUser, deleteUser } = useUsers()

const showModal = ref(false)
const showDeleteModal = ref(false)
const selectedUser = ref<User | null>(null)
const userToDelete = ref<User | null>(null)
const isEdit = ref(false)
const searchQuery = ref('')

onMounted(async () => {
  await fetchUsers()
})

const filteredUsers = computed(() => {
  if (!searchQuery.value) return users.value

  const query = searchQuery.value.toLowerCase()
  return users.value.filter(user =>
    user.name.toLowerCase().includes(query) ||
    user.username.toLowerCase().includes(query) ||
    user.email.toLowerCase().includes(query)
  )
})

const openCreateModal = () => {
  selectedUser.value = null
  isEdit.value = false
  showModal.value = true
}

const openEditModal = (user: User) => {
  selectedUser.value = { ...user }
  isEdit.value = true
  showModal.value = true
}

const closeModal = () => {
  showModal.value = false
  selectedUser.value = null
}

const saveUser = (userData: UserFormData) => {
  if (isEdit.value) {
    updateUser(userData)
  } else {
    addUser(userData)
  }
  closeModal()
}

const confirmDelete = (user: User) => {
  userToDelete.value = user
  showDeleteModal.value = true
}

const handleDelete = () => {
  if (userToDelete.value) {
    deleteUser(userToDelete.value.id)
  }
  cancelDelete()
}

const cancelDelete = () => {
  showDeleteModal.value = false
  userToDelete.value = null
}
</script>

<template>
  <div class="min-h-screen bg-gray-50 p-6">
    <div class="max-w-7xl mx-auto">
      <!-- Header -->
      <div class="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
        <h1 class="text-3xl font-bold text-gray-900 mb-6">🧑‍💼 Gestión de Usuarios</h1>

        <!-- Barra de búsqueda y botón -->
        <div class="flex gap-4 items-center mb-4">
          <div class="flex-1">
            <SearchBar v-model="searchQuery" />
          </div>
          <BaseButton variant="primary" @click="openCreateModal">
            + Agregar Usuario
          </BaseButton>
        </div>

        <!-- Total de usuarios -->
        <div class="text-sm text-gray-600">
          Total de usuarios: <span class="font-bold text-gray-900">{{ users.length }}</span>
        </div>
      </div>

      <!-- Error -->
      <div v-if="error" class="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-600">
        ⚠️ {{ error }}
      </div>

      <!-- Loading Skeleton -->
      <SkeletonTable v-if="loading" />

      <!-- Tabla -->
      <UserTable
        v-else
        :users="filteredUsers"
        @edit="openEditModal"
        @delete="confirmDelete"
      />

      <!-- Modals -->
      <UserFormModal
        v-if="showModal"
        :user="selectedUser"
        :is-edit="isEdit"
        @save="saveUser"
        @close="closeModal"
      />

      <ConfirmModal
        v-if="showDeleteModal"
        :message="`¿Estás seguro de que deseas eliminar al usuario ${userToDelete?.name}?`"
        @confirm="handleDelete"
        @cancel="cancelDelete"
      />
    </div>
  </div>
</template>
