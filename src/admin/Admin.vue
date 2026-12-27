<script setup>
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
import Fields from './Fields.vue'
import Site from '../Site.vue'
import { content, pending, fonts, parts, partStyle } from '../lib/store'
import '../lib/theme'
import { load, publish } from './github'

const token = ref('')
const remember = ref(false)
const ready = ref(false)
const busy = ref(false)
const message = ref('')
const preview = ref(false)
const tab = ref('Home')
let sha = ''
const saved = ref('')
const dirty = computed(() => ready.value && JSON.stringify(content) !== saved.value)
const store = (s, v) => { try { v ? window[s].setItem('gh', v) : window[s].removeItem('gh') } catch (e) { /* storage blocked */ } }

async function signIn() {
  busy.value = true; message.value = ''
  try {
    const r = await load(token.value.trim())
    Object.assign(content, r.data); sha = r.sha; saved.value = JSON.stringify(content); ready.value = true
    store(remember.value ? 'localStorage' : 'sessionStorage', token.value.trim())
  } catch (e) { message.value = e.message }
  busy.value = false
}
function signOut() {
  if (dirty.value && !window.confirm('Sign out and lose unpublished changes?')) return
  store('localStorage', ''); store('sessionStorage', ''); saved.value = JSON.stringify(content); window.location.reload()
}
async function save() {
  busy.value = true; message.value = 'Publishing…'
  try {
    const snapshot = JSON.parse(JSON.stringify(content))
    sha = await publish(snapshot, pending, sha)
    saved.value = JSON.stringify(snapshot)
    message.value = 'Published. The live site updates in about 1–2 minutes.'
  } catch (e) { message.value = e.message }
  busy.value = false
}

const warn = (e) => { if (dirty.value) { e.preventDefault(); e.returnValue = '' } }
onMounted(() => {
  window.addEventListener('beforeunload', warn)
  try {
    const kept = localStorage.getItem('gh')
    token.value = kept || sessionStorage.getItem('gh') || ''
    remember.value = !!kept
  } catch (e) { /* storage blocked */ }
  if (token.value) signIn()
})
onUnmounted(() => window.removeEventListener('beforeunload', warn))

const t = (k, l, type = 'text', x) => [k, l, type, x]
const visuals = [['none', 'No illustration'], ['shop', 'Shop'], ['openmc', 'Reactor grid'], ['drone', 'Drone map'], ['thermal', 'Heat map']]
const tierOptions = computed(() => content.tiers.map((x) => [x.key, x.label]))
const section = (id) => content.sections.find((s) => s.id === id)
const titles = [t('label', 'Menu name'), t('title', 'Section heading'), t('lead', 'Intro text', 'area'), t('hidden', 'Hide this section', 'bool')]

const tabs = computed(() => ({
  Home: [{ model: content.profile, fields: [t('photo', 'Main image', 'image'), t('photoX', 'Image position: left to right', 'range', [0, 100]), t('photoY', 'Image position: top to bottom', 'range', [0, 100]), t('name', 'Name'), t('monogram', 'Initials in the menu'), t('eyebrow', 'Small line above name'), t('title', 'Title'), t('tagline', 'Tagline', 'area'), t('affiliation', 'Badge under image'), t('focus', 'Focus tags (one per line)', 'lines'), t('now', '"Now" items (one per line)', 'lines'), t('primaryButton', 'First button text'), t('secondaryButton', 'Second button text'), t('cvUrl', 'CV (PDF)', 'pdf')] }],
  Projects: [{ id: 'projects' }, { model: content, fields: [t('projects', 'Projects', 'list', [t('title', 'Name'), t('subtitle', 'Subtitle'), t('status', 'Status'), t('summary', 'Summary', 'area'), t('images', 'Screenshots and images', 'list', [t('src', 'Image', 'image'), t('caption', 'Caption')]), t('visual', 'Illustration when there are no images', 'select', visuals), t('done', 'Work so far (one per line)', 'lines'), t('planned', 'Planned (one per line)', 'lines'), t('tech', 'Technologies (one per line)', 'lines'), t('contribution', 'My contribution', 'area'), t('github', 'GitHub link'), t('demo', 'Live demo link')])] }],
  About: [{ id: 'about' }, { model: content.about, fields: [t('paragraphs', 'Paragraphs (one per line)', 'lines'), t('showFigure', 'Show the circles diagram', 'bool'), t('left', 'Left circle, line 1'), t('left2', 'Left circle, line 2'), t('right', 'Right circle'), t('mid', 'Overlap, line 1'), t('mid2', 'Overlap, line 2'), t('caption', 'Diagram caption')] }],
  Toolbox: [{ id: 'skills' }, { model: content, fields: [t('skills', 'Skills', 'list', [t('name', 'Skill'), t('group', 'Category'), t('tier', 'Column', 'select', tierOptions.value)])] }, ...content.tiers.map((x) => ({ model: x, fields: [t('label', 'Column heading'), t('note', 'Column note')] }))],
  Journey: [{ id: 'journey' }, { model: content.journey, fields: [t('educationHeading', 'Education heading'), t('activitiesHeading', 'Activities heading')] }, { model: content, fields: [t('education', 'Education', 'list', [t('school', 'School'), t('program', 'Programme'), t('years', 'Years')]), t('activities', 'Activities', 'list', [t('org', 'Organisation'), t('role', 'Role')])] }],
  Research: [{ id: 'research' }, { model: content, fields: [t('research', 'Research interests', 'list', [t('name', 'Topic'), t('line', 'Description')])] }],
  Contact: [{ id: 'contact' }, { model: content, fields: [t('contacts', 'Contacts', 'list', [t('label', 'Label'), t('value', 'Text shown'), t('href', 'Link (https://…, mailto:… or tel:…)')])] }],
  Design: [{ model: content.theme, fields: [t('default', 'Theme visitors see first', 'select', [['dark', 'Dark'], ['light', 'Light']]), t('accentDark', 'Accent colour, dark theme', 'color'), t('accentLight', 'Accent colour, light theme', 'color')] }, { model: content.site, fields: [t('title', 'Browser tab title'), t('description', 'Search description', 'area'), t('footer', 'Footer text')] }],
}))

// Font controls: one card for the whole site, then one per part
watch(ready, () => parts.forEach(([id]) => { if (!content.type.parts[id]) content.type.parts[id] = { heading: '', body: '', label: '', hs: 0, bs: 0 } }), { flush: 'sync' })
const fontFields = (own) => {
  const opts = [...(own ? [['', 'Same as whole site']] : []), ...fonts.map((f) => [f, f])]
  return [t('heading', 'Heading font', 'select', opts), t('body', 'Text font', 'select', opts), t('label', 'Label font', 'select', opts)]
}
const sizes = [t('hs', 'Heading size', 'range'), t('bs', 'Text size', 'range')]
const custom = (id, on) => { const p = content.type.parts[id]; p.hs = on ? content.type.all.hs : 0; p.bs = on ? content.type.all.bs : 0 }
</script>

<template>
  <Site v-if="ready && preview" />
  <button v-if="ready && preview" type="button" class="fixed bottom-4 right-4 z-[70] rounded-full bg-accent px-5 py-3 font-semibold text-ink shadow-lg" @click="preview = false">Back to editing</button>

  <main v-else-if="!ready" class="mx-auto max-w-md px-5 py-20">
    <h1 class="text-2xl font-semibold">Portfolio admin</h1>
    <p class="my-4 text-mute">Sign in with a GitHub fine-grained token that has <b>Contents: Read and write</b> access to the Portfolio repository only.</p>
    <input v-model="token" type="password" class="ain" placeholder="github_pat_…" aria-label="GitHub token" autocomplete="off" @keyup.enter="signIn" />
    <label class="my-3 flex items-center gap-2 text-sm"><input v-model="remember" type="checkbox" /> Remember on this device (your own device only)</label>
    <button type="button" class="abtn" :disabled="busy || !token" @click="signIn">{{ busy ? 'Signing in…' : 'Sign in' }}</button>
    <p class="mt-4 text-amber" role="alert">{{ message }}</p>
  </main>

  <div v-else class="mx-auto max-w-3xl px-4 pb-24">
    <header class="sticky top-0 z-10 -mx-4 border-b border-line bg-ink px-4 py-3">
      <div class="flex flex-wrap items-center gap-2">
        <strong class="mr-auto">Portfolio admin</strong>
        <button type="button" class="abtn" @click="preview = true">Preview</button>
        <button type="button" class="abtn border-accent text-accent" :disabled="busy || !dirty" @click="save">Publish changes</button>
        <button type="button" class="abtn" @click="signOut">Sign out</button>
      </div>
      <p class="mt-1 text-sm text-mute" role="status">{{ message || (dirty ? 'You have unpublished changes.' : 'No changes yet.') }}</p>
      <nav class="mt-2 flex gap-1 overflow-x-auto">
        <button v-for="name in [...Object.keys(tabs), 'Fonts', 'Order']" :key="name" type="button" :class="['abtn whitespace-nowrap', tab === name && 'bg-accent/15 text-accent']" @click="tab = name">{{ name }}</button>
      </nav>
    </header>

    <div class="mt-5 space-y-6">
      <template v-if="tab === 'Fonts'">
        <section class="rounded-xl border border-line p-4">
          <h2 class="mb-3 font-semibold">Whole site</h2>
          <Fields :model="content.type.all" :fields="[...fontFields(false), ...sizes]" />
        </section>
        <details v-for="[id, name] in parts" :key="id" class="rounded-xl border border-line p-4">
          <summary class="cursor-pointer font-semibold">{{ name }}</summary>
          <div class="mt-3 space-y-4">
            <Fields :model="content.type.parts[id]" :fields="fontFields(true)" />
            <label class="flex items-center gap-2 text-sm"><input type="checkbox" :checked="!!content.type.parts[id].hs" @change="custom(id, $event.target.checked)" /> Use its own sizes</label>
            <Fields v-if="content.type.parts[id].hs" :model="content.type.parts[id]" :fields="sizes" />
            <p class="rounded-lg bg-panel p-3" :style="partStyle(id)" data-part><span class="block font-display text-2xl">Heading sample</span>Text sample for {{ name }}.</p>
          </div>
        </details>
      </template>

      <template v-else-if="tab === 'Order'">
        <p class="text-mute">Change the order of sections on the page and in the menu.</p>
        <div v-for="(s, i) in content.sections" :key="s.id" class="flex items-center gap-2 rounded-lg border border-line p-3">
          <span class="mr-auto">{{ s.label }} <span v-if="s.hidden" class="text-mute">(hidden)</span></span>
          <button type="button" class="abtn" :disabled="i === 0" @click="content.sections.splice(i - 1, 0, ...content.sections.splice(i, 1))">Move up</button>
          <button type="button" class="abtn" :disabled="i === content.sections.length - 1" @click="content.sections.splice(i + 1, 0, ...content.sections.splice(i, 1))">Move down</button>
        </div>
      </template>

      <template v-else>
        <template v-for="(g, i) in tabs[tab]" :key="tab + i">
          <Fields v-if="g.id" :model="section(g.id)" :fields="titles" />
          <Fields v-else :model="g.model" :fields="g.fields" />
        </template>
      </template>
    </div>
  </div>
</template>

<style>
.ain { width: 100%; border: 1px solid var(--color-line); background: var(--color-panel); color: var(--color-paper); border-radius: .5rem; padding: .5rem .75rem; }
.abtn { border: 1px solid var(--color-line); border-radius: .5rem; padding: .35rem .75rem; font-size: .875rem; }
.abtn:disabled { opacity: .4; }
</style>
