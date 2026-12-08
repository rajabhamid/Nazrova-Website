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
  <section class="section places" aria-labelledby="places-title">
    <div class="container">
      <div class="section-head">
        <h2 id="places-title">Security for every space</h2>
        <p>
          Every building is different. Choose the one closest to yours to see a typical Nazrova setup. We
          fine-tune it during the free site survey.
        </p>
      </div>

      <div class="places__layout">
        <div class="places__tabs" role="tablist" aria-label="Property type" aria-orientation="vertical">
          <button
            v-for="(p, i) in places"
            :id="`tab-${p.id}`"
            :key="p.id"
            ref="tabRefs"
            role="tab"
            type="button"
            class="tab"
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
              variant="ink"
            />
          </div>
        </Transition>
      </div>
    </div>
  </section>
</template>

<style scoped>
.places {
  background: var(--fog);
}

.places__layout {
  display: grid;
  grid-template-columns: minmax(200px, 3fr) minmax(0, 9fr);
  gap: 2rem clamp(2rem, 1rem + 4vw, 5rem);
  align-items: start;
}

.places__tabs {
  display: flex;
  flex-direction: column;
  border-left: 2px solid #c9d4de;
}

.tab {
  position: relative;
  text-align: left;
  padding: 0.85rem 1.1rem;
  margin-left: -2px;
  border: 0;
  border-left: 4px solid transparent;
  background: transparent;
  font-family: var(--font-display);
  font-size: var(--fs-md);
  font-weight: 600;
  line-height: 1.15;
  color: var(--steel);
  cursor: pointer;
}
.tab:hover {
  color: var(--ink);
}
.tab[aria-selected='true'] {
  color: var(--ink);
  border-left-color: var(--night);
  background: var(--white);
  border-radius: 0 var(--radius-sm) var(--radius-sm) 0;
}

.panel {
  max-width: 48rem;
}
.panel:focus-visible {
  outline-offset: 8px;
}

.panel__title {
  font-size: var(--fs-xl);
  line-height: 1.08;
  max-width: 24ch;
}

.panel__text {
  margin-top: 1rem;
  color: var(--steel);
  font-size: var(--fs-md);
  line-height: 1.45;
  max-width: 40rem;
}

.panel h4 {
  font-family: var(--font-body);
  font-size: 1rem;
  font-weight: 600;
  margin-bottom: 0.75rem;
}

.panel__cols {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
  margin-top: 2rem;
  padding-top: 1.75rem;
  border-top: 1px solid var(--line);
}

.ticks {
  list-style: none;
  padding: 0;
  margin: 0;
  display: grid;
  gap: 0.55rem;
}
.ticks li {
  display: grid;
  grid-template-columns: 18px 1fr;
  gap: 0.6rem;
}
.ticks svg {
  margin-top: 0.2rem;
  color: var(--slate);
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
  gap: 0.7rem;
  padding: 0.35rem 0.9rem 0.35rem 0.35rem;
  border: 1px solid var(--line);
  border-radius: var(--radius-md);
  background: var(--white);
  text-decoration: none;
  font-weight: 500;
  font-size: 0.9375rem;
  line-height: 1.25;
  max-width: 20rem;
}
.mini:hover {
  border-color: var(--night);
}
.mini__img {
  display: block;
  flex: none;
  width: 56px;
  height: 42px;
  border-radius: 6px;
  background: #fff;
  overflow: hidden;
}

.panel-enter-active,
.panel-leave-active {
  transition:
    opacity 0.18s ease,
    transform 0.18s ease;
}
.panel-enter-from {
  opacity: 0;
  transform: translateY(6px);
}
.panel-leave-to {
  opacity: 0;
}

@media (max-width: 860px) {
  .places__layout {
    grid-template-columns: 1fr;
  }
  .places__tabs {
    flex-direction: row;
    overflow-x: auto;
    border-left: 0;
    border-bottom: 2px solid var(--line);
    scrollbar-width: none;
    margin-inline: calc(var(--gutter) * -1);
    padding-inline: var(--gutter);
  }
  .tab {
    flex: none;
    margin-left: 0;
    margin-bottom: -2px;
    border-left: 0;
    border-bottom: 4px solid transparent;
    font-size: 1.125rem;
    padding: 0.75rem 0.9rem;
    white-space: nowrap;
  }
  .tab[aria-selected='true'] {
    border-bottom-color: var(--night);
    background: none;
  }
}
@media (max-width: 560px) {
  .panel__cols {
    grid-template-columns: 1fr;
  }
}
</style>
