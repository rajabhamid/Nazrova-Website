<script setup lang="ts">
import { process, processIntro } from '~/data/content'

const active = ref(0)
const tabRefs = ref<HTMLButtonElement[]>([])
const total = process.length
const pad = (n: number) => String(n).padStart(2, '0')

function select(i: number, focus = false) {
  active.value = (i + total) % total
  if (focus) tabRefs.value[active.value]?.focus()
}

/* Hover: switch after a short pause so sweeping the pointer across the list doesn't flicker */
let hoverTimer: ReturnType<typeof setTimeout> | undefined
function onHover(i: number) {
  clearTimeout(hoverTimer)
  hoverTimer = setTimeout(() => select(i), 70)
}
function cancelHover() {
  clearTimeout(hoverTimer)
}

function onKey(e: KeyboardEvent, i: number) {
  const map: Record<string, number> = {
    ArrowDown: i + 1,
    ArrowRight: i + 1,
    ArrowUp: i - 1,
    ArrowLeft: i - 1,
    Home: 0,
    End: total - 1
  }
  if (!(e.key in map)) return
  e.preventDefault()
  select(map[e.key]!, true)
}

/* Swipe the card on touch screens */
let startX = 0
let startY = 0
function onTouchStart(e: TouchEvent) {
  const t = e.touches[0]
  if (!t) return
  startX = t.clientX
  startY = t.clientY
}
function onTouchEnd(e: TouchEvent) {
  const t = e.changedTouches[0]
  if (!t) return
  const dx = t.clientX - startX
  const dy = t.clientY - startY
  if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) select(active.value + (dx < 0 ? 1 : -1))
}

/* Keep the active step visible in the scrolling row on phones */
watch(active, (i) => {
  const el = tabRefs.value[i]
  const row = el?.parentElement
  if (!el || !row || row.scrollWidth <= row.clientWidth) return
  row.scrollTo({ left: el.offsetLeft - row.clientWidth / 2 + el.clientWidth / 2, behavior: 'smooth' })
})

onBeforeUnmount(cancelHover)
</script>

<template>
  <section class="section process" aria-labelledby="process-title">
    <div class="container">
      <div class="process__head">
        <div>
          <p v-reveal class="label process__eyebrow">{{ processIntro.eyebrow }}</p>
          <h2 id="process-title" v-reveal="60">{{ processIntro.title }}</h2>
        </div>
        <p v-reveal="140" class="process__intro">{{ processIntro.text }}</p>
      </div>

      <div v-reveal="200" class="process__body">
        <div class="steps" role="tablist" aria-label="Steps" aria-orientation="vertical" @mouseleave="cancelHover">
          <button
            v-for="(s, i) in process"
            :id="`step-tab-${i + 1}`"
            :key="s.title"
            ref="tabRefs"
            type="button"
            role="tab"
            class="step"
            :class="{ 'is-active': active === i }"
            :aria-selected="active === i"
            :aria-controls="`step-panel-${i + 1}`"
            :tabindex="active === i ? 0 : -1"
            @click="select(i)"
            @mouseenter="onHover(i)"
            @keydown="onKey($event, i)"
          >
            <span class="step__num">{{ pad(i + 1) }}</span>
            <span class="step__title">{{ s.title }}</span>
          </button>
        </div>

        <div class="card" @touchstart.passive="onTouchStart" @touchend.passive="onTouchEnd">
          <div class="card__stack">
            <div
              v-for="(s, i) in process"
              :id="`step-panel-${i + 1}`"
              :key="s.title"
              role="tabpanel"
              class="panel"
              :class="{ 'is-active': active === i }"
              :aria-labelledby="`step-tab-${i + 1}`"
              :aria-hidden="active !== i"
            >
              <div class="panel__top">
                <span class="panel__icon"><UiIcon :name="s.icon" :size="30" /></span>
                <span class="panel__count" aria-hidden="true">{{ pad(i + 1) }}</span>
              </div>
              <h3 class="panel__title">{{ s.title }}</h3>
              <p class="panel__summary">{{ s.summary }}</p>
              <ul class="panel__points">
                <li v-for="pt in s.points" :key="pt">
                  <span class="tick" aria-hidden="true" />
                  {{ pt }}
                </li>
              </ul>
            </div>
          </div>

          <div class="card__nav">
            <button type="button" class="nav-btn" @click="select(active - 1)">
              <UiIcon name="arrowLeft" :size="18" />
              <span class="visually-hidden">Previous step</span>
            </button>
            <span class="card__progress" aria-live="polite">Step {{ active + 1 }} of {{ total }}</span>
            <button type="button" class="nav-btn" @click="select(active + 1)">
              <UiIcon name="arrowRight" :size="18" />
              <span class="visually-hidden">Next step</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.process {
  background: var(--fog);
}

/* ---------- heading row ---------- */
.process__head {
  display: grid;
  grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
  gap: 1.5rem clamp(2rem, 1rem + 5vw, 6rem);
  align-items: end;
  margin-bottom: clamp(2.5rem, 2rem + 2.5vw, 4.5rem);
}

.process__eyebrow {
  margin-bottom: 1.1rem;
}

.process__head h2 {
  max-width: 16ch;
}

.process__intro {
  color: var(--steel);
  font-size: var(--fs-md);
  line-height: 1.5;
  max-width: 30rem;
}

/* ---------- body ---------- */
.process__body {
  display: grid;
  grid-template-columns: minmax(0, 5fr) minmax(0, 8fr);
  gap: 2rem clamp(1.5rem, 0.5rem + 3vw, 3.5rem);
  align-items: start;
}

/* step list */
.steps {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}

.step {
  display: grid;
  grid-template-columns: 46px 1fr;
  align-items: center;
  gap: 1.1rem;
  width: 100%;
  padding: 0.8rem 1rem 0.8rem 0.8rem;
  border: 0;
  border-radius: 16px;
  background: transparent;
  text-align: left;
  cursor: pointer;
  transition:
    background-color 0.2s ease,
    box-shadow 0.2s ease;
}

.step__num {
  display: grid;
  place-items: center;
  width: 46px;
  height: 46px;
  border-radius: 11px;
  background: var(--paper);
  color: var(--steel);
  font-size: 0.9375rem;
  font-weight: 600;
  font-variant-numeric: proportional-nums;
  transition:
    background-color 0.2s ease,
    color 0.2s ease;
}

.step__title {
  font-size: 1.125rem;
  font-weight: 500;
  line-height: 1.3;
  letter-spacing: -0.01em;
  color: var(--steel);
  transition: color 0.2s ease;
}

.step:hover .step__title {
  color: var(--ink);
}

.step.is-active {
  background: var(--paper);
  box-shadow: 0 12px 32px -14px rgba(26, 29, 33, 0.25);
}
.step.is-active .step__num {
  background: var(--night);
  color: #fff;
}
.step.is-active .step__title {
  color: var(--ink);
  font-weight: 600;
}

/* detail card */
.card {
  background: var(--paper);
  border-radius: 22px;
  padding: clamp(1.75rem, 1rem + 2.6vw, 3.25rem);
  box-shadow: 0 1px 0 rgba(26, 29, 33, 0.04);
}

.card__stack {
  display: grid;
}

.panel {
  grid-area: 1 / 1;
  opacity: 0;
  visibility: hidden;
  filter: blur(6px);
  transform: translateY(10px);
  transition:
    opacity 0.3s ease,
    filter 0.4s var(--ease-out),
    transform 0.4s var(--ease-out),
    visibility 0s linear 0.3s;
}
.panel.is-active {
  opacity: 1;
  visibility: visible;
  filter: none;
  transform: none;
  transition-delay: 0s;
}

.panel__top {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
}

.panel__icon {
  display: grid;
  place-items: center;
  width: 68px;
  height: 68px;
  border-radius: 16px;
  background: var(--night);
  color: #fff;
}

.panel__count {
  font-size: clamp(1.75rem, 1.4rem + 1vw, 2.25rem);
  font-weight: 400;
  letter-spacing: -0.03em;
  color: #8a969e;
  font-variant-numeric: proportional-nums;
}

.panel__title {
  margin-top: clamp(1.5rem, 1rem + 1.5vw, 2.25rem);
  font-size: var(--fs-xl);
  line-height: 1.15;
  letter-spacing: -0.03em;
}

.panel__summary {
  margin-top: 0.9rem;
  padding-bottom: clamp(1.5rem, 1rem + 1.2vw, 2rem);
  border-bottom: 1px solid var(--line);
  color: var(--steel);
  font-size: var(--fs-md);
  line-height: 1.5;
  max-width: 38rem;
}

.panel__points {
  list-style: none;
  margin: clamp(1.5rem, 1rem + 1.2vw, 2rem) 0 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1.25rem 2rem;
}
.panel__points li {
  display: grid;
  grid-template-columns: 22px 1fr;
  gap: 0.75rem;
  font-weight: 500;
  line-height: 1.45;
}

/* orange bullets, as in the brand book */
.tick {
  justify-self: center;
  width: 7px;
  height: 7px;
  margin-top: 0.6em;
  border-radius: 50%;
  background: var(--signal);
}

.card__nav {
  display: none;
}

/* ---------- tablet and phone: steps scroll sideways, card below ---------- */
@media (max-width: 900px) {
  .process__head,
  .process__body {
    grid-template-columns: 1fr;
  }

  .steps {
    flex-direction: row;
    overflow-x: auto;
    scrollbar-width: none;
    gap: 0.5rem;
    margin-inline: calc(var(--gutter) * -1);
    padding: 0.25rem var(--gutter) 0.75rem;
  }
  .steps::-webkit-scrollbar {
    display: none;
  }

  .step {
    flex: none;
    width: auto;
    grid-template-columns: 36px auto;
    gap: 0.7rem;
    padding: 0.5rem 1rem 0.5rem 0.5rem;
    border-radius: 14px;
    background: rgba(255, 255, 255, 0.55);
  }
  .step__num {
    width: 36px;
    height: 36px;
    border-radius: 9px;
    font-size: 0.875rem;
  }
  .step__title {
    font-size: 0.9375rem;
    white-space: nowrap;
  }

  .card__nav {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-top: 1.75rem;
    padding-top: 1.25rem;
    border-top: 1px solid var(--line);
  }
  .card__progress {
    font-size: var(--fs-sm);
    font-weight: 600;
    color: var(--steel);
  }
  .nav-btn {
    display: grid;
    place-items: center;
    width: 44px;
    height: 44px;
    border: 1px solid var(--line);
    border-radius: 12px;
    background: var(--paper);
    color: var(--ink);
    cursor: pointer;
  }
  .nav-btn:hover {
    border-color: var(--ink);
  }
}

@media (max-width: 560px) {
  .panel__points {
    grid-template-columns: 1fr;
    gap: 0.9rem;
  }
  .panel__icon {
    width: 56px;
    height: 56px;
    border-radius: 14px;
  }
}
</style>
