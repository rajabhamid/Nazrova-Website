<script setup lang="ts">
import { values } from '~/data/content'
</script>

<template>
  <section class="section value" aria-labelledby="value-title">
    <div class="container">
      <div class="section-head">
        <h2 id="value-title">What a camera system adds to your property</h2>
        <p>
          Security is the obvious benefit. Owners usually find the cameras earn their place in other ways too.
        </p>
      </div>

      <dl class="value__grid">
        <div v-for="v in values" :key="v.title" class="value__item">
          <dt>
            <span class="value__icon"><UiIcon :name="v.icon" :size="22" /></span>
            {{ v.title }}
          </dt>
          <dd>{{ v.text }}</dd>
        </div>
      </dl>
    </div>
  </section>
</template>

<style scoped>
.value__grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 0;
  margin: 0;
  border-top: 1px solid var(--line);
}

.value__item {
  padding: 2rem clamp(1rem, 0.5rem + 2vw, 2.5rem) 2.25rem 0;
  border-bottom: 1px solid var(--line);
}
.value__item:not(:nth-child(3n + 1)) {
  padding-left: clamp(1rem, 0.5rem + 2vw, 2.5rem);
  border-left: 1px solid var(--line);
}

.value__item dt {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  font-family: var(--font-display);
  font-weight: 600;
  font-size: var(--fs-lg);
  line-height: 1.1;
}

.value__icon {
  display: grid;
  place-items: center;
  width: 42px;
  height: 42px;
  flex: none;
  border-radius: var(--radius-md);
  background: var(--fog);
  color: var(--slate);
}

.value__item dd {
  margin: 0.9rem 0 0;
  color: var(--steel);
  max-width: 34ch;
}

@media (max-width: 900px) {
  .value__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .value__item:not(:nth-child(3n + 1)) {
    padding-left: 0;
    border-left: 0;
  }
  .value__item:nth-child(2n) {
    padding-left: clamp(1rem, 0.5rem + 2vw, 2.5rem);
    border-left: 1px solid var(--line);
  }
}
@media (max-width: 560px) {
  .value__grid {
    grid-template-columns: 1fr;
  }
  .value__item:nth-child(2n) {
    padding-left: 0;
    border-left: 0;
  }
}
</style>
