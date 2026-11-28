<script setup lang="ts">
import { useLanguage } from '@/composables/useLanguage'
import { Github, Linkedin, Mail, MessageSquare } from 'lucide-vue-next'

const { data } = useLanguage()
const currentYear = new Date().getFullYear()
</script>

<template>
  <footer class="border-t border-slate-800/80 bg-slate-950 py-12">
    <div class="max-w-6xl mx-auto px-6">
      
      <div class="flex flex-col md:flex-row items-center justify-between gap-6 mb-8">
        <!-- Brand & Slogan Singkat Dinamis -->
        <div class="text-center md:text-left">
          <a href="#" class="text-2xl font-bold bg-gradient-to-r from-sky-400 to-emerald-400 bg-clip-text text-transparent">
            {{ data.personal.name }}
          </a>
          <p class="text-slate-400 text-sm mt-1">
            {{ data.sections.footerTagline }}
          </p>
        </div>

        <!-- Tautan Sosial Media Cepat -->
        <div class="flex items-center gap-3">
          <a
            :href="data.personal.socialLinks.github"
            target="_blank"
            class="p-2.5 rounded-xl bg-slate-900 text-slate-400 hover:text-white hover:bg-slate-800 border border-slate-800 transition-colors"
            title="GitHub"
          >
            <Github class="w-4 h-4" />
          </a>

          <a
            :href="data.personal.socialLinks.linkedin"
            target="_blank"
            class="p-2.5 rounded-xl bg-slate-900 text-slate-400 hover:text-white hover:bg-slate-800 border border-slate-800 transition-colors"
            title="LinkedIn"
          >
            <Linkedin class="w-4 h-4" />
          </a>

          <a
            :href="'mailto:' + data.personal.email"
            class="p-2.5 rounded-xl bg-slate-900 text-slate-400 hover:text-white hover:bg-slate-800 border border-slate-800 transition-colors"
            title="Email"
          >
            <Mail class="w-4 h-4" />
          </a>

          <a
            :href="data.personal.socialLinks.whatsapp"
            target="_blank"
            class="p-2.5 rounded-xl bg-slate-900 text-slate-400 hover:text-white hover:bg-slate-800 border border-slate-800 transition-colors"
            title="WhatsApp"
          >
            <MessageSquare class="w-4 h-4" />
          </a>
        </div>
      </div>

      <!-- Garis Pemisah & Hak Cipta Dinamis -->
      <div class="pt-6 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
        <p>© {{ currentYear }} {{ data.personal.name }}. {{ data.sections.rightsReserved }}</p>
        <p>{{ data.sections.builtWith }} <span class="text-sky-400 font-medium">Vue 3</span> & <span class="text-emerald-400 font-medium">Tailwind CSS</span></p>
      </div>

    </div>
  </footer>
</template>