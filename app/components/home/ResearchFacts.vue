<script setup lang="ts">
import { research } from '~/data/content'

withDefaults(defineProps<{ title?: string; intro?: string }>(), {
  title: 'Why more properties are adding cameras',
  intro:
    'Cameras are no longer only for banks and big stores. Prices have fallen, picture quality has jumped and the evidence on deterrence is consistent. Here is what the research says.'
})
</script>

<template>
  <section class="section facts" aria-labelledby="facts-title">
    <div class="container facts__grid">
      <div class="facts__head">
        <h2 id="facts-title">{{ title }}</h2>
        <p class="lede">{{ intro }}</p>
      </div>

      <ul class="facts__list">
        <li v-for="f in research" :key="f.statement" class="fact">
          <p class="fact__statement">{{ f.statement }}</p>
          <p class="fact__detail">{{ f.detail }}</p>
          <p class="fact__source">
            Source:
            <a :href="f.url" target="_blank" rel="noopener">{{ f.source }}</a>
          </p>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.facts__grid {
  display: grid;
  grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
  gap: 3rem clamp(2rem, 1rem + 5vw, 6rem);
  align-items: start;
}

.facts__head {
  position: sticky;
  top: calc(var(--header-h) + 2rem);
}
.facts__head .lede {
  margin-top: 1.25rem;
}

.facts__list {
  list-style: none;
  margin: 0;
  padding: 0;
}

.fact {
  padding-block: 2rem;
  border-top: 2px solid var(--ink);
}
.fact + .fact {
  border-top: 1px solid var(--line);
}
.fact:first-child {
  padding-top: 1.5rem;
}

.fact__statement {
  font-family: var(--font-display);
  font-weight: 600;
  font-size: var(--fs-xl);
  line-height: 1.08;
  max-width: 30ch;
}

.fact__detail {
  margin-top: 0.85rem;
  color: var(--steel);
  max-width: 36rem;
}

.fact__source {
  margin-top: 0.85rem;
  font-size: var(--fs-sm);
  color: var(--steel);
}
.fact__source a {
  color: var(--ink);
  text-underline-offset: 3px;
}

@media (max-width: 860px) {
  .facts__grid {
    grid-template-columns: 1fr;
  }
  .facts__head {
    position: static;
  }
}
</style>
