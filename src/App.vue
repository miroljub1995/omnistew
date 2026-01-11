<template>
  <div class="min-h-screen bg-gradient-to-br from-gray-50 via-slate-50 to-gray-100">
    <!-- Header -->
    <header class="bg-white/70 backdrop-blur-sm shadow-sm border-b border-gray-200">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-5">
        <div class="flex flex-col sm:flex-row justify-between items-center gap-4">
          <div class="flex items-center gap-2 sm:gap-3">
            <div class="text-2xl sm:text-4xl">🍲</div>
            <div>
              <h1 class="text-xl sm:text-3xl font-semibold text-gray-700">
                {{ $t('app.title') }}
              </h1>
              <p class="text-xs text-gray-500 font-normal hidden sm:block">
                {{ $t('app.subtitle') }}
              </p>
            </div>
          </div>
          
          <!-- Tabs -->
          <div class="flex gap-2 bg-gray-100 p-1 rounded-lg">
            <button
              @click="activeTab = 'components'"
              :class="[
                'px-3 sm:px-5 py-1.5 sm:py-2 rounded-md font-medium transition-all duration-200 text-xs sm:text-sm',
                activeTab === 'components'
                  ? 'bg-white text-gray-700 shadow-sm'
                  : 'text-gray-500 hover:text-gray-700',
              ]"
            >
              🧪 {{ $t('app.tabs.components') }}
            </button>
            <button
              @click="activeTab = 'shopping'"
              :class="[
                'px-3 sm:px-5 py-1.5 sm:py-2 rounded-md font-medium transition-all duration-200 text-xs sm:text-sm',
                activeTab === 'shopping'
                  ? 'bg-white text-gray-700 shadow-sm'
                  : 'text-gray-500 hover:text-gray-700',
              ]"
            >
              🛍️ {{ $t('app.tabs.shopping') }}
            </button>
          </div>
          
          <!-- Unit System Toggle -->
          <div class="flex items-center gap-1 sm:gap-2 bg-gray-100 p-1 rounded-lg">
            <button
              @click="setUnit('EU')"
              :class="[
                'px-3 sm:px-5 py-1.5 sm:py-2 rounded-md font-medium transition-all duration-200 text-xs sm:text-sm',
                store.unitSystem === 'EU'
                  ? 'bg-white text-gray-700 shadow-sm'
                  : 'text-gray-500 hover:text-gray-700',
              ]"
            >
              {{ $t('app.units.metric') }}
            </button>
            <button
              @click="setUnit('US')"
              :class="[
                'px-3 sm:px-5 py-1.5 sm:py-2 rounded-md font-medium transition-all duration-200 text-xs sm:text-sm',
                store.unitSystem === 'US'
                  ? 'bg-white text-gray-700 shadow-sm'
                  : 'text-gray-500 hover:text-gray-700',
              ]"
            >
              {{ $t('app.units.imperial') }}
            </button>
          </div>
          
          <!-- Language Toggle -->
          <div class="flex items-center gap-1 sm:gap-2 bg-gray-100 p-1 rounded-lg">
            <button
              @click="setLanguage('en')"
              :class="[
                'px-3 sm:px-5 py-1.5 sm:py-2 rounded-md font-medium transition-all duration-200 text-xs sm:text-sm',
                store.locale === 'en'
                  ? 'bg-white text-gray-700 shadow-sm'
                  : 'text-gray-500 hover:text-gray-700',
              ]"
            >
              {{ $t('app.language.en') }}
            </button>
            <button
              @click="setLanguage('sr')"
              :class="[
                'px-3 sm:px-5 py-1.5 sm:py-2 rounded-md font-medium transition-all duration-200 text-xs sm:text-sm',
                store.locale === 'sr'
                  ? 'bg-white text-gray-700 shadow-sm'
                  : 'text-gray-500 hover:text-gray-700',
              ]"
            >
              {{ $t('app.language.sr') }}
            </button>
          </div>
          
          <!-- Dev Clear Storage Button -->
          <button
            v-if="isDev"
            @click="clearStorage"
            class="bg-red-100 hover:bg-red-200 text-red-700 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors border border-red-300"
            :title="$t('app.clearStorageTooltip')"
          >
            🗑️ {{ $t('app.clearStorage') }}
          </button>
        </div>
      </div>
    </header>

    <!-- Main Content -->
    <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <!-- Components Manager -->
      <div v-if="activeTab === 'components'" class="animate-fade-in">
        <ComponentsManager />
      </div>

      <!-- Shopping List -->
      <div v-if="activeTab === 'shopping'" class="animate-fade-in">
        <ShoppingList />
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { useStewStore } from '@/stores/stewStore'
import ComponentsManager from '@/components/ComponentsManager.vue'
import ShoppingList from '@/components/ShoppingList.vue'

const { t, locale } = useI18n()
const store = useStewStore()
const isDev = import.meta.env.DEV
const activeTab = ref<'components' | 'shopping'>('components')

// Sync i18n locale with store on init
locale.value = store.locale

const setUnit = (unit: 'EU' | 'US') => {
  store.setUnitSystem(unit)
}

const setLanguage = (lang: string) => {
  store.setLocale(lang)
  locale.value = lang
}

const clearStorage = () => {
  if (confirm(t('app.clearStorageConfirm'))) {
    localStorage.clear()
    window.location.reload()
  }
}
</script>
