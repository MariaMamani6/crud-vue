<template>
  <div class="mt-8">
    <div class="overflow-hidden rounded-2xl border-2 border-gray-100 shadow-lg bg-white">
      <!-- Header skeleton -->
      <div class="bg-gradient-to-r from-gray-200 to-gray-300 animate-pulse">
        <div class="flex px-6 py-5 gap-4">
          <div class="w-12 h-4 bg-gray-300 rounded"></div>
          <div class="flex-1 h-4 bg-gray-300 rounded"></div>
          <div class="flex-1 h-4 bg-gray-300 rounded"></div>
          <div class="flex-1 h-4 bg-gray-300 rounded"></div>
          <div class="flex-1 h-4 bg-gray-300 rounded"></div>
          <div class="w-32 h-4 bg-gray-300 rounded"></div>
        </div>
      </div>

      <!-- Rows skeleton -->
      <div v-for="n in 10" :key="n" class="border-b-2 border-gray-50 animate-pulse">
        <div class="flex items-center px-6 py-5 gap-4">
          <div class="w-10 h-10 bg-gray-200 rounded-full"></div>
          <div class="flex items-center gap-3 flex-1">
            <div class="w-12 h-12 bg-gray-200 rounded-full"></div>
            <div class="flex-1 h-4 bg-gray-200 rounded"></div>
          </div>
          <div class="flex-1 h-4 bg-gray-200 rounded"></div>
          <div class="flex-1 h-4 bg-gray-200 rounded"></div>
          <div class="flex-1 h-4 bg-gray-200 rounded"></div>
          <div class="flex gap-2">
            <div class="w-20 h-10 bg-gray-200 rounded-lg"></div>
            <div class="w-20 h-10 bg-gray-200 rounded-lg"></div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
