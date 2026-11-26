<script setup>
import { profile } from '../data/portfolio'
const btn = 'inline-flex items-center rounded-md px-5 py-3 text-sm font-semibold transition'
</script>

<template>
  <section id="home" class="relative overflow-hidden">
    <div class="grid-bg absolute inset-0" aria-hidden="true"></div>
    <div class="relative mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 md:grid-cols-[1.4fr_1fr] md:py-28">
      <div class="rise">
        <p class="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-mute">{{ profile.affiliation }}</p>
        <h1 class="text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">{{ profile.name }}</h1>
        <p class="mt-4 text-xl font-medium text-accent sm:text-2xl">{{ profile.title }}</p>
        <p class="mt-5 max-w-xl text-lg leading-relaxed text-mute">{{ profile.tagline }}</p>
        <ul class="mt-6 flex flex-wrap gap-2" aria-label="Core focus areas">
          <li v-for="f in profile.focus" :key="f" class="rounded-full border border-line bg-panel px-3.5 py-1.5 font-mono text-xs text-paper/90">{{ f }}</li>
        </ul>
        <div class="mt-9 flex flex-wrap gap-3">
          <a href="#projects" :class="[btn, 'bg-accent text-ink hover:bg-teal-300']">Explore My Projects</a>
          <a href="#contact" :class="[btn, 'border border-line hover:border-accent hover:text-accent']">Get In Touch</a>
          <a v-if="profile.cvUrl" :href="profile.cvUrl" download :class="[btn, 'border border-line hover:border-accent hover:text-accent']">Download CV</a>
        </div>
      </div>
      <svg class="mx-auto w-full max-w-xs md:max-w-sm" viewBox="0 0 320 320" role="img" aria-label="Abstract reactor lattice with orbiting rings">
        <g class="orbit" fill="none" stroke="#2dd4bf" stroke-opacity=".35">
          <circle cx="160" cy="160" r="150" stroke-dasharray="2 8" />
          <circle cx="160" cy="160" r="108" />
          <circle cx="160" cy="160" r="66" stroke-opacity=".6" />
          <circle cx="160" cy="10" r="5" fill="#2dd4bf" stroke="none" />
          <circle cx="268" cy="160" r="4" fill="#97a3b8" stroke="none" />
          <circle cx="94" cy="160" r="4" fill="#2dd4bf" stroke="none" />
        </g>
        <g fill="#97a3b8" fill-opacity=".45">
          <template v-for="r in 5" :key="r"><circle v-for="c in 5" :key="c" :cx="100 + (c - 1) * 30" :cy="100 + (r - 1) * 30" r="2.5" /></template>
        </g>
        <circle cx="160" cy="160" r="9" fill="#2dd4bf" />
      </svg>
    </div>
  </section>
</template>
