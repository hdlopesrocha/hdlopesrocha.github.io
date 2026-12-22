<template>
  <section id="contact" class="section" aria-labelledby="contact-title">
    <div class="wrap contact-grid">
      <div>
        <p class="eyebrow mono soft-shade"><span class="cmd-prompt" aria-hidden="true">$</span>{{ t('contact.eyebrow') }}</p>
        <h2 id="contact-title" class="soft-shade">{{ t('contact.title') }}</h2>
        <p class="lede soft-shade">
          {{ t('contact.ledeBefore') }}<strong>{{ t('contact.ledeStrong') }}</strong>{{ t('contact.ledeAfter') }}
        </p>
        <SectionVisual variant="contact" class="contact-art" />
      </div>

      <Chat />
    </div>
    <div class="wrap npub-wrap">
      <section id="npub" class="glass npub-card" aria-labelledby="npub-title">
        <div class="npub-info">
          <p class="eyebrow mono"><span class="cmd-prompt" aria-hidden="true">$</span>{{ t('contact.npubEyebrow') }}</p>
          <h3 id="npub-title">{{ t('contact.npubTitle') }}</h3>
          <p class="muted">{{ t('contact.npubIntro') }}</p>
          <p class="mono addr-row">
            <code class="npub">{{ NOSTR_RECIPIENT_NPUB }}</code>
            <button class="btn small ghost" type="button" @click="copyNpub">
              {{ copied ? t('contact.copied') : t('contact.copyNpub') }}
            </button>
          </p>
        </div>
        <figure class="npub-qr">
          <canvas ref="qrCanvas" width="320" height="320" :aria-label="t('contact.qrLabel')"></canvas>
          <figcaption class="mono hint">{{ t('contact.qrHint') }}</figcaption>
        </figure>
      </section>
    </div>
    <div class="wrap vcard-wrap">
      <VCard />
    </div>
    <Donate />
  </section>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import Chat from './Chat.vue'
import Donate from './Donate.vue'
import SectionVisual from './SectionVisual.vue'
import VCard from './VCard.vue'
import { NOSTR_RECIPIENT_NPUB } from '../data/contact.js'
import { t } from '../i18n'

const copied = ref(false)
const qrCanvas = ref(null)

async function renderQr() {
  // Lazy-load QR rendering; contact text works without it.
  try {
    const { default: QRCode } = await import('qrcode')
    if (!qrCanvas.value) return
    await QRCode.toCanvas(qrCanvas.value, NOSTR_RECIPIENT_NPUB, {
      width: 320,
      margin: 1,
      errorCorrectionLevel: 'M',
      color: { dark: '#04181a', light: '#ffffff' }
    })
  } catch {}
}

onMounted(renderQr)

async function copyNpub() {
  try {
    await navigator.clipboard.writeText(NOSTR_RECIPIENT_NPUB)
    copied.value = true
    setTimeout(() => (copied.value = false), 2000)
  } catch {}
}
</script>

<style scoped>
.contact-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 2.5rem; align-items: start; }
h2 { margin: 0.5rem 0 1rem; font-size: clamp(1.7rem, 3.4vw, 2.5rem); letter-spacing: -0.02em; line-height: 1.1; }
h3 { margin: 0.4rem 0 0.6rem; font-size: 1.4rem; letter-spacing: -0.01em; }
.lede { color: var(--muted); }
.muted { color: var(--muted); }
.npub-card {
  margin-top: 2rem;
  padding: 1.6rem;
  display: grid;
  grid-template-columns: minmax(0, 1fr) 320px;
  gap: 2rem;
  align-items: start;
  min-width: 0;
}
.npub-info { min-width: 0; }
.addr-row { margin: 0.9rem 0 0; display: flex; align-items: center; gap: 0.7rem; flex-wrap: wrap; }
.npub { color: var(--text); font-size: 0.78rem; word-break: break-all; user-select: all; }
.npub-qr { margin: 0; display: grid; justify-items: center; justify-self: center; width: 100%; max-width: 320px; min-width: 0; gap: 0.5rem; }
.npub-qr canvas { width: min(320px, 100%); height: auto; aspect-ratio: 1; display: block; border-radius: 12px; border: 1px solid var(--line-strong); background: #fff; }
.npub-qr figcaption { font-size: 0.72rem; color: var(--dim); text-align: center; }
.contact-art { margin-top: 1.2rem; }
.small { font-size: 0.88rem; }
@media (max-width: 860px) {
  .contact-grid { grid-template-columns: 1fr; }
  .npub-card { grid-template-columns: minmax(0, 1fr); }
  .npub-qr { justify-self: center; }
}
</style>
