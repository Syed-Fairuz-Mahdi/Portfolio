<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import { content, partStyle } from '../lib/store'
import { theme, toggleTheme } from '../lib/theme'
const profile = content.profile

const links = [['Home', 'home'], ...content.sections.filter((s) => !s.hidden).map((s) => [s.label, s.id])]
const open = ref(false)
const active = ref('home')
const progress = ref(0)
let io

const onScroll = () => {
  const h = document.documentElement
  progress.value = Math.min(100, (h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight)) * 100)
}
onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
  if ('IntersectionObserver' in window) {
    io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && (active.value = e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    links.forEach(([, id]) => { const el = document.getElementById(id); if (el) io.observe(el) })
  }
})
onUnmounted(() => { window.removeEventListener('scroll', onScroll); io && io.disconnect() })
</script>

<template>
  <header data-part :style="partStyle('nav')" class="sticky top-0 z-50 border-b border-line bg-ink/80 backdrop-blur">
    <nav class="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5" aria-label="Primary">
      <a href="#home" class="flex items-center gap-3" :aria-label="`${profile.name}, home`">
        <span class="grid h-9 w-9 place-items-center rounded-full border border-accent/50 font-display text-sm font-semibold text-accent transition hover:bg-accent/10">{{ profile.monogram }}</span>
        <span class="hidden font-display text-lg sm:block">{{ profile.name }}</span>
      </a>
      <ul class="hidden items-center gap-1 md:flex">
        <li v-for="[label, id] in links" :key="id">
          <a :href="`#${id}`" :aria-current="active === id ? 'true' : undefined"
             :class="['rounded-full px-3 py-1.5 text-sm transition', active === id ? 'bg-accent/10 text-accent' : 'text-mute hover:text-paper']">{{ label }}</a>
        </li>
      </ul>
      <div class="flex items-center gap-2">
      <button type="button" class="rounded-md border border-line px-2.5 py-1.5 text-sm" :aria-label="`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`" @click="toggleTheme">{{ theme === 'dark' ? '☀' : '☾' }}</button>
      <button class="rounded-md border border-line p-2 md:hidden" :aria-expanded="open" aria-controls="mobile-menu" aria-label="Toggle menu" @click="open = !open">
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round">
          <path v-if="!open" d="M3 6h14M3 10h14M3 14h14" /><path v-else d="M5 5l10 10M15 5L5 15" />
        </svg>
      </button>
      </div>
    </nav>
    <ul v-show="open" id="mobile-menu" class="border-t border-line bg-ink px-5 pb-3 md:hidden">
      <li v-for="[label, id] in links" :key="id"><a :href="`#${id}`" class="block py-2.5 text-mute hover:text-paper" @click="open = false">{{ label }}</a></li>
    </ul>
    <div class="h-px bg-accent/80 transition-[width]" :style="{ width: progress + '%' }" aria-hidden="true"></div>
  </header>
</template>
