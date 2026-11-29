<script setup>
import { ref } from 'vue'
import { profile } from '../data/portfolio'

// Shows public/photo.jpg inside an arched "reactor window". Falls back to a monogram if the file is missing.
const failed = ref(false)
const check = (e) => { if (!e.target.naturalWidth) failed.value = true }
</script>

<template>
  <figure class="group relative mx-auto w-full max-w-[22rem]">
    <div class="glow absolute -inset-16" aria-hidden="true"></div>
    <svg class="absolute -inset-10 h-[calc(100%+5rem)] w-[calc(100%+5rem)]" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
      <g class="spin-slow" fill="none" stroke="#4fd1c5" stroke-opacity=".28" stroke-width=".25" vector-effect="non-scaling-stroke">
        <circle cx="50" cy="50" r="49" stroke-dasharray="1 2.4" />
      </g>
    </svg>
    <div class="pulse-ring absolute -inset-3 rounded-t-[999px] rounded-b-[2rem] border border-accent/40 transition-colors duration-500 group-hover:border-accent group-hover:shadow-[0_0_40px_-8px_rgba(79,209,197,0.5)]" aria-hidden="true"></div>
    <div class="relative aspect-[4/5] overflow-hidden rounded-t-[999px] rounded-b-[1.5rem] border border-line bg-panel">
      <img v-if="!failed" :src="profile.photo" :alt="`Portrait of ${profile.name}`" width="800" height="1000" class="h-full w-full object-cover object-[50%_28%] transition-transform duration-700 group-hover:scale-[1.06]" @error="failed = true" @load="check" />
      <div v-else class="grain flex h-full w-full items-center justify-center bg-gradient-to-b from-panel to-ink">
        <span class="font-display text-7xl text-accent/90">{{ profile.monogram }}</span>
      </div>
    </div>
    <figcaption class="absolute -bottom-4 left-4 right-4 flex justify-center">
      <span class="rounded-full border border-line bg-ink px-4 py-2 font-mono text-[11px] uppercase tracking-wider text-mute">{{ profile.affiliation }}</span>
    </figcaption>
  </figure>
</template>
