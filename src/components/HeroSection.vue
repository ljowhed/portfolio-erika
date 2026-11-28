<script setup lang="ts">
import { ref, onMounted, computed, watch } from 'vue'
import { Github, Linkedin, Mail, MessageSquare } from 'lucide-vue-next'
import { useLanguage } from '@/composables/useLanguage'

// Ambil data dwibahasa aktif
const { data } = useLanguage()

// Daftar kata ketik diambil dinamis sesuai bahasa aktif (ID / EN)
const roles = computed(() => data.value.personal.roles)

const currentRoleText = ref('')
let roleIndex = 0
let charIndex = 0
let isDeleting = false
let typingTimeout: ReturnType<typeof setTimeout> | null = null

// Fungsi Animasi Teks Mengetik (Typing Effect)
const typeEffect = () => {
  const currentRolesList = roles.value
  const currentRole = currentRolesList[roleIndex] || ''

  if (!currentRole) return

  if (isDeleting) {
    currentRoleText.value = currentRole.substring(0, charIndex - 1)
    charIndex--
  } else {
    currentRoleText.value = currentRole.substring(0, charIndex + 1)
    charIndex++
  }

  let typingSpeed = isDeleting ? 35 : 75

  if (!isDeleting && charIndex === currentRole.length) {
    typingSpeed = 1600 // Jeda setelah selesai mengetik satu kalimat
    isDeleting = true
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false
    roleIndex = (roleIndex + 1) % currentRolesList.length
    typingSpeed = 400
  }

  typingTimeout = setTimeout(typeEffect, typingSpeed)
}

// Reset ketikan jika user mengganti bahasa
watch(roles, () => {
  if (typingTimeout) clearTimeout(typingTimeout)
  roleIndex = 0
  charIndex = 0
  isDeleting = false
  typeEffect()
})

onMounted(() => {
  typeEffect()
})
</script>

<template>
  <section id="about" class="min-h-screen pt-32 pb-20 flex items-center justify-center relative overflow-hidden">
    
    <!-- Lingkaran Cahaya Latar Belakang (Ambient Light) -->
    <div class="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl pointer-events-none"></div>

    <!-- Container Utama: gap dirapatkan & justify-center agar posisi teks dan foto seimbang -->
    <div class="max-w-6xl mx-auto px-6 w-full flex flex-col-reverse md:flex-row items-center justify-center gap-10 lg:gap-14 relative z-10">
      
      <!-- SISI KIRI: Teks & Informasi (Dibuat Lebih Lebar) -->
      <div 
        class="flex-1 text-center md:text-left max-w-2xl lg:max-w-3xl"
        data-aos="fade-right"
        data-aos-duration="1000"
      >
        <!-- Badge Status Open to Work -->
        <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold mb-6">
          <span class="relative flex h-2 w-2">
            <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span class="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span>{{ data.personal.Status }}</span>
        </div>

        <!-- Nama Besar -->
        <h1 class="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight mb-4">
          {{ data.personal.greeting }} <br class="hidden sm:inline" />
          <span class="bg-gradient-to-r from-sky-400 to-emerald-400 bg-clip-text text-transparent">
            {{ data.personal.name }}
          </span>
        </h1>

        <!-- Peran dengan Efek Mengetik Otomatis -->
        <div class="h-10 flex items-center justify-center md:justify-start gap-1 mb-6 text-xl sm:text-2xl font-medium text-slate-300">
          <span class="text-sky-400 font-semibold">{{ currentRoleText }}</span>
          <span class="animate-pulse text-sky-400 font-bold text-2xl">|</span>
        </div>

        <!-- Deskripsi Bio: Dibuat RATA KANAN-KIRI (text-justify), LEBIH LEBAR, & RAPI -->
        <p class="text-slate-300 text-sm sm:text-base leading-relaxed text-justify mb-8">
          {{ data.personal.shortBio }}
        </p>

        <!-- Tombol Aksi Kontak & Ikon Sosial Media -->
        <div class="flex flex-wrap items-center justify-center md:justify-start gap-4">
          <a
            :href="data.personal.socialLinks.whatsapp"
            target="_blank"
            class="flex items-center gap-2 px-6 py-3 rounded-xl bg-sky-500 hover:bg-sky-400 text-white font-medium transition-all shadow-lg shadow-sky-500/25 hover:-translate-y-0.5 active:translate-y-0"
          >
            <MessageSquare class="w-5 h-5" />
            <span>{{ data.personal.contactButton }}</span>
          </a>

          <div class="flex items-center gap-3">
            <a
              :href="data.personal.socialLinks.github"
              target="_blank"
              class="p-3 rounded-xl bg-slate-900/80 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 hover:border-slate-700 transition-all hover:-translate-y-0.5"
              title="Kunjungi GitHub"
            >
              <Github class="w-5 h-5" />
            </a>

            <a
              :href="data.personal.socialLinks.linkedin"
              target="_blank"
              class="p-3 rounded-xl bg-slate-900/80 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 hover:border-slate-700 transition-all hover:-translate-y-0.5"
              title="Kunjungi LinkedIn"
            >
              <Linkedin class="w-5 h-5" />
            </a>

            <a
              :href="'mailto:' + data.personal.email"
              class="p-3 rounded-xl bg-slate-900/80 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 hover:border-slate-700 transition-all hover:-translate-y-0.5"
              title="Kirim Email"
            >
              <Mail class="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>

      <!-- SISI KANAN: Foto Profil (diberi shrink-0 agar ukurannya pas dan tidak tertekan) -->
      <div 
        class="relative flex justify-center shrink-0"
        data-aos="fade-left"
        data-aos-duration="1000"
        data-aos-delay="200"
      >
        <!-- Latar Belakang Glow -->
        <div class="absolute inset-0 bg-gradient-to-tr from-sky-500 to-emerald-500 rounded-full blur-3xl opacity-25 animate-pulse"></div>
        
        <!-- Bingkai Foto Profil -->
        <div class="relative w-64 h-64 sm:w-72 sm:h-72 lg:w-80 lg:h-80 rounded-full p-2 bg-gradient-to-tr from-sky-400 via-sky-500 to-emerald-400 shadow-2xl">
          <img
            :src="data.personal.avatarUrl"
            :alt="data.personal.name"
            class="w-full h-full object-cover rounded-full bg-slate-900 border-4 border-slate-900"
            @error="($event.target as HTMLImageElement).src = 'https://ui-avatars.com/api/?name=Erika+Zahrania&background=0284c7&color=fff&size=256'"
          />
        </div>
      </div>

    </div>
  </section>
</template>