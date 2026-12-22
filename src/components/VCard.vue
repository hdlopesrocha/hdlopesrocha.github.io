<template>
  <section id="vcard" class="glass vcard" aria-label="vCard">
    <div class="vc-info">
      <p class="eyebrow mono"><span class="cmd-prompt" aria-hidden="true">$</span>{{ t('vcard.eyebrow') }}</p>
      <h3>{{ RESUME.fullName }}</h3>
      <p class="muted">{{ localize(RESUME.title) }}</p>
      <dl class="facts mono">
        <div>
          <dt>{{ t('vcard.basedIn') }}</dt>
          <dd class="copyable">
            <span>{{ RESUME.location }}</span>
            <button
              type="button"
              class="copy-btn"
              :class="{ ok: copiedKey === 'location' }"
              @click="copyText('location', RESUME.location)"
              :aria-label="copiedKey === 'location' ? t('vcard.locationCopied') : t('vcard.copyLocation')"
              :title="t('vcard.copy')"
            >{{ copiedKey === 'location' ? '✓' : '⧉' }}</button>
          </dd>
        </div>
        <div>
          <dt>{{ t('vcard.phone') }}</dt>
          <dd class="copyable">
            <a :href="RESUME.phoneHref">{{ RESUME.phone }}</a>
            <button
              type="button"
              class="copy-btn"
              :class="{ ok: copiedKey === 'phone' }"
              @click="copyText('phone', RESUME.phone)"
              :aria-label="copiedKey === 'phone' ? t('vcard.phoneCopied') : t('vcard.copyPhone')"
              :title="t('vcard.copy')"
            >{{ copiedKey === 'phone' ? '✓' : '⧉' }}</button>
          </dd>
        </div>
        <div><dt>{{ t('vcard.email') }}</dt><dd><a :href="`mailto:${RESUME.email}`">{{ RESUME.email }}</a></dd></div>
        <div>
          <dt>{{ t('vcard.site') }}</dt>
          <dd class="copyable">
            <a :href="RESUME.site" target="_blank" rel="noopener noreferrer">{{ RESUME.site }}</a>
            <button
              type="button"
              class="copy-btn"
              :class="{ ok: copiedKey === 'site' }"
              @click="copyText('site', RESUME.site)"
              :aria-label="copiedKey === 'site' ? t('vcard.siteCopied') : t('vcard.copySite')"
              :title="t('vcard.copy')"
            >{{ copiedKey === 'site' ? '✓' : '⧉' }}</button>
          </dd>
        </div>
        <div><dt>{{ t('vcard.github') }}</dt><dd><a href="https://github.com/hdlopesrocha" target="_blank" rel="noopener noreferrer">hdlopesrocha ↗</a></dd></div>
        <div><dt>{{ t('vcard.youtube') }}</dt><dd><a :href="RESUME.youtube" target="_blank" rel="noopener noreferrer">hdlopesrocha ↗</a></dd></div>
        <div><dt>{{ t('vcard.soundcloud') }}</dt><dd><a :href="RESUME.soundcloud" target="_blank" rel="noopener noreferrer">hdlopesrocha ↗</a></dd></div>
        <div>
          <dt>{{ t('vcard.nostr') }}</dt>
          <dd class="copyable">
            <span class="break">{{ NOSTR_RECIPIENT_NPUB }}</span>
            <button
              type="button"
              class="copy-btn"
              :class="{ ok: copiedKey === 'nostr' }"
              @click="copyText('nostr', NOSTR_RECIPIENT_NPUB)"
              :aria-label="copiedKey === 'nostr' ? t('vcard.npubCopied') : t('vcard.copyNpub')"
              :title="t('vcard.copy')"
            >{{ copiedKey === 'nostr' ? '✓' : '⧉' }}</button>
          </dd>
        </div>
        <div><dt>{{ t('vcard.telegram') }}</dt><dd><a :href="RESUME.telegramUrl" target="_blank" rel="noopener noreferrer">{{ RESUME.telegram }} ↗</a></dd></div>
        <div>
          <dt>{{ t('vcard.lnurl') }}</dt>
          <dd class="copyable">
            <span>{{ LIGHTNING_ADDRESS }}</span>
            <button
              type="button"
              class="copy-btn"
              :class="{ ok: copiedKey === 'lnurl' }"
              @click="copyText('lnurl', LIGHTNING_ADDRESS)"
              :aria-label="copiedKey === 'lnurl' ? t('vcard.lightningCopied') : t('vcard.copyLightning')"
              :title="t('vcard.copy')"
            >{{ copiedKey === 'lnurl' ? '✓' : '⧉' }}</button>
          </dd>
        </div>
      </dl>
      <div class="vc-actions">
        <button class="btn small primary" type="button" @click="download">{{ t('vcard.download') }}</button>
        <button class="btn small ghost" type="button" @click="copyVCard">{{ vcopied ? t('vcard.copied') : t('vcard.copyText') }}</button>
      </div>
    </div>
    <div class="vc-qr">
      <button type="button" class="qr-btn" @click="download" :aria-label="t('vcard.downloadAria')" :title="t('vcard.downloadTitle')">
        <canvas ref="qrCanvas" width="320" height="320" aria-hidden="true"></canvas>
      </button>
      <p class="mono hint">{{ t('vcard.hint') }}</p>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'
import { RESUME } from '../data/resume.js'
import { NOSTR_RECIPIENT_NPUB } from '../data/contact.js'
import { LIGHTNING_ADDRESS } from '../data/donate.js'
import { t, localize, locale } from '../i18n'

const qrCanvas = ref(null)
const vcopied = ref(false)
const copiedKey = ref(null)
let copyTimer = null

function vcardText() {
  return [
    'BEGIN:VCARD',
    'VERSION:3.0',
    'N:Rocha;Henrique;;;',
    `FN:${RESUME.fullName}`,
    `TITLE:${localize(RESUME.title)}`,
    `TEL;TYPE=CELL,VOICE:${RESUME.phoneHref.replace('tel:', '')}`,
    `EMAIL:${RESUME.email}`,
    `URL:${RESUME.site}`,
    `URL:${RESUME.github}`,
    `URL:${RESUME.youtube}`,
    `URL:${RESUME.soundcloud}`,
    `ADR;TYPE=HOME:;;;Castelo Branco;;;Portugal`,
    `IMPP;TYPE=HOME:nostr:${NOSTR_RECIPIENT_NPUB}`,
    `IMPP;TYPE=HOME:${RESUME.telegramUrl}`,
    `IMPP;TYPE=HOME:lnurl:${LIGHTNING_ADDRESS}`,
    'END:VCARD'
  ].join('\r\n')
}

function download() {
  const blob = new Blob([vcardText()], { type: 'text/vcard;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = 'henrique-lopes-rocha.vcf'
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 5000)
}

async function copyText(key, text) {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text)
    } else {
      const ta = document.createElement('textarea')
      ta.value = text
      ta.style.position = 'fixed'
      ta.style.opacity = '0'
      document.body.appendChild(ta)
      ta.select()
      document.execCommand('copy')
      ta.remove()
    }
    copiedKey.value = key
    clearTimeout(copyTimer)
    copyTimer = setTimeout(() => (copiedKey.value = null), 1500)
  } catch {}
}

async function copyVCard() {
  try {
    await navigator.clipboard.writeText(vcardText())
    vcopied.value = true
    setTimeout(() => (vcopied.value = false), 2000)
  } catch {}
}

async function renderQr() {
  // Lazy-load QR rendering; panel text works without it.
  try {
    const { default: QRCode } = await import('qrcode')
    if (!qrCanvas.value) return
    await QRCode.toCanvas(qrCanvas.value, vcardText(), {
      width: 320,
      margin: 1,
      errorCorrectionLevel: 'M',
      color: { dark: '#04181a', light: '#ffffff' }
    })
  } catch {}
}

onMounted(renderQr)
// The vCard payload contains the localized job title, so refresh the QR when
// the language changes (downloads always rebuild the text at click time).
watch(locale, renderQr)
</script>

<style scoped>
.vcard {
  margin-top: 2rem;
  padding: 1.6rem;
  display: grid;
  grid-template-columns: minmax(0, 1fr) 320px;
  gap: 2rem;
  align-items: start;
}
h3 { margin: 0.4rem 0 0.6rem; font-size: 1.4rem; }
.muted { color: var(--muted); margin: 0 0 0.8rem; }
.facts { display: grid; gap: 0.3rem; margin: 0 0 1rem; font-size: 0.82rem; }
.facts div { display: flex; gap: 0.8rem; }
.facts dt { color: var(--accent); min-width: 3.2rem; }
.facts dd { margin: 0; color: var(--muted); }
.facts dd.break { word-break: break-all; }
.facts a { color: var(--text); }
.facts dd.copyable { display: flex; align-items: center; gap: 0.45rem; min-width: 0; }
.facts dd.copyable span.break { word-break: break-all; }
.copy-btn {
  flex: none;
  background: transparent;
  border: 1px solid var(--line-strong);
  color: var(--dim);
  border-radius: 6px;
  font-size: 0.75rem;
  line-height: 1;
  padding: 0.2rem 0.4rem;
  cursor: pointer;
  transition: all 0.15s ease;
}
.copy-btn:hover { color: var(--text); border-color: var(--accent); }
.copy-btn.ok { color: var(--accent); border-color: var(--accent); }
.vc-actions { display: flex; gap: 0.6rem; flex-wrap: wrap; }
.vc-qr { display: grid; gap: 0.4rem; justify-items: center; justify-self: center; width: 100%; max-width: 320px; min-width: 0; }
.qr-btn { display: block; width: 100%; background: none; border: none; padding: 0; cursor: pointer; border-radius: 12px; line-height: 0; }
.qr-btn:hover canvas, .qr-btn:focus-visible canvas { box-shadow: 0 0 0 2px var(--accent), 0 0 26px color-mix(in srgb, var(--accent) 30%, transparent); }
.vc-qr canvas { width: min(320px, 100%); height: auto; aspect-ratio: 1; display: block; border-radius: 12px; border: 1px solid var(--line-strong); background: #fff; }
.hint { margin: 0; color: var(--dim); font-size: 0.72rem; }
@media (max-width: 860px) {
  .vcard { grid-template-columns: minmax(0, 1fr); }
  .vc-qr { justify-self: center; }
}
</style>
