<script setup lang="ts">
import { ref } from 'vue'
import { FileDown } from 'lucide-vue-next'
import { useLanguage } from '@/composables/useLanguage'

const { currentLang, setLanguage, data } = useLanguage()
const isMenuOpen = ref(false)
</script>

<template>
  <header class="fixed top-0 left-0 right-0 z-50 bg-slate-900/85 backdrop-blur-md border-b border-slate-800">
    <div class="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
      
      <!-- 1. KIRI: LOGO -->
      <a href="#" class="text-xl font-bold bg-gradient-to-r from-sky-400 to-emerald-400 bg-clip-text text-transparent tracking-tight">
        {{ data.personal.name.split(' ')[0] }}<span class="text-slate-100">.dev</span>
      </a>

      <!-- 2. TENGAH: MENU NAVIGASI DESKTOP -->
      <nav class="hidden md:flex items-center gap-6 lg:gap-8 text-sm font-medium text-slate-300">
        <a href="#about" class="hover:text-sky-400 transition-colors">{{ data.nav.about }}</a>
        <a href="#education" class="hover:text-sky-400 transition-colors">{{ data.nav.education }}</a>
        <a href="#skills" class="hover:text-sky-400 transition-colors">{{ data.nav.skills }}</a>
        <a href="#experience" class="hover:text-sky-400 transition-colors">{{ data.nav.experience }}</a>
        <a href="#projects" class="hover:text-sky-400 transition-colors">{{ data.nav.projects }}</a>
        <a href="#certificates" class="hover:text-sky-400 transition-colors">{{ data.nav.certificates }}</a>
      </nav>

      <!-- 3. KANAN: PENGALIH BAHASA & DOWNLOAD CV -->
      <div class="hidden md:flex items-center gap-4">
        <!-- Switcher Bahasa (ID / EN) -->
        <div class="flex items-center bg-slate-800/90 p-1 rounded-full border border-slate-700 text-xs font-semibold">
          <button
            @click="setLanguage('id')"
            :class="[
              'px-2.5 py-1 rounded-full transition-all cursor-pointer',
              currentLang === 'id' ? 'bg-sky-500 text-white shadow-sm' : 'text-slate-400 hover:text-white'
            ]"
          >
            ID
          </button>
          <button
            @click="setLanguage('en')"
            :class="[
              'px-2.5 py-1 rounded-full transition-all cursor-pointer',
              currentLang === 'en' ? 'bg-sky-500 text-white shadow-sm' : 'text-slate-400 hover:text-white'
            ]"
          >
            EN
          </button>
        </div>

        <!-- Tombol Download CV (1 Baris Utuh / whitespace-nowrap) -->
        <a
          :href="data.personal.cvLink"
          download
          class="flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-full bg-sky-500/10 text-sky-400 border border-sky-500/30 hover:bg-sky-500 hover:text-white transition-all shadow-sm whitespace-nowrap"
        >
          <FileDown class="w-4 h-4" />
          <span>{{ data.nav.downloadCv }}</span>
        </a>
      </div>

      <!-- TAMPILAN MOBILE (HP) -->
      <div class="flex items-center gap-3 md:hidden">
        <!-- Switcher Bahasa di Mobile -->
        <div class="flex items-center bg-slate-800 p-1 rounded-full border border-slate-700 text-xs font-semibold">
          <button
            @click="setLanguage('id')"
            :class="[
              'px-2 py-0.5 rounded-full transition-all',
              currentLang === 'id' ? 'bg-sky-500 text-white' : 'text-slate-400'
            ]"
          >
            ID
          </button>
          <button
            @click="setLanguage('en')"
            :class="[
              'px-2 py-0.5 rounded-full transition-all',
              currentLang === 'en' ? 'bg-sky-500 text-white' : 'text-slate-400'
            ]"
          >
            EN
          </button>
        </div>

        <!-- Tombol Hamburger Mobile -->
        <button 
          @click="isMenuOpen = !isMenuOpen" 
          class="text-slate-300 hover:text-white focus:outline-none p-1 cursor-pointer"
        >
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path v-if="!isMenuOpen" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
            <path v-else stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

    </div>

    <!-- Tampilan Dropdown Menu di Layar HP (Mobile) -->
    <div v-if="isMenuOpen" class="md:hidden px-6 py-4 bg-slate-900 border-b border-slate-800 flex flex-col gap-4 text-slate-300 text-sm">
      <a @click="isMenuOpen = false" href="#about" class="hover:text-sky-400 transition-colors">{{ data.nav.about }}</a>
      <a @click="isMenuOpen = false" href="#education" class="hover:text-sky-400 transition-colors">{{ data.nav.education }}</a>
      <a @click="isMenuOpen = false" href="#skills" class="hover:text-sky-400 transition-colors">{{ data.nav.skills }}</a>
      <a @click="isMenuOpen = false" href="#experience" class="hover:text-sky-400 transition-colors">{{ data.nav.experience }}</a>
      <a @click="isMenuOpen = false" href="#projects" class="hover:text-sky-400 transition-colors">{{ data.nav.projects }}</a>
      <a @click="isMenuOpen = false" href="#certificates" class="hover:text-sky-400 transition-colors">{{ data.nav.certificates }}</a>
      <a
        :href="data.personal.cvLink"
        download
        class="flex items-center justify-center gap-2 py-2.5 text-sm rounded-xl bg-sky-500 text-white font-medium"
      >
        <FileDown class="w-4 h-4" />
        <span>{{ data.nav.downloadCv }}</span>
      </a>
    </div>
  </header>
</template>