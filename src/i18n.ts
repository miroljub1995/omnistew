import { createI18n } from 'vue-i18n'
import en from './locales/en.json'
import sr from './locales/sr.json'

export type MessageSchema = typeof en

const i18n = createI18n<[MessageSchema], 'en' | 'sr'>({
  legacy: false,
  locale: 'en',
  fallbackLocale: 'en',
  messages: {
    en,
    sr
  },
  pluralRules: {
    'sr': (choice: number) => {
      if (choice === 1) return 0
      if (choice >= 2 && choice <= 4) return 1
      return 2
    }
  }
})

export default i18n
