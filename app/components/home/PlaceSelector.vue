<script setup lang="ts">
import { places } from '~/data/content'
import { getProduct } from '~/data/products'

const active = ref(0)
const tabRefs = ref<HTMLButtonElement[]>([])
const place = computed(() => places[active.value] ?? places[0]!)
const recommended = computed(() => place.value.products.map((s) => getProduct(s)).filter(Boolean))

function onKey(e: KeyboardEvent, i: number) {
  const keys = ['ArrowDown', 'ArrowRight', 'ArrowUp', 'ArrowLeft', 'Home', 'End']
  if (!keys.includes(e.key)) return
  e.preventDefault()
  let next = i
  if (e.key === 'ArrowDown' || e.key === 'ArrowRight') next = (i + 1) % places.length
  if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') next = (i - 1 + places.length) % places.length
  if (e.key === 'Home') next = 0
  if (e.key === 'End') next = places.length - 1
  active.value = next
  tabRefs.value[next]?.focus()
}
</script>

<template>
  <section class="section places on-dark" aria-labelledby="places-title">
    <div class="container">
      <div class="section-head places__head">
        <h2 id="places-title" v-reveal>Security for every space</h2>
        <p v-reveal="100">
          Every building is different. Choose the one closest to yours to see a typical Nazrova setup. We
          fine-tune it during the free site survey.
        </p>
      </div>

      <div v-reveal="180" class="places__layout">
        <div class="places__tabs" role="tablist" aria-label="Property type" aria-orientation="vertical">
          <button
            v-for="(p, i) in places"
            :id="`tab-${p.id}`"
            :key="p.id"
            ref="tabRefs"
            role="tab"
            type="button"
            class="tab lockon"
            :class="{ 'is-locked': active === i }"
            :aria-selected="active === i"
            :aria-controls="`panel-${p.id}`"
            :tabindex="active === i ? 0 : -1"
            @click="active = i"
            @keydown="onKey($event, i)"
          >
            {{ p.label }}
          </button>
        </div>

        <Transition name="panel" mode="out-in">
          <div
            :id="`panel-${place.id}`"
            :key="place.id"
            class="panel"
            role="tabpanel"
            :aria-labelledby="`tab-${place.id}`"
            tabindex="0"
          >
            <h3 class="panel__title">{{ place.title }}</h3>
            <p class="panel__text">{{ place.text }}</p>

            <div class="panel__cols">
              <div>
                <h4>A typical setup</h4>
                <ul class="ticks">
                  <li v-for="s in place.setup" :key="s"><UiIcon name="check" :size="18" />{{ s }}</li>
                </ul>
              </div>
              <div>
                <h4>What you gain</h4>
                <ul class="ticks">
                  <li v-for="g in place.gains" :key="g"><UiIcon name="check" :size="18" />{{ g }}</li>
                </ul>
              </div>
            </div>

            <div class="panel__products">
              <h4>Cameras we often use here</h4>
              <ul>
                <li v-for="p in recommended" :key="p!.slug">
                  <NuxtLink :to="`/products/${p!.slug}`" class="mini">
                    <span class="mini__img"><ProductImage :product="p!" /></span>
                    <span>{{ p!.name }}</span>
                  </NuxtLink>
                </li>
              </ul>
            </div>

            <WaButton
              :message="`Hi Nazrova, I'd like advice on a CCTV setup for ${place.label.toLowerCase()}.`"
              label="Ask about this setup"
              variant="light"
            />
          </div>
        </Transition>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* A dark "control room" chapter between the light day-and-night and value sections */
.places {
  position: relative;
  background-color: var(--night);
  background-image: radial-gradient(50% 60% at 85% 20%, var(--ir-glow), transparent 70%);
  color: #fff;
}

.places__head h2 {
  color: #fff;
}
.places__head p {
  color: var(--on-night-muted);
}

.places__layout {
  display: grid;
  grid-template-columns: minmax(220px, 3fr) minmax(0, 9fr);
  gap: 2rem clamp(2rem, 1rem + 4vw, 5rem);
  align-items: start;
}

.places__tabs {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}

.tab {
  --lock-inset: -1px;
  position: relative;
  text-align: left;
  padding: 0.85rem 1.1rem;
  border: 0;
  border-radius: var(--radius-sm);
  background: transparent;
  font-family: var(--font-body);
  font-size: var(--fs-md);
  font-weight: 600;
  line-height: 1.15;
  color: var(--on-night-muted);
  cursor: pointer;
  transition:
    color 0.2s ease,
    background-color 0.2s ease;
}
.tab:hover {
  color: #fff;
  background: rgba(255, 255, 255, 0.04);
}
.tab[aria-selected='true'] {
  color: #fff;
  background: rgba(255, 255, 255, 0.07);
}
/* the lock-on corners only mark the selected tab, not every hover */
.tab:not(.is-locked):hover::before,
.tab:not(.is-locked):focus-within::before {
  opacity: 0;
}

.panel {
  max-width: 50rem;
}
.panel:focus-visible {
  outline-offset: 8px;
}

.panel__title {
  font-size: var(--fs-xl);
  line-height: 1.1;
  max-width: 24ch;
  color: #fff;
}

.panel__text {
  margin-top: 1rem;
  color: var(--on-night-muted);
  font-size: var(--fs-md);
  line-height: 1.5;
  max-width: 40rem;
}

.panel h4 {
  font-size: 1rem;
  font-weight: 650;
  margin-bottom: 0.8rem;
  color: #fff;
}

.panel__cols {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
  margin-top: 2rem;
  padding-top: 1.75rem;
  border-top: 1px solid var(--night-line);
}

.ticks {
  list-style: none;
  padding: 0;
  margin: 0;
  display: grid;
  gap: 0.6rem;
  color: var(--on-night);
}
.ticks li {
  display: grid;
  grid-template-columns: 18px 1fr;
  gap: 0.6rem;
}
.ticks svg {
  margin-top: 0.25rem;
  color: var(--ir);
}

.panel__products {
  margin: 2rem 0;
}
.panel__products ul {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
}

.mini {
  display: inline-flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.4rem 1rem 0.4rem 0.4rem;
  border: 1px solid var(--night-line);
  border-radius: var(--radius-md);
  background: var(--night-2);
  color: var(--on-night);
  text-decoration: none;
  font-weight: 500;
  font-size: 0.9375rem;
  line-height: 1.25;
  max-width: 21rem;
  transition:
    border-color 0.2s ease,
    color 0.2s ease;
}
.mini:hover {
  border-color: rgba(255, 255, 255, 0.4);
  color: #fff;
}
.mini__img {
  display: block;
  flex: none;
  width: 60px;
  height: 44px;
  border-radius: 6px;
  background: #fff;
  overflow: hidden;
}

/* Switching property type: the new setup pulls into focus */
.panel-enter-active {
  transition:
    opacity 0.35s ease,
    filter 0.45s var(--ease-out),
    transform 0.45s var(--ease-out);
}
.panel-leave-active {
  transition:
    opacity 0.15s ease,
    filter 0.15s ease;
}
.panel-enter-from {
  opacity: 0;
  filter: blur(8px);
  transform: translateY(8px);
}
.panel-leave-to {
  opacity: 0;
  filter: blur(4px);
}

@media (max-width: 860px) {
  .places__layout {
    grid-template-columns: 1fr;
  }
  .places__tabs {
    flex-direction: row;
    overflow-x: auto;
    scrollbar-width: none;
    margin-inline: calc(var(--gutter) * -1);
    padding: 0.5rem var(--gutter);
  }
  .places__tabs::-webkit-scrollbar {
    display: none;
  }
  .tab {
    --lock-inset: 0px;
    flex: none;
    font-size: 1.0625rem;
    padding: 0.7rem 1rem;
    white-space: nowrap;
  }
}
@media (max-width: 560px) {
  .panel__cols {
    grid-template-columns: 1fr;
  }
}
</style>
