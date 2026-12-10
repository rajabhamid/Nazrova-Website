<script setup lang="ts">
/**
 * "What your cameras do in 24 hours": a light daytime panel and a dark night-time
 * panel, each a short timeline. When the panels scroll into view a line runs down
 * the day timeline, then the night one, lighting each moment's dot as it passes.
 * Content lives in app/data/content.ts (dayIntro, dayMoments).
 */
import { dayIntro, dayMoments } from '~/data/content'

const halves = [
  { key: 'day', icon: 'sun', ...dayMoments.day },
  { key: 'night', icon: 'moon', ...dayMoments.night }
]
</script>

<template>
  <section class="section clock" aria-labelledby="clock-title">
    <div class="container">
      <div class="clock__head">
        <h2 id="clock-title" v-reveal>{{ dayIntro.title }}</h2>
        <p v-reveal="100" class="lede">{{ dayIntro.text }}</p>
      </div>

      <div v-reveal="150" class="clock__strip">
        <div
          v-for="(h, hi) in halves"
          :key="h.key"
          class="half"
          :class="[`half--${h.key}`, { 'on-dark': h.key === 'night' }]"
          :style="{ '--half': hi }"
        >
          <p class="half__head">
            <span class="half__icon" aria-hidden="true"><UiIcon :name="h.icon" :size="20" /></span>
            <span class="half__label">{{ h.label }}</span>
            <span class="half__hours">{{ h.hours }}</span>
          </p>

          <ol class="moments">
            <li v-for="(m, i) in h.moments" :key="m.time" class="moment" :style="{ '--i': i }">
              <time class="moment__time" :datetime="m.time">{{ m.time }}</time>
              <span class="moment__dot" aria-hidden="true" />
              <div class="moment__body">
                <h3 class="moment__title">{{ m.title }}</h3>
                <p class="moment__text">{{ m.text }}</p>
              </div>
            </li>
          </ol>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.clock {
  background: var(--white);
}

.clock__head {
  display: grid;
  grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
  gap: 1.25rem clamp(2rem, 1rem + 5vw, 6rem);
  align-items: end;
  margin-bottom: clamp(2.5rem, 2rem + 2.5vw, 4rem);
}
.clock__head h2 {
  max-width: 14ch;
}

/* One strip, split into day and night */
.clock__strip {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  border-radius: 24px;
  overflow: hidden;
}

.half {
  --time-w: 4.5rem;
  --rail-w: 24px;
  --col-gap: 0.9rem;
  position: relative;
  padding: clamp(1.75rem, 1rem + 2.6vw, 3.5rem);
}

/* Daytime: soft daylight on Fog */
.half--day {
  --rail: #c9d4de;
  --fill: var(--night);
  --dot-off: #eef2f5;
  background:
    radial-gradient(70% 60% at 0% 0%, rgba(255, 255, 255, 0.45), transparent 70%),
    linear-gradient(165deg, #eef2f5 20%, #dfe7ee 100%);
  color: var(--ink);
}

/* Night-time: Night with the faint infrared glow used across the site */
.half--night {
  --rail: rgba(255, 255, 255, 0.16);
  --fill: var(--ir);
  --dot-off: var(--night);
  background:
    radial-gradient(70% 60% at 100% 0%, var(--ir-glow), transparent 70%),
    linear-gradient(165deg, #252a30, var(--night) 45%, var(--ink) 100%);
  color: #fff;
}

.half__head {
  display: flex;
  align-items: center;
  gap: 0.7rem;
  margin-bottom: clamp(1.75rem, 1.2rem + 1.6vw, 2.75rem);
  padding-bottom: 1.25rem;
  border-bottom: 1px solid var(--rail);
}
.half__icon {
  display: grid;
  place-items: center;
  width: 38px;
  height: 38px;
  border-radius: 50%;
  flex: none;
}
.half--day .half__icon {
  background: #fff;
  color: var(--ink);
  box-shadow: 0 1px 2px rgba(18, 20, 23, 0.08);
}
.half--night .half__icon {
  background: rgba(255, 255, 255, 0.08);
  color: var(--mist);
}
.half__label {
  font-size: var(--fs-md);
  font-weight: 700;
  letter-spacing: -0.015em;
}
.half__hours {
  margin-left: auto;
  font-size: var(--fs-sm);
  font-weight: 500;
  font-variant-numeric: tabular-nums;
  color: var(--steel);
}
.half--night .half__hours {
  color: var(--on-night-muted);
}

/* ---------- timeline ---------- */
.moments {
  --gap: clamp(1.75rem, 1.2rem + 1.4vw, 2.5rem);
  --dot-y: calc(0.6rem + 7px); /* centre of a dot from the top of its row */
  --step: 0.42s; /* time the line takes from one moment to the next */
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: var(--gap);
}

.moment {
  position: relative;
  display: grid;
  grid-template-columns: var(--time-w) var(--rail-w) minmax(0, 1fr);
  grid-template-areas: 'time dot body';
  column-gap: var(--col-gap);
  align-items: start;
}

/* The rail runs from each dot to the next one; a line fills it as the day goes by */
.moment:not(:last-child)::before,
.moment:not(:last-child)::after {
  content: '';
  position: absolute;
  top: var(--dot-y);
  bottom: calc(-1 * (var(--gap) + var(--dot-y)));
  left: calc(var(--rail-x, var(--time-w) + var(--col-gap)) + var(--rail-w) / 2 - 1px);
  width: 2px;
  background: var(--rail);
}
.moment:not(:last-child)::after {
  background: var(--fill);
  transform-origin: top;
  transition: transform var(--step) linear;
  transition-delay: calc(0.45s + var(--half) * 1.3s + var(--i) * var(--step));
}
.moment__time {
  grid-area: time;
}
.moment__dot {
  grid-area: dot;
}
.moment__body {
  grid-area: body;
}

.moment__time {
  font-size: 1.25rem;
  font-weight: 700;
  line-height: 1.5;
  letter-spacing: -0.01em;
  font-variant-numeric: tabular-nums;
}

.moment__dot {
  position: relative;
  z-index: 1;
  justify-self: center;
  width: 14px;
  height: 14px;
  margin-top: 0.6rem;
  border-radius: 50%;
  background: var(--signal);
  border: 3px solid var(--signal);
  box-shadow: 0 0 0 4px var(--dot-off);
  transition:
    background-color 0.3s ease,
    border-color 0.3s ease;
  transition-delay: calc(0.45s + var(--half) * 1.3s + var(--i) * var(--step));
}

.moment__title {
  font-size: var(--fs-md);
  line-height: 1.5;
  letter-spacing: -0.015em;
}

.moment__text {
  margin-top: 0.3rem;
  color: var(--steel);
  max-width: 36ch;
}
.half--night .moment__text {
  color: var(--on-night-muted);
}

/* Before the strip comes into view: rail empty, dots unlit */
.reveal-on .clock__strip:not(.is-revealed) .moment::after {
  transform: scaleY(0);
}
.reveal-on .clock__strip:not(.is-revealed) .moment__dot {
  background: var(--dot-off);
  border-color: var(--rail);
}

@media (max-width: 960px) {
  .clock__head {
    grid-template-columns: 1fr;
  }
  .clock__strip {
    grid-template-columns: 1fr;
    border-radius: 20px;
  }
}

/* Phones: the time sits above each title so the text gets the full width */
@media (max-width: 560px) {
  .half {
    --rail-w: 18px;
    --col-gap: 0.8rem;
    --rail-x: 0px;
    padding: 1.5rem 1.25rem 1.75rem;
  }
  .moment {
    grid-template-columns: var(--rail-w) minmax(0, 1fr);
    grid-template-areas:
      'dot time'
      '. body';
  }
  .moment__time {
    font-size: 1rem;
    line-height: 1.6;
    color: var(--steel);
  }
  .half--night .moment__time {
    color: var(--on-night-muted);
  }
  .moment__dot {
    margin-top: 0.4rem;
  }
  .moments {
    --dot-y: calc(0.4rem + 7px);
  }
  .moment__text {
    max-width: none;
  }
}
</style>
