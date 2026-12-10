<script setup lang="ts">
import {
  VW,
  VH,
  MAXPAN,
  SCENES,
  PALETTES,
  clamp,
  drawActor,
  actorBox,
  drawBox,
  drawRule,
  makeGrain,
  makeStatic,
  makeScanlines
} from '~/lib/feed'

const canvasEl = ref<HTMLCanvasElement | null>(null)
const wrapEl = ref<HTMLElement | null>(null)

const sceneIndex = ref(0)
const night = ref(true)
const detect = ref(true)
const paused = ref(false)
const booted = ref(false)
const coarse = ref(false)

const alertOn = ref(false)
const alertText = ref('')
const alertTime = ref('')
const clock = ref('')

const scene = computed(() => SCENES[sceneIndex.value] ?? SCENES[0]!)

let ctx: CanvasRenderingContext2D | null = null
let raf = 0
let last = 0
let t = SCENES[0]!.startT
let pan = 0
let targetPan = 0
let patrolT = 0
let manualUntil = 0
let pointer: { x: number; y: number } | null = null
let dragging = false
let dragStartX = 0
let dragStartPan = 0
let switchUntil = 0
let bootUntil = 0
let lastAlertCycle = -1
let cssW = 0
let cssH = 0
let dpr = 1
let visible = true
let reduced = false
let grain: HTMLCanvasElement
let staticTex: HTMLCanvasElement
let scan: HTMLCanvasElement
let alertTimer: ReturnType<typeof setTimeout> | undefined
let clockTimer: ReturnType<typeof setInterval> | undefined
let ro: ResizeObserver | undefined
let io: IntersectionObserver | undefined

function formatClock(d = new Date()) {
  const p = (n: number) => String(n).padStart(2, '0')
  return `${p(d.getDate())}-${p(d.getMonth() + 1)}-${d.getFullYear()}  ${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}`
}

function resize() {
  const c = canvasEl.value
  if (!c) return
  const r = c.getBoundingClientRect()
  cssW = r.width
  cssH = r.height
  dpr = Math.min(window.devicePixelRatio || 1, 2)
  c.width = Math.round(cssW * dpr)
  c.height = Math.round(cssH * dpr)
  if (paused.value || !raf) draw(performance.now())
}

function syncAlertCycle() {
  const s = scene.value
  const cycle = Math.floor(t / s.period)
  lastAlertCycle = t % s.period > s.alertTime ? cycle : cycle - 1
}

function fireAlert() {
  alertText.value = scene.value.alertText
  const d = new Date()
  alertTime.value = `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`
  alertOn.value = true
  clearTimeout(alertTimer)
  alertTimer = setTimeout(() => (alertOn.value = false), 3400)
}

function selectScene(i: number) {
  if (i === sceneIndex.value) return
  sceneIndex.value = i
  const next = SCENES[i]
  if (!next) return
  t = reduced ? next.showcaseT : next.startT
  syncAlertCycle()
  alertOn.value = false
  if (!reduced) switchUntil = performance.now() + 380
  if (paused.value) requestAnimationFrame(draw)
}

function toggleNight() {
  night.value = !night.value
  if (!reduced) switchUntil = performance.now() + 160
  if (paused.value) requestAnimationFrame(draw)
}

function toggleDetect() {
  detect.value = !detect.value
  if (paused.value) requestAnimationFrame(draw)
}

function togglePause() {
  paused.value = !paused.value
  if (!paused.value) start()
}

/* ---------- pointer: hover pans with a mouse, drag pans on touch ---------- */
function virtualPoint(e: PointerEvent) {
  const r = canvasEl.value!.getBoundingClientRect()
  return { x: ((e.clientX - r.left) / r.width) * VW, y: ((e.clientY - r.top) / r.height) * VH }
}

function onPointerMove(e: PointerEvent) {
  if (e.pointerType === 'mouse') {
    pointer = virtualPoint(e)
    targetPan = clamp((pointer.x / VW - 0.5) * 2 * MAXPAN, -MAXPAN, MAXPAN)
    manualUntil = performance.now() + 1500
  } else if (dragging) {
    const r = canvasEl.value!.getBoundingClientRect()
    targetPan = clamp(dragStartPan - ((e.clientX - dragStartX) / r.width) * VW * 0.7, -MAXPAN, MAXPAN)
    manualUntil = performance.now() + 4000
  }
  if (paused.value) {
    pan = targetPan
    requestAnimationFrame(draw)
  }
}

function onPointerDown(e: PointerEvent) {
  if (e.pointerType === 'mouse') return
  dragging = true
  dragStartX = e.clientX
  dragStartPan = targetPan
}

function onPointerUp() {
  dragging = false
}

function onPointerLeave(e: PointerEvent) {
  if (e.pointerType === 'mouse') {
    pointer = null
    manualUntil = performance.now() + 1200
  }
  dragging = false
}

/* ---------- render ---------- */
function draw(now: number) {
  if (!ctx || !cssW) return
  const s = scene.value
  const P = night.value ? PALETTES.night : PALETTES.day
  const scale = cssW / VW
  const ui = clamp(1 / scale, 1, 3.2) // keeps overlay labels readable on small screens

  ctx.setTransform(scale * dpr, 0, 0, scale * dpr, 0, 0)
  ctx.clearRect(0, 0, VW, VH)

  s.background(ctx, P, t, pan, night.value)

  const actors = s.actors(t)
  const ct = t % s.period
  const alertActive = ct >= s.alertTime && ct < s.alertTime + 2.6

  ctx.save()
  ctx.translate(-pan, 0)
  const order = actors.map((a, i) => ({ a, i })).sort((p, q) => p.a.y - q.a.y)
  for (const { a } of order) {
    if (a.x < -500 || a.x > 1700) continue
    drawActor(ctx, P, a, t, night.value)
  }
  if (detect.value) {
    drawRule(ctx, s.rule, alertActive, ui, t)
    actors.forEach((a, i) => {
      if (!a.track || a.x < -400 || a.x > 1600) return
      const conf = Math.round(a.conf + Math.sin(t * 2.3 + i) * 2)
      drawBox(ctx!, actorBox(a), conf, alertActive && i === s.alertActor, ui)
    })
  }
  ctx.restore()

  // camera post-processing
  const v = ctx.createRadialGradient(VW / 2, VH * 0.55, VH * 0.25, VW / 2, VH * 0.55, VW * 0.72)
  v.addColorStop(0, 'rgba(0,0,0,0)')
  v.addColorStop(1, night.value ? 'rgba(0,0,0,0.62)' : 'rgba(0,0,0,0.22)')
  ctx.fillStyle = v
  ctx.fillRect(0, 0, VW, VH)

  ctx.save()
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  ctx.globalAlpha = night.value ? 1 : 0.45
  ctx.translate(-Math.random() * 256, -Math.random() * 256)
  ctx.fillStyle = ctx.createPattern(grain, 'repeat')!
  ctx.fillRect(0, 0, cssW + 256, cssH + 256)
  ctx.restore()

  ctx.save()
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  ctx.fillStyle = ctx.createPattern(scan, 'repeat')!
  ctx.globalAlpha = night.value ? 1 : 0.5
  ctx.fillRect(0, 0, cssW, cssH)
  ctx.restore()

  // PTZ aim reticle under the mouse
  if (pointer && detect.value) {
    ctx.save()
    ctx.strokeStyle = 'rgba(255,255,255,0.75)'
    ctx.lineWidth = 1.5 * ui
    const r = 22 * ui
    const { x, y } = pointer
    ctx.beginPath()
    ctx.arc(x, y, r, 0, Math.PI * 2)
    ctx.moveTo(x - r - 8 * ui, y)
    ctx.lineTo(x - r + 6 * ui, y)
    ctx.moveTo(x + r - 6 * ui, y)
    ctx.lineTo(x + r + 8 * ui, y)
    ctx.moveTo(x, y - r - 8 * ui)
    ctx.lineTo(x, y - r + 6 * ui)
    ctx.moveTo(x, y + r - 6 * ui)
    ctx.lineTo(x, y + r + 8 * ui)
    ctx.stroke()
    ctx.restore()
  }

  // signal static when switching cameras or booting up
  if (now < switchUntil || now < bootUntil) {
    ctx.save()
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    const bootK = now < bootUntil ? 1 : (switchUntil - now) / 380
    ctx.globalAlpha = clamp(0.35 + bootK, 0, 1)
    ctx.translate(-Math.random() * 256, -Math.random() * 256)
    ctx.fillStyle = ctx.createPattern(staticTex, 'repeat')!
    ctx.fillRect(0, 0, cssW + 256, cssH + 256)
    ctx.restore()
    ctx.save()
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    ctx.fillStyle = 'rgba(0,0,0,0.35)'
    for (let i = 0; i < 4; i++) ctx.fillRect(0, Math.random() * cssH, cssW, 3 + Math.random() * 16)
    ctx.restore()
  }
}

function frame(now: number) {
  const dt = Math.min((now - last) / 1000, 0.05)
  last = now
  const s = scene.value

  if (!paused.value) {
    t += dt
    const cycle = Math.floor(t / s.period)
    if (t % s.period >= s.alertTime && cycle !== lastAlertCycle) {
      lastAlertCycle = cycle
      if (detect.value) fireAlert()
    }
  }

  const manual = now < manualUntil || pointer !== null || dragging
  if (!manual && !paused.value && !reduced) {
    patrolT += dt
    targetPan = Math.sin(patrolT * 0.22) * MAXPAN * 0.75
  }
  pan += (targetPan - pan) * Math.min(1, dt * 3.2)

  draw(now)

  if (now >= bootUntil && !booted.value) booted.value = true
  if (!paused.value && visible) raf = requestAnimationFrame(frame)
  else raf = 0
}

function start() {
  if (raf || !visible) return
  last = performance.now()
  raf = requestAnimationFrame(frame)
}

function stop() {
  cancelAnimationFrame(raf)
  raf = 0
}

function onVisibility() {
  visible = document.visibilityState === 'visible'
  if (visible && !paused.value) start()
  else stop()
}

onMounted(() => {
  const c = canvasEl.value!
  ctx = c.getContext('2d')
  grain = makeGrain()
  staticTex = makeStatic()
  scan = makeScanlines()

  reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  coarse.value = window.matchMedia('(pointer: coarse)').matches

  if (reduced) {
    paused.value = true
    t = SCENES[0]!.showcaseT
    booted.value = true
  } else {
    bootUntil = performance.now() + 650
  }
  syncAlertCycle()

  clock.value = formatClock()
  clockTimer = setInterval(() => (clock.value = formatClock()), 1000)

  ro = new ResizeObserver(resize)
  ro.observe(c)
  resize()

  io = new IntersectionObserver((entries) => {
    const entry = entries[0]
    if (!entry) return
    visible = entry.isIntersecting && document.visibilityState === 'visible'
    if (visible && !paused.value) start()
    else stop()
  })
  io.observe(wrapEl.value!)
  document.addEventListener('visibilitychange', onVisibility)

  // redraw once fonts are ready so canvas labels use Plus Jakarta Sans (the site font)
  document.fonts?.ready.then(() => draw(performance.now()))

  if (!paused.value) start()
  else draw(performance.now())
})

onBeforeUnmount(() => {
  stop()
  ro?.disconnect()
  io?.disconnect()
  clearInterval(clockTimer)
  clearTimeout(alertTimer)
  document.removeEventListener('visibilitychange', onVisibility)
})
</script>

<template>
  <div ref="wrapEl" class="monitor on-dark">
    <div class="monitor__screen" :class="{ 'is-booted': booted, 'is-day': !night }">
      <canvas
        ref="canvasEl"
        class="monitor__canvas"
        role="img"
        :aria-label="`Demonstration camera feed: ${scene.name}, ${night ? 'night vision' : 'daylight'} view${detect ? ' with smart detection' : ''}.`"
        @pointermove="onPointerMove"
        @pointerdown="onPointerDown"
        @pointerup="onPointerUp"
        @pointercancel="onPointerUp"
        @pointerleave="onPointerLeave"
      />

      <div class="osd" aria-hidden="true">
        <span class="osd__tl"><strong>{{ scene.cam }}</strong> {{ scene.name }}</span>
        <span class="osd__tr">{{ clock }}</span>
        <span class="osd__bl"><i class="osd__rec" :class="{ 'is-paused': paused }" />{{ paused ? 'PAUSED' : 'REC' }}</span>
        <span class="osd__br">{{ scene.meta }} 25fps<template v-if="night"> IR</template></span>
      </div>

      <Transition name="alert">
        <div v-if="alertOn" class="alert" aria-hidden="true">
          <span class="alert__icon"><UiIcon name="bell" :size="18" /></span>
          <span class="alert__body">
            <strong>{{ alertText }}</strong>
            <span>Sent to your phone at {{ alertTime }}</span>
          </span>
        </div>
      </Transition>
    </div>

    <div class="monitor__bar">
      <div class="cams" role="group" aria-label="Choose a camera">
        <button
          v-for="(s, i) in SCENES"
          :key="s.id"
          type="button"
          class="cam"
          :aria-pressed="sceneIndex === i"
          @click="selectScene(i)"
        >
          <span class="cam__dot" />
          {{ s.name }}
        </button>
      </div>

      <div class="toggles">
        <button type="button" class="toggle" :aria-pressed="night" @click="toggleNight">
          <UiIcon :name="night ? 'moon' : 'sun'" :size="18" />
          Night vision
        </button>
        <button type="button" class="toggle" :aria-pressed="detect" @click="toggleDetect">
          <UiIcon name="target" :size="18" />
          Smart detection
        </button>
        <button type="button" class="toggle toggle--icon" @click="togglePause">
          <UiIcon :name="paused ? 'play' : 'pause'" :size="18" />
          <span class="visually-hidden">{{ paused ? 'Play the demo feed' : 'Pause the demo feed' }}</span>
        </button>
      </div>
    </div>

    <p class="monitor__hint">
      {{ coarse ? 'Drag across the picture to pan the camera.' : 'Move your pointer over the picture to pan the camera.' }}
      This is a demo feed drawn live in your browser.
    </p>
  </div>
</template>

<style scoped>
.monitor {
  background: linear-gradient(180deg, #262a30, var(--night-2) 40%);
  border: 1px solid var(--night-line);
  border-radius: var(--radius-lg);
  padding: 10px;
  color: #fff;
  box-shadow:
    0 1px 0 rgba(255, 255, 255, 0.08) inset,
    0 50px 90px -40px rgba(0, 0, 0, 0.75),
    0 0 80px -20px rgba(90, 117, 144, 0.25);
}

.monitor__screen {
  position: relative;
  aspect-ratio: 5 / 3;
  border-radius: 6px;
  overflow: hidden;
  background: #070a0c;
}

.monitor__canvas {
  width: 100%;
  height: 100%;
  touch-action: pan-y;
  cursor: crosshair;
}

/* on-screen display, styled like a recorder overlay */
.osd {
  position: absolute;
  inset: 0;
  pointer-events: none;
  font-family: var(--font-body);
  font-weight: 600;
  font-size: clamp(0.75rem, 0.6rem + 0.5vw, 1rem);
  font-variant-numeric: tabular-nums;
  color: #fff;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.8);
  opacity: 0;
  transition: opacity 0.4s ease 0.1s;
}
.is-booted .osd {
  opacity: 1;
}
.osd > span {
  position: absolute;
  display: inline-flex;
  align-items: center;
  gap: 0.45em;
}
.osd strong {
  font-weight: 700;
  color: #fff;
}
.osd__tl {
  top: 0.8em;
  left: 0.9em;
}
.osd__tr {
  top: 0.8em;
  right: 0.9em;
  white-space: pre;
}
.osd__bl {
  bottom: 0.8em;
  left: 0.9em;
}
.osd__br {
  bottom: 0.8em;
  right: 0.9em;
}
.osd__rec {
  width: 0.7em;
  height: 0.7em;
  border-radius: 50%;
  background: var(--rec);
  animation: blink 1.2s steps(2, start) infinite;
}
.osd__rec.is-paused {
  animation: none;
  background: #9aa3a8;
}
@keyframes blink {
  to {
    visibility: hidden;
  }
}

/* phone-style notification when a rule is triggered */
.alert {
  position: absolute;
  top: 2.6em;
  right: 0.9em;
  display: flex;
  gap: 0.7rem;
  align-items: flex-start;
  max-width: min(19rem, 70%);
  padding: 0.7rem 0.85rem;
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.96);
  color: var(--ink);
  box-shadow: 0 10px 24px rgba(0, 0, 0, 0.35);
  font-size: 0.875rem;
  line-height: 1.3;
}
.alert__icon {
  display: grid;
  place-items: center;
  flex: none;
  width: 32px;
  height: 32px;
  border-radius: 8px;
  background: var(--rec);
  color: #fff;
}
.alert__body {
  display: grid;
  gap: 0.1rem;
}
.alert__body span {
  color: var(--steel);
  font-size: 0.8125rem;
}
.alert-enter-active,
.alert-leave-active {
  transition:
    transform 0.28s cubic-bezier(0.2, 0.8, 0.2, 1),
    opacity 0.28s ease;
}
.alert-enter-from,
.alert-leave-to {
  transform: translateY(-10px);
  opacity: 0;
}

/* controls under the screen */
.monitor__bar {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 0.6rem 1rem;
  padding: 0.75rem 0.25rem 0.25rem;
}

.cams,
.toggles {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
}

.cam,
.toggle {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  min-height: 40px;
  padding: 0.4rem 0.8rem;
  border: 1px solid rgba(255, 255, 255, 0.18);
  border-radius: var(--radius-sm);
  background: transparent;
  color: #d8e0e4;
  font-size: 0.9375rem;
  font-weight: 500;
  cursor: pointer;
  transition:
    background-color 0.15s ease,
    border-color 0.15s ease,
    color 0.15s ease;
}
.cam:hover,
.toggle:hover {
  border-color: rgba(255, 255, 255, 0.45);
  color: #fff;
}
.cam[aria-pressed='true'] {
  background: #fff;
  border-color: #fff;
  color: var(--night);
}
.cam__dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #6b7880;
}
.cam[aria-pressed='true'] .cam__dot {
  background: var(--rec);
}
.toggle[aria-pressed='true'] {
  border-color: rgba(255, 255, 255, 0.7);
  background: rgba(255, 255, 255, 0.1);
  color: #fff;
}
.toggle--icon {
  padding-inline: 0.6rem;
}

.monitor__hint {
  padding: 0.35rem 0.3rem 0.2rem;
  font-size: 0.8125rem;
  color: var(--on-night-muted);
}

@media (max-width: 560px) {
  .monitor {
    padding: 6px;
    border-radius: 10px;
  }
  .cam,
  .toggle {
    font-size: 0.875rem;
    padding-inline: 0.65rem;
  }
  .alert {
    top: 2.3em;
    font-size: 0.8125rem;
    padding: 0.55rem 0.7rem;
  }
  .alert__icon {
    width: 28px;
    height: 28px;
  }
}
</style>
