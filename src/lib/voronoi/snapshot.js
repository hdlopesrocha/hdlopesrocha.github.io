// Offscreen capture of a card for the temporary fragment phase.
//
// The live DOM is cloned into an SVG <foreignObject>, rasterised once into an
// offscreen canvas, and then sliced into per-fragment sprites. The live card
// itself is never replaced or rasterised: it stays hidden in the DOM and is
// revealed again, untouched, when the fragments have assembled.

let cachedCss = null

function escapeXmlAttr(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

function collectCss() {
  if (cachedCss) return cachedCss
  let css = ''
  for (const sheet of Array.from(document.styleSheets)) {
    let rules
    try {
      rules = sheet.cssRules
    } catch {
      continue
    }
    if (!rules) continue
    for (const rule of Array.from(rules)) {
      css += rule.cssText + '\n'
    }
  }
  // Inside the isolated SVG document :root is the <svg>, so move custom
  // property declarations onto our wrapper element instead.
  css = css.replace(/:root\b/g, '.voronoi-snap-root')
  const overrides = `
.voronoi-snap-root { background: transparent !important; }
.voronoi-snap-root *, .voronoi-snap-root *::before, .voronoi-snap-root *::after {
  animation: none !important;
  transition: none !important;
  content-visibility: visible !important;
}
.voronoi-snap-root .glass,
.voronoi-snap-root .blur-surface,
.voronoi-snap-root .btn,
.voronoi-snap-root .icon-btn,
.voronoi-snap-root .soft-shade::before,
.voronoi-snap-root .hero-shade::before {
  -webkit-backdrop-filter: none !important;
  backdrop-filter: none !important;
}
`
  cachedCss = css + overrides
  return cachedCss
}

function blobToDataUrl(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(String(reader.result))
    reader.onerror = () => reject(reader.error || new Error('read failed'))
    reader.readAsDataURL(blob)
  })
}

function copyComputedStyleInline(source, target) {
  const cs = getComputedStyle(source)
  let style = ''
  for (let i = 0; i < cs.length; i += 1) {
    const prop = cs[i]
    style += `${prop}:${cs.getPropertyValue(prop)};`
  }
  target.setAttribute('style', style)
}

function replaceCanvases(sourceRoot, cloneRoot) {
  const sourceCanvases = Array.from(sourceRoot.querySelectorAll('canvas'))
  const cloneCanvases = Array.from(cloneRoot.querySelectorAll('canvas'))
  for (let i = 0; i < cloneCanvases.length; i += 1) {
    const source = sourceCanvases[i]
    const target = cloneCanvases[i]
    if (!source || !source.width || !source.height) {
      target.remove()
      continue
    }
    let dataUrl = ''
    try {
      dataUrl = source.toDataURL('image/png')
    } catch {
      target.remove()
      continue
    }
    const img = document.createElement('img')
    img.setAttribute('src', dataUrl)
    img.setAttribute('alt', '')
    if (target.className) img.setAttribute('class', target.className)
    copyComputedStyleInline(source, img)
    target.replaceWith(img)
  }
}

function syncFormState(sourceRoot, cloneRoot) {
  const sourceInputs = Array.from(sourceRoot.querySelectorAll('input'))
  const cloneInputs = Array.from(cloneRoot.querySelectorAll('input'))
  for (let i = 0; i < cloneInputs.length; i += 1) {
    const source = sourceInputs[i]
    const target = cloneInputs[i]
    if (!source || !target) continue
    if (source.type === 'checkbox' || source.type === 'radio') {
      if (source.checked) target.setAttribute('checked', '')
      else target.removeAttribute('checked')
    } else if (source.type !== 'file') {
      target.setAttribute('value', source.value)
      if (target.value !== source.value) target.value = source.value
    }
  }
  const sourceTextareas = Array.from(sourceRoot.querySelectorAll('textarea'))
  const cloneTextareas = Array.from(cloneRoot.querySelectorAll('textarea'))
  for (let i = 0; i < cloneTextareas.length; i += 1) {
    const source = sourceTextareas[i]
    const target = cloneTextareas[i]
    if (source && target) target.textContent = source.value
  }
}

async function inlineImages(sourceRoot, cloneRoot) {
  const sourceImgs = Array.from(sourceRoot.querySelectorAll('img'))
  const cloneImgs = Array.from(cloneRoot.querySelectorAll('img'))
  await Promise.all(
    cloneImgs.map(async (img, i) => {
      const source = sourceImgs[i]
      const raw = source?.currentSrc || source?.getAttribute('src') || img.getAttribute('src')
      if (!raw) return
      img.removeAttribute('srcset')
      img.removeAttribute('loading')
      try {
        const absolute = new URL(raw, document.baseURI).href
        if (absolute.startsWith('data:')) {
          img.setAttribute('src', absolute)
          return
        }
        const controller = new AbortController()
        const timer = setTimeout(() => controller.abort(), 1200)
        let response
        try {
          response = await fetch(absolute, { signal: controller.signal })
        } finally {
          clearTimeout(timer)
        }
        if (!response.ok) return
        const blob = await response.blob()
        const dataUrl = await blobToDataUrl(blob)
        img.setAttribute('src', dataUrl)
      } catch {
        // Cross-origin or blocked resource: the snapshot simply omits it.
      }
    })
  )
}

function applyCloneRootStyle(clone, width, height) {
  const set = (prop, value) => clone.style.setProperty(prop, value, 'important')
  set('margin', '0')
  set('width', `${width}px`)
  set('height', `${height}px`)
  set('min-width', '0')
  set('min-height', '0')
  set('max-width', 'none')
  set('max-height', 'none')
  set('flex', 'none')
  set('align-self', 'start')
  set('position', 'relative')
  set('z-index', '1')
  set('transform', 'none')
  set('transition', 'none')
  set('animation', 'none')
  set('opacity', '1')
  set('visibility', 'visible')
  set('pointer-events', 'none')
}

function roundedRectPath(ctx, width, height, radii) {
  const limit = Math.min(width, height) / 2
  const [tl, tr, br, bl] = radii.map((r) => Math.max(0, Math.min(limit, r || 0)))
  ctx.beginPath()
  ctx.moveTo(tl, 0)
  ctx.lineTo(width - tr, 0)
  ctx.quadraticCurveTo(width, 0, width, tr)
  ctx.lineTo(width, height - br)
  ctx.quadraticCurveTo(width, height, width - br, height)
  ctx.lineTo(bl, height)
  ctx.quadraticCurveTo(0, height, 0, height - bl)
  ctx.lineTo(0, tl)
  ctx.quadraticCurveTo(0, 0, tl, 0)
  ctx.closePath()
}

function bodyBaseColor() {
  try {
    const bg = getComputedStyle(document.body).backgroundColor
    if (bg && bg !== 'rgba(0, 0, 0, 0)' && bg !== 'transparent') return bg
  } catch {}
  return '#05070d'
}

function bodyFontStyles() {
  try {
    const cs = getComputedStyle(document.body)
    const fontSize = parseFloat(cs.fontSize) || 16
    const lineHeightPx = parseFloat(cs.lineHeight)
    // Keep line-height as a unitless ratio so headings and small text inherit
    // the same relative leading as the live document.
    const lineHeight = Number.isFinite(lineHeightPx) ? (lineHeightPx / fontSize).toFixed(4) : '1.6'
    return [
      `font-family:${cs.fontFamily}`,
      `font-size:${cs.fontSize}`,
      `font-weight:${cs.fontWeight}`,
      `line-height:${lineHeight}`,
      `letter-spacing:${cs.letterSpacing}`,
      `color:${cs.color}`,
      'box-sizing:border-box',
      'margin:0',
      'padding:0',
      'overflow:hidden',
      'position:relative',
      '-webkit-font-smoothing:antialiased'
    ].join(';')
  } catch {
    return 'box-sizing:border-box;margin:0;padding:0;overflow:hidden;position:relative'
  }
}

function buildBackdropLayer(backdrop, width, height) {
  if (!backdrop || !backdrop.before || !backdrop.before.image || backdrop.before.image === 'none') return ''
  const before = backdrop.before
  const vw = backdrop.viewportW
  const vh = backdrop.viewportH
  // Prefetched cards may be captured just below the viewport; sample the
  // equivalent on-screen position so the gradient wash matches the card's
  // eventual fully-visible spot.
  const viewLeft = Math.max(0, Math.min(backdrop.rect.left, Math.max(0, vw - width)))
  const viewTop = Math.max(0, Math.min(backdrop.rect.top, Math.max(0, vh - height)))
  const style = [
    'position:absolute',
    `left:${-viewLeft}px`,
    `top:${-viewTop}px`,
    `width:${vw}px`,
    `height:${vh}px`,
    `background-image:${before.image}`,
    `background-size:${before.size}`,
    `background-position:${before.position}`,
    `background-repeat:${before.repeat}`,
    `background-origin:${before.origin}`,
    `background-clip:${before.clip}`,
    'opacity:1',
    'pointer-events:none',
    'z-index:0'
  ].join(';')
  return `<div xmlns="http://www.w3.org/1999/xhtml" class="voronoi-snap-backdrop" style="${escapeXmlAttr(style)}"></div>`
}

// CSS custom properties updated at runtime (notably the audio-reactive palette
// written inline on :root) are not part of the stylesheet rules collected by
// collectCss(), so read their live computed values and bake them into the
// isolated snapshot document too.
function collectLiveVarsCss() {
  try {
    const root = document.documentElement
    const cs = getComputedStyle(root)
    const names = new Set()
    for (let i = 0; i < root.style.length; i += 1) {
      const prop = root.style[i]
      if (prop.startsWith('--')) names.add(prop)
    }
    for (const match of collectCss().matchAll(/(--[a-zA-Z0-9_-]+)\s*:/g)) {
      names.add(match[1])
    }
    let out = ''
    for (const name of names) {
      const value = (root.style.getPropertyValue(name) || cs.getPropertyValue(name) || '').trim()
      if (value) out += `${name}:${value};`
    }
    return out
  } catch {
    return ''
  }
}

function buildSvgDocument(clone, width, height, dpr, radii, backdrop) {
  const css = collectCss().replace(/]]>/g, ']]]]><![CDATA[>')
  const liveVars = collectLiveVarsCss().replace(/]]>/g, ']]]]><![CDATA[>')
  const xml = new XMLSerializer().serializeToString(clone)
  const limit = Math.min(width, height) / 2
  const [tl, tr, br, bl] = radii.map((r) => Math.max(0, Math.min(limit, r || 0)))
  const radiusStyle = `border-radius:${tl}px ${tr}px ${br}px ${bl}px;`
  const wrapperStyle = `${bodyFontStyles()};width:${width}px;height:${height}px;${radiusStyle}`
  const pixelWidth = Math.max(1, Math.round(width * dpr))
  const pixelHeight = Math.max(1, Math.round(height * dpr))
  const varRule = liveVars ? `.voronoi-snap-root{${liveVars}}` : ''
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" width="${pixelWidth}" height="${pixelHeight}" viewBox="0 0 ${width} ${height}">` +
    `<foreignObject x="0" y="0" width="${width}" height="${height}">` +
    `<div xmlns="http://www.w3.org/1999/xhtml" class="voronoi-snap-root" style="${escapeXmlAttr(wrapperStyle)}">` +
    `<style><![CDATA[${css}\n${varRule}]]></style>` +
    buildBackdropLayer(backdrop, width, height) +
    xml +
    '</div></foreignObject></svg>'
  )
}

function loadSvgImage(svg) {
  return new Promise((resolve, reject) => {
    const blob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const img = new Image()
    let settled = false
    const finish = (fn, arg) => {
      if (settled) return
      settled = true
      clearTimeout(timer)
      URL.revokeObjectURL(url)
      fn(arg)
    }
    const timer = setTimeout(() => finish(reject, new Error('snapshot timeout')), 1800)
    img.decoding = 'async'
    img.onload = () => finish(resolve, img)
    img.onerror = () => finish(reject, new Error('snapshot svg failed'))
    img.src = url
  })
}

function paintSnapshotBackdrop(ctx, width, height, backdrop) {
  ctx.fillStyle = bodyBaseColor()
  ctx.fillRect(0, 0, width, height)
  if (!backdrop) return
  const hero = document.querySelector('.hero-canvas')
  if (!hero || hero.tagName !== 'CANVAS' || hero.width < 2 || hero.height < 2) return
  try {
    const rect = backdrop.rect
    const hr = hero.getBoundingClientRect()
    if (hr.width < 2 || hr.height < 2) return
    const pad = 48
    const scaleX = hero.width / hr.width
    const scaleY = hero.height / hr.height
    // Cards are prefetched while they are just below the viewport, where the
    // fixed hero canvas has no pixels yet. Sample the equivalent on-screen
    // position (clamped inside the viewport) so the glass backdrop still
    // carries the scene's colour wash when the card animates in.
    const localLeft = Math.max(0, Math.min(rect.left - hr.left, Math.max(0, hr.width - width)))
    const localTop = Math.max(0, Math.min(rect.top - hr.top, Math.max(0, hr.height - height)))
    const sx = Math.max(0, (localLeft - pad) * scaleX)
    const sy = Math.max(0, (localTop - pad) * scaleY)
    const ex = Math.min(hero.width, (localLeft + width + pad) * scaleX)
    const ey = Math.min(hero.height, (localTop + height + pad) * scaleY)
    const sw = ex - sx
    const sh = ey - sy
    if (sw <= 1 || sh <= 1) return
    const dx = sx / scaleX - localLeft
    const dy = sy / scaleY - localTop
    const dw = sw / scaleX
    const dh = sh / scaleY
    // Approximate the card's glass backdrop-filter on the frozen background.
    const filter = backdrop.filter && backdrop.filter !== 'none' ? backdrop.filter : 'blur(24px) saturate(1.04)'
    ctx.save()
    ctx.filter = filter
    ctx.drawImage(hero, sx, sy, sw, sh, dx, dy, dw, dh)
    ctx.restore()
  } catch {}
}

function paintSnapshot(img, width, height, radii, dpr, backdrop) {
  const snap = document.createElement('canvas')
  snap.width = Math.max(1, Math.round(width * dpr))
  snap.height = Math.max(1, Math.round(height * dpr))
  const ctx = snap.getContext('2d')
  if (!ctx) return null
  ctx.save()
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  roundedRectPath(ctx, width, height, radii)
  ctx.clip()
  paintSnapshotBackdrop(ctx, width, height, backdrop)
  if (img) ctx.drawImage(img, 0, 0, width, height)
  ctx.restore()
  // Browsers may taint a canvas that received an SVG foreignObject; that is
  // fine here because the snapshot is only composited (never read back).
  return snap
}

function parseColor(value, fallback) {
  return typeof value === 'string' && value.trim() ? value.trim() : fallback
}

// Lightweight glass-panel fallback used only if SVG rasterisation is blocked.
export function createFallbackSnapshot(el, { width, height, radii, dpr }) {
  const snap = document.createElement('canvas')
  snap.width = Math.max(1, Math.round(width * dpr))
  snap.height = Math.max(1, Math.round(height * dpr))
  const ctx = snap.getContext('2d')
  if (!ctx) return snap
  let accent = '#88ff07'
  let border = 'rgba(148, 178, 255, 0.18)'
  let panel = 'rgba(9, 13, 22, 0.94)'
  try {
    const cs = getComputedStyle(el)
    const root = getComputedStyle(document.documentElement)
    accent = parseColor(root.getPropertyValue('--accent'), accent)
    border = parseColor(cs.borderTopColor, border)
    const bg = cs.backgroundColor
    if (bg && bg !== 'rgba(0, 0, 0, 0)' && bg !== 'transparent') panel = bg
  } catch {}
  ctx.save()
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  roundedRectPath(ctx, width, height, radii)
  ctx.clip()
  ctx.fillStyle = bodyBaseColor()
  ctx.fillRect(0, 0, width, height)
  ctx.fillStyle = panel
  ctx.fillRect(0, 0, width, height)
  const glow = ctx.createRadialGradient(width * 0.25, 0, 0, width * 0.25, 0, Math.max(width, height) * 0.9)
  glow.addColorStop(0, accent)
  glow.addColorStop(1, 'rgba(0,0,0,0)')
  ctx.globalAlpha = 0.14
  ctx.fillStyle = glow
  ctx.fillRect(0, 0, width, height)
  ctx.globalAlpha = 1
  ctx.lineWidth = 1
  ctx.strokeStyle = border
  roundedRectPath(ctx, width - 0.5, height - 0.5, radii)
  ctx.stroke()
  ctx.restore()
  return snap
}

export async function captureCardSnapshot(el, { width, height, radii, dpr }) {
  let backdrop = null
  try {
    const rect = el.getBoundingClientRect()
    const cs = getComputedStyle(el)
    const filter = cs.backdropFilter || cs.webkitBackdropFilter || ''
    const bcs = getComputedStyle(document.body, '::before')
    const before = {
      image: bcs.backgroundImage,
      size: bcs.backgroundSize,
      position: bcs.backgroundPosition,
      repeat: bcs.backgroundRepeat,
      origin: bcs.backgroundOrigin,
      clip: bcs.backgroundClip
    }
    const viewportW = document.documentElement.clientWidth || window.innerWidth || width
    const viewportH = window.innerHeight || document.documentElement.clientHeight || height
    backdrop = { rect, filter, before, viewportW, viewportH }
  } catch {}
  try {
    const clone = el.cloneNode(true)
    replaceCanvases(el, clone)
    syncFormState(el, clone)
    await inlineImages(el, clone)
    applyCloneRootStyle(clone, width, height)
    const svg = buildSvgDocument(clone, width, height, dpr, radii, backdrop)
    const img = await loadSvgImage(svg)
    const snap = paintSnapshot(img, width, height, radii, dpr, backdrop)
    if (!snap) throw new Error('no snapshot canvas')
    return snap
  } catch {
    return createFallbackSnapshot(el, { width, height, radii, dpr })
  }
}

export function disposeCanvas(canvas) {
  if (!canvas) return
  try {
    canvas.width = 0
    canvas.height = 0
  } catch {}
}
