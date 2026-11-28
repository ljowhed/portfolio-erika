<script setup lang="ts">
import { useLanguage } from '@/composables/useLanguage'
import { Code2, Cpu, Wrench } from 'lucide-vue-next'

const { data } = useLanguage()

const getCategoryIcon = (category: string) => {
  const cat = category.toLowerCase()
  if (cat.includes('bahasa') || cat.includes('programming')) return Code2
  if (cat.includes('framework')) return Cpu
  return Wrench
}
</script>

<template>
  <section id="skills" class="py-20 relative bg-slate-900/30">
    <div class="max-w-6xl mx-auto px-6">
      
      <!-- Judul Dinamis -->
      <div class="text-center mb-16" data-aos="fade-up">
        <h2 class="text-3xl sm:text-4xl font-bold text-white mb-3">
          {{ data.sections.skillsTitle }} 
          <span class="bg-gradient-to-r from-sky-400 to-emerald-400 bg-clip-text text-transparent">
            {{ data.sections.skillsHighlight }}
          </span>
        </h2>
        <p class="text-slate-400 text-sm sm:text-base">{{ data.sections.skillsSubtitle }}</p>
      </div>

      <!-- Grid Keahlian -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div 
          v-for="(skillGroup, index) in data.skills" 
          :key="index"
          data-aos="fade-up"
          :data-aos-delay="index * 150"
          class="p-6 rounded-2xl bg-slate-900/70 border border-slate-800 hover:border-slate-700 transition-all hover:shadow-xl hover:shadow-sky-500/5 flex flex-col justify-between"
        >
          <div>
            <div class="flex items-center gap-3 mb-6">
              <div class="p-3 rounded-xl bg-sky-500/10 text-sky-400 border border-sky-500/20">
                <component :is="getCategoryIcon(skillGroup.category)" class="w-6 h-6" />
              </div>
              <h3 class="text-lg font-bold text-white">
                {{ skillGroup.category }}
              </h3>
            </div>

            <div class="flex flex-wrap gap-2.5">
              <span
                v-for="item in skillGroup.items"
                :key="item"
                class="px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-medium bg-slate-800 text-slate-300 border border-slate-700/70 hover:border-sky-400/50 hover:text-sky-300 hover:bg-slate-800/80 transition-all cursor-default"
              >
                {{ item }}
              </span>
            </div>
          </div>
        </div>
      </div>

    </div>
  </section>
</template>