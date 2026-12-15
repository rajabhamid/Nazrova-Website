<script setup lang="ts">
import { faqs } from '~/data/content'

/**
 * Only one answer is open at a time. The shared `name` attribute does this natively in current
 * browsers; this handler does the same in browsers that do not support it yet.
 */
function closeOthers(event: Event) {
  const opened = event.target as HTMLDetailsElement
  if (!opened.open) return
  opened.parentElement?.querySelectorAll<HTMLDetailsElement>('details[open]').forEach((item) => {
    if (item !== opened) item.open = false
  })
}
</script>

<template>
  <section class="section faq" aria-labelledby="faq-title">
    <div class="container faq__grid">
      <div class="faq__intro">
        <h2 id="faq-title" v-reveal>Questions we hear every week</h2>
        <p v-reveal="100" class="lede faq__lede">
          Something else on your mind? Ask us on WhatsApp. A real person from our team replies.
        </p>
        <WaButton class="faq__cta" variant="outline" message="Hi Nazrova, I have a question about CCTV." label="Ask a question" />
      </div>
      <div v-reveal="150" class="faq__list">
        <details v-for="f in faqs" :key="f.q" class="faq__item" name="faq" @toggle="closeOthers">
          <summary>
            <span>{{ f.q }}</span>
            <UiIcon name="chevron" :size="22" />
          </summary>
          <div class="faq__answer"><p>{{ f.a }}</p></div>
        </details>
      </div>
    </div>
  </section>
</template>

<style scoped>
.faq {
  background: var(--fog);
}

.faq__grid {
  display: grid;
  grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
  gap: 2.5rem clamp(2rem, 1rem + 5vw, 6rem);
  align-items: start;
}

.faq__intro {
  position: sticky;
  top: calc(var(--header-h) + 2rem);
}
.faq__intro h2 {
  max-width: 12ch;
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
  border-bottom: 1px solid #d3dce4;
}

/* Answers open smoothly where the browser supports animating to auto height */
.faq__item {
  interpolate-size: allow-keywords;
}
.faq__item::details-content {
  block-size: 0;
  overflow: hidden;
  transition:
    block-size 0.35s var(--ease-out),
    content-visibility 0.35s allow-discrete;
}
.faq__item[open]::details-content {
  block-size: auto;
}

.faq__item summary {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1.5rem;
  padding: 1.4rem 0;
  cursor: pointer;
  list-style: none;
  font-weight: 650;
  font-size: var(--fs-md);
  line-height: 1.3;
  letter-spacing: -0.01em;
}
.faq__item summary::-webkit-details-marker {
  display: none;
}
.faq__item summary svg {
  flex: none;
  transition: transform 0.3s var(--ease-out);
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

.faq__answer p {
  padding: 0 2.5rem 1.6rem 0;
  color: var(--steel);
  max-width: 42rem;
}

@media (max-width: 860px) {
  .faq__grid {
    grid-template-columns: 1fr;
  }
  .faq__intro {
    position: static;
  }
}
</style>
