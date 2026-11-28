import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'

// 1. IMPORT TAILWIND & AOS
import './assets/main.css'
import AOS from 'aos'
import 'aos/dist/aos.css'

const app = createApp(App)

app.use(createPinia())
app.use(router)

app.mount('#app')

// 2. INISIALISASI ANIMASI
AOS.init({
  duration: 800,       // Durasi animasi (milidetik)
  easing: 'ease-out-cubic',
  once: false,         // 'false' agar animasi berjalan lagi saat di-scroll bolak-balik
  offset: 50,          // Jarak memicu animasi dari bawah layar
})