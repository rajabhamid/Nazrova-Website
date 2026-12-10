<script setup lang="ts">
/**
 * Closing call to action: a full-width Night band that runs into the footer.
 * Viewfinder corners close in around it as it scrolls into view, and it ends
 * with one clear action (brand book: call, WhatsApp or get a quote).
 */
const props = withDefaults(
  defineProps<{ title?: string; text?: string; message?: string; label?: string; action?: string }>(),
  {
    title: 'Not sure what you need? Send us a photo.',
    text: 'Share a picture of your gate, shop front or site on WhatsApp. We will suggest camera positions and a rough budget, usually the same day.',
    message: 'Hi Nazrova, I would like a camera suggestion. I will send a photo of the area I want to cover.',
    label: 'We see what others miss.',
    action: 'Chat on WhatsApp'
  }
)

// A closing full stop becomes the orange recording light
const titleMain = computed(() => (props.title.endsWith('.') ? props.title.slice(0, -1) : props.title))
const titleDot = computed(() => props.title.endsWith('.'))
</script>

<template>
  <section class="cta on-dark" aria-labelledby="cta-title">
    <div class="container">
      <div v-reveal class="cta__frame">
        <span class="cta__corner cta__corner--tl" aria-hidden="true" />
        <span class="cta__corner cta__corner--tr" aria-hidden="true" />
        <span class="cta__corner cta__corner--bl" aria-hidden="true" />
        <span class="cta__corner cta__corner--br" aria-hidden="true" />

        <p class="label cta__label">{{ label }}</p>
        <h2 id="cta-title" class="cta__title">
          {{ titleMain }}<span v-if="titleDot" class="rec-dot" aria-hidden="true" />
        </h2>
        <div class="cta__foot">
          <p class="cta__text">{{ text }}</p>
          <WaButton :message="message" :label="action" variant="light" class="cta__action" />
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.cta {
  overflow: hidden; /* the corners start outside the frame before they close in */
  background-color: var(--night);
  background-image: radial-gradient(55% 70% at 15% 100%, var(--ir-glow), transparent 70%);
  color: #fff;
  padding-block: clamp(4rem, 2.5rem + 5vw, 7.5rem);
  border-bottom: 1px solid var(--night-line);
}

.cta__frame {
  position: relative;
  padding: clamp(2rem, 1rem + 3.5vw, 4.5rem) clamp(1.5rem, 0.5rem + 4vw, 5rem);
}

/* Viewfinder corners: they start wide and close in once the band is in view */
.cta__corner {
  --size: clamp(28px, 3.2vw, 52px);
  position: absolute;
  width: var(--size);
  height: var(--size);
  border: 2px solid rgba(255, 255, 255, 0.3);
  pointer-events: none;
  transition: transform 1s var(--ease-out) 0.2s;
}
.cta__corner--tl {
  top: 0;
  left: 0;
  border-right: 0;
  border-bottom: 0;
  border-top-left-radius: 12px;
}
.cta__corner--tr {
  top: 0;
  right: 0;
  border-left: 0;
  border-bottom: 0;
  border-top-right-radius: 12px;
}
.cta__corner--bl {
  bottom: 0;
  left: 0;
  border-right: 0;
  border-top: 0;
  border-bottom-left-radius: 12px;
}
.cta__corner--br {
  bottom: 0;
  right: 0;
  border-left: 0;
  border-top: 0;
  border-bottom-right-radius: 12px;
  border-color: var(--signal);
}
.reveal-on .cta__frame:not(.is-revealed) .cta__corner--tl {
  transform: translate(-24px, -24px);
}
.reveal-on .cta__frame:not(.is-revealed) .cta__corner--tr {
  transform: translate(24px, -24px);
}
.reveal-on .cta__frame:not(.is-revealed) .cta__corner--bl {
  transform: translate(-24px, 24px);
}
.reveal-on .cta__frame:not(.is-revealed) .cta__corner--br {
  transform: translate(24px, 24px);
}

.cta__label {
  margin-bottom: 1.25rem;
}

.cta__title {
  font-size: var(--fs-3xl);
  font-weight: 800;
  line-height: 1.02;
  letter-spacing: -0.035em;
  max-width: 17ch;
  color: #fff;
}

.cta__foot {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 1.75rem 3rem;
  margin-top: clamp(1.5rem, 1rem + 1.5vw, 2.5rem);
}

.cta__text {
  font-size: var(--fs-md);
  line-height: 1.55;
  max-width: 36rem;
  color: var(--on-night-muted);
}

@media (max-width: 420px) {
  .cta__action {
    width: 100%;
  }
}
</style>
