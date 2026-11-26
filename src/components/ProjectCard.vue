<script setup>
defineProps({ project: { type: Object, required: true }, index: { type: Number, default: 0 } })
const link = 'text-sm font-medium text-accent underline-offset-4 hover:underline'
</script>

<template>
  <article class="grid gap-8 rounded-2xl border border-line bg-panel p-6 transition hover:border-accent/50 md:grid-cols-[1.1fr_1fr] md:p-8">
    <div>
      <div class="mb-4 flex items-center gap-3">
        <span class="font-mono text-sm text-accent">{{ String(index + 1).padStart(2, '0') }}</span>
        <span class="rounded-full border border-line px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-mute">{{ project.status }}</span>
      </div>
      <h3 class="text-2xl font-semibold leading-snug">{{ project.title }}</h3>
      <p class="mt-3 leading-relaxed text-mute">{{ project.summary }}</p>
      <ul class="mt-5 flex flex-wrap gap-2" aria-label="Technologies used">
        <li v-for="t in project.tech" :key="t" class="rounded bg-ink px-2.5 py-1 font-mono text-xs text-paper/80">{{ t }}</li>
      </ul>
      <p class="mt-5 text-sm"><span class="font-semibold text-paper">My contribution: </span><span class="text-mute">{{ project.contribution }}</span></p>
      <div v-if="project.github || project.demo" class="mt-5 flex gap-5">
        <a v-if="project.github" :href="project.github" target="_blank" rel="noopener noreferrer" :class="link">GitHub ↗</a>
        <a v-if="project.demo" :href="project.demo" target="_blank" rel="noopener noreferrer" :class="link">Live demo ↗</a>
      </div>
    </div>
    <div class="rounded-xl bg-ink/60 p-5">
      <h4 class="mb-3 font-mono text-xs uppercase tracking-widest text-accent">What it involves</h4>
      <ul class="list-disc space-y-2.5 pl-5 text-sm leading-relaxed text-mute">
        <li v-for="d in project.details" :key="d">{{ d }}</li>
      </ul>
    </div>
  </article>
</template>
