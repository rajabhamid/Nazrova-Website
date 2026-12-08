<script setup lang="ts">
import { faqs } from '~/data/content'
</script>

<template>
  <section class="section faq" aria-labelledby="faq-title">
    <div class="container faq__grid">
      <div>
        <h2 id="faq-title">Questions we hear every week</h2>
        <p class="lede faq__lede">
          Something else on your mind? Ask us on WhatsApp. A real person from our team replies.
        </p>
        <WaButton class="faq__cta" variant="outline" message="Hi Nazrova, I have a question about CCTV." label="Ask a question" />
      </div>
      <div class="faq__list">
        <details v-for="f in faqs" :key="f.q" class="faq__item">
          <summary>
            <span>{{ f.q }}</span>
            <UiIcon name="chevron" :size="22" />
          </summary>
          <p>{{ f.a }}</p>
        </details>
      </div>
    </div>
  </section>
</template>

<style scoped>
.faq__grid {
  display: grid;
  grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
  gap: 2.5rem clamp(2rem, 1rem + 5vw, 6rem);
  align-items: start;
}

.faq__lede {
  margin-top: 1.25rem;
}
.faq__cta {
  margin-top: 1.75rem;
}

.faq__list {
  border-top: 2px solid var(--night);
}

.faq__item {
  border-bottom: 1px solid var(--line);
}

.faq__item summary {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1.5rem;
  padding: 1.25rem 0;
  cursor: pointer;
  list-style: none;
  font-weight: 600;
  font-size: 1.1875rem;
  line-height: 1.3;
}
.faq__item summary::-webkit-details-marker {
  display: none;
}
.faq__item summary svg {
  flex: none;
  transition: transform 0.2s ease;
}
.faq__item[open] summary svg {
  transform: rotate(180deg);
}
.faq__item summary:hover span {
  text-decoration: underline;
  text-decoration-color: var(--signal);
  text-decoration-thickness: 2px;
  text-underline-offset: 4px;
}

.faq__item p {
  padding: 0 2.5rem 1.5rem 0;
  color: var(--steel);
  max-width: 42rem;
}

@media (max-width: 860px) {
  .faq__grid {
    grid-template-columns: 1fr;
  }
}
</style>
