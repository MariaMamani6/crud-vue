import { ref } from 'vue'
import type { User, UserFormData } from '../types/User'

export function useUsers() {
  const users = ref<User[]>([])
  const loading = ref(false)
  const error = ref<string | null>(null)

  const fetchUsers = async () => {
    loading.value = true
    error.value = null

    try {
      const response = await fetch('https://jsonplaceholder.typicode.com/users')
      if (!response.ok) throw new Error('Error al cargar usuarios')
      const data = await response.json()
      users.value = data
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Error desconocido'
      console.error('Error al obtener usuarios:', err)
    } finally {
      loading.value = false
    }
  }

  const addUser = (userData: UserFormData) => {
    const newId = users.value.length > 0
      ? Math.max(...users.value.map(u => u.id)) + 1
      : 1

    const newUser: User = {
      ...userData,
      id: newId
    }

    users.value.push(newUser)
  }

  const updateUser = (userData: UserFormData) => {
    if (!userData.id) return

    const index = users.value.findIndex(u => u.id === userData.id)
    if (index !== -1) {
      users.value[index] = userData as User
    }
  }

  const deleteUser = (userId: number) => {
    users.value = users.value.filter(u => u.id !== userId)
  }

  return {
    users,
    loading,
    error,
    fetchUsers,
    addUser,
    updateUser,
    deleteUser
  }
}
