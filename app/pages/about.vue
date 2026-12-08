<script setup lang="ts">
import { trends } from '~/data/content'

useSeoMeta({
  title: 'About us',
  description:
    'Nazrova is a security services and solutions group. We design, install and maintain CCTV and smart surveillance systems for homes, offices, shops, warehouses and industrial sites.'
})

const promises = [
  {
    title: 'Honest sizing',
    text: 'We recommend the fewest cameras that cover what matters. If an existing camera or cable can be reused, we say so.'
  },
  {
    title: 'Work we would want at home',
    text: 'Concealed cabling, sealed outdoor joints, labelled connections and a tidy recorder. We test every angle by day and at night.'
  },
  {
    title: 'Privacy by default',
    text: 'Cameras point at your property, not your neighbours. Every default password is changed and only the people you choose can view footage.'
  },
  {
    title: 'Support that answers',
    text: 'A real person on WhatsApp, scheduled maintenance, hard drive health checks and firmware updates for as long as you own the system.'
  }
]

const tiandyReasons = [
  {
    title: 'Colour at night',
    text: 'Many Tiandy models pair infrared with white light, so cameras can record in colour after dark when it matters, such as the colour of a car or a jacket.'
  },
  {
    title: 'Detection built in',
    text: 'Human and vehicle detection runs on the camera itself across the range we stock, from entry-level turrets to professional 4K bullets.'
  },
  {
    title: 'Storage that goes further',
    text: 'Tiandy’s S+265 compression reduces the space recordings take, and Tiandy states savings of up to 75% on its recorders. That means more days of footage on the same hard drive.'
  },
  {
    title: 'One app for everything',
    text: 'Cameras and recorders work with the EasyLive Plus app on Android and iOS, and support ONVIF so systems can grow with other compatible equipment.'
  }
]

const roles = [
  {
    icon: 'eye',
    title: 'Site surveyor',
    text: 'Walks the property with you, checks light levels and cable routes, and marks every camera position before you see a price.'
  },
  {
    icon: 'shield',
    title: 'Installation team',
    text: 'Our own trained technicians, not subcontractors. They install, test, set up your phones and clean up before leaving.'
  },
  {
    icon: 'phone',
    title: 'Support desk',
    text: 'Answers questions on WhatsApp, helps you find and export footage, and books maintenance or repair visits.'
  }
]
</script>

<template>
  <div>
    <PageIntro
      crumb="About us"
      title="We make security cameras simple to choose and easy to live with."
      lede="Nazrova is a security services and solutions group. We plan, install and look after CCTV and security systems for homes, businesses and industry."
    />

    <section class="section story" aria-labelledby="story-title">
      <div class="container two-col">
        <div>
          <p class="label story__label">About Nazrova</p>
          <h2 id="story-title" class="story__tagline">We see what others miss<span class="dot">.</span></h2>
        </div>
        <div class="prose story__prose">
          <p>
            Nazrova is a security services and solutions group specialising in CCTV and smart surveillance. We design,
            install and maintain security camera systems for homes, offices, shops, warehouses and industrial sites.
          </p>
          <p>
            Every system is planned around the property and the people who use it, with clear HD and night-vision
            cameras, reliable recording and live viewing from a mobile phone.
          </p>
          <p>
            From the first site survey to after-sales support, our aim is simple: to see what others miss and give our
            clients complete peace of mind.
          </p>
        </div>
      </div>
    </section>

    <section class="section promises" aria-labelledby="promises-title">
      <div class="container">
        <div class="section-head">
          <h2 id="promises-title">What we promise every customer</h2>
        </div>
        <ul class="promises__list">
          <li v-for="p in promises" :key="p.title">
            <h3>{{ p.title }}</h3>
            <p>{{ p.text }}</p>
          </li>
        </ul>
      </div>
    </section>

    <section class="section why" aria-labelledby="why-title">
      <div class="container two-col">
        <div>
          <h2 id="why-title">Why we install Tiandy</h2>
          <p class="lede why__lede">
            We supply and install Tiandy cameras and recorders because they give our customers professional features
            at fair prices, with a range that covers everything from a single front door to a remote solar-powered site.
          </p>
          <NuxtLink to="/products" class="btn btn--outline why__cta">Browse Tiandy cameras</NuxtLink>
        </div>
        <dl class="trends">
          <div v-for="t in tiandyReasons" :key="t.title" class="trends__row">
            <dt>{{ t.title }}</dt>
            <dd>{{ t.text }}</dd>
          </div>
        </dl>
      </div>
    </section>

    <section class="section market" aria-labelledby="market-title">
      <div class="container two-col">
        <div>
          <h2 id="market-title">How security cameras are changing</h2>
          <p class="lede market__lede">
            Analysts value the global video surveillance market at between USD 70 and 95 billion in 2026, growing by
            roughly 10 to 13% a year. Homes and small businesses are a fast-growing share, because cameras now cost less,
            see more and alert you directly on your phone.
          </p>
          <p class="market__sources">
            Sources:
            <a href="https://www.grandviewresearch.com/industry-analysis/video-surveillance-market-report" target="_blank" rel="noopener">Grand View Research</a>,
            <a href="https://www.fortunebusinessinsights.com/video-surveillance-market-102673" target="_blank" rel="noopener">Fortune Business Insights</a>,
            <a href="https://www.pelco.com/blog/cctv-and-video-security-camera-trends" target="_blank" rel="noopener">Pelco 2026 trends</a>.
          </p>
        </div>
        <div>
          <p class="market__intro">Four changes shape the systems we recommend:</p>
          <dl class="trends">
            <div v-for="t in trends" :key="t.title" class="trends__row">
              <dt>{{ t.title }}</dt>
              <dd>{{ t.text }}</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>

    <ProcessSteps />

    <section class="section roles" aria-labelledby="roles-title">
      <div class="container">
        <div class="section-head">
          <h2 id="roles-title">The people you will deal with</h2>
          <p>Three teams, one WhatsApp number. You always know who is responsible for what.</p>
        </div>
        <ul class="roles__list">
          <li v-for="r in roles" :key="r.title">
            <span class="roles__icon"><UiIcon :name="r.icon" :size="24" /></span>
            <h3>{{ r.title }}</h3>
            <p>{{ r.text }}</p>
          </li>
        </ul>
      </div>
    </section>

    <CtaSign
      title="Let's look at your property together."
      text="Book a free site survey. We will walk the property, mark camera positions and send you a clear quote."
      message="Hi Nazrova, I'd like to book a free site survey."
    />
  </div>
</template>

<style scoped>
.two-col {
  display: grid;
  grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
  gap: 2rem clamp(2rem, 1rem + 5vw, 6rem);
  align-items: start;
}

.story__label {
  margin-bottom: 1rem;
}
/* Tagline: Inter Tight Bold, uppercase */
.story__tagline {
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: -0.005em;
  line-height: 1.05;
  max-width: 12ch;
}

.story__prose {
  font-size: var(--fs-md);
  line-height: 1.6;
}

.promises {
  background: var(--paper);
}
.promises__list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0 clamp(2rem, 1rem + 4vw, 5rem);
}
.promises__list li {
  padding-block: 1.75rem;
  border-top: 1px solid var(--line);
}
.promises__list li:nth-child(-n + 2) {
  border-top: 2px solid var(--ink);
}
.promises__list h3 {
  font-size: var(--fs-xl);
}
.promises__list p {
  margin-top: 0.7rem;
  color: var(--steel);
  max-width: 38ch;
}

.why__lede {
  margin-top: 1.25rem;
}
.why__cta {
  margin-top: 1.75rem;
}

.market {
  background: var(--paper);
}

.market__lede {
  margin-top: 1.25rem;
}
.market__sources {
  margin-top: 1rem;
  font-size: var(--fs-sm);
  color: var(--steel);
}
.market__sources a {
  color: var(--ink);
}
.market__intro {
  font-weight: 600;
  margin-bottom: 1rem;
}

.trends {
  margin: 0;
  border-top: 2px solid var(--ink);
}
.trends__row {
  padding: 1.25rem 0;
  border-bottom: 1px solid var(--line);
}
.trends__row dt {
  font-family: var(--font-display);
  font-weight: 600;
  font-size: var(--fs-lg);
  line-height: 1.15;
}
.trends__row dd {
  margin: 0.45rem 0 0;
  color: var(--steel);
}

.roles {
  background: var(--paper);
}
.roles__list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 2.5rem clamp(1.5rem, 1rem + 2vw, 3rem);
}
.roles__icon {
  display: grid;
  place-items: center;
  width: 52px;
  height: 52px;
  border-radius: var(--radius-md);
  background: var(--slate);
  color: #fff;
  margin-bottom: 1.1rem;
}
.roles__list h3 {
  font-size: var(--fs-lg);
}
.roles__list p {
  margin-top: 0.6rem;
  color: var(--steel);
  max-width: 34ch;
}

@media (max-width: 860px) {
  .two-col,
  .promises__list,
  .roles__list {
    grid-template-columns: 1fr;
  }
  .promises__list li:nth-child(2) {
    border-top: 1px solid var(--line);
  }
}
</style>
