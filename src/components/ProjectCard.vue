<script setup>
defineProps({ project: { type: Object, required: true } })
const link = 'text-sm font-medium text-accent underline-offset-4 hover:underline'
</script>

<template>
  <article class="flex flex-col rounded-xl border border-line bg-panel p-6 transition hover:border-accent/50">
    <span class="mb-4 w-fit rounded-full border border-line px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-mute">{{ project.status }}</span>
    <h3 class="text-xl font-semibold leading-snug">{{ project.title }}</h3>
    <p class="mt-3 leading-relaxed text-mute">{{ project.summary }}</p>
    <ul class="mt-5 flex flex-wrap gap-2" aria-label="Technologies used">
      <li v-for="t in project.tech" :key="t" class="rounded bg-ink px-2.5 py-1 font-mono text-xs text-paper/80">{{ t }}</li>
    </ul>
    <p class="mt-5 text-sm"><span class="font-semibold text-paper">My contribution: </span><span class="text-mute">{{ project.contribution }}</span></p>
    <details class="group mt-4 border-t border-line pt-4">
      <summary class="cursor-pointer text-sm font-medium text-paper marker:text-accent">Project details</summary>
      <ul class="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-mute">
        <li v-for="d in project.details" :key="d">{{ d }}</li>
      </ul>
    </details>
    <div v-if="project.github || project.demo" class="mt-5 flex gap-5">
      <a v-if="project.github" :href="project.github" target="_blank" rel="noopener noreferrer" :class="link">GitHub ↗</a>
      <a v-if="project.demo" :href="project.demo" target="_blank" rel="noopener noreferrer" :class="link">Live demo ↗</a>
    </div>
  </article>
</template>
