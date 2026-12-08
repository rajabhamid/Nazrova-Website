<script setup lang="ts">
const { site } = useAppConfig()

// Structured data so search engines understand Nazrova as a local business
useHead({
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'LocalBusiness',
        name: site.name,
        url: site.url,
        telephone: site.phoneHref,
        email: site.email,
        address: site.address,
        description: 'Tiandy CCTV camera supply, installation and support for homes and businesses.'
      })
    }
  ]
})
</script>

<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
