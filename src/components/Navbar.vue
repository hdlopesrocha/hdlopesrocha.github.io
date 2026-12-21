<template>
  <header class="nav blur-surface" :class="{ scrolled }">
    <div class="wrap nav-inner">
      <a href="#home" class="brand" :aria-label="t('nav.brandHome')">
        <svg width="30" height="30" viewBox="0 0 64 64" aria-hidden="true">
          <rect width="64" height="64" rx="12" fill="#0b1220" />
          <circle cx="32" cy="32" r="15.5" fill="none" stroke="var(--accent)" stroke-opacity="0.45" stroke-width="2" />
          <circle cx="32" cy="32" r="10" fill="none" stroke="var(--accent)" stroke-width="2.4" />
          <path d="M24 22v20M40 22v20M24 32h16" stroke="#e6f1ff" stroke-width="3.4" stroke-linecap="round" fill="none" />
        </svg>
        <span class="brand-text mono">hdlopesrocha<span class="caret">_</span></span>
      </a>

      <nav class="links cmd-line mono" :aria-label="t('nav.primary')">
        <span class="cmd-prefix" aria-hidden="true"><span class="prompt">$</span> chmod +x</span>
        <a
          v-for="link in links"
          :key="link.id"
          :href="link.href"
          class="cmd-target"
          :class="[link.tone ? `cmd-${link.tone}` : '', { active: active === link.id }]"
          :target="link.external ? '_blank' : undefined"
          :rel="link.external ? 'noopener noreferrer' : undefined"
          :aria-label="link.aria ? t(link.aria) : undefined"
        >
          <svg v-if="link.tone === 'donate'" class="cmd-icon" width="13" height="13" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M9 1 3 9h4l-1 6 6-8H8l1-6Z"/></svg>
          <svg v-else-if="link.tone === 'github'" class="cmd-icon" width="13" height="13" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z"/></svg>
          {{ link.label }}
        </a>
        <span class="cmd-caret" aria-hidden="true"></span>
      </nav>

      <div class="nav-tools">
        <LanguageSwitcher />
        <button
          class="menu-btn"
          :aria-expanded="open ? 'true' : 'false'"
          aria-controls="mobile-menu"
          :aria-label="t('nav.toggleMenu')"
          @click="open = !open"
        >
          <span></span><span></span><span></span>
        </button>
      </div>
    </div>
    <nav v-if="open" id="mobile-menu" class="mobile cmd-line mono wrap" :aria-label="t('nav.primary')">
      <span class="cmd-prefix" aria-hidden="true"><span class="prompt">$</span> chmod +x</span>
      <a
        v-for="link in links"
        :key="link.id"
        :href="link.href"
        class="cmd-target"
        :class="[link.tone ? `cmd-${link.tone}` : '', { active: active === link.id }]"
        :target="link.external ? '_blank' : undefined"
        :rel="link.external ? 'noopener noreferrer' : undefined"
        :aria-label="link.aria ? t(link.aria) : undefined"
        @click="open = false"
      >
        <svg v-if="link.tone === 'donate'" class="cmd-icon" width="13" height="13" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M9 1 3 9h4l-1 6 6-8H8l1-6Z"/></svg>
        <svg v-else-if="link.tone === 'github'" class="cmd-icon" width="13" height="13" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z"/></svg>
        {{ link.label }}
      </a>
      <span class="cmd-caret" aria-hidden="true"></span>
    </nav>
  </header>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import LanguageSwitcher from './LanguageSwitcher.vue'
import { t } from '../i18n'

const links = [
  { id: 'home', href: '#home', label: 'home', aria: 'nav.home' },
  { id: 'projects', href: '#projects', label: 'projects', aria: 'nav.projects' },
  { id: 'about', href: '#about', label: 'about', aria: 'nav.about' },
  { id: 'resume', href: '#resume', label: 'cv', aria: 'nav.cv' },
  { id: 'contact', href: '#contact', label: 'contact', aria: 'nav.contactAria' },
  { id: 'donate', href: '#donate', label: 'donate', aria: 'nav.donateAria', tone: 'donate' },
  {
    id: 'github',
    href: 'https://github.com/hdlopesrocha',
    label: 'github',
    aria: 'nav.github',
    external: true,
    tone: 'github'
  }
]

const sectionIds = ['home', 'projects', 'about', 'resume', 'contact', 'donate']

const open = ref(false)
const scrolled = ref(false)
const active = ref('home')

function onScroll() {
  scrolled.value = window.scrollY > 12
  if (window.innerWidth > 1000) open.value = false

  const threshold = window.innerHeight * 0.35
  let current = 'home'
  for (const id of sectionIds) {
    const el = document.getElementById(id)
    if (el && el.getBoundingClientRect().top <= threshold) current = id
  }
  active.value = current
}
onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})
onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))
</script>

<style scoped>
.nav {
  position: sticky;
  top: 0;
  z-index: 50;
  border-bottom: 1px solid transparent;
}
.nav.scrolled { border-bottom-color: var(--line); }
.nav-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 66px;
  gap: 1rem;
}
.nav-tools { display: flex; align-items: center; gap: 0.6rem; flex: none; }
.brand { display: flex; align-items: center; gap: 0.65rem; text-decoration: none; }
.brand-text { font-size: 0.95rem; color: var(--text); }
.caret { color: var(--accent); animation: blink 1.6s steps(2) infinite; }
@keyframes blink { 50% { opacity: 0; } }
.cmd-line {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.3rem 0.35rem;
  padding: 0.42rem 0.68rem;
  border: 1px solid var(--line);
  border-radius: 8px;
  background: rgba(5, 7, 13, 0.48);
  font-size: 0.8rem;
  line-height: 1.2;
}
.cmd-prefix {
  color: var(--dim);
  white-space: nowrap;
  margin-right: 0.25rem;
}
.cmd-prefix .prompt { color: var(--accent); font-weight: 700; margin-right: 0.35ch; }
.cmd-target {
  display: inline-flex;
  align-items: center;
  gap: 0.28rem;
  color: var(--muted);
  text-decoration: none;
  padding: 0.14rem 0.32rem;
  border: 1px solid transparent;
  border-radius: 4px;
  transition: color 0.15s ease, background 0.15s ease, border-color 0.15s ease, transform 0.15s ease;
}
.cmd-target:hover,
.cmd-target:focus-visible {
  color: var(--text);
  border-color: color-mix(in srgb, var(--accent) 45%, transparent);
  background: color-mix(in srgb, var(--accent) 14%, transparent);
}
.cmd-target.active {
  color: var(--accent);
  border-color: color-mix(in srgb, var(--accent) 45%, transparent);
  background: color-mix(in srgb, var(--accent) 10%, transparent);
}
.cmd-target.cmd-donate {
  color: #fde68a;
}
.cmd-target.cmd-donate:hover,
.cmd-target.cmd-donate:focus-visible,
.cmd-target.cmd-donate.active {
  color: #fde68a;
  border-color: rgba(251, 191, 36, 0.55);
  background: rgba(251, 191, 36, 0.14);
}
.cmd-target.cmd-github {
  color: var(--accent-bright);
}
.cmd-target.cmd-github:hover,
.cmd-target.cmd-github:focus-visible,
.cmd-target.cmd-github.active {
  color: var(--accent-bright);
  border-color: color-mix(in srgb, var(--accent) 55%, transparent);
  background: color-mix(in srgb, var(--accent) 16%, transparent);
}
.cmd-icon {
  flex: none;
  display: block;
}
.cmd-target:active { transform: translateY(1px); }
.cmd-caret {
  display: inline-block;
  width: 0.5ch;
  height: 1em;
  margin-left: 0.15rem;
  vertical-align: -0.12em;
  background: var(--accent);
  animation: blink 1.1s steps(2) infinite;
}
.links { white-space: nowrap; }
.menu-btn {
  display: none;
  flex-direction: column;
  gap: 5px;
  background: none;
  border: 1px solid var(--line-strong);
  border-radius: 8px;
  padding: 0.6rem;
  cursor: pointer;
}
.menu-btn span { display: block; width: 20px; height: 2px; background: var(--text); }
.mobile {
  margin-bottom: 0.8rem;
  align-items: flex-start;
}
@media (max-width: 1000px) {
  .links { display: none; }
  .menu-btn { display: flex; }
}
@media (max-width: 420px) {
  .brand-text { display: none; }
}
</style>
