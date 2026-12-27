<script setup>
import { asset, pending } from '../lib/store'
defineOptions({ name: 'Fields' })
// fields: [key, label, type, extra]
const props = defineProps({ model: { type: Object, required: true }, fields: { type: Array, required: true } })

const move = (list, i, d) => { if (list[i + d]) list.splice(i + d, 0, ...list.splice(i, 1)) }
const remove = (list, i) => { if (window.confirm('Remove this item?')) list.splice(i, 1) }
const blank = (fields) => Object.fromEntries(fields.map(([k, , type, x]) => [k, type === 'lines' || type === 'list' ? [] : type === 'select' ? x[0][0] : type === 'bool' ? false : '']))

const dataUrl = (file) => new Promise((ok, no) => { const r = new FileReader(); r.onload = () => ok(r.result); r.onerror = no; r.readAsDataURL(file) })
async function shrink(file) {
  const img = new Image()
  img.src = await dataUrl(file)
  await new Promise((ok, no) => { img.onload = ok; img.onerror = () => no(new Error('bad image')) })
  const k = Math.min(1, 1600 / Math.max(img.width, img.height))
  const c = document.createElement('canvas')
  c.width = Math.round(img.width * k); c.height = Math.round(img.height * k)
  const g = c.getContext('2d')
  g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height)
  g.drawImage(img, 0, 0, c.width, c.height)
  return c.toDataURL('image/jpeg', 0.86)
}
async function upload(e, key, pdf) {
  const file = e.target.files[0]
  e.target.value = ''
  if (!file) return
  if (pdf && (file.type !== 'application/pdf' || file.size > 5e6)) return window.alert('Choose a PDF under 5 MB.')
  try {
    const url = pdf ? await dataUrl(file) : await shrink(file)
    const path = `/uploads/${Date.now()}-${Math.floor(Math.random() * 1e4)}.${pdf ? 'pdf' : 'jpg'}`
    pending[path] = { url, base64: url.split(',')[1] }
    props.model[key] = path
  } catch (err) { window.alert('That file could not be read. Use a JPG, PNG or WebP image.') }
}
</script>

<template>
  <div class="space-y-4">
    <template v-for="[key, label, type, extra] in fields" :key="key">
      <fieldset v-if="type === 'list'" class="rounded-xl border border-line p-3">
        <legend class="px-2 font-semibold">{{ label }}</legend>
        <details v-for="(item, i) in model[key]" :key="i" class="mb-2 rounded-lg border border-line bg-panel p-3">
          <summary class="cursor-pointer">{{ item[extra[0][0]] && extra[0][2] !== 'image' ? item[extra[0][0]] : `Item ${i + 1}` }}</summary>
          <div class="my-3 flex gap-2">
            <button type="button" class="abtn" :disabled="i === 0" @click="move(model[key], i, -1)">Move up</button>
            <button type="button" class="abtn" :disabled="i === model[key].length - 1" @click="move(model[key], i, 1)">Move down</button>
            <button type="button" class="abtn text-amber" @click="remove(model[key], i)">Remove</button>
          </div>
          <Fields :model="item" :fields="extra" />
        </details>
        <button type="button" class="abtn" @click="model[key].push(blank(extra))">+ Add</button>
      </fieldset>

      <div v-else-if="type === 'image' || type === 'pdf'">
        <p class="mb-1 text-sm font-medium">{{ label }}</p>
        <img v-if="type === 'image' && model[key]" :src="asset(model[key])" alt="" class="mb-2 max-h-40 rounded-lg border border-line" />
        <p v-else-if="model[key]" class="mb-1 text-xs text-mute">{{ model[key] }}</p>
        <input type="file" :accept="type === 'pdf' ? 'application/pdf' : 'image/*'" :aria-label="label" class="text-sm" @change="upload($event, key, type === 'pdf')" />
        <button v-if="model[key]" type="button" class="abtn mt-2" @click="model[key] = ''">Remove file</button>
      </div>

      <label v-else class="block">
        <span class="mb-1 block text-sm font-medium">{{ label }} <span v-if="type === 'range'" class="text-mute">{{ model[key] }}%</span></span>
        <textarea v-if="type === 'lines'" class="ain" rows="4" :value="model[key].join('\n')" @change="model[key] = $event.target.value.split('\n').map((s) => s.trim()).filter(Boolean)"></textarea>
        <textarea v-else-if="type === 'area'" v-model="model[key]" class="ain" rows="3"></textarea>
        <input v-else-if="type === 'bool'" v-model="model[key]" type="checkbox" class="h-5 w-5" />
        <select v-else-if="type === 'select'" v-model="model[key]" class="ain"><option v-for="[v, t] in extra" :key="v" :value="v">{{ t }}</option></select>
        <input v-else-if="type === 'range'" v-model.number="model[key]" type="range" :min="extra ? extra[0] : 70" :max="extra ? extra[1] : 150" class="w-full" />
        <input v-else-if="type === 'color'" v-model="model[key]" type="color" class="h-10 w-20" />
        <input v-else v-model="model[key]" type="text" class="ain" />
      </label>
    </template>
  </div>
</template>
