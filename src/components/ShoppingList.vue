<template>
  <div class="bg-white rounded-lg shadow-sm border border-gray-200 p-4 sm:p-6">
    <div class="flex justify-between items-center mb-4">
      <div class="flex items-center gap-2">
        <div class="text-xl sm:text-2xl">🛍️</div>
        <h2 class="text-lg sm:text-xl font-semibold text-gray-700">
          Shopping List
        </h2>
      </div>
      <button
        @click="isExpanded = !isExpanded"
        class="md:hidden bg-gray-100 hover:bg-gray-200 px-3 py-1.5 rounded-lg text-xs font-medium text-gray-700 transition-colors"
      >
        {{ isExpanded ? 'Collapse' : 'Expand' }}
      </button>
    </div>

    <div v-if="store.missingComponents.length === 0" class="text-center py-8 px-4 bg-gray-50 rounded-lg border border-dashed border-gray-300">
      <div class="text-4xl mb-2">✅</div>
      <p class="text-gray-600 text-sm">All components are available!</p>
      <p class="text-gray-500 text-xs mt-1">
        Mark components as "Missing" to add them to your shopping list
      </p>
    </div>

    <div v-else :class="{ hidden: !isExpanded, 'md:block': true }">
      <div class="bg-gray-50 p-3 rounded-lg mb-4 border border-gray-200">
        <p class="text-sm font-medium text-gray-700">
          {{ store.missingComponents.length }} item{{store.missingComponents.length !== 1 ? 's' : ''}}
          to buy
        </p>
      </div>

      <div class="space-y-2">
        <div
          v-for="component in store.missingComponents"
          :key="component.id"
          class="flex flex-col sm:flex-row sm:items-start gap-2 sm:gap-3 p-3 border border-gray-200 rounded-lg hover:border-gray-300 hover:bg-gray-50 transition-colors"
        >
          <div class="flex-1">
            <div class="font-medium text-sm text-gray-800">{{ component.name }}</div>
            <div class="text-xs text-gray-500 mt-1 flex flex-wrap gap-1.5">
              <span class="bg-gray-100 px-2 py-0.5 rounded"><strong>Fraction:</strong> {{ component.fraction }}</span>
              <span class="bg-gray-100 px-2 py-0.5 rounded"><strong>C:</strong> {{ component.carbs }}g</span>
              <span class="bg-gray-100 px-2 py-0.5 rounded"><strong>F:</strong> {{ component.fat }}g</span>
              <span class="bg-gray-100 px-2 py-0.5 rounded"><strong>Fb:</strong> {{ component.fiber }}g</span>
              <span class="bg-gray-100 px-2 py-0.5 rounded"><strong>P:</strong> {{ component.protein }}g</span>
            </div>
          </div>
          <button
            @click="store.markComponentBought(component.id)"
            class="bg-green-600 hover:bg-green-700 text-white px-3 py-1.5 rounded-lg text-xs font-medium shadow-sm transition-colors whitespace-nowrap w-full sm:w-auto"
          >
            Mark Bought
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useStewStore } from '@/stores/stewStore'

const store = useStewStore()
const isExpanded = ref(true)
</script>
