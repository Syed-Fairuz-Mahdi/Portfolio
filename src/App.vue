<script setup>
import NavBar from './components/NavBar.vue'
import HeroSection from './components/HeroSection.vue'
import SectionHeader from './components/SectionHeader.vue'
import ProjectCase from './components/ProjectCase.vue'
import { profile, about, projects, tiers, skills, activities, education, research } from './data/portfolio'

const contacts = [
  { label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
  { label: 'GitHub', value: profile.github.replace('https://', ''), href: profile.github },
  { label: 'LinkedIn', value: profile.linkedin.replace('https://', ''), href: profile.linkedin },
].filter((c) => c.value)
const sec = 'mx-auto max-w-6xl px-5 py-24'
const inTier = (key) => skills.filter((s) => s.tier === key)
</script>

<template>
  <a href="#projects" class="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[60] focus:rounded focus:bg-accent focus:px-3 focus:py-2 focus:text-ink">Skip to content</a>
  <NavBar />
  <main>
    <HeroSection />

    <section id="projects" :class="sec">
      <SectionHeader num="01" title="Projects" lead="The work I want to be judged by: one application, two computational studies and one ongoing group effort. Each says what is built and what is only planned." />
      <ProjectCase v-for="(p, i) in projects" :key="p.title" :project="p" :index="i" />
    </section>

    <section id="about" class="border-y border-line bg-panel/50">
      <div :class="sec">
        <SectionHeader num="02" title="About" />
        <div class="grid items-center gap-14 lg:grid-cols-[1.2fr_1fr]">
          <div v-reveal class="space-y-5 text-lg leading-relaxed text-mute">
            <p v-for="p in about" :key="p">{{ p }}</p>
          </div>
          <figure v-reveal class="group mx-auto w-full max-w-sm">
            <svg viewBox="0 0 320 240" role="img" aria-label="Two overlapping circles: nuclear engineering and software, meeting at computation" class="w-full transition-transform duration-500 group-hover:scale-[1.07]">
              <circle cx="120" cy="120" r="84" fill="#4fd1c5" fill-opacity=".1" stroke="#4fd1c5" stroke-opacity=".6" />
              <circle cx="200" cy="120" r="84" fill="#f2b560" fill-opacity=".08" stroke="#f2b560" stroke-opacity=".55" />
              <g font-family="JetBrains Mono Variable, monospace" font-size="10" fill="#ece9e1" text-anchor="middle" letter-spacing="1">
                <text x="85" y="116">NUCLEAR</text><text x="85" y="130">ENGINEERING</text>
                <text x="236" y="123">SOFTWARE</text>
                <text x="160" y="108" fill="#4fd1c5">COMPUTATION</text><text x="160" y="124" fill="#4fd1c5">&amp; SIMULATION</text>
              </g>
            </svg>
            <figcaption class="mt-2 text-center font-mono text-[11px] uppercase tracking-wider text-mute">Where my interests overlap</figcaption>
          </figure>
        </div>
      </div>
    </section>

    <section id="skills" :class="sec">
      <SectionHeader num="03" title="Toolbox" lead="Grouped by how I actually use them, not by a score." />
      <div class="grid gap-6 md:grid-cols-3">
        <div v-for="t in tiers" :key="t.key" v-reveal class="lift rounded-2xl border border-line bg-panel p-6">
          <h3 class="font-display text-xl">{{ t.label }}</h3>
          <p class="mt-1 text-sm text-mute">{{ t.note }}</p>
          <ul class="mt-5 space-y-2.5">
            <li v-for="s in inTier(t.key)" :key="s.name" class="flex items-baseline justify-between gap-3 border-b border-line/70 pb-2 text-sm transition hover:translate-x-1 hover:border-accent hover:text-accent">
              <span>{{ s.name }}</span><span class="font-mono text-[10px] uppercase tracking-wider text-mute">{{ s.group }}</span>
            </li>
          </ul>
        </div>
      </div>
    </section>

    <section id="journey" class="border-y border-line bg-panel/50">
      <div :class="sec">
        <SectionHeader num="04" title="Journey" lead="Where I have studied and what I get involved in outside the classroom." />
        <div class="grid gap-14 md:grid-cols-2">
          <div>
            <h3 class="mb-6 font-mono text-xs uppercase tracking-widest text-accent">Education</h3>
            <ol class="relative space-y-8 border-l border-line pl-7">
              <li v-for="e in education" :key="e.school" v-reveal class="group relative">
                <span class="absolute -left-[33px] top-1.5 h-3 w-3 rounded-full border-2 border-accent bg-ink transition-colors group-hover:bg-accent"></span>
                <p v-if="e.years" class="font-mono text-xs text-accent">{{ e.years }}</p>
                <p class="font-display text-xl leading-snug transition-colors group-hover:text-accent">{{ e.school }}</p>
                <p class="text-mute">{{ e.program }}</p>
              </li>
            </ol>
          </div>
          <div>
            <h3 class="mb-6 font-mono text-xs uppercase tracking-widest text-accent">Clubs and activities</h3>
            <ul class="space-y-4">
              <li v-for="a in activities" :key="a.org" v-reveal class="lift rounded-2xl border border-line bg-panel p-5">
                <p class="font-display text-xl">{{ a.org }}</p><p class="text-mute">{{ a.role }}</p>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <section id="research" :class="sec">
      <SectionHeader num="05" title="Research interests" />
      <ul class="grid gap-x-10 md:grid-cols-2">
        <li v-for="([name, line], i) in research" :key="name" v-reveal class="row group flex gap-5 border-t border-line px-2 py-6">
          <span class="font-mono text-sm text-accent transition-transform group-hover:translate-x-2">{{ String(i + 1).padStart(2, '0') }}</span>
          <div><p class="font-display text-xl transition-colors group-hover:text-accent">{{ name }}</p><p class="mt-1 text-mute">{{ line }}</p></div>
        </li>
      </ul>
    </section>

    <section id="contact" class="border-t border-line bg-panel/50">
      <div :class="sec">
        <SectionHeader num="06" title="Let's talk" lead="I'm open to conversations about research, internships and collaboration." />
        <ul class="flex flex-wrap gap-4">
          <li v-for="c in contacts" :key="c.label">
            <a :href="c.href" :target="c.label === 'Email' ? undefined : '_blank'" rel="noopener noreferrer" class="lift block rounded-2xl border border-line bg-panel px-6 py-4">
              <span class="block font-mono text-xs uppercase tracking-widest text-accent">{{ c.label }}</span><span>{{ c.value }}</span>
            </a>
          </li>
        </ul>
      </div>
    </section>
  </main>
  <footer class="border-t border-line py-8 text-center text-sm text-mute">© {{ new Date().getFullYear() }} {{ profile.name }}</footer>
</template>
