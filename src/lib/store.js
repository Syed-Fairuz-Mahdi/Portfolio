import { reactive } from 'vue'
import data from '../data/content.json'

export const content = reactive(data)
export const pending = reactive({}) // uploads not yet published: path -> { base64, url }
export const asset = (path) => (pending[path] ? pending[path].url : path)

const bundled = { Fraunces: "'Fraunces Variable'", Inter: "'Inter Variable'", 'JetBrains Mono': "'JetBrains Mono Variable'" }
export const fonts = [...Object.keys(bundled), 'Poppins', 'Playfair Display', 'Space Grotesk', 'Montserrat', 'Roboto', 'Outfit', 'DM Sans', 'Merriweather', 'Lora', 'Source Serif 4', 'IBM Plex Mono', 'Fira Code', 'Hind Siliguri']
export const parts = [['nav', 'Top menu'], ['home', 'Home'], ['projects', 'Projects'], ['about', 'About'], ['skills', 'Toolbox'], ['journey', 'Journey'], ['research', 'Research'], ['contact', 'Contact'], ['footer', 'Footer']]

function family(name, fallback) {
  if (bundled[name]) return `${bundled[name]}, ${fallback}`
  const id = 'gf-' + name.replace(/ /g, '-')
  if (!document.getElementById(id)) {
    const l = document.createElement('link')
    l.id = id
    l.rel = 'stylesheet'
    l.href = `https://fonts.googleapis.com/css2?family=${name.replace(/ /g, '+')}:wght@400;500;600;700&display=swap`
    document.head.appendChild(l)
  }
  return `'${name}', ${fallback}`
}

// CSS variables for one part of the page; anything left empty follows "Whole site"
export function partStyle(id) {
  const t = { ...content.type.all }
  Object.entries(content.type.parts[id] || {}).forEach(([k, v]) => { if (v) t[k] = v })
  return {
    '--font-display': family(t.heading, 'Georgia, serif'),
    '--font-sans': family(t.body, 'system-ui, sans-serif'),
    '--font-mono': family(t.label, 'ui-monospace, monospace'),
    '--hs': t.hs / 100,
    '--bs': t.bs / 100,
  }
}
