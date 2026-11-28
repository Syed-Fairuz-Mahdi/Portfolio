<script setup>
defineProps({ num: String, title: String, lead: String })
</script>

<template>
  <header v-reveal class="mb-12 grid gap-4 md:grid-cols-[8rem_1fr] md:items-end">
    <p class="font-display text-6xl leading-none text-accent/80 md:text-7xl">{{ num }}</p>
    <div>
      <h2 class="font-display text-3xl font-medium tracking-tight sm:text-4xl">{{ title }}</h2>
      <p v-if="lead" class="mt-3 max-w-2xl text-mute">{{ lead }}</p>
    </div>
  </header>
</template>
