<script setup>
import { computed, ref } from 'vue'
import { asset } from '../lib/store'
import ProjectVisual from './ProjectVisual.vue'
const props = defineProps({ project: { type: Object, required: true }, index: { type: Number, default: 0 } })
const pick = ref(0)
const images = computed(() => (props.project.images || []).filter((i) => i.src))
const shot = computed(() => images.value[pick.value] || images.value[0])
const link = 'text-sm font-medium text-accent underline-offset-4 hover:underline'
</script>

<template>
  <article v-reveal class="group grid items-center gap-10 border-t border-line py-14 lg:grid-cols-12 lg:gap-14">
    <figure :class="['lg:col-span-7', index % 2 ? 'lg:order-2' : '', !shot && project.visual === 'none' ? 'hidden' : '']">
      <template v-if="shot">
        <a :href="asset(shot.src)" target="_blank" rel="noopener" class="block aspect-[4/3] overflow-hidden rounded-2xl border border-line bg-panel p-2 transition group-hover:border-accent/70">
          <img :src="asset(shot.src)" :alt="shot.caption || project.title" loading="lazy" class="h-full w-full object-contain" />
        </a>
        <figcaption v-if="shot.caption" class="mt-3 font-mono text-xs text-mute">{{ shot.caption }}</figcaption>
        <div v-if="images.length > 1" class="mt-3 flex flex-wrap gap-2">
          <button v-for="(im, i) in images" :key="i" type="button" :aria-label="`Show image ${i + 1}`" :class="['h-14 w-20 overflow-hidden rounded-lg border', im === shot ? 'border-accent' : 'border-line']" @click="pick = i"><img :src="asset(im.src)" alt="" class="h-full w-full object-cover" /></button>
        </div>
      </template>
      <template v-else-if="project.visual !== 'none'">
      <div class="aspect-[4/3] overflow-hidden rounded-2xl border border-line bg-panel p-3 transition duration-300 group-hover:border-accent/70 group-hover:shadow-[0_24px_50px_-22px_rgba(79,209,197,0.5)] sm:p-6"><div class="h-full w-full transition-transform duration-500 group-hover:scale-[1.05]"><ProjectVisual :kind="project.visual" /></div></div>
      <figcaption class="mt-3 font-mono text-[length:calc(11px*var(--bs,1))] uppercase tracking-wider text-mute">Illustration, not a screenshot</figcaption>
      </template>
    </figure>
    <div :class="[!shot && project.visual === 'none' ? 'lg:col-span-12' : 'lg:col-span-5', index % 2 ? 'lg:order-1' : '']">
      <div class="mb-4 flex flex-wrap items-center gap-3">
        <span class="font-display text-3xl text-accent/80">{{ String(index + 1).padStart(2, '0') }}</span>
        <span class="rounded-full border border-line px-3 py-1 font-mono text-[length:calc(11px*var(--bs,1))] uppercase tracking-wider text-mute">{{ project.status }}</span>
      </div>
      <h3 class="font-display text-3xl font-medium leading-tight transition-colors duration-300 group-hover:text-accent">{{ project.title }}</h3>
      <p class="mt-1 font-mono text-xs uppercase tracking-wider text-accent">{{ project.subtitle }}</p>
      <p class="mt-4 leading-relaxed text-mute">{{ project.summary }}</p>

      <h4 class="mb-2 mt-6 font-mono text-[length:calc(11px*var(--bs,1))] uppercase tracking-widest text-paper/80">{{ project.planned.length && !project.done.length ? 'Planned' : 'Work so far' }}</h4>
      <ul class="space-y-2 text-sm leading-relaxed text-mute">
        <li v-for="(d, i) in project.done" :key="i" class="flex gap-3"><span class="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"></span>{{ d }}</li>
      </ul>
      <template v-if="project.planned.length">
        <h4 class="mb-2 mt-5 font-mono text-[length:calc(11px*var(--bs,1))] uppercase tracking-widest text-amber">Planned, not yet built</h4>
        <ul class="space-y-2 text-sm leading-relaxed text-mute">
          <li v-for="d in project.planned" :key="d" class="flex gap-3"><span class="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full border border-amber"></span>{{ d }}</li>
        </ul>
      </template>

      <ul class="mt-6 flex flex-wrap gap-2" aria-label="Technologies used">
        <li v-for="t in project.tech" :key="t" class="rounded-full border border-transparent bg-panel px-3 py-1 font-mono text-xs text-paper/80 transition hover:border-accent hover:bg-accent/10 hover:text-accent">{{ t }}</li>
      </ul>
      <p class="mt-5 text-sm"><span class="font-semibold">My contribution: </span><span class="text-mute">{{ project.contribution }}</span></p>
      <div v-if="project.github || project.demo" class="mt-5 flex gap-5">
        <a v-if="project.github" :href="project.github" target="_blank" rel="noopener noreferrer" :class="link">GitHub ↗</a>
        <a v-if="project.demo" :href="project.demo" target="_blank" rel="noopener noreferrer" :class="link">Live demo ↗</a>
      </div>
    </div>
  </article>
</template>
