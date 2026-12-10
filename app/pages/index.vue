<script setup lang="ts">
import { products, brands } from '~/data/products'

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
    <!-- Hero: the page opens like a camera coming online. Corners close in,
         the tagline pulls into focus word by word and the recording light comes on. -->
    <section class="hero on-dark" aria-labelledby="hero-title" data-hero>
      <div class="hero__scan" aria-hidden="true" />
      <span class="hero__corner hero__corner--tl" aria-hidden="true" />
      <span class="hero__corner hero__corner--tr" aria-hidden="true" />
      <span class="hero__corner hero__corner--bl" aria-hidden="true" />
      <span class="hero__corner hero__corner--br" aria-hidden="true" />

      <div class="container hero__inner">
        <p class="label hero__label">{{ site.descriptor }}</p>

        <h1 id="hero-title" class="hero__title">
          <span class="hero__word" style="--i: 0">We see</span> <span class="hero__word" style="--i: 1">what</span><br class="hero__br"> <span class="hero__word" style="--i: 2">others</span> <span class="hero__word" style="--i: 3">miss<span class="rec-dot hero__dot" aria-hidden="true" /></span>
        </h1>

        <div class="hero__grid">
          <div class="hero__copy">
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
            <ul class="hero__assure">
              <li v-for="a in assurances" :key="a"><UiIcon name="check" :size="18" />{{ a }}</li>
            </ul>
          </div>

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

    <DayTimeline />

    <PlaceSelector />

    <ValueGrid />

    <ProcessSteps />

    <!-- Featured products -->
    <section class="section featured" aria-labelledby="featured-title">
      <div class="container">
        <div class="featured__head">
          <div class="featured__intro">
            <h2 id="featured-title" v-reveal>Cameras we install most</h2>
            <p v-reveal="100">
              We supply and install Hikvision, Dahua and Tiandy. Every camera comes with installation, setup on your
              phone and after-sales support. Ask us for a price.
            </p>
          </div>
          <nav v-reveal="150" class="featured__brands" aria-label="Browse by brand">
            <NuxtLink
              v-for="b in brands"
              :key="b.id"
              :to="{ path: '/products', query: { brand: b.id } }"
              class="featured__brand"
            >
              {{ b.name }}
            </NuxtLink>
            <NuxtLink to="/products" class="btn btn--outline">See all products</NuxtLink>
          </nav>
        </div>
        <div v-reveal="150" class="featured__grid">
          <ProductCard v-for="p in featured" :key="p.slug" :product="p" />
        </div>
      </div>
    </section>

    <FaqList />

    <CtaSign />
  </div>
</template>

<style scoped>
/* ---------- Hero ---------- */
.hero {
  position: relative;
  overflow: hidden;
  isolation: isolate;
  background-color: var(--night);
  /* the monitor throws a faint infrared glow onto the wall behind it */
  background-image: radial-gradient(48% 55% at 76% 72%, var(--ir-glow), transparent 72%);
  color: #fff;
}

.hero__inner {
  position: relative;
  padding-block: clamp(2.75rem, 1.5rem + 4vw, 5rem) clamp(3.5rem, 2rem + 5vw, 6.5rem);
}

/* Viewfinder corners framing the whole scene (from the Focus N symbol) */
.hero__corner {
  --size: clamp(26px, 3.2vw, 52px);
  --off: clamp(10px, 1.6vw, 26px);
  position: absolute;
  width: var(--size);
  height: var(--size);
  border: 2px solid rgba(255, 255, 255, 0.28);
  pointer-events: none;
  animation: corner-in 1s var(--ease-out) 0.05s both;
}
.hero__corner--tl {
  top: var(--off);
  left: var(--off);
  border-right: 0;
  border-bottom: 0;
  border-top-left-radius: 12px;
  --dx: -18px;
  --dy: -18px;
}
.hero__corner--tr {
  top: var(--off);
  right: var(--off);
  border-left: 0;
  border-bottom: 0;
  border-top-right-radius: 12px;
  --dx: 18px;
  --dy: -18px;
}
.hero__corner--bl {
  bottom: var(--off);
  left: var(--off);
  border-right: 0;
  border-top: 0;
  border-bottom-left-radius: 12px;
  --dx: -18px;
  --dy: 18px;
}
.hero__corner--br {
  bottom: var(--off);
  right: var(--off);
  border-left: 0;
  border-top: 0;
  border-bottom-right-radius: 12px;
  --dx: 18px;
  --dy: 18px;
}
@keyframes corner-in {
  from {
    opacity: 0;
    transform: translate(var(--dx), var(--dy));
  }
}

/* One scan line sweeps down the scene as the camera comes online */
.hero__scan {
  position: absolute;
  inset: 0;
  z-index: -1;
  pointer-events: none;
  background: linear-gradient(to bottom, transparent, rgba(143, 168, 191, 0.07) 80%, rgba(143, 168, 191, 0.4) 99%, transparent)
    0 -40% / 100% 30% no-repeat;
  opacity: 0;
  animation: scan 1.7s var(--ease-lens) 0.1s both;
}
@keyframes scan {
  0% {
    opacity: 1;
    background-position: 0 -40%;
  }
  80% {
    opacity: 1;
  }
  100% {
    opacity: 0;
    background-position: 0 140%;
  }
}

.hero__label {
  margin-bottom: clamp(1.1rem, 0.8rem + 1vw, 1.75rem);
  animation: focus-in 0.9s var(--ease-lens) 0.15s both;
}

/* The tagline: ExtraBold and uppercase as in the brand book.
   The size is worked out so "WE SEE WHAT" always fits on one line. */
.hero__title {
  font-size: min(7.75rem, calc((100vw - 2 * var(--gutter)) / 7.1));
  font-weight: 800;
  line-height: 0.94;
  letter-spacing: -0.02em;
  text-transform: uppercase;
  color: #fff;
  text-wrap: nowrap;
}
.hero__word {
  display: inline-block;
  animation: focus-in 1.2s var(--ease-lens) both;
  animation-delay: calc(0.3s + var(--i) * 0.13s);
}
@keyframes focus-in {
  from {
    opacity: 0;
    filter: blur(16px);
    transform: scale(1.05);
  }
  55% {
    opacity: 1;
  }
  to {
    opacity: 1;
    filter: blur(0);
    transform: none;
  }
}

/* The full stop is the recording light: it flickers on, then glows softly */
.hero__dot {
  width: 0.19em;
  height: 0.19em;
  margin-left: 0.07em;
  animation:
    rec-on 0.6s linear 1.15s both,
    rec-glow 2.8s ease-in-out 2s infinite;
}
@keyframes rec-on {
  0% {
    opacity: 0;
  }
  20% {
    opacity: 1;
  }
  40% {
    opacity: 0.15;
  }
  60%,
  100% {
    opacity: 1;
  }
}
@keyframes rec-glow {
  0%,
  100% {
    box-shadow: 0 0 0 0 rgba(245, 134, 42, 0);
  }
  50% {
    box-shadow: 0 0 0.4em 0.04em rgba(245, 134, 42, 0.55);
  }
}

.hero__grid {
  display: grid;
  grid-template-columns: minmax(0, 5.4fr) minmax(0, 6.6fr);
  column-gap: clamp(2rem, 1rem + 3.5vw, 4.5rem);
  align-items: start;
  margin-top: clamp(2rem, 1.2rem + 2.6vw, 3.5rem);
}

.hero__copy > * {
  animation: rise 0.9s var(--ease-out) both;
}
.hero__copy > :nth-child(1) {
  animation-delay: 0.85s;
}
.hero__copy > :nth-child(2) {
  animation-delay: 0.95s;
}
.hero__copy > :nth-child(3) {
  animation-delay: 1.05s;
}
.hero__copy > :nth-child(4) {
  animation-delay: 1.15s;
}
@keyframes rise {
  from {
    opacity: 0;
    filter: blur(6px);
    transform: translateY(14px);
  }
}

/* Services line, set like the brand book's key message: sentence case, SemiBold */
.hero__services {
  color: #fff;
  font-family: var(--font-body);
  font-size: 1rem;
  font-weight: 600;
  letter-spacing: -0.005em;
  text-transform: none;
  gap: 0.3rem 0.65rem;
}

.hero__lede {
  margin-top: 1.25rem;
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
  list-style: none;
  margin: 2.25rem 0 0;
  padding: 1.5rem 0 0;
  border-top: 1px solid var(--night-line);
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.7rem 1.5rem;
  font-size: 0.9375rem;
  font-weight: 500;
  color: var(--on-night);
}
.hero__assure li {
  display: grid;
  grid-template-columns: 18px 1fr;
  gap: 0.55rem;
  line-height: 1.35;
}
.hero__assure svg {
  color: var(--ir);
}

.hero__monitor {
  animation: monitor-in 1.1s var(--ease-out) 0.5s both;
}
@keyframes monitor-in {
  from {
    opacity: 0;
    filter: blur(8px);
    transform: translateY(28px) scale(0.97);
  }
}

.hero__placeholder {
  aspect-ratio: 5 / 3.55;
  border-radius: var(--radius-lg);
  background: var(--night-2);
}

/* ---------- Featured products ---------- */
.featured {
  background: var(--white);
}
.featured__head {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 1.5rem;
  flex-wrap: wrap;
  margin-bottom: clamp(2rem, 1.5rem + 2vw, 3.25rem);
}
.featured__intro {
  max-width: 44rem;
}
.featured__intro h2 {
  max-width: 18ch;
}
.featured__brands {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem;
}
.featured__brand {
  display: inline-flex;
  align-items: center;
  min-height: 48px;
  padding: 0.5rem 1.1rem;
  border-radius: var(--radius-md);
  background: var(--fog);
  color: var(--ink);
  font-weight: 650;
  text-decoration: none;
  transition: background-color 0.2s ease;
}
.featured__brand:hover {
  background: var(--mist);
}
.featured__intro p {
  margin-top: 1.1rem;
  font-size: var(--fs-md);
  line-height: 1.55;
  color: var(--steel);
  max-width: 36rem;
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
  }
  .hero__monitor {
    margin-top: 2.5rem;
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
