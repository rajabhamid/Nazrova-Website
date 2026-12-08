<script setup lang="ts">
useSeoMeta({
  title: 'Privacy policy',
  description:
    'How Nazrova collects, uses and protects personal information, including enquiries, site surveys, installations and CCTV footage.'
})

const { site } = useAppConfig()
const { link } = useWhatsApp()
const updated = '2 October 2026'

const sections = [
  { id: 'who', title: 'Who we are' },
  { id: 'collect', title: 'Information we collect' },
  { id: 'use', title: 'How we use your information' },
  { id: 'whatsapp', title: 'WhatsApp conversations' },
  { id: 'footage', title: 'CCTV footage on your system' },
  { id: 'guidance', title: 'Recording responsibly' },
  { id: 'sharing', title: 'When we share information' },
  { id: 'cookies', title: 'Cookies and analytics' },
  { id: 'retention', title: 'How long we keep information' },
  { id: 'security', title: 'How we protect information' },
  { id: 'rights', title: 'Your rights' },
  { id: 'children', title: 'Children' },
  { id: 'changes', title: 'Changes to this policy' },
  { id: 'contact', title: 'Contact us' }
]
</script>

<template>
  <div>
    <PageIntro
      crumb="Privacy policy"
      title="Privacy policy"
      :lede="`We install cameras, so we take privacy seriously. This page explains what information we collect, why, and the choices you have. Last updated ${updated}.`"
    />

    <section class="section policy">
      <div class="container policy__grid">
        <nav class="toc" aria-label="On this page">
          <p class="toc__title">On this page</p>
          <ol>
            <li v-for="s in sections" :key="s.id"><a :href="`#${s.id}`">{{ s.title }}</a></li>
          </ol>
        </nav>

        <article class="policy__body">
          <section id="who">
            <h2>Who we are</h2>
            <p>
              Nazrova supplies, installs and maintains CCTV and video security systems for homes and businesses. In this
              policy, “Nazrova”, “we” and “us” mean the Nazrova business that runs this website at {{ site.url }}.
            </p>
            <p>
              We are responsible for the personal information we collect through this website, our WhatsApp Business
              account, phone calls, email and our site visits.
            </p>
          </section>

          <section id="collect">
            <h2>Information we collect</h2>
            <h3>Information you give us</h3>
            <ul>
              <li>Your name, phone number, email address and the area where your property is located.</li>
              <li>Details about your property and security needs, such as the type of building and how many cameras you want.</li>
              <li>Photos or videos of your premises that you send us so we can suggest camera positions.</li>
              <li>Address, access instructions and billing details when you book a survey or installation.</li>
            </ul>
            <h3>Information collected during a site survey or installation</h3>
            <ul>
              <li>Notes, sketches and photos of entry points, cable routes and camera positions.</li>
              <li>Technical details of your system, such as device serial numbers, network settings and user accounts we create for you.</li>
            </ul>
            <h3>Information collected when you visit this website</h3>
            <p>
              Our hosting provider records standard server logs, including your IP address, browser type, the pages you
              visit and the time of your visit. We use these logs only to keep the website secure and working properly.
            </p>
            <p>
              The contact form on this website does not store your details on our servers. When you press “Send on
              WhatsApp”, your browser opens WhatsApp with the message pre-filled, and nothing is sent until you press
              send inside WhatsApp.
            </p>
          </section>

          <section id="use">
            <h2>How we use your information</h2>
            <ul>
              <li>To reply to your enquiry and give you advice, prices and quotations.</li>
              <li>To arrange and carry out site surveys, installations, maintenance and repairs.</li>
              <li>To set up your system, phone app and user accounts, and to provide technical support.</li>
              <li>To send invoices, warranty information and service reminders.</li>
              <li>To meet our legal, tax and accounting obligations.</li>
              <li>To improve our services, for example by understanding which products customers ask about most.</li>
            </ul>
            <p>
              We only send marketing messages if you have agreed to receive them, and you can opt out at any time by
              replying “stop” or telling us.
            </p>
          </section>

          <section id="whatsapp">
            <h2>WhatsApp conversations</h2>
            <p>
              We use WhatsApp Business to talk to customers. WhatsApp is operated by WhatsApp LLC, part of Meta, and
              your use of WhatsApp is also covered by WhatsApp’s own terms and privacy policy. Messages are end-to-end
              encrypted between your phone and ours.
            </p>
            <p>
              We keep chat history so we can follow up on your enquiry and support your system later. You can ask us to
              delete a conversation at any time, unless we need to keep it for a legal reason such as a warranty claim.
            </p>
          </section>

          <section id="footage">
            <h2>CCTV footage on your system</h2>
            <p>
              Footage recorded by a system we install belongs to you and is stored on your own recorder, memory cards or
              the cloud account you choose. You decide what is recorded and for how long.
            </p>
            <ul>
              <li>We do not watch, copy or keep your footage, and we do not have ongoing remote access to your system.</li>
              <li>If you ask us for support that requires viewing footage or connecting remotely, we only do so with your permission, for that task, and we log out when we are finished.</li>
              <li>When we replace a hard drive or recorder, we return the old device to you or securely wipe it with your agreement.</li>
              <li>We change all default passwords during installation and give the administrator account to you.</li>
            </ul>
          </section>

          <section id="guidance">
            <h2>Recording responsibly</h2>
            <p>
              Laws on CCTV differ between countries and regions. As the owner of the system, you are responsible for
              using it lawfully. In most places that means:
            </p>
            <ul>
              <li>Point cameras at your own property and avoid recording inside neighbours’ homes or gardens.</li>
              <li>Display a clear sign saying that CCTV is in operation.</li>
              <li>Never place cameras in washrooms, changing rooms or other places where people expect privacy.</li>
              <li>Tell employees about workplace cameras and why they are used.</li>
              <li>Keep footage only as long as you need it and share it only with people entitled to see it, such as the police.</li>
            </ul>
            <p>We are happy to advise on camera placement, but this guidance is not legal advice.</p>
          </section>

          <section id="sharing">
            <h2>When we share information</h2>
            <p>We do not sell your personal information. We share it only when needed:</p>
            <ul>
              <li>With service providers that help us run the business, such as website hosting, accounting software and delivery companies, under confidentiality obligations.</li>
              <li>With manufacturers or distributors when a warranty claim needs your device details.</li>
              <li>With the police, courts or authorities when the law requires it.</li>
              <li>If the business is sold or reorganised, with the new owner, who must protect your information in the same way.</li>
            </ul>
          </section>

          <section id="cookies">
            <h2>Cookies and analytics</h2>
            <p>
              This website does not use advertising or tracking cookies, and fonts are served from our own server rather
              than a third party. If we add analytics in the future, we will update this policy and ask for your consent
              where the law requires it.
            </p>
          </section>

          <section id="retention">
            <h2>How long we keep information</h2>
            <ul>
              <li>Enquiries that do not lead to a job: up to 12 months, then deleted.</li>
              <li>Customer records, survey notes and system details: for as long as you are a customer and up to 6 years afterwards, for warranty and legal purposes.</li>
              <li>Invoices and accounting records: for the period required by tax law.</li>
              <li>Website server logs: up to 90 days.</li>
            </ul>
          </section>

          <section id="security">
            <h2>How we protect information</h2>
            <p>
              We limit access to customer records to staff who need them, use strong passwords and two-factor
              authentication on our business accounts, and store system credentials in an encrypted password manager.
              No method of storage is completely secure, but we work to protect your information and will tell you if a
              breach affects you.
            </p>
          </section>

          <section id="rights">
            <h2>Your rights</h2>
            <p>Depending on where you live, you may have the right to:</p>
            <ul>
              <li>Ask for a copy of the personal information we hold about you.</li>
              <li>Ask us to correct information that is wrong or incomplete.</li>
              <li>Ask us to delete your information, unless we must keep it by law.</li>
              <li>Object to or limit how we use your information, including for marketing.</li>
              <li>Complain to your local data protection authority.</li>
            </ul>
            <p>To use any of these rights, contact us using the details below. We reply within 30 days.</p>
          </section>

          <section id="children">
            <h2>Children</h2>
            <p>
              Our services are for adults and businesses. We do not knowingly collect personal information from children
              through this website.
            </p>
          </section>

          <section id="changes">
            <h2>Changes to this policy</h2>
            <p>
              We may update this policy when our services or the law change. The date at the top of this page shows
              when it was last updated.
            </p>
          </section>

          <section id="contact">
            <h2>Contact us</h2>
            <p>Questions about privacy or your personal information:</p>
            <ul class="contact-list">
              <li>WhatsApp: <a :href="link('Hi Nazrova, I have a privacy question.')" target="_blank" rel="noopener">{{ site.phoneDisplay }}</a></li>
              <li>Email: <a :href="`mailto:${site.email}`">{{ site.email }}</a></li>
              <li>Post: {{ site.address }}</li>
            </ul>
          </section>
        </article>
      </div>
    </section>
  </div>
</template>

<style scoped>
.policy {
  padding-top: clamp(2.5rem, 2rem + 2vw, 4rem);
}

.policy__grid {
  display: grid;
  grid-template-columns: 16rem minmax(0, 1fr);
  gap: 3rem clamp(2rem, 1rem + 5vw, 6rem);
  align-items: start;
}

.toc {
  position: sticky;
  top: calc(var(--header-h) + 1.5rem);
  max-height: calc(100vh - var(--header-h) - 3rem);
  overflow-y: auto;
  font-size: 0.9375rem;
}
.toc__title {
  font-weight: 600;
  margin-bottom: 0.75rem;
}
.toc ol {
  list-style: none;
  padding: 0;
  margin: 0;
  border-left: 2px solid var(--line);
}
.toc a {
  display: block;
  padding: 0.35rem 0 0.35rem 1rem;
  margin-left: -2px;
  border-left: 2px solid transparent;
  color: var(--steel);
  text-decoration: none;
}
.toc a:hover {
  color: var(--ink);
  border-left-color: var(--night);
}

.policy__body {
  max-width: 44rem;
}
.policy__body section + section {
  margin-top: 3rem;
  padding-top: 3rem;
  border-top: 1px solid var(--line);
}
.policy__body h2 {
  font-size: var(--fs-xl);
  margin-bottom: 1rem;
}
.policy__body h3 {
  font-family: var(--font-body);
  font-size: 1.0625rem;
  font-weight: 600;
  margin: 1.5rem 0 0.6rem;
}
.policy__body p + p,
.policy__body ul + p,
.policy__body p + ul {
  margin-top: 1rem;
}
.policy__body ul {
  margin: 0;
  padding-left: 1.2rem;
  display: grid;
  gap: 0.5rem;
}
.policy__body li::marker {
  color: var(--signal);
}
.policy__body a {
  text-underline-offset: 3px;
}

@media (max-width: 900px) {
  .policy__grid {
    grid-template-columns: 1fr;
  }
  .toc {
    position: static;
    max-height: none;
    padding: 1.25rem;
    background: var(--paper);
    border-radius: var(--radius-md);
  }
}
</style>
