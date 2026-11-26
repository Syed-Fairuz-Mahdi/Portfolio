<script setup>
import NavBar from './components/NavBar.vue'
import HeroSection from './components/HeroSection.vue'
import SectionTitle from './components/SectionTitle.vue'
import ProjectCard from './components/ProjectCard.vue'
import { profile, about, projects, skillGroups, tiers, activities, education, research } from './data/portfolio'

const contacts = [
  { label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
  { label: 'GitHub', value: profile.github.replace('https://', ''), href: profile.github },
  { label: 'LinkedIn', value: profile.linkedin.replace('https://', ''), href: profile.linkedin },
].filter((c) => c.value)
const sec = 'mx-auto max-w-6xl px-5 py-20'
</script>

<template>
  <a href="#about" class="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[60] focus:rounded focus:bg-accent focus:px-3 focus:py-2 focus:text-ink">Skip to content</a>
  <NavBar />
  <main>
    <HeroSection />

    <section id="about" :class="sec">
      <SectionTitle eyebrow="About" title="Where engineering meets software" />
      <div class="grid gap-10 md:grid-cols-[1.4fr_1fr]">
        <div class="space-y-5 text-lg leading-relaxed text-mute"><p v-for="p in about" :key="p">{{ p }}</p></div>
        <div class="grid gap-4 self-start">
          <div class="rounded-xl border border-line bg-panel p-5"><h3 class="font-mono text-xs uppercase tracking-widest text-accent">Nuclear engineering</h3><p class="mt-2 text-mute">Reactor simulation, nuclear materials, radiation mapping and inspection.</p></div>
          <div class="rounded-xl border border-line bg-panel p-5"><h3 class="font-mono text-xs uppercase tracking-widest text-accent">Software</h3><p class="mt-2 text-mute">Frontend development, web applications, Python and image processing.</p></div>
        </div>
      </div>
    </section>

    <section id="projects" class="border-y border-line bg-panel/40">
      <div :class="sec">
        <SectionTitle eyebrow="Projects" title="Featured projects" />
        <div class="grid gap-6 lg:grid-cols-2"><ProjectCard v-for="p in projects" :key="p.title" :project="p" /></div>
      </div>
    </section>

    <section id="skills" :class="sec">
      <SectionTitle eyebrow="Skills" title="Tools and technologies" />
      <ul class="mb-8 flex flex-wrap gap-5 text-sm text-mute" aria-label="Legend">
        <li v-for="t in tiers" :key="t.label" class="flex items-center gap-2"><span :class="['h-2 w-2 rounded-full', t.dot]"></span>{{ t.label }}</li>
      </ul>
      <div class="grid gap-6 md:grid-cols-2">
        <div v-for="g in skillGroups" :key="g.title" class="rounded-xl border border-line bg-panel p-6">
          <h3 class="font-semibold">{{ g.title }}</h3>
          <ul class="mt-4 flex flex-wrap gap-2">
            <li v-for="s in g.skills" :key="s.name" class="flex items-center gap-2 rounded-md bg-ink px-3 py-1.5 text-sm">
              <span :class="['h-2 w-2 rounded-full', tiers[s.tier].dot]"></span>{{ s.name }}<span class="sr-only"> ({{ tiers[s.tier].label }})</span>
            </li>
          </ul>
        </div>
      </div>
    </section>

    <section id="experience" class="border-y border-line bg-panel/40">
      <div :class="sec">
        <SectionTitle eyebrow="Experience" title="Activities and education" />
        <div class="grid gap-12 md:grid-cols-2">
          <div>
            <h3 class="mb-5 font-mono text-xs uppercase tracking-widest text-accent">Activities</h3>
            <ul class="space-y-4"><li v-for="a in activities" :key="a.org" class="rounded-xl border border-line bg-panel p-5"><p class="font-semibold">{{ a.org }}</p><p class="text-mute">{{ a.role }}</p></li></ul>
          </div>
          <div>
            <h3 class="mb-5 font-mono text-xs uppercase tracking-widest text-accent">Education</h3>
            <ul class="space-y-4"><li v-for="e in education" :key="e.school" class="rounded-xl border border-line bg-panel p-5"><p class="font-mono text-xs text-accent">{{ e.years }}</p><p class="mt-1 font-semibold">{{ e.school }}</p><p class="text-mute">{{ e.program }}</p></li></ul>
          </div>
        </div>
      </div>
    </section>

    <section id="research" :class="sec">
      <SectionTitle eyebrow="Research interests" title="What I want to explore" />
      <ul class="flex flex-wrap gap-3"><li v-for="r in research" :key="r" class="rounded-full border border-line px-4 py-2 text-mute">{{ r }}</li></ul>
    </section>

    <section id="contact" class="border-t border-line bg-panel/40">
      <div :class="sec">
        <SectionTitle eyebrow="Contact" title="Let's connect" />
        <p class="mb-8 max-w-xl text-lg text-mute">I'm open to conversations about research, internships and collaboration.</p>
        <ul class="flex flex-wrap gap-4">
          <li v-for="c in contacts" :key="c.label">
            <a :href="c.href" :target="c.label === 'Email' ? undefined : '_blank'" rel="noopener noreferrer" class="block rounded-xl border border-line bg-panel px-6 py-4 transition hover:border-accent">
              <span class="block font-mono text-xs uppercase tracking-widest text-accent">{{ c.label }}</span><span class="text-paper">{{ c.value }}</span>
            </a>
          </li>
        </ul>
      </div>
    </section>
  </main>
  <footer class="border-t border-line py-8 text-center text-sm text-mute">© {{ new Date().getFullYear() }} {{ profile.name }}</footer>
</template>
