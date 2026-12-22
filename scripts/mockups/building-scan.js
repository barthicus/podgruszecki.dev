// Draws an invented two-storey building as a coloured point cloud on a <canvas>.
// Geometry, colours and labels are made up for this illustration. Units are metres: x right, y up, z towards the viewer.

const W = 11
const D = 7.5
const FLOOR = 3 // storey height
const CUT = 4.3 // the upper storey is cut away in front of this depth

let seed = 42
const rand = () => {
  seed = (seed + 0x6d2b79f5) | 0
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296
}

const points = []
/** Scatter points over the parallelogram origin + u*a + v*b; `paint(s, t)` gets metres along each side and returns [r, g, b] or null for a hole */
const surface = (o, a, b, paint, density = 7500) => {
  const la = Math.hypot(...a)
  const lb = Math.hypot(...b)
  for (let i = 0, n = la * lb * density; i < n; i++) {
    const u = rand()
    const v = rand()
    const c = paint(u * la, v * lb, la, lb)
    if (!c) continue
    const k = 0.9 + rand() * 0.2
    const at = j => o[j] + a[j] * u + b[j] * v + (rand() - 0.5) * 0.018
    points.push([at(0), at(1), at(2), c[0] * k, c[1] * k, c[2] * k])
  }
}
const mix = (c, k) => c.map(v => v * k)
/** Darker towards the edges of a surface, like soft corner shadows */
const corner = (s, t, la, lb) => 0.68 + 0.32 * Math.min(1, Math.min(s, la - s, t, lb - t) / 0.55)

const PLASTER = [222, 217, 205]
const BRICK = [186, 112, 84]
const CONCRETE = [150, 158, 166]
const OAK = [190, 142, 92]
const TEAL = [70, 150, 148]
const FRAME = [240, 240, 236]

/** Wall with openings: [from, to, bottom, top] in metres; doors start at 0 */
const wall = (o, a, h, color, shade, openings = []) =>
  surface(o, a, [0, h, 0], (s, t, la, lb) => {
    for (const [x0, x1, y0, y1] of openings) {
      if (s < x0 || s > x1 || t < y0 || t > y1) continue
      const edge = Math.min(s - x0, x1 - s, y1 - t, y0 ? t - y0 : 9)
      if (edge < 0.07) return mix(FRAME, shade)
      if (!y0) return null
      if (Math.abs(s - (x0 + x1) / 2) < 0.03) return mix(FRAME, shade)
      return rand() < 0.16 ? [150, 200, 225] : null
    }
    let k = shade * corner(s, t, la, lb)
    if (color === BRICK) {
      const row = Math.floor(t / 0.16)
      if (t % 0.16 < 0.022 || (s + (row % 2) * 0.2) % 0.4 < 0.022) k *= 0.62
      else k *= 0.9 + (((row * 31 + Math.floor((s + (row % 2) * 0.2) / 0.4) * 17) % 7) / 7) * 0.2
    }
    return mix(color, k)
  })
const planks = (s, t, la, lb) => {
  const p = Math.floor(t / 0.24)
  return mix(OAK, (0.82 + (((p * 37) % 11) / 11) * 0.3) * (t % 0.24 < 0.018 ? 0.6 : 1) * corner(s, t, la, lb))
}
const slab = (s, t, la, lb) => mix(CONCRETE, (s % 1.2 < 0.025 || t % 1.2 < 0.025 ? 0.7 : 1) * corner(s, t, la, lb))
const box = (x, y, z, w, h, d, c) => {
  surface([x, y + h, z], [w, 0, 0], [0, 0, d], () => mix(c, 1.08))
  surface([x, y, z + d], [w, 0, 0], [0, h, 0], () => mix(c, 0.86))
  surface([x + w, y, z], [0, 0, d], [0, h, 0], () => mix(c, 0.68))
}

// Ground floor
surface([0, 0, 0], [W, 0, 0], [0, 0, D], slab)
wall([0, 0, 0], [W, 0, 0], FLOOR, BRICK, 0.92, [[1.2, 3.2, 0.9, 2.3], [7.4, 9.6, 0.9, 2.3]])
wall([0, 0, 0], [0, 0, D], FLOOR, PLASTER, 0.76, [[1.2, 2.6, 0.9, 2.3], [5, 6.1, 0, 2.2]])
wall([5.4, 0, 0], [0, 0, 3.6], FLOOR, PLASTER, 0.7, [[1.9, 2.9, 0, 2.2]])
for (const x of [0.15, 5.4, W - 0.35]) box(x, 0, CUT - 0.3, 0.24, FLOOR - 0.2, 0.24, CONCRETE)
box(1.4, 0, 5.1, 2.1, 0.75, 0.95, OAK)
box(1.7, 0, 6.4, 0.5, 0.45, 0.5, TEAL)
box(2.7, 0, 6.4, 0.5, 0.45, 0.5, TEAL)
// Stairs up to the first floor
const STEPS = 12
for (let i = 0; i < STEPS; i++) box(6.2 + i * 0.29, 0, 4.75, 0.29, ((i + 1) * FLOOR) / STEPS, 1.15, PLASTER)

// Upper floor
surface([0, FLOOR, 0], [W, 0, 0], [0, 0, CUT], planks)
surface([0, FLOOR - 0.26, CUT], [W, 0, 0], [0, 0.26, 0], () => mix(CONCRETE, 1.05))
surface([W, FLOOR - 0.26, 0], [0, 0, CUT], [0, 0.26, 0], () => mix(CONCRETE, 0.72))
surface([9.5, FLOOR, CUT], [1.5, 0, 0], [0, 0, 1.6], planks)
surface([9.5, FLOOR - 0.2, CUT + 1.6], [1.5, 0, 0], [0, 0.2, 0], () => mix(CONCRETE, 1))
const y1 = FLOOR
wall([0, y1, 0], [W, 0, 0], 2.7, PLASTER, 0.98, [[0.9, 2.7, 0.8, 2.1], [4.6, 6.1, 0.8, 2.1], [8, 10, 0.8, 2.1]])
wall([0, y1, 0], [0, 0, CUT], 2.7, PLASTER, 0.78, [[1.3, 2.9, 0.8, 2.1]])
wall([3.6, y1, 0], [0, 0, CUT - 0.5], 2.7, TEAL, 0.95, [[2.2, 3.2, 0, 2.1]])
wall([7.2, y1, 0], [0, 0, CUT - 0.5], 2.7, PLASTER, 0.74, [[2.2, 3.2, 0, 2.1]])
box(0.5, y1, 0.3, 1.7, 0.5, 2, [205, 212, 220])
box(4.5, y1, 0.35, 1.9, 0.74, 0.8, OAK)
box(8.1, y1, 0.4, 2.1, 0.48, 0.9, [92, 110, 140])

// Stray returns around the building, as in any raw scan
for (let i = 0; i < 2600; i++) points.push([rand() * 13 - 1, rand() ** 2 * 6, rand() * 9 - 0.6, 90, 125, 135])
// Ground around the slab fades out
for (let i = 0; i < 70000; i++) {
  const x = W / 2 + (rand() - 0.5) * 22
  const z = D / 2 + (rand() - 0.5) * 18
  const out = Math.max(-x, x - W, -z, z - D)
  if (out > 0.05 && rand() < Math.exp(-out * 0.8)) points.push([x, -0.05, z, 62, 88, 92])
}

const EYE = [17.2, 11.8, 20.5]
const TARGET = [5.3, 2.05, 3.1]
const FOV = 31.5
const norm = v => mix(v, 1 / Math.hypot(...v))
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
const forward = norm(TARGET.map((v, i) => v - EYE[i]))
const right = norm(cross(forward, [0, 1, 0]))
const up = cross(right, forward)

/** World position to pixel position (and depth) in a w * h viewport */
const project = (p, w, h) => {
  const d = [p[0] - EYE[0], p[1] - EYE[1], p[2] - EYE[2]]
  const depth = dot(d, forward)
  const scale = h / 2 / Math.tan((FOV * Math.PI) / 360) / depth
  return [w / 2 + dot(d, right) * scale, h / 2 - dot(d, up) * scale, depth]
}

const drawBuilding = (canvas, ratio = 2) => {
  const w = (canvas.width = canvas.clientWidth * ratio)
  const h = (canvas.height = canvas.clientHeight * ratio)
  const ctx = canvas.getContext('2d')
  const image = ctx.createImageData(w, h)
  const nearest = new Float32Array(w * h).fill(Infinity)
  for (const p of points) {
    const [x, y, depth] = project(p, w, h)
    const size = Math.round((ratio * 42) / depth)
    for (let py = Math.round(y); py < Math.round(y) + size; py++) {
      for (let px = Math.round(x); px < Math.round(x) + size; px++) {
        if (px < 0 || py < 0 || px >= w || py >= h) continue
        const k = py * w + px
        if (depth >= nearest[k]) continue
        nearest[k] = depth
        image.data.set([p[3], p[4], p[5], 255], k * 4)
      }
    }
  }
  ctx.putImageData(image, 0, 0)
}
