<script setup lang="ts">
import type { User } from '../types/User'

defineProps<{
  users: User[]
}>()

defineEmits<{
  edit: [user: User]
  delete: [user: User]
}>()
</script>

<template>
  <div class="overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm">
    <table class="w-full">
      <thead>
        <tr class="bg-blue-600 text-white">
          <th class="px-6 py-4 text-left text-sm font-semibold">ID</th>
          <th class="px-6 py-4 text-left text-sm font-semibold">Name</th>
          <th class="px-6 py-4 text-left text-sm font-semibold">Username</th>
          <th class="px-6 py-4 text-left text-sm font-semibold">Email</th>
          <th class="px-6 py-4 text-left text-sm font-semibold">Phone</th>
          <th class="px-6 py-4 text-center text-sm font-semibold">Acciones</th>
        </tr>
      </thead>
      <tbody>
        <tr v-if="users.length === 0">
          <td colspan="6" class="px-6 py-12 text-center text-gray-500">
            No hay usuarios para mostrar
          </td>
        </tr>
        <tr
          v-for="user in users"
          :key="user.id"
          class="border-b border-gray-100 hover:bg-gray-50 transition-colors"
        >
          <td class="px-6 py-4 text-gray-700 font-medium">
            {{ user.id }}
          </td>
          <td class="px-6 py-4 text-gray-900 font-semibold">
            {{ user.name }}
          </td>
          <td class="px-6 py-4 text-gray-700">
            {{ user.username }}
          </td>
          <td class="px-6 py-4">
            <a :href="`mailto:${user.email}`" class="text-blue-600 hover:underline">
              {{ user.email }}
            </a>
          </td>
          <td class="px-6 py-4 text-gray-700">
            {{ user.phone }}
          </td>
          <td class="px-6 py-4">
            <div class="flex gap-2 justify-center">
              <button
                @click="$emit('edit', user)"
                class="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                title="Editar"
              >
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
              </button>
              <button
                @click="$emit('delete', user)"
                class="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                title="Eliminar"
              >
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
            </div>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
