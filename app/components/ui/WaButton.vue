<script setup lang="ts">
/**
 * A link that opens a WhatsApp chat with Nazrova.
 * Pass `message` to pre-fill the chat (e.g. the product name).
 */
const props = withDefaults(
  defineProps<{
    message?: string
    label?: string
    variant?: 'primary' | 'light' | 'outline'
    size?: 'md' | 'sm'
    block?: boolean
  }>(),
  { label: 'Chat on WhatsApp', variant: 'primary', size: 'md', block: false }
)

const { link } = useWhatsApp()
const href = computed(() => link(props.message))
</script>

<template>
  <a
    :href="href"
    target="_blank"
    rel="noopener"
    class="btn"
    :class="[`btn--${variant}`, { 'btn--sm': size === 'sm', 'btn--block': block }]"
  >
    <UiIcon name="whatsapp" />
    <span>{{ label }}</span>
    <span class="visually-hidden">(opens WhatsApp in a new tab)</span>
  </a>
</template>
