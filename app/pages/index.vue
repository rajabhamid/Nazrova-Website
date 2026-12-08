<script setup lang="ts">
import { products } from '~/data/products'

const { site } = useAppConfig()

useSeoMeta({
  title: 'CCTV and security systems for homes and businesses',
  description:
    'We see what others miss. Nazrova designs, installs and supports CCTV, video surveillance and smart security systems for homes, shops, offices, warehouses and industrial sites.',
  ogTitle: 'Nazrova | We see what others miss.',
  ogDescription: 'CCTV, video surveillance and smart security systems. Design, installation and support for homes and businesses.'
})

const featured = products.filter((p) => p.featured).slice(0, 4)

const assurances = [
  'Free site survey',
  'Installed by our own team',
  '1-year workmanship warranty',
  'Support on WhatsApp'
]
</script>

<template>
  <div>
    <!-- Hero -->
    <section class="hero on-dark" aria-labelledby="hero-title">
      <div class="hero__frame viewfinder">
        <div class="container hero__grid">
          <div class="hero__copy">
            <p class="label hero__label">{{ site.descriptor }}</p>
            <h1 id="hero-title" class="hero__title">We see what others miss<span class="dot">.</span></h1>
            <ul class="services-line hero__services" aria-label="What we do">
              <li v-for="item in site.services" :key="item">{{ item }}</li>
            </ul>
            <p class="hero__lede">
              Nazrova plans, installs and looks after CCTV and smart security systems for homes, shops, offices,
              warehouses and industrial sites. Clear HD and night-vision cameras, reliable recording and live view on
              your phone.
            </p>
            <div class="hero__actions">
              <WaButton variant="light" label="Get a free quote on WhatsApp" message="Hi Nazrova, I'd like a free site survey and quote for CCTV cameras." />
              <NuxtLink to="/products" class="hero__link">Browse cameras</NuxtLink>
            </div>
          </div>

          <ul class="hero__assure dot-list">
            <li v-for="a in assurances" :key="a">{{ a }}</li>
          </ul>

          <div class="hero__monitor">
            <ClientOnly>
              <HeroMonitor />
              <template #fallback>
                <div class="hero__placeholder" aria-hidden="true" />
              </template>
            </ClientOnly>
          </div>
        </div>
      </div>
    </section>

    <ResearchFacts />

    <PlaceSelector />

    <ValueGrid />

    <!-- Featured products -->
    <section class="section section--fog featured" aria-labelledby="featured-title">
      <div class="container">
        <div class="featured__head">
          <div class="section-head featured__intro">
            <p class="label">Recommended cameras</p>
            <h2 id="featured-title">The Tiandy cameras we install most</h2>
            <p>Every camera comes with installation, setup on your phone and after-sales support. Ask us for a price.</p>
          </div>
          <NuxtLink to="/products" class="btn btn--outline">See all cameras</NuxtLink>
        </div>
        <div class="featured__grid">
          <ProductCard v-for="p in featured" :key="p.slug" :product="p" />
        </div>
      </div>
    </section>

    <ProcessSteps />

    <FaqList />

    <CtaSign />
  </div>
</template>

<style scoped>
.hero {
  background: var(--night);
  color: #fff;
}
.hero__frame {
  padding-block: clamp(3rem, 1.5rem + 5vw, 6rem) clamp(3rem, 2rem + 4vw, 5.5rem);
}

.hero__grid {
  display: grid;
  grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
  grid-template-areas:
    'copy monitor'
    'assure monitor';
  grid-template-rows: auto 1fr;
  column-gap: clamp(2rem, 1rem + 3.5vw, 4.5rem);
  align-items: center;
}
.hero__copy {
  grid-area: copy;
  align-self: end;
}
.hero__monitor {
  grid-area: monitor;
}

.hero__label {
  margin-bottom: 1.4rem;
}

/* Tagline headline, as in the brand book: Inter Tight Bold, uppercase */
.hero__title {
  font-size: var(--fs-hero);
  font-weight: 700;
  line-height: 1.04;
  letter-spacing: -0.005em;
  text-transform: uppercase;
  max-width: 11ch;
  color: #fff;
}

/* Services line, set like the brand book's key message: sentence case, SemiBold */
.hero__services {
  margin-top: 1.5rem;
  color: #fff;
  font-family: var(--font-display);
  font-size: 1rem;
  font-weight: 600;
  letter-spacing: -0.005em;
  text-transform: none;
  gap: 0.3rem 0.6rem;
}

.hero__lede {
  margin-top: 1.5rem;
  font-size: var(--fs-md);
  line-height: 1.6;
  color: var(--on-night-muted);
  max-width: 33rem;
}

.hero__actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.75rem 1.5rem;
  margin-top: 2rem;
}
.hero__link {
  color: #fff;
  font-weight: 600;
  text-decoration: underline;
  text-decoration-thickness: 2px;
  text-underline-offset: 6px;
  text-decoration-color: var(--signal);
}
.hero__link:hover {
  text-decoration-color: #fff;
}

.hero__assure {
  grid-area: assure;
  align-self: start;
  margin-top: 2.25rem;
  padding-top: 1.75rem;
  border-top: 1px solid var(--night-line);
  grid-template-columns: 1fr 1fr;
  gap: 0.6rem 1.5rem;
  font-size: 0.9375rem;
  font-weight: 500;
  color: var(--on-night);
}

.hero__placeholder {
  aspect-ratio: 5 / 3.55;
  border-radius: var(--radius-lg);
  background: var(--night-2);
}

.featured__head {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 1.5rem;
  flex-wrap: wrap;
  margin-bottom: clamp(2rem, 1.5rem + 2vw, 3rem);
}
.featured__intro {
  margin-bottom: 0;
}

.featured__grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 1.25rem;
}

@media (max-width: 1100px) {
  .featured__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 960px) {
  .hero__grid {
    grid-template-columns: 1fr;
    grid-template-areas:
      'copy'
      'monitor'
      'assure';
    grid-template-rows: auto;
  }
  .hero__monitor {
    margin-top: 2.25rem;
  }
  .hero__title {
    max-width: 13ch;
  }
}

@media (max-width: 560px) {
  .featured__grid {
    grid-template-columns: 1fr;
  }
  .hero__assure {
    grid-template-columns: 1fr;
  }
  .hero__actions .btn {
    flex: 1 1 100%;
  }
  .hero__services {
    font-size: 0.9375rem;
  }
}
</style>
