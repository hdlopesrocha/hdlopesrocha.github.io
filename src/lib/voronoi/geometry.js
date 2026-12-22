// Voronoi fragment geometry + per-fragment motion parameters.
//
// Every card is partitioned into convex Voronoi cells of a single seed set,
// then intersected with the rounded-rectangle silhouette of the card. Because
// the cells of a Voronoi diagram tile the plane and the same convex silhouette
// polygon clips every cell, the fragments cover the card exactly once with no
// gaps and no overlaps.

import Delaunator from 'delaunator'

const EPS = 1e-7
const MIN_FRAGMENT_AREA = 0.35

// Small, fast, seedable PRNG so each card gets a reproducible irregular layout.
export function createRng(seed) {
  let a = (seed >>> 0) || 0x9e3779b9
  return function next() {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export function fragmentTargetCount(width, height, { compact = false } = {}) {
  const area = width * height
  const density = compact ? 560 : 380
  const max = compact ? 210 : 320
  const min = compact ? 38 : 52
  if (area < 9000) return Math.max(24, Math.min(min, Math.round(area / 360)))
  return Math.max(min, Math.min(max, Math.round(area / density)))
}

function pushUnique(points, x, y) {
  const n = points.length
  if (n) {
    const p = points[n - 1]
    if (Math.abs(p.x - x) < 1e-6 && Math.abs(p.y - y) < 1e-6) return
  }
  points.push({ x, y })
}

// Clockwise (in screen coordinates) convex polygon tracing a rounded rectangle.
export function buildRoundedRectPolygon(width, height, radii, segments = 7) {
  const limit = Math.min(width, height) / 2
  const [tl, tr, br, bl] = radii.map((r) => Math.max(0, Math.min(limit, r || 0)))
  const pts = []

  pushUnique(pts, tl, 0)
  pushUnique(pts, width - tr, 0)
  for (let i = 1; i <= segments; i += 1) {
    const a = -Math.PI / 2 + (Math.PI / 2) * (i / segments)
    pushUnique(pts, width - tr + Math.cos(a) * tr, tr + Math.sin(a) * tr)
  }
  pushUnique(pts, width, height - br)
  for (let i = 1; i <= segments; i += 1) {
    const a = (Math.PI / 2) * (i / segments)
    pushUnique(pts, width - br + Math.cos(a) * br, height - br + Math.sin(a) * br)
  }
  pushUnique(pts, bl, height)
  for (let i = 1; i <= segments; i += 1) {
    const a = Math.PI / 2 + (Math.PI / 2) * (i / segments)
    pushUnique(pts, bl + Math.cos(a) * bl, height - bl + Math.sin(a) * bl)
  }
  pushUnique(pts, 0, tl)
  for (let i = 1; i <= segments; i += 1) {
    const a = Math.PI + (Math.PI / 2) * (i / segments)
    pushUnique(pts, tl + Math.cos(a) * tl, tl + Math.sin(a) * tl)
  }
  if (pts.length > 1) {
    const first = pts[0]
    const last = pts[pts.length - 1]
    if (Math.abs(first.x - last.x) < 1e-6 && Math.abs(first.y - last.y) < 1e-6) pts.pop()
  }
  return pts
}

function cleanPolygon(poly, eps = 1e-6) {
  if (poly.length < 3) return poly
  const out = []
  for (const p of poly) {
    const prev = out[out.length - 1]
    if (!prev || Math.abs(prev.x - p.x) > eps || Math.abs(prev.y - p.y) > eps) out.push(p)
  }
  if (out.length > 1) {
    const first = out[0]
    const last = out[out.length - 1]
    if (Math.abs(first.x - last.x) <= eps && Math.abs(first.y - last.y) <= eps) out.pop()
  }
  return out.length >= 3 ? out : []
}

// Sutherland-Hodgman clip of a convex polygon by the half-plane n·x <= c.
export function clipHalfPlane(poly, nx, ny, c) {
  const n = poly.length
  if (n < 3) return []
  const out = []
  let a = poly[n - 1]
  let da = nx * a.x + ny * a.y - c
  let aInside = da <= EPS
  for (let i = 0; i < n; i += 1) {
    const b = poly[i]
    const db = nx * b.x + ny * b.y - c
    const bInside = db <= EPS
    if (aInside !== bInside) {
      const denom = da - db
      if (Math.abs(denom) > 1e-12) {
        const t = da / denom
        out.push({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t })
      }
    }
    if (bInside) out.push(b)
    a = b
    da = db
    aInside = bInside
  }
  return cleanPolygon(out)
}

// Intersect a convex subject polygon with a clockwise convex clip polygon.
function clipByConvexPolygon(subject, clip) {
  let poly = subject
  const n = clip.length
  for (let i = 0; i < n && poly.length >= 3; i += 1) {
    const a = clip[i]
    const b = clip[(i + 1) % n]
    const dx = b.x - a.x
    const dy = b.y - a.y
    const len = Math.hypot(dx, dy)
    if (len < 1e-9) continue
    // Clockwise screen polygon -> interior is to the right; outward normal is (dy, -dx).
    const nx = dy / len
    const ny = -dx / len
    poly = clipHalfPlane(poly, nx, ny, nx * a.x + ny * a.y)
  }
  return poly
}

// Expand a clockwise convex polygon outwards by `pad` CSS pixels.
// Used so neighbouring fragments overlap by a fraction of a pixel when fully
// assembled, which hides anti-aliasing seams between adjacent canvas sprites.
export function expandPolygon(poly, pad) {
  let out = poly
  const n = poly.length
  for (let i = 0; i < n && out.length >= 3; i += 1) {
    const a = poly[i]
    const b = poly[(i + 1) % n]
    const dx = b.x - a.x
    const dy = b.y - a.y
    const len = Math.hypot(dx, dy)
    if (len < 1e-9) continue
    const nx = dy / len
    const ny = -dx / len
    out = clipHalfPlane(out, nx, ny, nx * a.x + ny * a.y + pad)
  }
  return out.length >= 3 ? out : poly
}

export function polygonAreaCentroid(poly) {
  let a2 = 0
  let cx = 0
  let cy = 0
  const n = poly.length
  for (let i = 0; i < n; i += 1) {
    const p = poly[i]
    const q = poly[(i + 1) % n]
    const cross = p.x * q.y - q.x * p.y
    a2 += cross
    cx += (p.x + q.x) * cross
    cy += (p.y + q.y) * cross
  }
  const area = a2 / 2
  if (Math.abs(area) < 1e-9) return { area: 0, cx: 0, cy: 0 }
  return { area: Math.abs(area), cx: cx / (3 * a2), cy: cy / (3 * a2) }
}

function insideRoundedRect(x, y, width, height, radii) {
  const [tl, tr, br, bl] = radii
  if (tl > 0 && x < tl && y < tl) {
    const dx = x - tl
    const dy = y - tl
    if (dx * dx + dy * dy > tl * tl) return false
  }
  if (tr > 0 && x > width - tr && y < tr) {
    const dx = x - (width - tr)
    const dy = y - tr
    if (dx * dx + dy * dy > tr * tr) return false
  }
  if (br > 0 && x > width - br && y > height - br) {
    const dx = x - (width - br)
    const dy = y - (height - br)
    if (dx * dx + dy * dy > br * br) return false
  }
  if (bl > 0 && x < bl && y > height - bl) {
    const dx = x - bl
    const dy = y - (height - bl)
    if (dx * dx + dy * dy > bl * bl) return false
  }
  return true
}

// Irregular variable-size dart throwing. Large seeds are placed first with a
// wide exclusion radius, medium seeds fill the gaps, then small seeds cluster
// between them. Ordinary Voronoi cells of this set naturally have three very
// different size classes that are mixed over the whole card.
function sampleSeeds(width, height, radii, targetCount, rng) {
  const area = Math.max(1, width * height)
  const base = Math.sqrt(area / targetCount) * 0.8
  const classes = [
    { count: Math.max(1, Math.round(targetCount * 0.16)), radius: base * 2.15 },
    { count: Math.max(1, Math.round(targetCount * 0.34)), radius: base * 1.0 }
  ]
  classes.push({
    count: Math.max(1, targetCount - classes[0].count - classes[1].count),
    radius: base * 0.42
  })
  const accepted = []
  for (const cls of classes) {
    let placed = 0
    let attempts = 0
    const maxAttempts = cls.count * 260 + 250
    while (placed < cls.count && attempts < maxAttempts) {
      attempts += 1
      const x = rng() * width
      const y = rng() * height
      if (!insideRoundedRect(x, y, width, height, radii)) continue
      let ok = true
      for (let i = 0; i < accepted.length; i += 1) {
        const s = accepted[i]
        const minDist = (cls.radius + s.radius) * 0.7
        const dx = x - s.x
        const dy = y - s.y
        if (dx * dx + dy * dy < minDist * minDist) {
          ok = false
          break
        }
      }
      if (!ok) continue
      accepted.push({ x, y, radius: cls.radius })
      placed += 1
    }
  }
  return accepted
}

// Delaunay neighbours are exactly the seeds whose Voronoi cells share an edge
// with seed i (the dual graph), so clipping against them yields the exact
// unbounded Voronoi cell before it is clipped to the card bounds.
function buildNeighbourLists(seeds) {
  const n = seeds.length
  const lists = Array.from({ length: n }, () => [])
  if (n < 3) {
    for (let i = 0; i < n; i += 1) {
      for (let j = 0; j < n; j += 1) if (j !== i) lists[i].push(j)
    }
    return lists
  }
  const seen = Array.from({ length: n }, () => new Set())
  const add = (a, b) => {
    if (a === b || seen[a].has(b)) return
    seen[a].add(b)
    lists[a].push(b)
  }
  let delaunay
  try {
    delaunay = Delaunator.from(seeds, (p) => p.x, (p) => p.y)
  } catch {
    for (let i = 0; i < n; i += 1) {
      for (let j = 0; j < n; j += 1) if (j !== i) lists[i].push(j)
    }
    return lists
  }
  const tri = delaunay.triangles
  for (let i = 0; i < tri.length; i += 3) {
    const a = tri[i]
    const b = tri[i + 1]
    const c = tri[i + 2]
    add(a, b)
    add(b, a)
    add(b, c)
    add(c, b)
    add(c, a)
    add(a, c)
  }
  // Include each seed itself as a safety net in case of degenerate collinear input.
  for (let i = 0; i < n; i += 1) {
    if (!lists[i].length) {
      for (let j = 0; j < n; j += 1) if (j !== i) lists[i].push(j)
    }
  }
  return lists
}

function buildCells(seeds, width, height, silhouette) {
  const rect = [
    { x: 0, y: 0 },
    { x: width, y: 0 },
    { x: width, y: height },
    { x: 0, y: height }
  ]
  const neighbours = buildNeighbourLists(seeds)
  const cells = []
  for (let i = 0; i < seeds.length; i += 1) {
    const si = seeds[i]
    let poly = rect
    const list = neighbours[i]
    for (let k = 0; k < list.length && poly.length >= 3; k += 1) {
      const j = list[k]
      const sj = seeds[j]
      const nx = sj.x - si.x
      const ny = sj.y - si.y
      if (nx === 0 && ny === 0) continue
      const c = (sj.x * sj.x + sj.y * sj.y - si.x * si.x - si.y * si.y) / 2
      poly = clipHalfPlane(poly, nx, ny, c)
    }
    if (poly.length < 3) continue
    poly = clipByConvexPolygon(poly, silhouette)
    if (poly.length < 3) continue
    const stats = polygonAreaCentroid(poly)
    if (stats.area < MIN_FRAGMENT_AREA) continue
    let minX = Infinity
    let minY = Infinity
    let maxX = -Infinity
    let maxY = -Infinity
    for (const p of poly) {
      if (p.x < minX) minX = p.x
      if (p.y < minY) minY = p.y
      if (p.x > maxX) maxX = p.x
      if (p.y > maxY) maxY = p.y
    }
    cells.push({
      poly,
      area: stats.area,
      cx: stats.cx,
      cy: stats.cy,
      minX,
      minY,
      maxX,
      maxY,
      width: maxX - minX,
      height: maxY - minY
    })
  }
  return cells
}

// Eased progress with configurable power. Always starts and ends with zero
// velocity, which gives each fragment its own acceleration/deceleration curve
// while guaranteeing a precise, non-bouncing arrival.
export function easeInOutPow(u, power) {
  if (u <= 0) return 0
  if (u >= 1) return 1
  const p = power || 2.6
  return u < 0.5
    ? 0.5 * Math.pow(2 * u, p)
    : 1 - 0.5 * Math.pow(2 * (1 - u), p)
}

const WINDOWS = [
  // Small pieces: arrive first, fast.
  { startMin: 0.0, startMax: 0.085, durMin: 0.34, durMax: 0.43 },
  // Medium pieces follow once the smallest ones are already assembling.
  { startMin: 0.175, startMax: 0.265, durMin: 0.44, durMax: 0.52 },
  // Large pieces start last, travel longer and settle last.
  { startMin: 0.33, startMax: 0.43, durMin: 0.55, durMax: 0.63 }
]

function assignPhasesAndMotion(cells, rng) {
  const n = cells.length
  const order = cells.map((_, i) => i).sort((a, b) => cells[a].area - cells[b].area)
  let nSmall = Math.max(1, Math.round(n * 0.45))
  let nMedium = Math.max(1, Math.round(n * 0.35))
  let nLarge = n - nSmall - nMedium
  if (nLarge < 1) {
    nMedium = Math.max(1, nMedium - 1)
    nLarge = n - nSmall - nMedium
  }
  if (nLarge < 1) {
    nSmall = Math.max(1, nSmall - 1)
    nLarge = Math.max(1, n - nSmall - nMedium)
  }
  const phaseSizes = [nSmall, nMedium, nLarge]
  const counts = [0, 0, 0]
  const ranks = new Array(n)
  for (let rank = 0; rank < n; rank += 1) {
    const idx = order[rank]
    const phase = rank < phaseSizes[0] ? 0 : rank < phaseSizes[0] + phaseSizes[1] ? 1 : 2
    ranks[idx] = counts[phase] / Math.max(1, phaseSizes[phase])
    counts[phase] += 1
    cells[idx].phase = phase
  }

  let maxEnd = 0
  for (let i = 0; i < n; i += 1) {
    const c = cells[i]
    const phase = c.phase
    const win = WINDOWS[phase]
    const rank = ranks[i]
    // Smaller members of each class start a touch earlier and travel faster.
    const startFrac = Math.min(1, Math.max(0, rank * 0.65 + rng() * 0.35))
    const durFrac = Math.min(1, Math.max(0, rank * 0.55 + rng() * 0.45))
    const start = win.startMin + (win.startMax - win.startMin) * startFrac
    const dur = win.durMin + (win.durMax - win.durMin) * durFrac
    c.startRaw = start
    c.durRaw = dur
    if (start + dur > maxEnd) maxEnd = start + dur

    const sign = () => (rng() < 0.5 ? -1 : 1)
    const scaleRange = phase === 0 ? [0.56, 0.73] : phase === 1 ? [0.64, 0.8] : [0.72, 0.86]
    c.scale0 = scaleRange[0] + rng() * (scaleRange[1] - scaleRange[0])
    const easeRange = phase === 0 ? [2.0, 2.55] : phase === 1 ? [2.45, 3.05] : [2.85, 3.5]
    c.easePow = easeRange[0] + rng() * (easeRange[1] - easeRange[0])

    const rotMax = phase === 0 ? 0.95 : phase === 1 ? 0.8 : 0.58
    c.rot0 = sign() * (0.24 + rng() * (rotMax - 0.24))
    const spinMax = phase === 0 ? 1.75 : phase === 1 ? 1.35 : 0.95
    c.spin = sign() * (0.35 + rng() * (spinMax - 0.35))
    c.wobble = sign() * (0.04 + rng() * 0.12)
    c.wobblePhase = rng() * Math.PI * 2

    const swayBase = phase === 0 ? 16 : phase === 1 ? 20 : 24
    c.swayAmp = swayBase + rng() * swayBase * 1.4
    c.swayCycles = 0.5 + rng() * 1.0
    c.swayPhase = rng() * Math.PI * 2
    c.startDx = rng() * 2 - 1
    c.size = Math.sqrt(c.area)
    c.velocityScale = 1 / Math.max(0.2, dur)
  }
  // Normalize the global timeline so the last large fragment lands at t = 1.
  const scale = 1 / Math.max(0.001, maxEnd)
  for (const c of cells) {
    c.start = c.startRaw * scale
    c.dur = c.durRaw * scale
    delete c.startRaw
    delete c.durRaw
  }
}

export function generateVoronoiFragments(width, height, radii, options = {}) {
  const compact = !!options.compact
  const seed = options.seed != null ? options.seed : (Math.random() * 0xffffffff) >>> 0
  const rng = createRng(seed)
  const silhouette = buildRoundedRectPolygon(width, height, radii, compact ? 6 : 8)
  const target = fragmentTargetCount(width, height, { compact })
  const seeds = sampleSeeds(width, height, radii, target, rng)
  const cells = buildCells(seeds, width, height, silhouette)
  if (!cells.length) return { fragments: [], seed, target }
  assignPhasesAndMotion(cells, rng)
  // Draw large pieces first and small pieces last so small detail sits on top
  // while fragments cross each other during flight.
  cells.sort((a, b) => b.area - a.area)
  return { fragments: cells, seed, target }
}
