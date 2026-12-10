<script setup lang="ts">
import { activeCategories as categories } from '~/data/products'

const { site } = useAppConfig()
const { link } = useWhatsApp()
const year = new Date().getFullYear()

// The footer lists the everyday hours only; lines marked footer: false stay on the contact page
const footerHours = computed(() => site.hours.filter((h) => h.footer !== false))

const socials = computed(() =>
  [
    { name: 'facebook', label: 'Facebook', href: site.social.facebook },
    { name: 'instagram', label: 'Instagram', href: site.social.instagram },
    { name: 'linkedin', label: 'LinkedIn', href: site.social.linkedin },
    { name: 'youtube', label: 'YouTube', href: site.social.youtube }
  ].filter((s) => s.href)
)
</script>

<template>
  <footer class="footer on-dark">
    <div class="container footer__grid">
      <div class="footer__brand">
        <NazrovaLogo variant="wordmark" inverse class="footer__logo" />
        <p class="footer__tagline tagline">{{ site.tagline }}</p>
        <p class="footer__about">
          CCTV, video surveillance and smart security systems. Design, installation and support for homes and
          businesses.
        </p>
        <ul class="footer__social" aria-label="Nazrova on social media">
          <li v-for="s in socials" :key="s.name">
            <a :href="s.href" target="_blank" rel="noopener" :aria-label="s.label">
              <UiIcon :name="s.name" :size="20" />
            </a>
          </li>
        </ul>
      </div>

      <nav class="footer__col" aria-label="Footer pages">
        <h2 class="label">Company</h2>
        <ul>
          <li><NuxtLink to="/">Home</NuxtLink></li>
          <li><NuxtLink to="/products">Products</NuxtLink></li>
          <li><NuxtLink to="/about">About us</NuxtLink></li>
          <li><NuxtLink to="/contact">Contact us</NuxtLink></li>
          <li><NuxtLink to="/privacy-policy">Privacy policy</NuxtLink></li>
        </ul>
      </nav>

      <nav class="footer__col" aria-label="Product categories">
        <h2 class="label">Cameras</h2>
        <ul>
          <li v-for="c in categories" :key="c.id">
            <NuxtLink :to="{ path: '/products', query: { category: c.id } }">{{ c.label }}</NuxtLink>
          </li>
        </ul>
      </nav>

      <div class="footer__col">
        <h2 class="label">Get in touch</h2>
        <ul class="footer__contact">
          <li>
            <UiIcon name="whatsapp" :size="18" />
            <a :href="link()" target="_blank" rel="noopener">WhatsApp {{ site.phoneDisplay }}</a>
          </li>
          <li>
            <UiIcon name="phone" :size="18" />
            <a :href="`tel:${site.phoneHref}`">{{ site.phoneDisplay }}</a>
          </li>
          <li>
            <UiIcon name="mail" :size="18" />
            <a :href="`mailto:${site.email}`">{{ site.email }}</a>
          </li>
          <li v-for="h in footerHours" :key="h.days">
            <UiIcon name="clock" :size="18" />
            <span>{{ h.days }}: <span class="footer__time">{{ h.time }}</span></span>
          </li>
        </ul>
      </div>
    </div>

    <div class="container footer__base">
      <ul class="services-line footer__services" aria-label="What we do">
        <li v-for="item in site.services" :key="item">{{ item }}</li>
      </ul>
      <p>
        © {{ year }} Nazrova. All rights reserved. Brand and product names shown on this site are trademarks of
        their respective owners.
      </p>
      <NuxtLink to="/privacy-policy">Privacy policy</NuxtLink>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  background: var(--night);
  color: var(--on-night);
  padding-top: clamp(3.5rem, 2.5rem + 4vw, 5.5rem);
  padding-bottom: calc(1.5rem + env(safe-area-inset-bottom, 0px));
  font-size: 0.95rem;
}

/* keep a time range on one line, so it wraps after the days rather than mid-range */
.footer__time {
  white-space: nowrap;
}

.footer__grid {
  display: grid;
  grid-template-columns: 1.5fr 0.8fr 1fr 1.4fr;
  gap: 2.5rem 3rem;
}

.footer__logo {
  --logo-h: 26px;
}

.footer__tagline {
  margin-top: 1.25rem;
  font-size: 0.8125rem;
  letter-spacing: 0.14em;
  color: #fff;
}

.footer__about {
  margin-top: 0.9rem;
  max-width: 23rem;
  color: var(--on-night-muted);
}

.footer__social {
  display: flex;
  gap: 0.5rem;
  list-style: none;
  padding: 0;
  margin: 1.5rem 0 0;
}
.footer__social a {
  display: inline-flex;
  width: 44px;
  height: 44px;
  align-items: center;
  justify-content: center;
  border: 1px solid var(--night-line);
  border-radius: var(--radius-md);
  color: var(--on-night);
}
.footer__social a:hover {
  border-color: rgba(255, 255, 255, 0.4);
  color: #fff;
}

.footer__col .label {
  margin-bottom: 1.1rem;
  font-size: var(--fs-label);
}

.footer__col ul {
  list-style: none;
  padding: 0;
  margin: 0;
  display: grid;
  gap: 0.6rem;
}

.footer__col a {
  text-decoration: none;
  color: var(--on-night);
}
.footer__col a:hover {
  color: #fff;
  text-decoration: underline;
  text-decoration-color: var(--signal);
  text-underline-offset: 4px;
}

.footer__contact li {
  display: grid;
  grid-template-columns: 18px 1fr;
  gap: 0.7rem;
  align-items: start;
}
.footer__contact svg {
  margin-top: 0.2rem;
  color: var(--on-night-muted);
}

.footer__base {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem 2rem;
  flex-wrap: wrap;
  margin-top: 3.5rem;
  padding-top: 1.5rem;
  border-top: 1px solid var(--night-line);
  color: var(--on-night-muted);
  font-size: 0.8125rem;
}
.footer__services {
  flex-basis: 100%;
  color: var(--on-night);
  font-size: 0.6875rem;
}
.footer__base a {
  color: var(--on-night-muted);
}
.footer__base p {
  max-width: 48rem;
}

@media (max-width: 1000px) {
  .footer__grid {
    grid-template-columns: 1fr 1fr;
  }
}
@media (max-width: 560px) {
  .footer__grid {
    grid-template-columns: 1fr 1fr;
    gap: 2.25rem 1.5rem;
  }
  .footer__brand,
  .footer__col:last-child {
    grid-column: 1 / -1;
  }
}
</style>
