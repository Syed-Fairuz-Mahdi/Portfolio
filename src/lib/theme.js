import { ref, watchEffect } from 'vue'
import { content } from './store'

const read = () => { try { return localStorage.getItem('theme') } catch (e) { return null } }
const chosen = ref(read())
export const theme = ref('dark')
watchEffect(() => {
  theme.value = chosen.value || content.theme.default
  const root = document.documentElement
  root.dataset.theme = theme.value
  root.style.setProperty('--color-accent', theme.value === 'light' ? content.theme.accentLight : content.theme.accentDark)
})
export function toggleTheme() {
  chosen.value = theme.value === 'dark' ? 'light' : 'dark'
  try { localStorage.setItem('theme', chosen.value) } catch (e) { /* private mode */ }
}
