<template>
  <div class="bg-white rounded-xl shadow-sm border border-gray-200 p-4 sm:p-6 hover:shadow-md transition-shadow duration-300 relative">
    <div class="flex items-center gap-2 mb-4 sm:mb-5">
      <div class="text-xl sm:text-2xl">🧪</div>
      <h2 class="text-lg sm:text-2xl font-semibold text-gray-700">
        {{ $t('components.title') }}
      </h2>
    </div>

    <!-- Add Buttons -->
    <div class="flex flex-col sm:flex-row gap-2 mb-4 sm:mb-5">
      <button
        v-if="store.availableBuiltins.length > 0"
        @click="showBuiltinsModal = true"
        class="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium shadow-sm hover:shadow transition-all duration-200"
      >
        {{ $t('components.addFromBuiltins') }}
      </button>
      <button
        @click="showCustomModal = true"
        class="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm font-medium shadow-sm hover:shadow transition-all duration-200"
      >
        {{ $t('components.addCustom') }}
      </button>
    </div>

    <!-- Total Weight Input -->
    <div v-if="store.components.length > 0" class="bg-gray-50 p-3 sm:p-4 rounded-lg border border-gray-200 mb-4 sm:mb-5">
      <label class="block text-sm font-semibold mb-2 text-gray-700">
        {{ $t('components.totalWeight') }} ({{ store.getWeightUnit() }})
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
    </div>

    <!-- Components List -->
    <div v-if="store.components.length === 0" class="text-center py-10 px-6 bg-gray-50 rounded-lg border border-gray-200">
      <div class="text-4xl mb-3">🍽️</div>
      <p class="text-gray-600 text-sm font-medium">{{ $t('components.empty.title') }}</p>
      <p class="text-gray-500 text-xs mt-1">{{ $t('components.empty.description') }}</p>
    </div>

    <div v-else class="overflow-x-auto rounded-lg border border-gray-200 max-h-[70vh] overflow-y-auto">
      <table class="w-full border-collapse">
        <thead class="sticky top-0 z-10">
          <tr class="bg-gray-50">
            <th class="border-b border-gray-200 p-2 sm:p-3 text-left text-xs font-semibold text-gray-600 bg-gray-50">{{ $t('components.table.name') }}</th>
            <th class="border-b border-gray-200 p-2 sm:p-3 text-center text-xs font-semibold text-gray-600 hidden lg:table-cell bg-gray-50">{{ $t('components.table.carbs') }}<br/><span class="font-normal">{{ $t('components.table.per100g') }}</span></th>
            <th class="border-b border-gray-200 p-2 sm:p-3 text-center text-xs font-semibold text-gray-600 hidden lg:table-cell bg-gray-50">{{ $t('components.table.fat') }}<br/><span class="font-normal">{{ $t('components.table.per100g') }}</span></th>
            <th class="border-b border-gray-200 p-2 sm:p-3 text-center text-xs font-semibold text-gray-600 hidden lg:table-cell bg-gray-50">{{ $t('components.table.fiber') }}<br/><span class="font-normal">{{ $t('components.table.per100g') }}</span></th>
            <th class="border-b border-gray-200 p-2 sm:p-3 text-center text-xs font-semibold text-gray-600 hidden lg:table-cell bg-gray-50">{{ $t('components.table.protein') }}<br/><span class="font-normal">{{ $t('components.table.per100g') }}</span></th>
            <th class="border-b border-gray-200 p-2 sm:p-3 text-center text-xs font-semibold text-gray-600 bg-gray-50">{{ $t('components.table.allocation') }}</th>
            <th class="border-b border-gray-200 p-2 sm:p-3 text-center text-xs font-semibold text-gray-600 bg-gray-50">{{ $t('components.table.weight') }}<br/><span class="font-normal">({{ store.getWeightUnit() }})</span></th>
            <th class="border-b border-gray-200 p-2 sm:p-3 text-center text-xs font-semibold text-gray-600 bg-gray-50">{{ $t('components.table.include') }}</th>
            <th class="border-b border-gray-200 p-2 sm:p-3 text-center text-xs font-semibold text-gray-600 hidden sm:table-cell bg-gray-50">{{ $t('components.table.status') }}</th>
            <th class="border-b border-gray-200 p-2 sm:p-3 text-center text-xs font-semibold text-gray-600 bg-gray-50">{{ $t('components.table.actions') }}</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="component in store.components" :key="component.id" class="hover:bg-gray-50 transition-colors">
            <td class="border-b border-gray-200 p-2 sm:p-3">
              <div class="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2">
                <span class="text-xs sm:text-sm font-medium text-gray-700">{{ getComponentName(component) }}</span>
                <span
                  v-if="component.isCustom"
                  class="text-xs bg-purple-50 text-purple-700 px-2 py-0.5 rounded font-medium border border-purple-200 w-fit"
                >
                  {{ $t('components.badge.custom') }}
                </span>
              </div>
            </td>
            <td class="border-b border-gray-200 p-2 sm:p-3 text-center text-xs sm:text-sm text-gray-600 hidden lg:table-cell">{{ component.carbs }}</td>
            <td class="border-b border-gray-200 p-2 sm:p-3 text-center text-xs sm:text-sm text-gray-600 hidden lg:table-cell">{{ component.fat }}</td>
            <td class="border-b border-gray-200 p-2 sm:p-3 text-center text-xs sm:text-sm text-gray-600 hidden lg:table-cell">{{ component.fiber }}</td>
            <td class="border-b border-gray-200 p-2 sm:p-3 text-center text-xs sm:text-sm text-gray-600 hidden lg:table-cell">{{ component.protein }}</td>
            <td class="border-b border-gray-200 p-2 sm:p-3 text-center">
              <input
                type="number"
                :value="component.allocation"
                @input="
                  store.updateComponentAllocation(
                    component.id,
                    parseFloat(($event.target as HTMLInputElement).value) || 0
                  )
                "
                step="0.1"
                min="0"
                class="w-16 sm:w-20 px-1 sm:px-2 py-1 border border-gray-300 rounded text-center text-xs sm:text-sm focus:border-blue-400 focus:ring-1 focus:ring-blue-200 outline-none transition"
              />
            </td>
            <td class="border-b border-gray-200 p-2 sm:p-3 text-center">
              <span class="text-xs sm:text-sm font-semibold text-gray-800">{{ getComponentWeight(component.id) }}</span>
            </td>
            <td class="border-b border-gray-200 p-2 sm:p-3 text-center">
              <button
                @click="store.toggleComponentIncluded(component.id)"
                :class="[
                  'px-2 sm:px-3 py-1 rounded text-xs font-medium transition whitespace-nowrap',
                  component.isIncluded
                    ? 'bg-blue-50 text-blue-700 hover:bg-blue-100 border border-blue-200'
                    : 'bg-gray-50 text-gray-600 hover:bg-gray-100 border border-gray-300',
                ]"
              >
                {{ component.isIncluded ? $t('components.button.included') : $t('components.button.excluded') }}
              </button>
            </td>
            <td class="border-b border-gray-200 p-2 sm:p-3 text-center hidden sm:table-cell">
              <button
                @click="store.toggleComponentMissing(component.id)"
                :class="[
                  'px-2 sm:px-3 py-1 rounded text-xs font-medium transition whitespace-nowrap',
                  component.isMissing
                    ? 'bg-red-50 text-red-700 hover:bg-red-100 border border-red-200'
                    : 'bg-green-50 text-green-700 hover:bg-green-100 border border-green-200',
                ]"
              >
                {{ component.isMissing ? $t('components.button.missing') : $t('components.button.available') }}
              </button>
            </td>
            <td class="border-b border-gray-200 p-2 sm:p-3 text-center">
              <div class="flex flex-col sm:flex-row gap-1 justify-center">
                <button
                  v-if="!component.isCustom && store.isComponentDifferentFromBuiltin(component)"
                  @click="store.syncFromBuiltin(component.id)"
                  class="bg-blue-600 hover:bg-blue-700 text-white px-2 sm:px-3 py-1 rounded text-xs font-medium shadow-sm hover:shadow transition whitespace-nowrap"
                  :title="$t('components.button.syncTooltip')"
                >
                  {{ $t('components.button.sync') }}
                </button>
                <button
                  @click="store.removeComponent(component.id)"
                  class="bg-red-600 hover:bg-red-700 text-white px-2 sm:px-3 py-1 rounded text-xs font-medium shadow-sm hover:shadow transition"
                >
                  {{ $t('components.button.delete') }}
                </button>
              </div>
            </td>
          </tr>
        </tbody>
        <tfoot>
          <tr class="bg-gray-100 border-t-2 border-gray-300 font-semibold">
            <td class="p-2 sm:p-3 text-xs sm:text-sm text-gray-700">{{ $t('components.table.totalNutrition') }}</td>
            <td class="p-2 sm:p-3 text-center text-xs sm:text-sm text-gray-800 hidden lg:table-cell">
              <span class="text-xs sm:text-sm text-gray-500 font-normal">{{ (store.totalNutrition.carbs / store.totalWeight * 100).toFixed(1) }}g</span><br/>
              <span class="text-xs sm:text-sm font-bold">({{ store.totalNutrition.carbs.toFixed(1) }}g {{ $t('components.table.total') }})</span>
            </td>
            <td class="p-2 sm:p-3 text-center text-xs sm:text-sm text-gray-800 hidden lg:table-cell">
              <span class="text-xs sm:text-sm text-gray-500 font-normal">{{ (store.totalNutrition.fat / store.totalWeight * 100).toFixed(1) }}g</span><br/>
              <span class="text-xs sm:text-sm font-bold">({{ store.totalNutrition.fat.toFixed(1) }}g {{ $t('components.table.total') }})</span>
            </td>
            <td class="p-2 sm:p-3 text-center text-xs sm:text-sm text-gray-800 hidden lg:table-cell">
              <span class="text-xs sm:text-sm text-gray-500 font-normal">{{ (store.totalNutrition.fiber / store.totalWeight * 100).toFixed(1) }}g</span><br/>
              <span class="text-xs sm:text-sm font-bold">({{ store.totalNutrition.fiber.toFixed(1) }}g {{ $t('components.table.total') }})</span>
            </td>
            <td class="p-2 sm:p-3 text-center text-xs sm:text-sm text-gray-800 hidden lg:table-cell">
              <span class="text-xs sm:text-sm text-gray-500 font-normal">{{ (store.totalNutrition.protein / store.totalWeight * 100).toFixed(1) }}g</span><br/>
              <span class="text-xs sm:text-sm font-bold">({{ store.totalNutrition.protein.toFixed(1) }}g {{ $t('components.table.total') }})</span>
            </td>
            <td class="p-2 sm:p-3"></td>
            <td class="p-2 sm:p-3"></td>
            <td class="p-2 sm:p-3"></td>
            <td class="p-2 sm:p-3 hidden sm:table-cell"></td>
            <td class="p-2 sm:p-3"></td>
          </tr>
        </tfoot>
      </table>
    </div>

    <!-- Add from Builtins Modal -->
    <Teleport to="body">
      <div
        v-if="showBuiltinsModal"
        class="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50"
        @click.self="showBuiltinsModal = false"
      >
        <div class="bg-white rounded-xl p-6 max-w-xl w-full mx-4 shadow-lg">
          <h3 class="text-xl font-semibold mb-4 text-gray-700">
            {{ $t('components.modal.builtins.title') }}
          </h3>
          <div class="space-y-2 max-h-96 overflow-y-auto overflow-x-hidden pr-2">
            <button
              v-for="builtin in store.availableBuiltins"
              :key="builtin.id"
              @click="addBuiltin(builtin.id)"
              class="w-full text-left px-4 py-3 border border-gray-200 rounded-lg hover:border-blue-300 hover:bg-blue-50 transition-all"
            >
              <div class="font-medium text-sm text-gray-700">{{ getBuiltinName(builtin) }}</div>
              <div class="text-xs text-gray-500 mt-1 flex flex-wrap gap-2">
                <span><strong>{{ $t('components.nutrients.carbs') }}</strong> {{ builtin.carbs }}g</span>
                <span><strong>{{ $t('components.nutrients.fat') }}</strong> {{ builtin.fat }}g</span>
                <span><strong>{{ $t('components.nutrients.fiber') }}</strong> {{ builtin.fiber }}g</span>
                <span><strong>{{ $t('components.nutrients.protein') }}</strong> {{ builtin.protein }}g</span>
              </div>
            </button>
          </div>
          <button
            @click="showBuiltinsModal = false"
            class="mt-4 w-full bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-lg text-sm font-medium transition"
          >
            {{ $t('components.modal.builtins.cancel') }}
          </button>
        </div>
      </div>
    </Teleport>

    <!-- Add Custom Component Modal -->
    <Teleport to="body">
      <div
        v-if="showCustomModal"
        class="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50"
        @click.self="showCustomModal = false"
      >
        <div class="bg-white rounded-xl p-6 max-w-xl w-full mx-4 shadow-lg">
          <h3 class="text-xl font-semibold mb-4 text-gray-700">
            {{ $t('components.modal.custom.title') }}
          </h3>
          <form @submit.prevent="addCustom" class="space-y-4">
          <div>
            <label class="block text-xs font-semibold mb-1 text-gray-600">{{ $t('components.modal.custom.name') }}</label>
            <input
              v-model="customForm.name"
              type="text"
              required
              class="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:border-blue-400 focus:ring-1 focus:ring-blue-200 outline-none transition"
              :placeholder="$t('components.modal.custom.namePlaceholder')"
            />
          </div>
          <div class="grid grid-cols-2 gap-3">
            <div>
              <label class="block text-xs font-semibold mb-1 text-gray-600">{{ $t('components.modal.custom.carbs') }}</label>
              <input
                v-model.number="customForm.carbs"
                type="number"
                step="0.1"
                min="0"
                required
                class="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:border-blue-400 focus:ring-1 focus:ring-blue-200 outline-none transition"
              />
            </div>
            <div>
              <label class="block text-xs font-semibold mb-1 text-gray-600">{{ $t('components.modal.custom.fat') }}</label>
              <input
                v-model.number="customForm.fat"
                type="number"
                step="0.1"
                min="0"
                required
                class="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:border-blue-400 focus:ring-1 focus:ring-blue-200 outline-none transition"
              />
            </div>
            <div>
              <label class="block text-xs font-semibold mb-1 text-gray-600">{{ $t('components.modal.custom.fiber') }}</label>
              <input
                v-model.number="customForm.fiber"
                type="number"
                step="0.1"
                min="0"
                required
                class="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:border-blue-400 focus:ring-1 focus:ring-blue-200 outline-none transition"
              />
            </div>
            <div>
              <label class="block text-xs font-semibold mb-1 text-gray-600">{{ $t('components.modal.custom.protein') }}</label>
              <input
                v-model.number="customForm.protein"
                type="number"
                step="0.1"
                min="0"
                required
                class="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:border-blue-400 focus:ring-1 focus:ring-blue-200 outline-none transition"
              />
            </div>
          </div>
          <div>
            <label class="block text-xs font-semibold mb-1 text-gray-600">{{ $t('components.modal.custom.allocation') }}</label>
            <input
              v-model.number="customForm.allocation"
              type="number"
              step="0.1"
              min="0.1"
              required
              class="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:border-blue-400 focus:ring-1 focus:ring-blue-200 outline-none transition"
              :placeholder="$t('components.modal.custom.allocationPlaceholder')"
            />
          </div>
          <div class="flex gap-2 mt-4">
            <button
              type="button"
              @click="showCustomModal = false"
              class="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-sm text-gray-700 font-medium hover:bg-gray-50 transition-colors"
            >
              {{ $t('components.modal.custom.cancel') }}
            </button>
            <button
              type="submit"
              class="flex-1 px-4 py-2 bg-blue-600 text-white text-sm rounded-lg font-medium hover:bg-blue-700 transition-colors shadow-sm"
            >
              {{ $t('components.modal.custom.add') }}
            </button>
          </div>
        </form>
      </div>
    </div>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { useStewStore } from '@/stores/stewStore'

const { t } = useI18n()
const store = useStewStore()

const showBuiltinsModal = ref(false)
const showCustomModal = ref(false)

const customForm = ref({
  name: '',
  carbs: 0,
  fat: 0,
  fiber: 0,
  protein: 0,
  allocation: 1.0,
})

const getComponentName = (component: any) => {
  if (component.isCustom) {
    return component.name
  }
  return t(`components.builtins.items.${component.id}`)
}

const getBuiltinName = (builtin: any) => {
  return t(`components.builtins.items.${builtin.id}`)
}

const addBuiltin = (id: string) => {
  store.addBuiltinComponent(id)
  showBuiltinsModal.value = false
}

const addCustom = () => {
  store.addCustomComponent(
    customForm.value.name,
    customForm.value.carbs,
    customForm.value.fat,
    customForm.value.fiber,
    customForm.value.protein,
    customForm.value.allocation
  )
  // Reset form
  customForm.value = {
    name: '',
    carbs: 0,
    fat: 0,
    fiber: 0,
    protein: 0,
    allocation: 1.0,
  }
  showCustomModal.value = false
}

const handleWeightInput = (e: Event) => {
  const value = parseFloat((e.target as HTMLInputElement).value) || 0
  if (store.unitSystem === 'US') {
    store.setTotalWeight(value / 0.035274)
  } else {
    store.setTotalWeight(value)
  }
}

const getComponentWeight = (componentId: string) => {
  const item = store.componentWeights.find(w => w.id === componentId)
  if (!item) return '0'
  return store.formatWeight(item.weight)
}

</script>
