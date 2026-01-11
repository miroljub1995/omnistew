<template>
  <div class="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
    <div class="flex items-center gap-2 mb-4">
      <div class="text-2xl">⚖️</div>
      <h2 class="text-xl font-semibold text-gray-700">
        Portion Calculator
      </h2>
    </div>

    <div v-if="store.components.length === 0" class="text-center py-8 px-4 bg-gray-50 rounded-lg border border-dashed border-gray-300">
      <div class="text-4xl mb-2">🧮</div>
      <p class="text-gray-500 text-sm">Add components to calculate portions</p>
    </div>

    <div v-else class="space-y-6">
      <!-- Total Weight Input -->
      <div class="bg-gray-50 p-4 rounded-lg border border-gray-200">
        <label class="block text-sm font-semibold mb-2 text-gray-700">
          Total Stew Weight ({{ store.getWeightUnit() }})
        </label>
        <input
          :value="
            store.unitSystem === 'US'
              ? (store.totalWeight * 0.035274).toFixed(1)
              : store.totalWeight
          "
          @input="handleWeightInput"
          type="number"
          step="1"
          min="0"
          class="w-full max-w-md px-3 py-2 border border-gray-300 rounded-lg text-sm focus:border-blue-400 focus:ring-1 focus:ring-blue-200 outline-none transition"
        />
        <p class="text-xs text-gray-600 mt-2">
          Total allocation sum: <span class="text-gray-700 font-medium">{{ store.totalAllocationSum.toFixed(2) }}</span>
        </p>
      </div>

      <!-- Component Weights Table -->
      <div>
        <h3 class="text-base font-semibold mb-3 text-gray-700">
          Component Weights
        </h3>
        <div class="overflow-x-auto rounded-lg border border-gray-200">
          <table class="w-full border-collapse">
            <thead>
              <tr class="bg-gray-50">
                <th class="border-b border-gray-200 px-3 py-2 text-left text-xs font-semibold text-gray-600">Component</th>
                <th class="border-b border-gray-200 px-3 py-2 text-center text-xs font-semibold text-gray-600">Allocation</th>
                <th class="border-b border-gray-200 px-3 py-2 text-center text-xs font-semibold text-gray-600">
                  Weight<br/><span class="text-xs font-normal">({{ store.getWeightUnit() }})</span>
                </th>
                <th class="border-b border-gray-200 px-3 py-2 text-center text-xs font-semibold text-gray-600">Carbs<br/><span class="text-xs font-normal">(g)</span></th>
                <th class="border-b border-gray-200 px-3 py-2 text-center text-xs font-semibold text-gray-600">Fat<br/><span class="text-xs font-normal">(g)</span></th>
                <th class="border-b border-gray-200 px-3 py-2 text-center text-xs font-semibold text-gray-600">Fiber<br/><span class="text-xs font-normal">(g)</span></th>
                <th class="border-b border-gray-200 px-3 py-2 text-center text-xs font-semibold text-gray-600">Protein<br/><span class="text-xs font-normal">(g)</span></th>
              </tr>
            </thead>
            <tbody>
              <tr
                v-for="item in store.componentWeights"
                :key="item.id"
                :class="{ 'opacity-50': item.isMissing }"
                class="hover:bg-gray-50 transition-colors"
              >
                <td class="border-b border-gray-200 px-3 py-2">
                  <span class="font-medium text-gray-700 text-sm">{{ item.name }}</span>
                  <span
                    v-if="item.isMissing"
                    class="text-xs text-red-600 ml-2"
                  >
                    (Missing)
                  </span>
                </td>
                <td class="border-b border-gray-200 px-3 py-2 text-center font-medium text-gray-700 text-sm">{{ item.allocation }}</td>
                <td class="border-b border-gray-200 px-3 py-2 text-center font-semibold text-gray-800 text-sm">
                  {{ store.formatWeight(item.weight) }}
                </td>
                <td class="border-b border-gray-200 px-3 py-2 text-center text-gray-600 text-sm">
                  {{ ((item.carbs * item.weight) / 100).toFixed(1) }}
                </td>
                <td class="border-b border-gray-200 px-3 py-2 text-center text-gray-600 text-sm">
                  {{ ((item.fat * item.weight) / 100).toFixed(1) }}
                </td>
                <td class="border-b border-gray-200 px-3 py-2 text-center text-gray-600 text-sm">
                  {{ ((item.fiber * item.weight) / 100).toFixed(1) }}
                </td>
                <td class="border-b border-gray-200 px-3 py-2 text-center text-gray-600 text-sm">
                  {{ ((item.protein * item.weight) / 100).toFixed(1) }}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Total Nutrition -->
      <div class="bg-gray-100 rounded-lg p-4 border border-gray-200">
        <h3 class="text-base font-semibold mb-3 text-gray-700">
          Total Mix Nutrition
        </h3>
        <div class="grid grid-cols-2 md:grid-cols-4 gap-3">
          <div class="bg-white rounded-lg p-3 text-center border border-gray-200">
            <div class="text-2xl font-semibold text-gray-800 mb-1">
              {{ store.totalNutrition.carbs.toFixed(1) }}g
            </div>
            <div class="text-xs text-gray-500 font-medium">Carbs</div>
          </div>
          <div class="bg-white rounded-lg p-3 text-center border border-gray-200">
            <div class="text-2xl font-semibold text-gray-800 mb-1">
              {{ store.totalNutrition.fat.toFixed(1) }}g
            </div>
            <div class="text-xs text-gray-500 font-medium">Fat</div>
          </div>
          <div class="bg-white rounded-lg p-3 text-center border border-gray-200">
            <div class="text-2xl font-semibold text-gray-800 mb-1">
              {{ store.totalNutrition.fiber.toFixed(1) }}g
            </div>
            <div class="text-xs text-gray-500 font-medium">Fiber</div>
          </div>
          <div class="bg-white rounded-lg p-3 text-center border border-gray-200">
            <div class="text-2xl font-semibold text-gray-800 mb-1">
              {{ store.totalNutrition.protein.toFixed(1) }}g
            </div>
            <div class="text-xs text-gray-500 font-medium">Protein</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useStewStore } from '@/stores/stewStore'

const store = useStewStore()

const handleWeightInput = (event: Event) => {
  const input = event.target as HTMLInputElement
  let value = parseFloat(input.value) || 0

  // Convert from oz to grams if US system
  if (store.unitSystem === 'US') {
    value = value / 0.035274
  }

  store.setTotalWeight(value)
}
</script>
