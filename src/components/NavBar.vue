<script setup>
import { ref } from 'vue'
import { profile } from '../data/portfolio'

const open = ref(false)
const links = [
  ['Home', '#home'], ['Projects', '#projects'], ['About', '#about'],
  ['Skills', '#skills'], ['Experience', '#experience'], ['Contact', '#contact'],
]
</script>

<template>
  <header class="sticky top-0 z-50 border-b border-line bg-ink/85 backdrop-blur">
    <nav class="mx-auto flex max-w-6xl items-center justify-between px-5 py-3" aria-label="Primary">
      <a href="#home" class="font-mono text-lg font-bold tracking-tight text-accent" :aria-label="`${profile.name}, home`">{{ profile.monogram }}<span class="text-mute">/</span></a>
      <ul class="hidden gap-7 text-sm text-mute md:flex">
        <li v-for="[label, href] in links" :key="href"><a :href="href" class="transition hover:text-paper">{{ label }}</a></li>
      </ul>
      <button class="rounded-md border border-line p-2 text-paper md:hidden" :aria-expanded="open" aria-controls="mobile-menu" aria-label="Toggle menu" @click="open = !open">
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round">
          <path v-if="!open" d="M3 6h14M3 10h14M3 14h14" /><path v-else d="M5 5l10 10M15 5L5 15" />
        </svg>
      </button>
    </nav>
    <ul v-show="open" id="mobile-menu" class="border-t border-line bg-ink px-5 pb-3 md:hidden">
      <li v-for="[label, href] in links" :key="href"><a :href="href" class="block py-2.5 text-mute hover:text-paper" @click="open = false">{{ label }}</a></li>
    </ul>
  </header>
</template>
