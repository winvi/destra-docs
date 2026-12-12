import { inBrowser, onContentUpdated, type Theme } from 'vitepress'
import { onMounted, onUnmounted } from 'vue'
import DefaultTheme from 'vitepress/theme'
import FpsPreview from './FpsPreview.vue'
import './style.css'

let language = 'Lua'

function syncExamples() {
  for (const group of document.querySelectorAll('.vp-code-group')) {
    const labels = Array.from(group.querySelectorAll('.tabs label'))
    const index = labels.findIndex(label => label.textContent?.trim() === language)
    const input = group.querySelectorAll<HTMLInputElement>('.tabs input')[index]
    if (!input) continue
    input.checked = true
    group.querySelectorAll('.blocks > div').forEach((panel, i) => {
      panel.classList.toggle('active', i === index)
    })
  }
}

function updateLanguage(event: Event) {
  const target = event.target
  if (!(target instanceof HTMLInputElement) || !target.matches('.vp-code-group input')) return
  const label = target.labels?.[0]?.textContent?.trim()
  if (label !== 'Lua' && label !== 'Jumper') return
  language = label
  syncExamples()
  try {
    localStorage.setItem('destra-language', language)
  } catch {}
}

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('FpsPreview', FpsPreview)
  },
  setup() {
    if (!inBrowser) return
    onMounted(() => {
      try {
        if (localStorage.getItem('destra-language') === 'Jumper') language = 'Jumper'
      } catch {}
      syncExamples()
      window.addEventListener('change', updateLanguage)
    })
    onContentUpdated(syncExamples)
    onUnmounted(() => window.removeEventListener('change', updateLanguage))
  }
} satisfies Theme
