<script setup>
defineProps({ eyebrow: String, title: String })
</script>

<template>
  <div class="mb-10">
    <p class="font-mono text-xs uppercase tracking-[0.2em] text-accent">{{ eyebrow }}</p>
    <h2 class="mt-2 text-3xl font-semibold tracking-tight">{{ title }}</h2>
  </div>
</template>
