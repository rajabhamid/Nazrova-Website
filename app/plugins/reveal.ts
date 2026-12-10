/**
 * v-reveal: brings an element into focus as it scrolls into view.
 *
 *   <h2 v-reveal>Title</h2>
 *   <div v-reveal="120">Comes in 120 ms after its neighbours</div>
 *
 * The element gets data-reveal (also in the pre-rendered HTML) and, once on screen,
 * the class .is-revealed. The styles live in main.css and only apply when
 * <html> has .reveal-on, which is skipped for visitors who prefer reduced motion.
 */
import type { DirectiveBinding } from 'vue'

export default defineNuxtPlugin((nuxtApp) => {
  let observer: IntersectionObserver | null = null

  function getObserver() {
    if (observer) return observer
    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          entry.target.classList.add('is-revealed')
          observer?.unobserve(entry.target)
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.12 }
    )
    return observer
  }

  nuxtApp.vueApp.directive('reveal', {
    getSSRProps(binding: DirectiveBinding<number | undefined>) {
      return {
        'data-reveal': '',
        style: binding.value ? `--reveal-delay: ${binding.value}ms` : undefined
      }
    },
    mounted(el: HTMLElement, binding: DirectiveBinding<number | undefined>) {
      el.setAttribute('data-reveal', '')
      if (binding.value) el.style.setProperty('--reveal-delay', `${binding.value}ms`)
      const enabled = document.documentElement.classList.contains('reveal-on') && 'IntersectionObserver' in window
      if (!enabled) {
        el.classList.add('is-revealed')
        return
      }
      getObserver().observe(el)
    },
    beforeUnmount(el: HTMLElement) {
      observer?.unobserve(el)
    }
  })
})
