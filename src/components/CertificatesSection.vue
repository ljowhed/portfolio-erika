<script setup lang="ts">
import { ref } from 'vue'
import { useLanguage } from '@/composables/useLanguage'
import { Award, ExternalLink, Calendar, X } from 'lucide-vue-next'

// Mengambil data bahasa aktif
const { data } = useLanguage()

// State untuk popup modal preview sertifikat
const selectedImage = ref<string | null>(null)

const openPreview = (imgUrl: string) => {
  selectedImage.value = imgUrl
}

const closePreview = () => {
  selectedImage.value = null
}
</script>

<template>
  <section id="certificates" class="py-20 relative">
    <div class="max-w-6xl mx-auto px-6">
      
      <!-- Judul Dinamis -->
      <div class="text-center mb-16" data-aos="fade-up">
        <h2 class="text-3xl sm:text-4xl font-bold text-white mb-3">
          {{ data.sections.certificatesTitle }} 
          <span class="bg-gradient-to-r from-sky-400 to-emerald-400 bg-clip-text text-transparent">
            {{ data.sections.certificatesHighlight }}
          </span>
        </h2>
        <p class="text-slate-400 text-sm sm:text-base">{{ data.sections.certificatesSubtitle }}</p>
      </div>

      <!-- Grid Sertifikat -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div
          v-for="(cert, index) in data.certificates"
          :key="cert.id"
          data-aos="fade-up"
          :data-aos-delay="index * 150"
          class="group rounded-2xl bg-slate-900/60 border border-slate-800 hover:border-sky-500/40 overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-sky-500/5 flex flex-col justify-between"
        >
          <div>
            <!-- Gambar Sertifikat (Bisa di-klik untuk perbesar) -->
            <div 
              @click="openPreview(cert.image)"
              class="relative h-44 bg-slate-800 cursor-pointer overflow-hidden group/img"
              :title="data.sections.viewFull"
            >
              <img
                :src="cert.image"
                :alt="cert.title"
                class="w-full h-full object-cover group-hover/img:scale-105 transition-transform duration-500"
                @error="($event.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1589330694653-dad6bc01cf0f?w=800&auto=format&fit=crop&q=60'"
              />
              <div class="absolute inset-0 bg-slate-950/40 opacity-0 group-hover/img:opacity-100 transition-opacity flex items-center justify-center text-white text-xs font-medium">
                {{ data.sections.viewFull }}
              </div>
            </div>

            <!-- Detail Sertifikat -->
            <div class="p-6">
              <div class="flex items-center gap-2 text-sky-400 text-xs font-semibold mb-2">
                <Award class="w-4 h-4" />
                <span>{{ cert.issuer }}</span>
              </div>

              <h3 class="text-lg font-bold text-white mb-3 group-hover:text-sky-300 transition-colors">
                {{ cert.title }}
              </h3>

              <div class="flex items-center gap-1.5 text-slate-500 text-xs">
                <Calendar class="w-3.5 h-3.5" />
                <span>{{ data.sections.issuedAt }}: {{ cert.issueDate }}</span>
              </div>
            </div>
          </div>

          <!-- Link Verifikasi Online -->
          <div v-if="cert.credentialUrl" class="px-6 pb-6 pt-2">
            <a
              :href="cert.credentialUrl"
              target="_blank"
              class="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-400 hover:text-sky-300 transition-colors"
            >
              <span>{{ data.sections.verifyCredential }}</span>
              <ExternalLink class="w-3.5 h-3.5" />
            </a>
          </div>

        </div>
      </div>

    </div>

    <!-- Modal Popup Ukuran Penuh (Saat Gambar Sertifikat Diklik) -->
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
          alt="Preview Sertifikat" 
          class="w-full h-auto rounded-xl object-contain max-h-[80vh]" 
        />
      </div>
    </div>
  </section>
</template>