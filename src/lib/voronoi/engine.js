// Shared scroll-linked Voronoi fragment-assembly engine.
//
// One fixed, viewport-sized canvas is lazily created only while at least one
// project card is partly through its entrance. A card's animation progress is
// a pure function of its scroll position: it advances as the card rises into
// view, pauses when scrolling stops, and runs backwards when scrolling back up.
// When the card is fully visible (and only then) all fragments have joined and
// the untouched original HTML card is shown again.

import { watch } from 'vue'
import { generateVoronoiFragments, createRng, expandPolygon, easeInOutPow } from './geometry.js'
import { captureCardSnapshot, disposeCanvas } from './snapshot.js'
import { voronoiCardsEnabled } from '../../composables/useSiteSettings.js'

const HIDDEN_CLASS = 'voronoi-hidden'
const MIN_CARD_WIDTH = 36
const MIN_CARD_HEIGHT = 36
const MAX_DPR = 2
const ATLAS_MAX_WIDTH = 2048
const ATLAS_MAX_HEIGHT = 4096
const ATLAS_MARGIN = 1
const FRAGMENT_OVERLAP = 0.75
const MAX_SNAPSHOT_PIXELS = 2400000

// Cards are prepared (snapshot + Voronoi geometry) while within this band of
// the viewport. Hysteresis avoids recapturing while lingering at the edge.
const ENTER_BELOW = 1.35
const STAY_BELOW = 1.45
const ENTER_ABOVE = 0.12
const STAY_ABOVE = 0.25

let observer = null
let resizeObserver = null
let mediaQuery = null
let reduced = false
let enabled = voronoiCardsEnabled.value
let initialized = false

const records = new Map()
let prepareQueue = []
let activePrepares = 0
let raf = 0

let overlay = null
let overlayCtx = null
let overlayW = 0
let overlayH = 0
let overlayDpr = 1

function initGlobals() {
  if (initialized) return
  initialized = true
  try {
    mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    reduced = mediaQuery.matches
    if (mediaQuery.addEventListener) mediaQuery.addEventListener('change', onReducedChange)
    else if (mediaQuery.addListener) mediaQuery.addListener(onReducedChange)
  } catch {
    reduced = false
  }
  try {
    observer = new IntersectionObserver(onIntersect, {
      root: null,
      rootMargin: '0px 0px 35% 0px',
      threshold: 0
    })
  } catch {
    observer = null
  }
  try {
    resizeObserver = new ResizeObserver(onCardResize)
  } catch {
    resizeObserver = null
  }
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onResize, { passive: true })
  window.addEventListener('orientationchange', onResize, { passive: true })
}

function getDpr() {
  return Math.min(MAX_DPR, Math.max(1, window.devicePixelRatio || 1))
}

function snapshotDpr(width, height) {
  const maxDpr = getDpr()
  const pixels = Math.max(1, width * height)
  const cap = Math.sqrt(MAX_SNAPSHOT_PIXELS / pixels)
  return Math.max(1, Math.min(maxDpr, cap))
}

function isCompact() {
  const width = document.documentElement.clientWidth || window.innerWidth || 1024
  return width < 760
}

function viewportHeight() {
  return window.innerHeight || document.documentElement.clientHeight || 768
}

function readBorderRadii(el, width, height) {
  let cs
  try {
    cs = getComputedStyle(el)
  } catch {
    return [0, 0, 0, 0]
  }
  const limit = Math.min(width, height) / 2
  const parse = (value, base) => {
    if (!value) return 0
    const first = String(value).trim().split(/\s+/)[0]
    const n = parseFloat(first)
    if (!Number.isFinite(n)) return 0
    const px = first.endsWith('%') ? (n / 100) * base : n
    return Math.max(0, Math.min(limit, px))
  }
  const base = Math.min(width, height)
  return [
    parse(cs.borderTopLeftRadius, base),
    parse(cs.borderTopRightRadius, base),
    parse(cs.borderBottomRightRadius, base),
    parse(cs.borderBottomLeftRadius, base)
  ]
}

function ensureOverlay() {
  if (overlay && overlay.isConnected) return true
  try {
    const canvas = document.createElement('canvas')
    canvas.className = 'voronoi-overlay'
    canvas.setAttribute('aria-hidden', 'true')
    canvas.style.cssText = 'position:fixed;left:0;top:0;display:block;pointer-events:none;z-index:45;'
    document.body.appendChild(canvas)
    const ctx = canvas.getContext('2d')
    if (!ctx) {
      canvas.remove()
      return false
    }
    overlay = canvas
    overlayCtx = ctx
    resizeOverlay()
    return true
  } catch {
    return false
  }
}

function resizeOverlay() {
  if (!overlay || !overlayCtx) return
  const dpr = getDpr()
  const width = Math.max(1, document.documentElement.clientWidth || window.innerWidth || 1)
  const height = Math.max(1, viewportHeight())
  overlayW = width
  overlayH = height
  overlayDpr = dpr
  const cssW = `${width}px`
  const cssH = `${height}px`
  if (overlay.style.width !== cssW) overlay.style.width = cssW
  if (overlay.style.height !== cssH) overlay.style.height = cssH
  const pixelW = Math.max(1, Math.round(width * dpr))
  const pixelH = Math.max(1, Math.round(height * dpr))
  if (overlay.width !== pixelW || overlay.height !== pixelH) {
    overlay.width = pixelW
    overlay.height = pixelH
  }
}

function hideOverlay() {
  if (!overlay) return
  try {
    overlay.width = 0
    overlay.height = 0
  } catch {}
  overlay.remove()
  overlay = null
  overlayCtx = null
  overlayW = 0
  overlayH = 0
}

function setHidden(rec, hidden) {
  if (rec.hidden === hidden) return
  rec.hidden = hidden
  if (hidden) rec.el.classList.add(HIDDEN_CLASS)
  else rec.el.classList.remove(HIDDEN_CLASS)
}

function disposeAtlas(atlas) {
  if (!atlas) return
  for (const page of atlas) {
    try {
      page.width = 0
      page.height = 0
    } catch {}
  }
}

function disposePrepared(prepared) {
  if (!prepared) return
  disposeAtlas(prepared.atlas)
  if (prepared.fragments) {
    for (const f of prepared.fragments) f.page = null
  }
}

// ---------------------------------------------------------------------------
// Scroll progress
// ---------------------------------------------------------------------------

// 0 while the card's top is at the bottom edge of the viewport, 1 exactly when
// the whole card has entered the viewport (its bottom reaches the viewport
// bottom), clamped for cards taller than the viewport or near page end.
function computeProgress(rect, height) {
  const vh = viewportHeight()
  const scrollY = window.scrollY || document.documentElement.scrollTop || 0
  const targetSpan = Math.min(height, vh)
  let endTop = Math.max(0, vh - targetSpan)
  const maxScroll = Math.max(0, (document.documentElement.scrollHeight || 0) - vh)
  const minTop = rect.top + scrollY - maxScroll
  if (minTop > endTop) endTop = Math.min(vh - 40, minTop)
  const span = Math.max(40, vh - endTop)
  const p = (vh - rect.top) / span
  if (p <= 0) return 0
  if (p >= 1) return 1
  return p
}

// ---------------------------------------------------------------------------
// Preparation (snapshot + Voronoi geometry + sprite atlas)
// ---------------------------------------------------------------------------

function shouldKeepPrepared(rec, rect, vh) {
  if (!rec.prepared && !rec.preparing && !rec.prepQueued) {
    if (rect.bottom <= 0) return false
    if (rect.top <= -vh * ENTER_ABOVE) return false
    if (rect.top >= vh * ENTER_BELOW) return false
    return true
  }
  if (rect.bottom <= 0) return false
  if (rect.top <= -vh * STAY_ABOVE) return false
  if (rect.top >= vh * STAY_BELOW) return false
  return true
}

function releaseCard(rec) {
  rec.prepGen += 1
  rec.wanted = false
  if (rec.prepQueued) {
    rec.prepQueued = false
    prepareQueue = prepareQueue.filter((item) => item !== rec)
  }
  if (rec.prepared) {
    disposePrepared(rec.prepared)
    rec.prepared = null
  }
  setHidden(rec, false)
}

function isActive() {
  return enabled && !reduced
}

function enqueuePrepare(rec) {
  if (rec.prepared || rec.preparing || rec.prepQueued || rec.cancelled || !isActive()) return
  rec.prepQueued = true
  prepareQueue.push(rec)
  pumpPrepare()
}

function prepLimit() {
  return isCompact() ? 2 : 3
}

function pumpPrepare() {
  while (activePrepares < prepLimit() && prepareQueue.length) {
    const rec = prepareQueue.shift()
    rec.prepQueued = false
    if (rec.cancelled || !rec.wanted || rec.prepared || rec.preparing || !rec.el.isConnected) continue
    activePrepares += 1
    void prepareCard(rec)
  }
}

function prepValid(rec, gen, el, width, height) {
  return (
    !rec.cancelled &&
    isActive() &&
    rec.prepGen === gen &&
    rec.wanted &&
    el.isConnected &&
    el.offsetWidth === width &&
    el.offsetHeight === height
  )
}

async function prepareCard(rec) {
  const el = rec.el
  rec.preparing = true
  const gen = ++rec.prepGen
  try {
    const width = el.offsetWidth || 0
    const height = el.offsetHeight || 0
    if (width < MIN_CARD_WIDTH || height < MIN_CARD_HEIGHT) return
    const compact = isCompact()
    const radii = readBorderRadii(el, width, height)
    const dpr = snapshotDpr(width, height)
    const geometry = generateVoronoiFragments(width, height, radii, { compact })
    if (!geometry.fragments.length) return
    // Keep the card visible while its snapshot rasterises; it is hidden only
    // once fragments can actually be drawn for its current scroll progress.
    const snapshot = await captureCardSnapshot(el, { width, height, radii, dpr })
    if (!prepValid(rec, gen, el, width, height)) {
      disposeCanvas(snapshot)
      return
    }
    const fragments = geometry.fragments
    const atlas = buildAtlas(fragments, snapshot, width, height, dpr)
    disposeCanvas(snapshot)
    if (!prepValid(rec, gen, el, width, height)) {
      disposeAtlas(atlas)
      return
    }
    initRelativeMotion(fragments, geometry.seed, width, height)
    rec.prepared = {
      width,
      height,
      dpr,
      compact,
      fragments,
      atlas,
      generation: gen
    }
  } catch {
  } finally {
    rec.preparing = false
    activePrepares -= 1
    pumpPrepare()
    requestRender()
  }
}

function buildAtlas(fragments, snapshot, width, height, dpr) {
  const items = []
  for (const fragment of fragments) {
    const expanded = expandPolygon(fragment.poly, FRAGMENT_OVERLAP)
    let rawMinX = Infinity
    let rawMinY = Infinity
    let rawMaxX = -Infinity
    let rawMaxY = -Infinity
    for (const p of expanded) {
      if (p.x < rawMinX) rawMinX = p.x
      if (p.y < rawMinY) rawMinY = p.y
      if (p.x > rawMaxX) rawMaxX = p.x
      if (p.y > rawMaxY) rawMaxY = p.y
    }
    // Snap the sprite box to the device pixel grid so card slices stay crisp.
    const minX = Math.floor(rawMinX * dpr) / dpr
    const minY = Math.floor(rawMinY * dpr) / dpr
    const maxX = Math.ceil(rawMaxX * dpr) / dpr
    const maxY = Math.ceil(rawMaxY * dpr) / dpr
    const contentW = Math.max(1, Math.round((maxX - minX) * dpr))
    const contentH = Math.max(1, Math.round((maxY - minY) * dpr))
    const cellW = contentW + ATLAS_MARGIN * 2
    const cellH = contentH + ATLAS_MARGIN * 2
    items.push({ fragment, expanded, minX, minY, cellW, cellH })
  }

  const pages = []
  let page = null
  const openPage = (minWidth) => {
    let pageWidth = ATLAS_MAX_WIDTH
    if (minWidth > pageWidth) {
      let p = 1
      while (p < minWidth) p *= 2
      pageWidth = Math.min(ATLAS_MAX_HEIGHT, p)
    }
    page = { width: pageWidth, x: 0, y: 0, rowH: 0, items: [] }
    pages.push(page)
  }

  const sorted = items.slice().sort((a, b) => b.cellH - a.cellH)
  for (const item of sorted) {
    if (!page || item.cellW > page.width) openPage(item.cellW)
    if (page.x + item.cellW > page.width) {
      page.x = 0
      page.y += page.rowH
      page.rowH = 0
    }
    if (page.y + item.cellH > ATLAS_MAX_HEIGHT) openPage(item.cellW)
    item.px = page.x
    item.py = page.y
    page.x += item.cellW
    if (item.cellH > page.rowH) page.rowH = item.cellH
    page.items.push(item)
  }

  const canvases = []
  const marginCss = ATLAS_MARGIN / dpr
  for (const pg of pages) {
    const canvas = document.createElement('canvas')
    canvas.width = Math.max(1, pg.width)
    canvas.height = Math.max(1, pg.y + pg.rowH)
    const ctx = canvas.getContext('2d')
    for (const item of pg.items) {
      if (!ctx) break
      ctx.save()
      const offsetX = item.px + ATLAS_MARGIN - item.minX * dpr
      const offsetY = item.py + ATLAS_MARGIN - item.minY * dpr
      ctx.setTransform(dpr, 0, 0, dpr, offsetX, offsetY)
      ctx.beginPath()
      const pts = item.expanded
      ctx.moveTo(pts[0].x, pts[0].y)
      for (let i = 1; i < pts.length; i += 1) ctx.lineTo(pts[i].x, pts[i].y)
      ctx.closePath()
      ctx.clip()
      ctx.drawImage(snapshot, 0, 0, width, height)
      ctx.restore()

      const f = item.fragment
      f.page = canvas
      f.srcX = item.px
      f.srcY = item.py
      f.srcW = item.cellW
      f.srcH = item.cellH
      f.drawX = -(f.cx - item.minX) - marginCss
      f.drawY = -(f.cy - item.minY) - marginCss
      f.drawW = item.cellW / dpr
      f.drawH = item.cellH / dpr
    }
    canvases.push(canvas)
  }
  return canvases
}

// Fragment spawn offsets are card-relative, so trajectories are deterministic
// for any scroll position and read perfectly in reverse when scrolling up.
function initRelativeMotion(fragments, seed, width, height) {
  const rng = createRng((seed ^ 0x51ed270b) >>> 0)
  const scale = Math.min(1.15, Math.max(0.55, width / 420))
  const offsetRange = Math.min(width * 0.4, 170)
  for (const f of fragments) {
    const range = f.phase === 0 ? [0.35, 0.7] : f.phase === 1 ? [0.48, 0.85] : [0.6, 1.05]
    f.spawnX = f.startDx * offsetRange
    f.spawnY = height * (range[0] + rng() * (range[1] - range[0])) + 36 + rng() * 40
    f.swayAmp *= scale
    f.velocity = f.spawnY / Math.max(0.2, f.dur)
  }
}

// ---------------------------------------------------------------------------
// Rendering
// ---------------------------------------------------------------------------

function drawFragments(ctx, prepared, rect, t, dpr) {
  const fragments = prepared.fragments
  for (let i = 0; i < fragments.length; i += 1) {
    const f = fragments[i]
    const u = (t - f.start) / f.dur
    if (u <= 0) continue
    const uu = u >= 1 ? 1 : u
    const E = uu >= 1 ? 1 : easeInOutPow(uu, f.easePow)
    const remain = 1 - E
    const tx = rect.left + f.cx
    const ty = rect.top + f.cy
    let x = tx + f.spawnX * remain
    let y = ty + f.spawnY * remain
    let scale = 1
    let rot = 0
    if (uu < 1) {
      const env = Math.sin(Math.PI * uu) * remain
      if (env !== 0) {
        x += f.swayAmp * Math.sin(Math.PI * f.swayCycles * uu + f.swayPhase) * env
      }
      scale = f.scale0 + (1 - f.scale0) * E
      const settle = Math.pow(1 - uu, 1.15)
      rot =
        f.rot0 * remain +
        f.spin * Math.sin(Math.PI * uu) * settle +
        f.wobble * Math.sin(Math.PI * 4 * uu + f.wobblePhase) * Math.pow(1 - uu, 3)
    }
    const cos = Math.cos(rot) * scale * dpr
    const sin = Math.sin(rot) * scale * dpr
    ctx.setTransform(cos, sin, -sin, cos, x * dpr, y * dpr)
    ctx.drawImage(
      f.page,
      f.srcX,
      f.srcY,
      f.srcW,
      f.srcH,
      f.drawX,
      f.drawY,
      f.drawW,
      f.drawH
    )
  }
  ctx.setTransform(1, 0, 0, 1, 0, 0)
}

function requestRender() {
  if (!isActive()) return
  if (!raf) raf = requestAnimationFrame(renderFrame)
}

function renderFrame() {
  raf = 0
  if (!isActive()) return
  updateAll()
}

function updateAll() {
  const vh = viewportHeight()
  const draws = []
  const toPrepare = []

  for (const rec of records.values()) {
    const el = rec.el
    if (!el.isConnected) continue
    const rect = el.getBoundingClientRect()
    const inBand = shouldKeepPrepared(rec, rect, vh)
    if (!inBand) {
      if (rec.prepared || rec.preparing || rec.prepQueued) releaseCard(rec)
      continue
    }
    rec.wanted = true
    if (rec.prepared) {
      if (el.offsetWidth !== rec.prepared.width || el.offsetHeight !== rec.prepared.height) {
        // Dynamic content or responsive layout changed the card dimensions.
        releaseCard(rec)
        rec.wanted = true
        toPrepare.push({ rec, rect })
        continue
      }
    }
    if (rec.prepared) {
      const p = computeProgress(rect, rec.prepared.height)
      if (p >= 1) {
        setHidden(rec, false)
      } else {
        setHidden(rec, true)
        if (p > 0) draws.push({ rec, rect, p })
      }
    } else {
      setHidden(rec, false)
      toPrepare.push({ rec, rect })
    }
  }

  toPrepare.sort((a, b) => {
    const center = vh - Math.min(a.rect.height, vh) * 0.5
    return Math.abs(a.rect.top - center) - Math.abs(b.rect.top - center)
  })
  for (const item of toPrepare) enqueuePrepare(item.rec)

  if (!draws.length) {
    hideOverlay()
    return
  }
  if (!ensureOverlay()) {
    for (const item of draws) setHidden(item.rec, false)
    hideOverlay()
    return
  }
  const ctx = overlayCtx
  ctx.setTransform(1, 0, 0, 1, 0, 0)
  ctx.globalAlpha = 1
  ctx.clearRect(0, 0, overlay.width, overlay.height)
  ctx.imageSmoothingEnabled = true
  for (const item of draws) {
    drawFragments(ctx, item.rec.prepared, item.rect, item.p, overlayDpr)
  }
}

// ---------------------------------------------------------------------------
// Events + registration
// ---------------------------------------------------------------------------

function onScroll() {
  requestRender()
}

function onIntersect(entries) {
  for (const entry of entries) {
    const rec = records.get(entry.target)
    if (!rec) continue
    if (entry.isIntersecting) requestRender()
  }
}

function onCardResize(entries) {
  if (!isActive()) return
  let changed = false
  for (const entry of entries) {
    const rec = records.get(entry.target)
    if (!rec) continue
    if (rec.prepared) {
      const el = rec.el
      if (el.offsetWidth !== rec.prepared.width || el.offsetHeight !== rec.prepared.height) {
        releaseCard(rec)
        changed = true
      }
    }
  }
  if (changed) requestRender()
}

function onResize() {
  if (!isActive()) {
    resetAll()
    return
  }
  if (overlay) resizeOverlay()
  requestRender()
}

function onReducedChange(event) {
  reduced = !!event.matches
  if (reduced) resetAll()
  else requestRender()
}

function resetAll() {
  if (raf) {
    cancelAnimationFrame(raf)
    raf = 0
  }
  prepareQueue = []
  for (const rec of records.values()) {
    rec.prepGen += 1
    rec.wanted = false
    rec.prepQueued = false
    if (rec.prepared) {
      disposePrepared(rec.prepared)
      rec.prepared = null
    }
    setHidden(rec, false)
  }
  hideOverlay()
}

export function registerCard(el) {
  if (typeof window === 'undefined' || !el) return
  initGlobals()
  if (records.has(el)) return
  const rec = {
    el,
    prepared: null,
    preparing: false,
    prepGen: 0,
    prepQueued: false,
    wanted: false,
    hidden: false,
    cancelled: false
  }
  records.set(el, rec)
  if (observer) {
    try {
      observer.observe(el)
    } catch {}
  }
  if (resizeObserver) {
    try {
      resizeObserver.observe(el)
    } catch {}
  }
  if (isActive()) requestRender()
}

export function unregisterCard(el) {
  const rec = records.get(el)
  if (!rec) return
  rec.cancelled = true
  try {
    observer?.unobserve(el)
    resizeObserver?.unobserve(el)
  } catch {}
  releaseCard(rec)
  rec.el.classList.remove(HIDDEN_CLASS)
  records.delete(el)
  if (!records.size) {
    if (raf) {
      cancelAnimationFrame(raf)
      raf = 0
    }
    hideOverlay()
  }
}

// React live to the settings toggle: turning it off immediately restores every
// original HTML card and tears down all temporary snapshot/overlay resources.
watch(voronoiCardsEnabled, (value) => {
  enabled = !!value
  resetAll()
  if (isActive()) requestRender()
})
