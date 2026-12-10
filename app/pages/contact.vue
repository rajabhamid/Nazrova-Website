<script setup lang="ts">
useSeoMeta({
  title: 'Contact us',
  description:
    'Contact Nazrova on WhatsApp, phone or email for a free CCTV site survey, product prices, repairs or maintenance.'
})

const { site } = useAppConfig()
const { link } = useWhatsApp()

const services = ['New installation', 'Upgrade an existing system', 'Repair or maintenance', 'Price for a product']
const properties = ['Home', 'Shop or restaurant', 'Office', 'Warehouse or factory', 'School or clinic', 'Construction site or farm', 'Other']
const cameraCounts = ['Not sure yet', '1 to 4', '5 to 8', '9 to 16', 'More than 16']

const form = reactive({
  name: '',
  phone: '',
  service: services[0],
  property: properties[0],
  cameras: cameraCounts[0],
  area: '',
  message: ''
})

const errors = reactive<{ name?: string; message?: string }>({})
const sentLink = ref('')

const composed = computed(() => {
  const lines = [
    `Hi Nazrova, my name is ${form.name.trim()}.`,
    `I need: ${form.service}`,
    `Property: ${form.property}`,
    `Cameras: ${form.cameras}`
  ]
  if (form.area.trim()) lines.push(`Area: ${form.area.trim()}`)
  if (form.phone.trim()) lines.push(`Phone: ${form.phone.trim()}`)
  lines.push('', form.message.trim())
  return lines.join('\n')
})

function validate() {
  errors.name = form.name.trim() ? undefined : 'Enter your name so we know who to reply to.'
  errors.message = form.message.trim().length >= 5 ? undefined : 'Tell us a little about what you need, even one sentence helps.'
  return !errors.name && !errors.message
}

function submit() {
  if (!validate()) {
    const first = errors.name ? 'name' : 'message'
    document.getElementById(`f-${first}`)?.focus()
    return
  }
  sentLink.value = link(composed.value)
  window.open(sentLink.value, '_blank', 'noopener')
}
</script>

<template>
  <div>
    <PageIntro
      crumb="Contact us"
      title="Tell us what you want to protect."
      lede="The quickest way to reach us is WhatsApp. Fill in the form and we will open a chat with your details already written, or use any of the contact options."
    />

    <section class="section contact">
      <div class="container contact__grid">
        <form v-reveal class="form" novalidate @submit.prevent="submit">
          <h2 class="form__title">Send your enquiry on WhatsApp</h2>
          <p class="form__intro">Fields marked “required” must be filled in. Everything else helps us reply faster.</p>

          <div class="field" :class="{ 'has-error': errors.name }">
            <label for="f-name">Your name <span class="req">required</span></label>
            <input
              id="f-name"
              v-model="form.name"
              type="text"
              autocomplete="name"
              :aria-invalid="!!errors.name"
              :aria-describedby="errors.name ? 'e-name' : undefined"
            />
            <p v-if="errors.name" id="e-name" class="field__error">{{ errors.name }}</p>
          </div>

          <div class="field-row">
            <div class="field">
              <label for="f-phone">Phone number</label>
              <input id="f-phone" v-model="form.phone" type="tel" autocomplete="tel" inputmode="tel" />
            </div>
            <div class="field">
              <label for="f-area">City or area</label>
              <input id="f-area" v-model="form.area" type="text" autocomplete="address-level2" />
            </div>
          </div>

          <div class="field">
            <label for="f-service">What do you need?</label>
            <select id="f-service" v-model="form.service">
              <option v-for="s in services" :key="s">{{ s }}</option>
            </select>
          </div>

          <div class="field-row">
            <div class="field">
              <label for="f-property">Type of property</label>
              <select id="f-property" v-model="form.property">
                <option v-for="p in properties" :key="p">{{ p }}</option>
              </select>
            </div>
            <div class="field">
              <label for="f-cameras">How many cameras?</label>
              <select id="f-cameras" v-model="form.cameras">
                <option v-for="c in cameraCounts" :key="c">{{ c }}</option>
              </select>
            </div>
          </div>

          <div class="field" :class="{ 'has-error': errors.message }">
            <label for="f-message">Your message <span class="req">required</span></label>
            <textarea
              id="f-message"
              v-model="form.message"
              rows="5"
              placeholder="For example: I want to cover the front gate, driveway and back door of a two-storey house."
              :aria-invalid="!!errors.message"
              :aria-describedby="errors.message ? 'e-message' : undefined"
            />
            <p v-if="errors.message" id="e-message" class="field__error">{{ errors.message }}</p>
          </div>

          <button type="submit" class="btn btn--primary btn--block">
            <UiIcon name="whatsapp" />
            Send on WhatsApp
          </button>

          <div v-if="sentLink" class="form__done" role="status">
            <UiIcon name="check" :size="20" />
            <p>
              WhatsApp opened in a new tab with your message. Press send there to reach us. Nothing happened?
              <a :href="sentLink" target="_blank" rel="noopener" class="text-link">Open WhatsApp again</a>.
            </p>
          </div>
        </form>

        <aside v-reveal="120" class="direct" aria-labelledby="direct-title">
          <h2 id="direct-title" class="direct__title">Other ways to reach us</h2>
          <ul class="direct__list">
            <li>
              <span class="direct__icon direct__icon--wa"><UiIcon name="whatsapp" :size="22" /></span>
              <div>
                <h3>WhatsApp Business</h3>
                <a :href="link()" target="_blank" rel="noopener">{{ site.phoneDisplay }}</a>
                <p>Fastest reply. Send photos of the area you want covered.</p>
              </div>
            </li>
            <li>
              <span class="direct__icon"><UiIcon name="phone" :size="22" /></span>
              <div>
                <h3>Phone</h3>
                <a :href="`tel:${site.phoneHref}`">{{ site.phoneDisplay }}</a>
                <p>For urgent repairs and system faults.</p>
              </div>
            </li>
            <li>
              <span class="direct__icon"><UiIcon name="mail" :size="22" /></span>
              <div>
                <h3>Email</h3>
                <a :href="`mailto:${site.email}`">{{ site.email }}</a>
                <p>For tenders, company quotations and documents.</p>
              </div>
            </li>
            <li>
              <span class="direct__icon"><UiIcon name="pin" :size="22" /></span>
              <div>
                <h3>Office</h3>
                <p class="direct__strong">{{ site.address }}</p>
                <p>Visits by appointment, so a technician is free to show you cameras working.</p>
              </div>
            </li>
          </ul>

          <div class="hours">
            <h3>Opening hours</h3>
            <dl>
              <div v-for="h in site.hours" :key="h.days">
                <dt>{{ h.days }}</dt>
                <dd>{{ h.time }}</dd>
              </div>
            </dl>
          </div>

          <div v-if="site.mapEmbedUrl" class="map">
            <iframe
              :src="site.mapEmbedUrl"
              title="Nazrova office location"
              loading="lazy"
              referrerpolicy="no-referrer-when-downgrade"
            />
          </div>
        </aside>
      </div>
    </section>
  </div>
</template>

<style scoped>
.contact {
  padding-top: clamp(2.5rem, 2rem + 2vw, 4rem);
}

.contact__grid {
  display: grid;
  grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
  gap: 3rem clamp(2rem, 1rem + 4vw, 5rem);
  align-items: start;
}

.form {
  background: var(--paper);
  border: 1px solid var(--line);
  border-radius: var(--radius-md);
  padding: clamp(1.5rem, 1rem + 2vw, 2.5rem);
}

.form__title {
  font-size: var(--fs-xl);
}
.form__intro {
  margin: 0.6rem 0 1.75rem;
  color: var(--steel);
  font-size: 0.975rem;
}

.field {
  display: grid;
  gap: 0.4rem;
  margin-bottom: 1.25rem;
}
.field-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0 1rem;
}

.field label {
  font-weight: 600;
  font-size: 0.975rem;
}
.req {
  font-weight: 400;
  color: var(--steel);
  font-size: var(--fs-sm);
  margin-left: 0.25rem;
}

.field input,
.field select,
.field textarea {
  width: 100%;
  min-height: 48px;
  padding: 0.65rem 0.85rem;
  border: 1px solid #b9c6d2;
  border-radius: var(--radius-md);
  background: #fff;
  font-size: 1rem;
}
.field textarea {
  resize: vertical;
  min-height: 130px;
  line-height: 1.5;
}
.field select {
  appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='20' height='20' viewBox='0 0 24 24' fill='none' stroke='%231A1D21' stroke-width='2' stroke-linecap='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 0.75rem center;
  padding-right: 2.5rem;
}
.field input:focus-visible,
.field select:focus-visible,
.field textarea:focus-visible {
  outline: 3px solid var(--slate);
  outline-offset: 1px;
}

.has-error input,
.has-error textarea {
  border-color: var(--danger);
  border-width: 2px;
}
.field__error {
  color: var(--danger);
  font-size: 0.9375rem;
  font-weight: 500;
}

.form__done {
  display: grid;
  grid-template-columns: 20px 1fr;
  gap: 0.6rem;
  margin-top: 1.25rem;
  padding: 1rem;
  border-radius: var(--radius-md);
  background: var(--fog);
  font-size: 0.975rem;
}
.form__done svg {
  color: var(--slate);
  margin-top: 0.15rem;
}

.direct__title {
  font-size: var(--fs-xl);
  margin-bottom: 1.5rem;
}

.direct__list {
  list-style: none;
  padding: 0;
  margin: 0;
  border-top: 2px solid var(--night);
}
.direct__list li {
  display: grid;
  grid-template-columns: 44px 1fr;
  gap: 1rem;
  padding: 1.25rem 0;
  border-bottom: 1px solid var(--line);
}
.direct__icon {
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border-radius: var(--radius-md);
  background: var(--fog);
  color: var(--slate);
}
.direct__icon--wa {
  background: var(--night);
  color: #fff;
}
.direct__list h3 {
  font-family: var(--font-body);
  font-size: 1rem;
  font-weight: 600;
}
.direct__list a,
.direct__strong {
  display: inline-block;
  margin-top: 0.15rem;
  font-weight: 600;
  font-size: 1.125rem;
  text-underline-offset: 3px;
}
.direct__list p {
  color: var(--steel);
  font-size: 0.9375rem;
}
.direct__list .direct__strong {
  color: var(--ink);
  font-size: 1.0625rem;
}

.hours {
  margin-top: 2rem;
}
.hours h3 {
  font-family: var(--font-body);
  font-size: 1rem;
  font-weight: 600;
  margin-bottom: 0.6rem;
}
.hours dl {
  margin: 0;
}
.hours dl div {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  padding: 0.5rem 0;
  border-bottom: 1px solid var(--line);
}
.hours dd {
  margin: 0;
  color: var(--steel);
  text-align: right;
}

.map {
  margin-top: 2rem;
  border-radius: var(--radius-md);
  overflow: hidden;
  aspect-ratio: 4 / 3;
  background: var(--fog);
}
.map iframe {
  width: 100%;
  height: 100%;
  border: 0;
}
@media (max-width: 960px) {
  .contact__grid {
    grid-template-columns: 1fr;
  }
}
@media (max-width: 560px) {
  .field-row {
    grid-template-columns: 1fr;
  }
}

/* Fog behind the form so the white card reads clearly under the dark intro */
.contact {
  background: var(--fog);
}
</style>
