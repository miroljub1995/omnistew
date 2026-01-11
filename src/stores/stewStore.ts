import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import builtinComponentsData from '@/data/builtin-components.json'

export type UnitSystem = 'EU' | 'US'

export interface Component {
  id: string
  name: string
  carbs: number // per 100g
  fat: number // per 100g
  fiber: number // per 100g
  protein: number // per 100g
  fraction: number
  isMissing: boolean
  isCustom: boolean
  isIncluded: boolean
}

interface BuiltinComponent {
  id: string
  name: string
  carbs: number
  fat: number
  fiber: number
  protein: number
  recommendedFraction: number
}

const GRAMS_TO_OZ = 0.035274

export const useStewStore = defineStore('stew', () => {
  // State
  const components = ref<Component[]>([])
  const unitSystem = ref<UnitSystem>('EU')
  const totalWeight = ref<number>(100) // default 100g
  const locale = ref<string>('en')

  // Load from localStorage on init
  const loadFromStorage = () => {
    const stored = localStorage.getItem('omnistew-data')
    if (stored) {
      const data = JSON.parse(stored)
      components.value = data.components || []
      unitSystem.value = data.unitSystem || 'EU'
      totalWeight.value = data.totalWeight || 100
      locale.value = data.locale || 'en'
    }
  }

  // Save to localStorage
  const saveToStorage = () => {
    localStorage.setItem(
      'omnistew-data',
      JSON.stringify({
        components: components.value,
        unitSystem: unitSystem.value,
        totalWeight: totalWeight.value,
        locale: locale.value,
      })
    )
  }

  // Computed: available builtin components (not already added)
  const availableBuiltins = computed(() => {
    const addedIds = new Set(
      components.value.filter(c => !c.isCustom).map(c => c.id)
    )
    return (builtinComponentsData as BuiltinComponent[]).filter(
      dc => !addedIds.has(dc.id)
    )
  })

  // Computed: total fraction sum
  const totalFractionSum = computed(() => {
    return components.value
      .filter(c => c.isIncluded)
      .reduce((sum, c) => sum + c.fraction, 0)
  })

  // Computed: component weights
  const componentWeights = computed(() => {
    if (totalFractionSum.value === 0) return []
    return components.value
      .filter(c => c.isIncluded)
      .map(c => ({
        ...c,
        weight: (c.fraction / totalFractionSum.value) * totalWeight.value,
      }))
  })

  // Computed: total nutrition for the mix
  const totalNutrition = computed(() => {
    const weights = componentWeights.value
    const total = {
      carbs: 0,
      fat: 0,
      fiber: 0,
      protein: 0,
    }

    weights.forEach(c => {
      const factor = c.weight / 100 // convert per 100g to actual weight
      total.carbs += c.carbs * factor
      total.fat += c.fat * factor
      total.fiber += c.fiber * factor
      total.protein += c.protein * factor
    })

    return total
  })

  // Computed: missing components for shopping list
  const missingComponents = computed(() => {
    return components.value.filter(c => c.isMissing)
  })

  // Actions
  const addBuiltinComponent = (builtinId: string) => {
    const builtinComp = (
      builtinComponentsData as BuiltinComponent[]
    ).find(dc => dc.id === builtinId)
    if (!builtinComp) return

    const newComponent: Component = {
      id: builtinComp.id,
      name: builtinComp.name,
      carbs: builtinComp.carbs,
      fat: builtinComp.fat,
      fiber: builtinComp.fiber,
      protein: builtinComp.protein,
      fraction: builtinComp.recommendedFraction,
      isMissing: false,
      isCustom: false,
      isIncluded: true,
    }

    components.value.push(newComponent)
    saveToStorage()
  }

  const addCustomComponent = (
    name: string,
    carbs: number,
    fat: number,
    fiber: number,
    protein: number,
    fraction: number = 1.0
  ) => {
    const newComponent: Component = {
      id: `custom-${Date.now()}`,
      name,
      carbs,
      fat,
      fiber,
      protein,
      fraction,
      isMissing: false,
      isCustom: true,
      isIncluded: true,
    }

    components.value.push(newComponent)
    saveToStorage()
  }

  const removeComponent = (id: string) => {
    components.value = components.value.filter(c => c.id !== id)
    saveToStorage()
  }

  const updateComponentFraction = (id: string, fraction: number) => {
    const component = components.value.find(c => c.id === id)
    if (component) {
      component.fraction = fraction
      saveToStorage()
    }
  }

  const toggleComponentMissing = (id: string) => {
    const component = components.value.find(c => c.id === id)
    if (component) {
      component.isMissing = !component.isMissing
      saveToStorage()
    }
  }

  const toggleComponentIncluded = (id: string) => {
    const component = components.value.find(c => c.id === id)
    if (component) {
      component.isIncluded = !component.isIncluded
      saveToStorage()
    }
  }

  const markComponentBought = (id: string) => {
    const component = components.value.find(c => c.id === id)
    if (component) {
      component.isMissing = false
      saveToStorage()
    }
  }

  const syncFromBuiltin = (id: string) => {
    const component = components.value.find(c => c.id === id)
    if (!component || component.isCustom) return

    const builtin = (builtinComponentsData as BuiltinComponent[]).find(b => b.id === id)
    if (!builtin) return

    component.carbs = builtin.carbs
    component.fat = builtin.fat
    component.fiber = builtin.fiber
    component.protein = builtin.protein
    component.fraction = builtin.recommendedFraction
    saveToStorage()
  }

  const isComponentDifferentFromBuiltin = (component: Component): boolean => {
    if (component.isCustom) return false
    const builtin = (builtinComponentsData as BuiltinComponent[]).find(b => b.id === component.id)
    if (!builtin) return false

    return (
      component.carbs !== builtin.carbs ||
      component.fat !== builtin.fat ||
      component.fiber !== builtin.fiber ||
      component.protein !== builtin.protein ||
      component.fraction !== builtin.recommendedFraction
    )
  }

  const setUnitSystem = (system: UnitSystem) => {
    unitSystem.value = system
    saveToStorage()
  }

  const setTotalWeight = (weight: number) => {
    totalWeight.value = weight
    saveToStorage()
  }

  const setLocale = (newLocale: string) => {
    locale.value = newLocale
    saveToStorage()
  }

  // Unit conversion utilities
  const convertWeight = (grams: number): number => {
    return unitSystem.value === 'US' ? grams * GRAMS_TO_OZ : grams
  }

  const getWeightUnit = (): string => {
    return unitSystem.value === 'US' ? 'oz' : 'g'
  }

  const formatWeight = (grams: number): string => {
    const converted = convertWeight(grams)
    return `${converted.toFixed(1)} ${getWeightUnit()}`
  }

  // Initialize
  loadFromStorage()

  return {
    // State
    components,
    unitSystem,
    totalWeight,
    locale,
    // Computed
    availableBuiltins,
    totalFractionSum,
    componentWeights,
    totalNutrition,
    missingComponents,
    // Actions
    addBuiltinComponent,
    addCustomComponent,
    removeComponent,
    updateComponentFraction,
    toggleComponentMissing,
    toggleComponentIncluded,
    markComponentBought,
    syncFromBuiltin,
    setUnitSystem,
    setTotalWeight,
    setLocale,
    // Utilities
    convertWeight,
    getWeightUnit,
    formatWeight,
    isComponentDifferentFromBuiltin,
  }
})
