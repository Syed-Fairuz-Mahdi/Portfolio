import { createApp } from 'vue'
import '@fontsource-variable/fraunces'
import '@fontsource-variable/inter'
import '@fontsource-variable/jetbrains-mono'
import './style.css'
import App from './App.vue'

const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches

createApp(App)
  // v-reveal: fade/slide an element in once it scrolls into view (shown immediately if unsupported)
  .directive('reveal', {
    mounted(el) {
      if (reduced || !('IntersectionObserver' in window)) return
      el.classList.add('reveal')
      const io = new IntersectionObserver(
        ([e]) => { if (e.isIntersecting) { el.classList.add('in'); io.disconnect() } },
        { threshold: 0.05, rootMargin: '0px 0px -5% 0px' },
      )
      io.observe(el)
    },
  })
  .mount('#app')
