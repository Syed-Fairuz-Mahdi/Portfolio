<script setup>
import NavBar from './components/NavBar.vue'
import HeroSection from './components/HeroSection.vue'
import SectionHeader from './components/SectionHeader.vue'
import ProjectCase from './components/ProjectCase.vue'
import { computed, watchEffect } from 'vue'
import { content, partStyle } from './lib/store'

const sec = 'mx-auto max-w-6xl px-5 py-24'
const inTier = (key) => content.skills.filter((s) => s.tier === key)
const shown = computed(() => content.sections.filter((s) => !s.hidden))
const num = (id) => String(shown.value.findIndex((s) => s.id === id) + 1).padStart(2, '0')
const banded = (id) => shown.value.findIndex((s) => s.id === id) % 2 === 1
watchEffect(() => { document.title = content.site.title })
</script>

<template>
  <a href="#projects" class="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[60] focus:rounded focus:bg-accent focus:px-3 focus:py-2 focus:text-ink">Skip to content</a>
  <NavBar :key="shown.map((s) => s.id).join()" />
  <main>
    <HeroSection />

    <template v-for="m in shown" :key="m.id">
    <section v-if="m.id === 'projects'" id="projects" data-part :style="partStyle('projects')" :class="['border-line', banded('projects') && 'border-y bg-panel/50']">
      <div :class="sec">
      <SectionHeader :num="num(m.id)" :title="m.title" :lead="m.lead" />
      <ProjectCase v-for="(p, i) in content.projects" :key="i" :project="p" :index="i" />
    </div>
    </section>
    <section v-else-if="m.id === 'about'" id="about" data-part :style="partStyle('about')" :class="['border-line', banded('about') && 'border-y bg-panel/50']">
      <div :class="sec">
        <SectionHeader :num="num(m.id)" :title="m.title" :lead="m.lead" />
        <div :class="['grid items-center gap-14', content.about.showFigure && 'lg:grid-cols-[1.2fr_1fr]']">
          <div v-reveal class="space-y-5 text-lg leading-relaxed text-mute">
            <p v-for="(p, i) in content.about.paragraphs" :key="i">{{ p }}</p>
          </div>
          <figure v-if="content.about.showFigure" v-reveal class="group mx-auto w-full max-w-sm">
            <svg viewBox="0 0 320 240" role="img" :aria-label="content.about.caption" class="w-full transition-transform duration-500 group-hover:scale-[1.07]">
              <circle cx="120" cy="120" r="84" fill="#4fd1c5" fill-opacity=".1" stroke="#4fd1c5" stroke-opacity=".6" />
              <circle cx="200" cy="120" r="84" fill="#f2b560" fill-opacity=".08" stroke="#f2b560" stroke-opacity=".55" />
              <g class="font-mono" font-size="10" fill="#ece9e1" text-anchor="middle" letter-spacing="1">
                <text x="85" y="116">{{ content.about.left }}</text><text x="85" y="130">{{ content.about.left2 }}</text>
                <text x="236" y="123">{{ content.about.right }}</text>
                <text x="160" y="108" fill="#4fd1c5">{{ content.about.mid }}</text><text x="160" y="124" fill="#4fd1c5">{{ content.about.mid2 }}</text>
              </g>
            </svg>
            <figcaption class="mt-2 text-center font-mono text-[length:calc(11px*var(--bs,1))] uppercase tracking-wider text-mute">{{ content.about.caption }}</figcaption>
          </figure>
        </div>
      </div>
    </section>
    <section v-else-if="m.id === 'skills'" id="skills" data-part :style="partStyle('skills')" :class="['border-line', banded('skills') && 'border-y bg-panel/50']">
      <div :class="sec">
      <SectionHeader :num="num(m.id)" :title="m.title" :lead="m.lead" />
      <div class="grid gap-6 md:grid-cols-3">
        <div v-for="t in content.tiers" :key="t.key" v-reveal class="lift rounded-2xl border border-line bg-panel p-6">
          <h3 class="font-display text-xl">{{ t.label }}</h3>
          <p class="mt-1 text-sm text-mute">{{ t.note }}</p>
          <ul class="mt-5 space-y-2.5">
            <li v-for="s in inTier(t.key)" :key="s.name" class="flex items-baseline justify-between gap-3 border-b border-line/70 pb-2 text-sm transition hover:translate-x-1 hover:border-accent hover:text-accent">
              <span>{{ s.name }}</span><span class="font-mono text-[length:calc(10px*var(--bs,1))] uppercase tracking-wider text-mute">{{ s.group }}</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
    </section>
    <section v-else-if="m.id === 'journey'" id="journey" data-part :style="partStyle('journey')" :class="['border-line', banded('journey') && 'border-y bg-panel/50']">
      <div :class="sec">
        <SectionHeader :num="num(m.id)" :title="m.title" :lead="m.lead" />
        <div class="grid gap-14 md:grid-cols-2">
          <div>
            <h3 class="mb-6 font-mono text-xs uppercase tracking-widest text-accent">{{ content.journey.educationHeading }}</h3>
            <ol class="relative space-y-8 border-l border-line pl-7">
              <li v-for="e in content.education" :key="e.school" v-reveal class="group relative">
                <span class="absolute -left-[33px] top-1.5 h-3 w-3 rounded-full border-2 border-accent bg-ink transition-colors group-hover:bg-accent"></span>
                <p v-if="e.years" class="font-mono text-xs text-accent">{{ e.years }}</p>
                <p class="font-display text-xl leading-snug transition-colors group-hover:text-accent">{{ e.school }}</p>
                <p class="text-mute">{{ e.program }}</p>
              </li>
            </ol>
          </div>
          <div>
            <h3 class="mb-6 font-mono text-xs uppercase tracking-widest text-accent">{{ content.journey.activitiesHeading }}</h3>
            <ul class="space-y-4">
              <li v-for="a in content.activities" :key="a.org" v-reveal class="lift rounded-2xl border border-line bg-panel p-5">
                <p class="font-display text-xl">{{ a.org }}</p><p class="text-mute">{{ a.role }}</p>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
    <section v-else-if="m.id === 'research'" id="research" data-part :style="partStyle('research')" :class="['border-line', banded('research') && 'border-y bg-panel/50']">
      <div :class="sec">
      <SectionHeader :num="num(m.id)" :title="m.title" :lead="m.lead" />
      <ul class="grid gap-x-10 md:grid-cols-2">
        <li v-for="(r, i) in content.research" :key="i" v-reveal class="row group flex gap-5 border-t border-line px-2 py-6">
          <span class="font-mono text-sm text-accent transition-transform group-hover:translate-x-2">{{ String(i + 1).padStart(2, '0') }}</span>
          <div><p class="font-display text-xl transition-colors group-hover:text-accent">{{ r.name }}</p><p class="mt-1 text-mute">{{ r.line }}</p></div>
        </li>
      </ul>
    </div>
    </section>
    <section v-else-if="m.id === 'contact'" id="contact" data-part :style="partStyle('contact')" :class="['border-line', banded('contact') && 'border-y bg-panel/50']">
      <div :class="sec">
        <SectionHeader :num="num(m.id)" :title="m.title" :lead="m.lead" />
        <ul class="flex flex-wrap gap-4">
          <li v-for="(c, i) in content.contacts" :key="i">
            <a :href="c.href" :target="c.href.startsWith('http') ? '_blank' : undefined" rel="noopener noreferrer" class="lift block rounded-2xl border border-line bg-panel px-6 py-4">
              <span class="block font-mono text-xs uppercase tracking-widest text-accent">{{ c.label }}</span><span>{{ c.value }}</span>
            </a>
          </li>
        </ul>
      </div>
    </section>
    </template>
  </main>
  <footer data-part :style="partStyle('footer')" class="border-t border-line py-8 text-center text-sm text-mute">© {{ new Date().getFullYear() }} {{ content.site.footer }}</footer>
</template>
