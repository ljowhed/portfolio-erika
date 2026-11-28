<script setup lang="ts">
import { useLanguage } from '@/composables/useLanguage'
import { ExternalLink, Github, Sparkles } from 'lucide-vue-next'

const { currentLang, data } = useLanguage()
</script>

<template>
  <section id="projects" class="py-20 relative bg-slate-900/40">
    <div class="max-w-5xl mx-auto px-6">
      
      <!-- Judul Dinamis -->
      <div class="text-center mb-16" data-aos="fade-up">
        <h2 class="text-3xl sm:text-4xl font-bold text-white mb-3">
          {{ data.sections.projectsTitle }} 
          <span class="bg-gradient-to-r from-sky-400 to-emerald-400 bg-clip-text text-transparent">
            {{ data.sections.projectsHighlight }}
          </span>
        </h2>
        <p class="text-slate-400 text-sm sm:text-base">{{ data.sections.projectsSubtitle }}</p>
      </div>

      <!-- List Kartu Proyek Horizontal -->
      <div class="space-y-8">
        <div
          v-for="(project, index) in data.projects"
          :key="project.id"
          data-aos="fade-up"
          :data-aos-delay="index * 150"
          class="group rounded-3xl bg-slate-900/70 border border-slate-800 hover:border-sky-500/40 p-6 sm:p-7 transition-all duration-300 hover:shadow-2xl hover:shadow-sky-500/5 flex flex-col md:flex-row gap-6 lg:gap-8 items-start"
        >
          
          <!-- SISI KIRI: GAMBAR DENGAN TOMBOL SELENGKAPNYA STANDBY -->
          <div class="w-full md:w-72 lg:w-80 h-52 sm:h-56 rounded-2xl overflow-hidden bg-slate-900 shrink-0 relative group/img border border-slate-700/60 shadow-lg">
            
            <!-- Gambar Proyek: Awalnya redup (brightness-60), saat hover menjadi terang jelas (brightness-100) & zoom (scale-105) -->
            <img
              :src="project.image"
              :alt="project.title"
              class="w-full h-full object-cover transition-all duration-500 brightness-60 group-hover/img:brightness-100 group-hover/img:scale-105"
              @error="($event.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&auto=format&fit=crop&q=60'"
            />
            
            <!-- Badge Featured (jika ada) -->
            <div v-if="project.featured" class="absolute top-3 left-3 z-10 flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900/80 border border-slate-700 text-sky-400 text-xs font-semibold backdrop-blur-md shadow-md">
              <Sparkles class="w-3.5 h-3.5 text-sky-400" />
              <span>Featured</span>
            </div>

            <!-- Tombol "Selengkapnya": SELALU MUNCUL DARI AWAL, saat hover membal & berpendar -->
            <a
              v-if="project.liveDemoUrl"
              :href="project.liveDemoUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="absolute inset-0 z-20 flex items-center justify-center p-4 cursor-pointer"
            >
              <span class="px-5 py-2.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-white text-sm font-semibold shadow-xl shadow-sky-500/30 group-hover/img:scale-105 group-hover/img:shadow-sky-500/60 transition-all duration-300 flex items-center gap-2">
                <span>{{ currentLang === 'id' ? 'Selengkapnya' : 'Visit Site' }}</span>
                <ExternalLink class="w-4 h-4" />
              </span>
            </a>
          </div>

          <!-- SISI KANAN: DETAIL PROYEK -->
          <div class="flex-1 flex flex-col justify-between h-full w-full">
            <div>
              <!-- Judul Proyek (Bisa Diklik & Bergaris Bawah) -->
              <div class="flex items-center justify-between gap-4 mb-3">
                <a
                  v-if="project.liveDemoUrl"
                  :href="project.liveDemoUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="text-xl sm:text-2xl font-bold text-white hover:text-sky-400 underline underline-offset-4 decoration-slate-600 hover:decoration-sky-400 transition-colors inline-flex items-center gap-2 group/title"
                >
                  <span>{{ project.title }}</span>
                  <ExternalLink class="w-4 h-4 opacity-0 group-hover/title:opacity-100 transition-opacity text-sky-400 shrink-0" />
                </a>

                <h3 v-else class="text-xl sm:text-2xl font-bold text-white">
                  {{ project.title }}
                </h3>

                <!-- Tombol GitHub jika ada repositori kodenya -->
                <a
                  v-if="project.githubUrl"
                  :href="project.githubUrl"
                  target="_blank"
                  class="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white border border-slate-700 transition-colors shrink-0"
                  :title="data.sections.sourceCode"
                >
                  <Github class="w-4 h-4" />
                </a>
              </div>

              <!-- Deskripsi Proyek Rata & Rapi -->
              <p class="text-slate-300 text-sm sm:text-base leading-relaxed text-justify mb-6">
                {{ project.description }}
              </p>
            </div>

            <!-- Tech Stack Badges -->
            <div class="flex flex-wrap gap-2 pt-2 border-t border-slate-800/60">
              <span
                v-for="tech in project.techStack"
                :key="tech"
                class="px-3 py-1 rounded-lg text-xs font-medium bg-slate-800/90 text-sky-300 border border-slate-700/80"
              >
                {{ tech }}
              </span>
            </div>
          </div>

        </div>
      </div>

    </div>
  </section>
</template>