<script setup>
import { computed } from 'vue'
const props = defineProps({ kind: { type: String, required: true } })

// --- 17x17 assembly layout (standard PWR guide-tube positions), shaded by distance from the centre ---
const guide = new Set('2,5 2,8 2,11 3,3 3,13 5,2 5,5 5,8 5,11 5,14 8,2 8,5 8,11 8,14 11,2 11,5 11,8 11,11 11,14 13,3 13,13 14,5 14,8 14,11'.split(' '))
const pins = []
for (let r = 0; r < 17; r++) for (let c = 0; c < 17; c++) {
  const d = Math.hypot(r - 8, c - 8) / 11.3
  pins.push({ x: 92 + c * 13.6, y: 42 + r * 13.6, type: r === 8 && c === 8 ? 'inst' : guide.has(`${r},${c}`) ? 'guide' : 'fuel', o: 0.95 - d * 0.65 })
}

// --- synthetic temperature map with hotspots ---
const COLS = 28, ROWS = 18
const spots = [[7, 5, 2.2, 1], [20, 11, 2.8, 0.9], [23, 4, 1.6, 0.7]]
const stops = [[0, [13, 27, 42]], [0.35, [27, 106, 115]], [0.6, [79, 209, 197]], [0.8, [242, 181, 96]], [1, [255, 241, 214]]]
const ramp = (v) => {
  const t = Math.min(1, Math.max(0, v))
  for (let i = 1; i < stops.length; i++) if (t <= stops[i][0]) {
    const [a, ca] = stops[i - 1], [b, cb] = stops[i], k = (t - a) / (b - a)
    return `rgb(${ca.map((x, j) => Math.round(x + (cb[j] - x) * k)).join(',')})`
  }
  return 'rgb(255,241,214)'
}
const cells = computed(() => {
  if (props.kind !== 'thermal') return []
  const out = []
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
    let v = 0.14 + 0.03 * Math.sin(c * 0.9 + r * 1.3)
    for (const [cx, cy, s, a] of spots) v += a * Math.exp(-((c - cx) ** 2 + (r - cy) ** 2) / (2 * s * s))
    out.push({ x: 40 + c * 11.4, y: 40 + r * 11.4, f: ramp(v) })
  }
  return out
})
const boxes = spots.map(([cx, cy, s]) => ({ x: 40 + (cx - s * 1.5) * 11.4, y: 40 + (cy - s * 1.5) * 11.4, w: s * 3 * 11.4, h: s * 3 * 11.4 }))
</script>

<template>
  <svg viewBox="0 0 400 300" class="h-full w-full" role="img" :aria-label="`Illustration for ${kind} project`">
    <!-- VueShop: storefront and admin schematic -->
    <g v-if="kind === 'shop'" fill="none" stroke="#8d99a8" stroke-opacity=".5">
      <rect x="30" y="34" width="250" height="176" rx="8" />
      <path d="M30 56h250" /><circle cx="46" cy="45" r="3" fill="#8d99a8" stroke="none" /><circle cx="58" cy="45" r="3" fill="#8d99a8" stroke="none" /><circle cx="70" cy="45" r="3" fill="#8d99a8" stroke="none" />
      <template v-for="i in 3" :key="i"><template v-for="j in 2" :key="j">
        <rect :x="42 + (i - 1) * 78" :y="68 + (j - 1) * 70" width="68" height="40" rx="4" stroke="#4fd1c5" stroke-opacity=".55" />
        <path :d="`M${42 + (i - 1) * 78} ${118 + (j - 1) * 70}h46M${42 + (i - 1) * 78} ${128 + (j - 1) * 70}h28`" />
      </template></template>
      <rect x="150" y="120" width="220" height="150" rx="8" fill="#0a0f14" stroke="#4fd1c5" stroke-opacity=".7" />
      <path d="M150 146h220M196 146v124" />
      <template v-for="k in 5" :key="k"><path :d="`M206 ${146 + k * 22}h140`" stroke-opacity=".35" /><rect x="162" :y="154 + (k - 1) * 22" width="26" height="8" rx="2" fill="#4fd1c5" fill-opacity=".35" stroke="none" /></template>
    </g>

    <!-- OpenMC: 17x17 assembly layout -->
    <g v-else-if="kind === 'openmc'">
      <rect x="80" y="30" width="240" height="240" rx="6" fill="none" stroke="#8d99a8" stroke-opacity=".4" />
      <circle v-for="(p, i) in pins" :key="i" :cx="p.x" :cy="p.y" :r="p.type === 'fuel' ? 4.6 : 4.6"
        :fill="p.type === 'fuel' ? '#4fd1c5' : 'none'" :fill-opacity="p.o" :stroke="p.type === 'fuel' ? 'none' : p.type === 'inst' ? '#f2b560' : '#8d99a8'" stroke-width="1.4" />
    </g>

    <!-- Drone: facility floor plan with flight path -->
    <g v-else-if="kind === 'drone'" fill="none">
      <rect x="40" y="40" width="320" height="220" rx="6" stroke="#8d99a8" stroke-opacity=".4" />
      <rect x="90" y="80" width="90" height="70" stroke="#8d99a8" stroke-opacity=".6" /><rect x="220" y="90" width="100" height="120" stroke="#8d99a8" stroke-opacity=".6" /><circle cx="135" cy="205" r="26" stroke="#8d99a8" stroke-opacity=".6" />
      <circle cx="270" cy="150" r="46" fill="#f2b560" fill-opacity=".12" stroke="none" /><circle cx="270" cy="150" r="22" fill="#f2b560" fill-opacity=".18" stroke="none" />
      <path d="M62 62H338V238H62Z" stroke="#4fd1c5" stroke-width="1.5" stroke-dasharray="5 6" stroke-opacity=".8" />
      <path d="M338 120L296 148L338 176Z" fill="#4fd1c5" fill-opacity=".14" stroke="#4fd1c5" stroke-opacity=".5" />
      <g transform="translate(338 148)" stroke="#4fd1c5" stroke-width="1.6"><circle r="5" fill="#0a0f14" /><path d="M-9 -9l18 18M9 -9l-18 18" /></g>
    </g>

    <!-- Thermal: synthetic heat map with detected regions -->
    <g v-else>
      <rect v-for="(c, i) in cells" :key="i" :x="c.x" :y="c.y" width="11.6" height="11.6" :fill="c.f" />
      <rect v-for="(b, i) in boxes" :key="'b' + i" :x="b.x" :y="b.y" :width="b.w" :height="b.h" fill="none" stroke="#ece9e1" stroke-width="1.4" stroke-dasharray="4 3" />
    </g>
  </svg>
</template>
