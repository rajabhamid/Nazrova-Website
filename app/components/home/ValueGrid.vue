<script setup lang="ts">
import { values } from '~/data/content'
</script>

<template>
  <section class="section value" aria-labelledby="value-title">
    <div class="container">
      <div class="value__head">
        <h2 id="value-title" v-reveal>What a camera system adds to your property</h2>
        <p v-reveal="100" class="lede">
          Security is the obvious benefit. Owners usually find the cameras earn their place in other ways too.
        </p>
      </div>

      <dl v-reveal="150" class="value__grid">
        <div v-for="v in values" :key="v.title" class="value__item lockon">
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
.value__head {
  display: grid;
  grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
  gap: 1.25rem clamp(2rem, 1rem + 5vw, 6rem);
  align-items: end;
  margin-bottom: clamp(2.5rem, 2rem + 2.5vw, 4.5rem);
}
.value__head h2 {
  max-width: 17ch;
}

.value__grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 0;
  margin: 0;
  border-top: 2px solid var(--ink);
}

.value__item {
  --lock-inset: 10px;
  padding: 2.25rem clamp(1.25rem, 0.5rem + 2.4vw, 2.75rem) 2.5rem;
  border-bottom: 1px solid var(--line);
  transition: background-color 0.25s ease;
}
.value__item:not(:nth-child(3n + 1)) {
  border-left: 1px solid var(--line);
}
.value__item:hover {
  background: var(--fog);
}

.value__item dt {
  display: flex;
  align-items: center;
  gap: 0.85rem;
  font-family: var(--font-body);
  font-weight: 650;
  font-size: var(--fs-lg);
  line-height: 1.15;
  letter-spacing: -0.015em;
}

.value__icon {
  display: grid;
  place-items: center;
  width: 46px;
  height: 46px;
  flex: none;
  border-radius: var(--radius-md);
  background: var(--night);
  color: #fff;
}

.value__item dd {
  margin: 1rem 0 0;
  color: var(--steel);
  max-width: 34ch;
}

@media (max-width: 900px) {
  .value__head {
    grid-template-columns: 1fr;
  }
  .value__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .value__item:not(:nth-child(3n + 1)) {
    border-left: 0;
  }
  .value__item:nth-child(2n) {
    border-left: 1px solid var(--line);
  }
}
@media (max-width: 560px) {
  .value__grid {
    grid-template-columns: 1fr;
  }
  .value__item,
  .value__item:nth-child(2n) {
    border-left: 0;
    padding-inline: 0;
  }
  .value__item:hover {
    background: none;
  }
}
</style>
