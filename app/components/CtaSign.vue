<script setup lang="ts">
/**
 * Closing call to action: a Night panel framed with viewfinder corners,
 * ending with one clear action (brand book: call, WhatsApp or get a quote).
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
  <section class="cta" aria-labelledby="cta-title">
    <div class="container">
      <div class="panel viewfinder on-dark">
        <div class="panel__body">
          <p class="label panel__label">{{ label }}</p>
          <h2 id="cta-title">{{ titleMain }}<span v-if="titleDot" class="dot">.</span></h2>
          <p class="panel__text">{{ text }}</p>
        </div>
        <WaButton :message="message" :label="action" variant="light" class="panel__action" />
      </div>
    </div>
  </section>
</template>

<style scoped>
.cta {
  padding-block: clamp(2.5rem, 1.5rem + 3vw, 4.5rem) var(--section);
}

.panel {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  gap: 2rem clamp(2rem, 1rem + 4vw, 5rem);
  align-items: end;
  background: var(--night);
  color: #fff;
  border-radius: var(--radius-lg);
  padding: clamp(2.5rem, 1.5rem + 4vw, 5rem);
}

.panel__label {
  margin-bottom: 1.1rem;
}

.panel__body h2 {
  font-size: var(--fs-2xl);
  max-width: 20ch;
}

.panel__text {
  margin-top: 1rem;
  font-size: var(--fs-md);
  line-height: 1.55;
  max-width: 40rem;
  color: var(--on-night-muted);
}

@media (max-width: 760px) {
  .panel {
    grid-template-columns: 1fr;
    align-items: start;
  }
  .panel__action {
    justify-self: start;
  }
}
@media (max-width: 420px) {
  .panel__action {
    width: 100%;
  }
}
</style>
