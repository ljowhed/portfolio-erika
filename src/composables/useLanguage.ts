import { ref, computed } from 'vue'
import { portfolioData } from '@/data/portfolioData'

// Ambil bahasa terakhir yang disimpan dari browser, default ke 'id'
const currentLang = ref<'id' | 'en'>(
  (localStorage.getItem('preferred_lang') as 'id' | 'en') || 'id'
)

export function useLanguage() {
  // Fungsi untuk mengganti bahasa
  const setLanguage = (lang: 'id' | 'en') => {
    currentLang.value = lang
    localStorage.setItem('preferred_lang', lang)
  }

  // Data portofolio yang otomatis berganti sesuai bahasa aktif
  const currentData = computed(() => {
    return portfolioData[currentLang.value]
  })

  return {
    currentLang,
    setLanguage,
    data: currentData,
  }
}