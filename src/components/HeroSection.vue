<script setup>
import { profile } from '../data/portfolio'
const btn = 'inline-flex items-center rounded-md px-5 py-3 text-sm font-semibold transition'
</script>

<template>
  <section id="home" class="relative overflow-hidden">
    <div class="grid-bg absolute inset-0" aria-hidden="true"></div>
    <div class="relative mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 md:grid-cols-[1.3fr_1fr] md:py-32">
      <div class="rise">
        <p class="mb-5 font-mono text-xs uppercase tracking-[0.2em] text-accent">Nuclear Engineering · Software · Computation</p>
        <h1 class="text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
          {{ profile.headline[0] }}<br /><span class="text-accent">{{ profile.headline[1] }}</span>
        </h1>
        <p class="mt-6 max-w-xl text-lg leading-relaxed text-mute">{{ profile.intro }}</p>
        <div class="mt-9 flex flex-wrap gap-3">
          <a href="#projects" :class="[btn, 'bg-accent text-ink hover:bg-teal-300']">Explore My Projects</a>
          <a href="#contact" :class="[btn, 'border border-line hover:border-accent hover:text-accent']">Get In Touch</a>
          <a v-if="profile.cvUrl" :href="profile.cvUrl" download :class="[btn, 'border border-line hover:border-accent hover:text-accent']">Download CV</a>
        </div>
      </div>
      <svg class="mx-auto w-full max-w-sm" viewBox="0 0 320 320" role="img" aria-label="Abstract reactor lattice with orbiting rings">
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
