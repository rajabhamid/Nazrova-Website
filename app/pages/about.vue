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

// The brands we install. Keep these to features each maker publishes.
const brandReasons = [
  {
    title: 'Hikvision',
    text: 'ColorVu cameras keep the picture in colour at night with very bright F1.0 lenses, and AcuSense picks out people and vehicles from other movement. Systems are viewed in the free Hik-Connect app.'
  },
  {
    title: 'Dahua',
    text: 'WizSense cameras run person and vehicle detection on the camera, Smart Dual Light adds a warm light for colour after dark, and Starlight PTZs see in very low light. Systems are viewed in the free DMSS app.'
  },
  {
    title: 'Tiandy',
    text: 'Color Maker cameras pair infrared with white light, S+265 compression stretches storage further, and solar 4G cameras cover sites with no power. Systems are viewed in the free EasyLive Plus app.'
  },
  {
    title: 'Mixed systems',
    text: 'Many cameras and recorders support the ONVIF standard, so we can often add new cameras to a system you already have. We check compatibility before we quote.'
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
          <p v-reveal class="label story__label">About Nazrova</p>
          <h2 id="story-title" v-reveal="60" class="story__tagline">We see what others miss<span class="dot">.</span></h2>
        </div>
        <div v-reveal="150" class="prose story__prose">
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
          <h2 id="promises-title" v-reveal>What we promise every customer</h2>
        </div>
        <ul v-reveal="120" class="promises__list">
          <li v-for="p in promises" :key="p.title" class="lockon">
            <h3>{{ p.title }}</h3>
            <p>{{ p.text }}</p>
          </li>
        </ul>
      </div>
    </section>

    <section class="section why on-dark" aria-labelledby="why-title">
      <div class="container two-col">
        <div>
          <h2 id="why-title" v-reveal>The brands we install</h2>
          <p v-reveal="100" class="lede why__lede">
            We are not tied to one maker. We supply and install Hikvision, Dahua and Tiandy, and recommend whichever
            fits your site, your budget and the app you prefer, from a single front door to a remote solar-powered site.
          </p>
          <NuxtLink to="/products" class="btn btn--light why__cta">Browse all products</NuxtLink>
        </div>
        <dl v-reveal="150" class="trends">
          <div v-for="t in brandReasons" :key="t.title" class="trends__row">
            <dt>{{ t.title }}</dt>
            <dd>{{ t.text }}</dd>
          </div>
        </dl>
      </div>
    </section>

    <section class="section market" aria-labelledby="market-title">
      <div class="container two-col">
        <div>
          <h2 id="market-title" v-reveal>How security cameras are changing</h2>
          <p v-reveal="100" class="lede market__lede">
            Security cameras have changed a great deal in the last few years. They are sharper, see in colour at night,
            recognise what they are looking at and send what matters straight to your phone.
          </p>
          <p v-reveal="160" class="market__more">
            A camera system used to be a recorder in a cupboard that nobody checked until something went wrong. Today it is
            something you look at every day, and the difference between a basic setup and a good one comes down to
            choosing the right cameras and putting them in the right places. These are the changes we plan every system
            around.
          </p>
        </div>
        <div>
          <p v-reveal class="market__intro">Four changes shape the systems we recommend:</p>
          <dl v-reveal="120" class="trends">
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
          <h2 id="roles-title" v-reveal>The people you will deal with</h2>
          <p v-reveal="100">Three teams, one WhatsApp number. You always know who is responsible for what.</p>
        </div>
        <ul v-reveal="150" class="roles__list">
          <li v-for="r in roles" :key="r.title" class="lockon">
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
/* Tagline: ExtraBold, uppercase */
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
  background: var(--fog);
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
  background: var(--white);
}

.market__lede {
  margin-top: 1.25rem;
}
.market__more {
  margin-top: 1rem;
  color: var(--steel);
  max-width: 36rem;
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
  background: var(--white);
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

/* The brands section is a dark chapter, like "Security for every space" on the home page */
.why {
  background-color: var(--night);
  background-image: radial-gradient(50% 60% at 85% 15%, var(--ir-glow), transparent 70%);
  color: #fff;
}
.why h2 {
  color: #fff;
}
.why__lede {
  color: var(--on-night-muted);
}
.why .trends {
  border-top-color: rgba(255, 255, 255, 0.7);
}
.why .trends__row {
  border-bottom-color: var(--night-line);
}
.why .trends__row dt {
  color: #fff;
}
.why .trends__row dd {
  color: var(--on-night-muted);
}

.promises__list li,
.roles__list li {
  --lock-inset: -6px;
}
</style>
