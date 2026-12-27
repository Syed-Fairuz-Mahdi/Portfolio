<script setup>
import PhotoFrame from './PhotoFrame.vue'
import { computed } from 'vue'
import { content, partStyle, asset } from '../lib/store'
const profile = content.profile
const btn = 'inline-flex items-center rounded-full px-6 py-3 text-sm font-semibold transition duration-200 hover:-translate-y-1 hover:shadow-lg hover:shadow-accent/25'
const words = computed(() => profile.name.split(' '))
</script>

<template>
  <section id="home" data-part :style="partStyle('home')" class="relative overflow-hidden">
    <div class="grain absolute inset-0" aria-hidden="true"></div>
    <div class="relative mx-auto grid max-w-6xl items-center gap-16 px-5 pb-24 pt-14 md:grid-cols-[1.25fr_1fr] md:pt-24">
      <div class="rise order-2 md:order-1">
        <p class="mb-6 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.22em] text-accent"><span class="h-px w-10 bg-accent"></span>{{ profile.eyebrow }}</p>
        <h1 class="font-display text-6xl font-medium leading-[0.95] tracking-tight sm:text-7xl lg:text-8xl">
          {{ words[0] }}<br /><span class="text-accent">{{ words.slice(1).join(' ') }}</span>
        </h1>
        <p class="mt-6 font-mono text-sm uppercase tracking-[0.14em] text-paper/90">{{ profile.title }}</p>
        <p class="mt-4 max-w-lg text-lg leading-relaxed text-mute">{{ profile.tagline }}</p>
        <ul class="mt-7 flex flex-wrap gap-2" aria-label="Core focus areas">
          <li v-for="f in profile.focus" :key="f" class="rounded-full border border-line px-3.5 py-1.5 font-mono text-xs text-paper/90 transition hover:-translate-y-0.5 hover:border-accent hover:bg-accent/10 hover:text-accent">{{ f }}</li>
        </ul>
        <div class="mt-9 flex flex-wrap gap-3">
          <a href="#projects" :class="[btn, 'bg-accent text-ink hover:brightness-110']">{{ profile.primaryButton }}</a>
          <a href="#contact" :class="[btn, 'border border-line hover:border-accent hover:text-accent']">{{ profile.secondaryButton }}</a>
          <a v-if="profile.cvUrl" :href="asset(profile.cvUrl)" download :class="[btn, 'border border-line hover:border-accent hover:text-accent']">Download CV</a>
        </div>
      </div>
      <div class="rise order-1 px-6 md:order-2 md:px-0" style="animation-delay: .15s"><PhotoFrame /></div>
    </div>
    <div class="relative border-y border-line bg-panel/60">
      <div class="mx-auto grid max-w-6xl gap-px px-5 py-6 md:grid-cols-3 md:gap-8">
        <p v-for="(n, i) in profile.now" :key="i" class="flex gap-3 py-2 text-sm leading-relaxed text-mute transition hover:translate-x-1 hover:text-paper">
          <span class="font-mono text-accent">{{ i === 0 ? 'NOW' : '···' }}</span><span>{{ n }}</span>
        </p>
      </div>
    </div>
  </section>
</template>
