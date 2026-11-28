<script setup lang="ts">
import { ref } from 'vue'
import { useLanguage } from '@/composables/useLanguage'
import { Briefcase, Users, Calendar, Building2, X } from 'lucide-vue-next'

const { data } = useLanguage()
const activeTab = ref<'internship' | 'organization'>('internship')

// State untuk popup preview foto jika diklik
const selectedImage = ref<string | null>(null)
const openPreview = (imgUrl: string) => { selectedImage.value = imgUrl }
const closePreview = () => { selectedImage.value = null }
</script>

<template>
  <section id="experience" class="py-20 relative">
    <div class="max-w-5xl mx-auto px-6">
      
      <!-- Judul Dinamis -->
      <div class="text-center mb-10" data-aos="fade-up">
        <h2 class="text-3xl sm:text-4xl font-bold text-white mb-3">
          {{ data.sections.experienceTitle }} 
          <span class="bg-gradient-to-r from-sky-400 to-emerald-400 bg-clip-text text-transparent">
            {{ data.sections.experienceHighlight }}
          </span>
        </h2>
        <p class="text-slate-400 text-sm sm:text-base">{{ data.sections.experienceSubtitle }}</p>
      </div>

      <!-- Tombol Tab Interaktif -->
      <div class="flex justify-center mb-12" data-aos="fade-up" data-aos-delay="100">
        <div class="p-1.5 rounded-2xl bg-slate-900 border border-slate-800 flex items-center gap-2">
          <button
            @click="activeTab = 'internship'"
            :class="[
              'flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer',
              activeTab === 'internship'
                ? 'bg-sky-500 text-white shadow-lg shadow-sky-500/25'
                : 'text-slate-400 hover:text-white'
            ]"
          >
            <Briefcase class="w-4 h-4" />
            <span>{{ data.sections.tabInternship }}</span>
          </button>

          <button
            @click="activeTab = 'organization'"
            :class="[
              'flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer',
              activeTab === 'organization'
                ? 'bg-sky-500 text-white shadow-lg shadow-sky-500/25'
                : 'text-slate-400 hover:text-white'
            ]"
          >
            <Users class="w-4 h-4" />
            <span>{{ data.sections.tabOrganization }}</span>
          </button>
        </div>
      </div>

      <!-- KONTEN TAB MAGANG -->
      <div v-if="activeTab === 'internship'" class="space-y-8">
        <div
          v-for="(item, index) in data.internships"
          :key="item.id"
          data-aos="fade-up"
          :data-aos-delay="index * 150"
          class="p-6 sm:p-8 rounded-3xl bg-slate-900/60 border border-slate-800 hover:border-sky-500/40 transition-all hover:shadow-2xl hover:shadow-sky-500/5"
        >
          <div class="flex flex-col md:flex-row gap-6 lg:gap-8 items-start">
            <!-- Foto Magang -->
            <div 
              v-if="item.image" 
              @click="openPreview(item.image)"
              class="w-full md:w-64 lg:w-72 h-56 sm:h-64 rounded-2xl overflow-hidden bg-slate-800 shrink-0 relative group cursor-pointer border border-slate-700/60 shadow-lg"
              title="Klik untuk melihat foto lebih besar"
            >
              <img
                :src="item.image"
                :alt="item.role"
                class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                @error="($event.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&auto=format&fit=crop&q=60'"
              />
              <div class="absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white text-xs font-medium">
                Lihat Foto
              </div>
            </div>

            <!-- Detail Magang -->
            <div class="flex-1">
              <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
                <h3 class="text-xl sm:text-2xl font-bold text-white">{{ item.role }}</h3>
                <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-slate-800 text-sky-400 border border-slate-700">
                  <Calendar class="w-3.5 h-3.5" />
                  {{ item.period }}
                </span>
              </div>

              <div class="flex items-center gap-2 text-sky-400 font-medium text-sm sm:text-base mb-4">
                <Building2 class="w-4 h-4 shrink-0" />
                <span>{{ item.company }}</span>
                <span class="text-slate-600">•</span>
                <span class="text-slate-400 text-xs">{{ item.type }}</span>
              </div>

              <p class="text-slate-300 text-sm sm:text-base leading-relaxed text-justify mb-5">
                {{ item.description }}
              </p>

              <div v-if="item.skills" class="flex flex-wrap gap-2">
                <span
                  v-for="skill in item.skills"
                  :key="skill"
                  class="px-3 py-1 rounded-lg text-xs font-medium bg-slate-800/80 text-sky-300 border border-slate-700/80"
                >
                  {{ skill }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- KONTEN TAB ORGANISASI (SEKARANG DILENGKAPI FOTO DOKUMENTASI) -->
      <div v-if="activeTab === 'organization'" class="space-y-8">
        <div
          v-for="(item, index) in data.organizations"
          :key="item.id"
          data-aos="fade-up"
          :data-aos-delay="index * 150"
          class="p-6 sm:p-8 rounded-3xl bg-slate-900/60 border border-slate-800 hover:border-emerald-500/40 transition-all hover:shadow-2xl hover:shadow-emerald-500/5"
        >
          <div class="flex flex-col md:flex-row gap-6 lg:gap-8 items-start">
            <!-- Foto Organisasi / Kepanitiaan -->
            <div 
              v-if="item.image" 
              @click="openPreview(item.image)"
              class="w-full md:w-64 lg:w-72 h-56 sm:h-64 rounded-2xl overflow-hidden bg-slate-800 shrink-0 relative group cursor-pointer border border-slate-700/60 shadow-lg"
              title="Klik untuk melihat foto lebih besar"
            >
              <img
                :src="item.image"
                :alt="item.role"
                class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                @error="($event.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1511578314322-379afb476865?w=800&auto=format&fit=crop&q=60'"
              />
              <div class="absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white text-xs font-medium">
                Lihat Foto
              </div>
            </div>

            <!-- Detail Organisasi -->
            <div class="flex-1">
              <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
                <h3 class="text-xl sm:text-2xl font-bold text-white">{{ item.role }}</h3>
                <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-slate-800 text-emerald-400 border border-slate-700">
                  <Calendar class="w-3.5 h-3.5" />
                  {{ item.period }}
                </span>
              </div>

              <div class="flex items-center gap-2 text-emerald-400 font-medium text-sm sm:text-base mb-4">
                <Users class="w-4 h-4 shrink-0" />
                <span>{{ item.organization }}</span>
              </div>

              <p class="text-slate-300 text-sm sm:text-base leading-relaxed text-justify mb-5">
                {{ item.description }}
              </p>

              <!-- Skill / Highlight Badges -->
              <div v-if="item.skills" class="flex flex-wrap gap-2">
                <span
                  v-for="skill in item.skills"
                  :key="skill"
                  class="px-3 py-1 rounded-lg text-xs font-medium bg-slate-800/80 text-emerald-300 border border-slate-700/80"
                >
                  {{ skill }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

    </div>

    <!-- Modal Popup Perbesar Foto Saat Diklik -->
    <div
      v-if="selectedImage"
      @click="closePreview"
      class="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-sm flex items-center justify-center p-4 cursor-pointer"
    >
      <div 
        @click.stop
        class="relative max-w-3xl w-full bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden p-2 shadow-2xl cursor-default"
      >
        <button
          @click="closePreview"
          class="absolute top-4 right-4 p-2 rounded-full bg-slate-800/80 text-white hover:bg-slate-700 transition-colors z-10 cursor-pointer"
        >
          <X class="w-5 h-5" />
        </button>
        <img 
          :src="selectedImage" 
          alt="Foto Dokumentasi" 
          class="w-full h-auto rounded-xl object-contain max-h-[80vh]" 
        />
      </div>
    </div>

  </section>
</template>