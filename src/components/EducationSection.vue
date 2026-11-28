<script setup lang="ts">
import { useLanguage } from '@/composables/useLanguage'
import { GraduationCap, Calendar } from 'lucide-vue-next'

const { data } = useLanguage()
</script>

<template>
  <section id="education" class="py-20 relative">
    <div class="max-w-4xl mx-auto px-6">
      
      <!-- Judul Dinamis -->
      <div class="text-center mb-16" data-aos="fade-up">
        <h2 class="text-3xl sm:text-4xl font-bold text-white mb-3">
          {{ data.sections.educationTitle }} 
          <span class="bg-gradient-to-r from-sky-400 to-emerald-400 bg-clip-text text-transparent">
            {{ data.sections.educationHighlight }}
          </span>
        </h2>
        <p class="text-slate-400 text-sm sm:text-base">{{ data.sections.educationSubtitle }}</p>
      </div>

      <!-- Timeline Pendidikan -->
      <div class="relative border-l-2 border-slate-800 ml-4 sm:ml-8 space-y-12">
        <div 
          v-for="(edu, index) in data.education" 
          :key="edu.id" 
          class="relative pl-8 sm:pl-10 group"
          data-aos="fade-up"
          :data-aos-delay="index * 150"
        >
          <!-- Titik Ikon Timeline -->
          <div class="absolute -left-[17px] top-1 p-2 rounded-full bg-slate-900 border-2 border-sky-400 text-sky-400 group-hover:bg-sky-400 group-hover:text-slate-950 transition-colors shadow-lg">
            <GraduationCap class="w-4 h-4" />
          </div>

          <!-- Card Informasi Pendidikan -->
          <div class="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 hover:border-sky-500/40 transition-all hover:shadow-xl hover:shadow-sky-500/5">
            <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
              <h3 class="text-xl font-bold text-white group-hover:text-sky-300 transition-colors">
                {{ edu.school }}
              </h3>
              <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-slate-800 text-sky-400 border border-slate-700">
                <Calendar class="w-3.5 h-3.5" />
                {{ edu.period }}
              </span>
            </div>

          <div class="flex flex-wrap items-center gap-2 mb-3">
  <p class="text-sky-400/90 text-sm font-semibold">
    {{ edu.degree }} • {{ edu.major }}
  </p>
  
  <!-- Badge IPK Menawan -->
  <span 
    v-if="edu.gpa" 
    class="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 shadow-sm"
  >
    {{ edu.gpa }}
  </span>
</div>

            <p class="text-slate-400 text-sm leading-relaxed">
              {{ edu.description }}
            </p>
          </div>
        </div>
      </div>

    </div>
  </section>
</template>