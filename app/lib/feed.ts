/* ==========================================================================
   Nazrova hero feed: a procedurally drawn CCTV picture.
   Three scenes (home gate, shop car park, warehouse floor), each with moving
   people or vehicles, AI-style detection boxes and an alert rule.
   All coordinates are in a virtual 1200 × 720 space and scaled to the canvas.
   ========================================================================== */

export const VW = 1200
export const VH = 720
export const MAXPAN = 170

// Brand colours: detection marks are white; alerts and the recording light are Signal Orange
export const BOX = '#FFFFFF'
export const SIGNAL = '#F5862A'
export const REC = '#F5862A'
export const INK = '#1A1D21'

type Ctx = CanvasRenderingContext2D

/* ---------- palettes ---------- */
const DAY = {
  sky1: '#9fbccd',
  sky2: '#e1e8e5',
  far: '#b4c2c9',
  farWin: '#b4c2c9',
  lawn: '#7f9a68',
  tree: '#5f7f57',
  treeDark: '#4b6845',
  trunk: '#5d4a3a',
  house: '#e6dfcf',
  houseShade: '#cfc5b0',
  roof: '#6b4a3f',
  roofDark: '#57392f',
  door: '#4e3b2f',
  frame: '#f6f3ea',
  window: '#7d9aab',
  windowLit: '#7d9aab',
  bwall: '#cbc3b4',
  bwallCap: '#a79f90',
  gate: '#33393e',
  sidewalk: '#c6c4bd',
  sidewalkLine: '#adaba3',
  curb: '#9c9a93',
  road: '#565c61',
  roadLine: '#efe9d8',
  pole: '#3a4045',
  lampHead: '#e9e6da',
  person: '#2b3843',
  personLegs: '#40505d',
  skin: '#b98a6a',
  carA: '#365d7e',
  carB: '#8c3030',
  carC: '#d8d9d3',
  carGlass: '#26323a',
  tyre: '#1f2427',
  hub: '#9aa1a6',
  facade: '#dcd6ca',
  facadeShade: '#c5bead',
  signBand: '#24343f',
  signMark: '#F5862A',
  glass: '#8fb0bf',
  glassLit: '#8fb0bf',
  ceiling: '#4a5359',
  lamp: '#f6f3e8',
  whWall: '#c7cac3',
  whBand: '#2f5d8a',
  shutter: '#a3abb0',
  shutterLine: '#858e93',
  shutterBox: '#6c7479',
  outside: '#f1f3ee',
  rackFrame: '#2f5d8a',
  rackBeam: '#e07b39',
  box1: '#c49a6c',
  box2: '#b18353',
  box3: '#d8b88e',
  floor: '#aeb0a8',
  floorLine: '#979990',
  walkway: '#e6c13f',
  fork: '#e2a526',
  forkDark: '#2c3236'
}

export type Palette = Record<keyof typeof DAY, string>

function hexToRgb(hex: string): [number, number, number] {
  const h = hex.replace('#', '')
  const n = parseInt(h.length === 3 ? h.split('').map((c) => c + c).join('') : h, 16)
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255]
}

/** Map a day colour to an infrared grey (luminance based). */
function toIR(hex: string) {
  const [r, g, b] = hexToRgb(hex)
  const l = 0.2126 * r + 0.7152 * g + 0.0722 * b
  const v = Math.round(34 + (l / 255) * 150)
  return `rgb(${v},${v + 2},${v + 3})`
}

const NIGHT_OVERRIDES: Partial<Palette> = {
  sky1: '#080b0d',
  sky2: '#171c20',
  far: '#20262a',
  farWin: '#9aa3a8',
  lawn: '#8b9397', // vegetation reflects infrared strongly
  tree: '#b8c0c3',
  treeDark: '#9aa3a7',
  window: '#14191c',
  windowLit: '#f2f6f6',
  glass: '#1b2024',
  glassLit: '#e9eeee',
  person: '#e2e7e9',
  personLegs: '#c4cbce',
  skin: '#f0f3f3',
  road: '#2a2f33',
  carGlass: '#101417',
  lamp: '#ffffff',
  lampHead: '#ffffff',
  outside: '#0c0f11',
  ceiling: '#1d2226'
}

export const PALETTES: { day: Palette; night: Palette } = {
  day: DAY,
  night: {
    ...Object.fromEntries(Object.entries(DAY).map(([k, v]) => [k, toIR(v)])),
    ...NIGHT_OVERRIDES
  } as Palette
}

/* ---------- helpers ---------- */
export const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v))
const lerp = (a: number, b: number, k: number) => a + (b - a) * k
const easeOut = (k: number) => 1 - Math.pow(1 - k, 3)
const easeIn = (k: number) => k * k * k
function rnd(i: number) {
  const x = Math.sin(i * 12.9898 + 78.233) * 43758.5453
  return x - Math.floor(x)
}

function layer(ctx: Ctx, pan: number, f: number, fn: () => void) {
  ctx.save()
  ctx.translate(-pan * f, 0)
  fn()
  ctx.restore()
}

function rr(ctx: Ctx, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath()
  ctx.roundRect(x, y, w, h, r)
  ctx.fill()
}

function glow(ctx: Ctx, x: number, y: number, r: number, alpha: number) {
  ctx.save()
  ctx.globalCompositeOperation = 'lighter'
  const g = ctx.createRadialGradient(x, y, 0, x, y, r)
  g.addColorStop(0, `rgba(255,255,255,${alpha})`)
  g.addColorStop(1, 'rgba(255,255,255,0)')
  ctx.fillStyle = g
  ctx.fillRect(x - r, y - r, r * 2, r * 2)
  ctx.restore()
}

function sky(ctx: Ctx, P: Palette, h: number) {
  const g = ctx.createLinearGradient(0, 0, 0, h)
  g.addColorStop(0, P.sky1)
  g.addColorStop(1, P.sky2)
  ctx.fillStyle = g
  ctx.fillRect(0, 0, VW, h + 20)
}

function skyline(ctx: Ctx, P: Palette, base: number, night: boolean, seed: number) {
  for (let i = 0; i < 20; i++) {
    const x = -300 + i * 92
    const h = 34 + rnd(i + seed) * 90
    const w = 70 + rnd(i + seed + 9) * 40
    ctx.fillStyle = P.far
    ctx.fillRect(x, base - h, w, h + 12)
    if (night) {
      ctx.fillStyle = P.farWin
      for (let wy = base - h + 10; wy < base - 8; wy += 16) {
        for (let wx = x + 8; wx < x + w - 8; wx += 14) {
          if (rnd(wx * 0.37 + wy * 1.7) > 0.82) ctx.fillRect(wx, wy, 5, 7)
        }
      }
    }
  }
}

function tree(ctx: Ctx, P: Palette, x: number, y: number, s: number) {
  ctx.fillStyle = P.trunk
  ctx.fillRect(x - 7 * s, y - 70 * s, 14 * s, 70 * s)
  ctx.fillStyle = P.treeDark
  ctx.beginPath()
  ctx.arc(x - 34 * s, y - 92 * s, 40 * s, 0, Math.PI * 2)
  ctx.arc(x + 36 * s, y - 96 * s, 42 * s, 0, Math.PI * 2)
  ctx.fill()
  ctx.fillStyle = P.tree
  ctx.beginPath()
  ctx.arc(x, y - 128 * s, 52 * s, 0, Math.PI * 2)
  ctx.arc(x - 20 * s, y - 100 * s, 34 * s, 0, Math.PI * 2)
  ctx.fill()
}

function lampPost(ctx: Ctx, P: Palette, x: number, top: number, base: number, night: boolean) {
  ctx.fillStyle = P.pole
  ctx.fillRect(x - 4, top, 8, base - top)
  ctx.fillRect(x - 4, top, 46, 6)
  ctx.fillStyle = P.lampHead
  rr(ctx, x + 28, top + 4, 26, 9, 3)
  if (night) glow(ctx, x + 41, top + 12, 170, 0.32)
}

/* ---------- actors ---------- */
export interface Actor {
  kind: 'person' | 'car' | 'forklift'
  x: number
  y: number
  s: number
  dir: 1 | -1
  moving: boolean
  alpha?: number
  color?: string
  track: boolean
  conf: number
}

function drawPerson(ctx: Ctx, P: Palette, a: Actor, t: number) {
  const { x, y, s } = a
  const swing = a.moving ? Math.sin(t * 8.5 + x * 0.01) : 0
  ctx.save()
  ctx.globalAlpha = a.alpha ?? 1
  ctx.lineCap = 'round'
  // legs
  ctx.strokeStyle = P.personLegs
  ctx.lineWidth = 10 * s
  ctx.beginPath()
  ctx.moveTo(x - 5 * s, y - 52 * s)
  ctx.lineTo(x - 5 * s + swing * 13 * s, y - 4 * s)
  ctx.moveTo(x + 5 * s, y - 52 * s)
  ctx.lineTo(x + 5 * s - swing * 13 * s, y - 4 * s)
  ctx.stroke()
  // arms
  ctx.strokeStyle = P.person
  ctx.lineWidth = 8 * s
  ctx.beginPath()
  ctx.moveTo(x - 12 * s, y - 90 * s)
  ctx.lineTo(x - 13 * s - swing * 10 * s, y - 56 * s)
  ctx.moveTo(x + 12 * s, y - 90 * s)
  ctx.lineTo(x + 13 * s + swing * 10 * s, y - 56 * s)
  ctx.stroke()
  // torso
  ctx.fillStyle = P.person
  rr(ctx, x - 14 * s, y - 97 * s, 28 * s, 48 * s, 8 * s)
  // head
  ctx.fillStyle = P.skin
  ctx.beginPath()
  ctx.arc(x, y - 108 * s, 10.5 * s, 0, Math.PI * 2)
  ctx.fill()
  ctx.restore()
}

function drawCar(ctx: Ctx, P: Palette, a: Actor, night: boolean) {
  const { x, y, s, dir } = a
  ctx.save()
  ctx.translate(x, y)
  ctx.scale(dir * s, s)
  // headlight beam (front is +x after the scale)
  if (night) {
    ctx.save()
    ctx.globalCompositeOperation = 'lighter'
    const g = ctx.createLinearGradient(110, 0, 420, 0)
    g.addColorStop(0, 'rgba(255,255,255,0.45)')
    g.addColorStop(1, 'rgba(255,255,255,0)')
    ctx.fillStyle = g
    ctx.beginPath()
    ctx.moveTo(108, -44)
    ctx.lineTo(420, -90)
    ctx.lineTo(420, 20)
    ctx.lineTo(108, -30)
    ctx.closePath()
    ctx.fill()
    ctx.restore()
  }
  ctx.fillStyle = resolveColor(P, a)
  // cabin
  ctx.beginPath()
  ctx.moveTo(-70, -60)
  ctx.lineTo(-44, -96)
  ctx.lineTo(40, -96)
  ctx.lineTo(72, -60)
  ctx.closePath()
  ctx.fill()
  // body
  rr(ctx, -112, -64, 224, 46, 12)
  // windows
  ctx.fillStyle = P.carGlass
  ctx.beginPath()
  ctx.moveTo(-58, -62)
  ctx.lineTo(-38, -89)
  ctx.lineTo(-4, -89)
  ctx.lineTo(-4, -62)
  ctx.closePath()
  ctx.fill()
  ctx.beginPath()
  ctx.moveTo(4, -62)
  ctx.lineTo(4, -89)
  ctx.lineTo(36, -89)
  ctx.lineTo(60, -62)
  ctx.closePath()
  ctx.fill()
  // lights
  ctx.fillStyle = night ? '#ffffff' : '#f3efe1'
  rr(ctx, 100, -54, 12, 9, 3)
  ctx.fillStyle = night ? '#9aa1a5' : '#b23a2e'
  rr(ctx, -112, -54, 9, 9, 3)
  // wheels
  for (const wx of [-68, 68]) {
    ctx.fillStyle = P.tyre
    ctx.beginPath()
    ctx.arc(wx, -18, 19, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillStyle = P.hub
    ctx.beginPath()
    ctx.arc(wx, -18, 8, 0, Math.PI * 2)
    ctx.fill()
  }
  ctx.restore()
}

function drawForklift(ctx: Ctx, P: Palette, a: Actor, t: number) {
  const { x, y, s, dir } = a
  ctx.save()
  ctx.translate(x, y)
  ctx.scale(dir * s, s)
  // mast and forks
  ctx.fillStyle = P.forkDark
  ctx.fillRect(34, -152, 10, 132)
  ctx.fillRect(44, -26, 58, 6)
  // load
  ctx.fillStyle = P.box2
  ctx.fillRect(46, -36, 54, 10)
  ctx.fillStyle = P.box1
  ctx.fillRect(48, -84, 50, 48)
  ctx.fillStyle = P.box3
  ctx.fillRect(48, -66, 50, 4)
  // cab frame
  ctx.fillStyle = P.forkDark
  ctx.fillRect(-52, -136, 6, 66)
  ctx.fillRect(18, -136, 6, 66)
  ctx.fillRect(-58, -140, 88, 8)
  // driver
  ctx.fillStyle = P.person
  rr(ctx, -26, -112, 22, 34, 6)
  ctx.fillStyle = P.skin
  ctx.beginPath()
  ctx.arc(-15, -120, 9, 0, Math.PI * 2)
  ctx.fill()
  // body
  ctx.fillStyle = P.fork
  rr(ctx, -66, -74, 100, 52, 8)
  ctx.fillStyle = P.forkDark
  rr(ctx, -74, -70, 16, 44, 6)
  // wheels
  const spin = t * 6
  for (const [wx, r] of [
    [-38, 15],
    [18, 13]
  ] as const) {
    ctx.fillStyle = P.tyre
    ctx.beginPath()
    ctx.arc(wx, -14, r, 0, Math.PI * 2)
    ctx.fill()
    ctx.strokeStyle = P.hub
    ctx.lineWidth = 3
    ctx.beginPath()
    ctx.moveTo(wx + Math.cos(spin) * (r - 5), -14 + Math.sin(spin) * (r - 5))
    ctx.lineTo(wx - Math.cos(spin) * (r - 5), -14 - Math.sin(spin) * (r - 5))
    ctx.stroke()
  }
  ctx.restore()
}

export function drawActor(ctx: Ctx, P: Palette, a: Actor, t: number, night: boolean) {
  if (a.kind === 'person') drawPerson(ctx, P, a, t)
  else if (a.kind === 'car') drawCar(ctx, P, a, night)
  else drawForklift(ctx, P, a, t)
}

export function actorBox(a: Actor) {
  const s = a.s
  if (a.kind === 'person') return { x: a.x - 24 * s, y: a.y - 124 * s, w: 48 * s, h: 126 * s, label: 'Person' }
  if (a.kind === 'car') return { x: a.x - 118 * s, y: a.y - 102 * s, w: 236 * s, h: 104 * s, label: 'Vehicle' }
  const left = a.dir === 1 ? a.x - 78 * s : a.x - 104 * s
  return { x: left, y: a.y - 156 * s, w: 182 * s, h: 158 * s, label: 'Forklift' }
}

/* ---------- scenes ---------- */
export type Rule =
  | { type: 'line'; a: [number, number]; b: [number, number]; label: string }
  | { type: 'zone'; pts: [number, number][]; label: string }

export interface Scene {
  id: string
  cam: string
  name: string
  meta: string
  alertText: string
  period: number
  alertTime: number
  startT: number
  showcaseT: number
  rule: Rule
  /** which actor index triggers the alert */
  alertActor: number
  background: (ctx: Ctx, P: Palette, t: number, pan: number, night: boolean) => void
  actors: (t: number) => Actor[]
}

/* Scene 1: home front gate */
const gate: Scene = {
  id: 'gate',
  cam: 'CAM 01',
  name: 'Front gate',
  meta: '4MP',
  alertText: 'Person at the front gate',
  period: 16,
  alertTime: 7.81,
  startT: 3.2,
  showcaseT: 7.9,
  alertActor: 0,
  rule: { type: 'line', a: [548, 482], b: [652, 482], label: 'Line crossing' },
  background(ctx, P, _t, pan, night) {
    sky(ctx, P, 330)
    layer(ctx, pan, 0.25, () => skyline(ctx, P, 332, night, 3))
    layer(ctx, pan, 0.6, () => {
      ctx.fillStyle = P.lawn
      ctx.fillRect(-400, 326, 2000, 150)
      tree(ctx, P, 215, 400, 1.05)
      tree(ctx, P, 1010, 402, 1.2)
      // chimney and house
      ctx.fillStyle = P.roofDark
      ctx.fillRect(688, 112, 34, 70)
      ctx.fillStyle = P.house
      ctx.fillRect(400, 190, 400, 215)
      ctx.fillStyle = P.houseShade
      ctx.fillRect(762, 190, 38, 215)
      ctx.fillStyle = P.roof
      ctx.beginPath()
      ctx.moveTo(378, 198)
      ctx.lineTo(600, 96)
      ctx.lineTo(822, 198)
      ctx.closePath()
      ctx.fill()
      ctx.fillStyle = P.roofDark
      ctx.fillRect(378, 194, 444, 8)
      // door
      ctx.fillStyle = P.door
      ctx.fillRect(565, 298, 70, 107)
      ctx.fillStyle = P.frame
      ctx.fillRect(620, 350, 6, 6)
      // windows
      const wins: [number, boolean][] = [
        [440, true],
        [680, false]
      ]
      for (const [wx, lit] of wins) {
        ctx.fillStyle = P.frame
        ctx.fillRect(wx - 5, 236, 90, 74)
        ctx.fillStyle = lit ? P.windowLit : P.window
        ctx.fillRect(wx, 241, 80, 64)
        ctx.fillStyle = P.frame
        ctx.fillRect(wx + 38, 241, 4, 64)
        ctx.fillRect(wx, 271, 80, 4)
        if (night && lit) glow(ctx, wx + 40, 273, 90, 0.18)
      }
      if (night) glow(ctx, 600, 290, 70, 0.25)
      lampPost(ctx, P, 110, 205, 410, night)
    })
    layer(ctx, pan, 1, () => {
      // boundary wall with gate
      ctx.fillStyle = P.bwall
      ctx.fillRect(-400, 395, 940, 72)
      ctx.fillRect(660, 395, 960, 72)
      ctx.fillStyle = P.bwallCap
      ctx.fillRect(-400, 388, 940, 9)
      ctx.fillRect(660, 388, 960, 9)
      ctx.fillRect(526, 372, 28, 95)
      ctx.fillRect(646, 372, 28, 95)
      ctx.fillStyle = P.bwall
      ctx.fillRect(530, 380, 20, 87)
      ctx.fillRect(650, 380, 20, 87)
      ctx.fillStyle = P.gate
      ctx.fillRect(554, 402, 92, 5)
      ctx.fillRect(554, 432, 92, 4)
      for (let gx = 558; gx < 646; gx += 11) ctx.fillRect(gx, 402, 4, 62)
      // pavement and road
      ctx.fillStyle = P.sidewalk
      ctx.fillRect(-400, 465, 2000, 75)
      ctx.fillStyle = P.sidewalkLine
      for (let sx = -400; sx < 1600; sx += 84) ctx.fillRect(sx, 465, 2, 72)
      ctx.fillStyle = P.curb
      ctx.fillRect(-400, 536, 2000, 9)
      ctx.fillStyle = P.road
      ctx.fillRect(-400, 545, 2000, 180)
      ctx.fillStyle = P.roadLine
      for (let dx = -400; dx < 1600; dx += 130) ctx.fillRect(dx, 640, 64, 6)
    })
  },
  actors(t) {
    const ct = t % 16
    let x = 0,
      y = 520,
      s = 1,
      moving = true,
      dir: 1 | -1 = 1
    if (ct < 6.5) {
      x = lerp(-80, 600, ct / 6.5)
    } else if (ct < 8.5) {
      const k = (ct - 6.5) / 2
      x = 600
      y = lerp(520, 462, k)
      s = lerp(1, 0.86, k)
    } else if (ct < 10) {
      x = 600
      y = 462
      s = 0.86
      moving = false
    } else if (ct < 11.5) {
      const k = (ct - 10) / 1.5
      x = 600
      y = lerp(462, 520, k)
      s = lerp(0.86, 1, k)
    } else {
      x = lerp(600, 1340, (ct - 11.5) / 4.5)
    }
    const visitor: Actor = { kind: 'person', x, y, s, dir, moving, track: true, conf: 96 }

    const cc = (t + 3) % 11
    const car: Actor = {
      kind: 'car',
      x: cc < 5 ? lerp(1500, -360, cc / 5) : -999,
      y: 662,
      s: 1.28,
      dir: -1,
      moving: true,
      track: true,
      conf: 92,
      color: 'carA'
    }
    return [visitor, car]
  }
}

/* Scene 2: shop car park */
const parking: Scene = {
  id: 'parking',
  cam: 'CAM 02',
  name: 'Shop car park',
  meta: '8MP',
  alertText: 'Vehicle entered the car park',
  period: 15,
  alertTime: 0.55,
  startT: 0,
  showcaseT: 2.2,
  alertActor: 0,
  rule: { type: 'line', a: [1060, 585], b: [1060, 712], label: 'Entry line' },
  background(ctx, P, _t, pan, night) {
    sky(ctx, P, 300)
    layer(ctx, pan, 0.25, () => skyline(ctx, P, 300, night, 11))
    layer(ctx, pan, 0.6, () => {
      ctx.fillStyle = P.facade
      ctx.fillRect(220, 112, 760, 262)
      ctx.fillStyle = P.facadeShade
      ctx.fillRect(220, 186, 42, 188)
      ctx.fillRect(938, 186, 42, 188)
      ctx.fillStyle = P.signBand
      ctx.fillRect(220, 120, 760, 62)
      // sign mark: a lens and three bars
      ctx.fillStyle = P.signMark
      ctx.beginPath()
      ctx.arc(540, 151, 17, 0, Math.PI * 2)
      ctx.fill()
      ctx.fillStyle = P.signBand
      ctx.beginPath()
      ctx.arc(540, 151, 9, 0, Math.PI * 2)
      ctx.fill()
      ctx.fillStyle = P.signMark
      ctx.fillRect(570, 140, 92, 9)
      ctx.fillRect(570, 155, 60, 7)
      if (night) glow(ctx, 600, 151, 160, 0.16)
      // storefront
      ctx.fillStyle = P.glassLit
      ctx.fillRect(268, 206, 664, 160)
      if (night) {
        glow(ctx, 420, 290, 200, 0.18)
        glow(ctx, 780, 290, 200, 0.18)
      } else {
        ctx.fillStyle = 'rgba(255,255,255,0.18)'
        ctx.beginPath()
        ctx.moveTo(300, 206)
        ctx.lineTo(380, 206)
        ctx.lineTo(300, 300)
        ctx.closePath()
        ctx.fill()
      }
      // shelves seen through the glass
      ctx.fillStyle = night ? 'rgba(20,26,30,0.35)' : 'rgba(40,60,70,0.25)'
      for (const sx of [300, 410, 730, 840]) ctx.fillRect(sx, 268, 70, 98)
      ctx.fillStyle = P.facadeShade
      for (let mx = 268; mx <= 932; mx += 111) ctx.fillRect(mx - 3, 206, 6, 160)
      ctx.fillRect(268, 204, 664, 6)
      ctx.fillStyle = P.signBand
      ctx.fillRect(545, 236, 110, 130)
      ctx.fillStyle = P.glass
      ctx.fillRect(553, 244, 44, 122)
      ctx.fillRect(603, 244, 44, 122)
    })
    layer(ctx, pan, 1, () => {
      ctx.fillStyle = P.sidewalk
      ctx.fillRect(-400, 372, 2000, 40)
      ctx.fillStyle = P.curb
      ctx.fillRect(-400, 409, 2000, 7)
      ctx.fillStyle = P.road
      ctx.fillRect(-400, 416, 2000, 310)
      ctx.strokeStyle = P.roadLine
      ctx.lineWidth = 4
      ctx.beginPath()
      for (let i = 0; i < 12; i++) {
        const bx = -320 + i * 170
        ctx.moveTo(bx, 432)
        ctx.lineTo(bx + 44, 556)
      }
      ctx.stroke()
      ctx.fillStyle = P.roadLine
      for (let dx = -400; dx < 1600; dx += 120) ctx.fillRect(dx, 600, 60, 4)
      lampPost(ctx, P, 960, 250, 420, night)
    })
  },
  actors(t) {
    const ct = t % 15
    let cx = -999
    if (ct < 4) cx = 1460 - 680 * easeOut(ct / 4)
    else if (ct < 10) cx = 780
    else if (ct < 13) cx = 780 - 1200 * easeIn((ct - 10) / 3)
    const arriving: Actor = {
      kind: 'car',
      x: cx,
      y: 672,
      s: 1.3,
      dir: -1,
      moving: ct < 4 || (ct >= 10 && ct < 13),
      track: true,
      conf: 94,
      color: 'carA'
    }
    const pt = t % 13
    const shopper: Actor = {
      kind: 'person',
      x: lerp(-60, 1260, pt / 13),
      y: 398,
      s: 0.74,
      dir: 1,
      moving: true,
      track: true,
      conf: 91
    }
    const parkedA: Actor = { kind: 'car', x: 190, y: 548, s: 1.02, dir: 1, moving: false, track: false, conf: 0, color: 'carB' }
    const parkedB: Actor = { kind: 'car', x: 530, y: 548, s: 1.02, dir: -1, moving: false, track: false, conf: 0, color: 'carC' }
    return [arriving, shopper, parkedA, parkedB]
  }
}

/* Scene 3: warehouse floor */
function floorLineX(xb: number, y: number) {
  // perspective lines converge on a vanishing point at (600, 250)
  return 600 + (xb - 600) * ((y - 250) / (720 - 250))
}

const warehouse: Scene = {
  id: 'warehouse',
  cam: 'CAM 03',
  name: 'Warehouse floor',
  meta: '4MP',
  alertText: 'Person in restricted zone B',
  period: 14,
  alertTime: 5.22,
  startT: 1.5,
  showcaseT: 5.6,
  alertActor: 0,
  rule: {
    type: 'zone',
    pts: [
      [712, 412],
      [910, 412],
      [1000, 545],
      [690, 545]
    ],
    label: 'Zone B'
  },
  background(ctx, P, _t, pan, night) {
    ctx.fillStyle = P.ceiling
    ctx.fillRect(0, 0, VW, 100)
    layer(ctx, pan, 0.4, () => {
      ctx.fillStyle = P.whWall
      ctx.fillRect(-300, 84, 1800, 300)
      ctx.fillStyle = P.whBand
      ctx.fillRect(-300, 120, 1800, 10)
      for (const sx of [330, 690]) {
        ctx.fillStyle = P.shutterBox
        ctx.fillRect(sx - 10, 142, 220, 16)
        ctx.fillStyle = P.shutter
        ctx.fillRect(sx, 158, 200, 226)
        ctx.fillStyle = P.shutterLine
        for (let ly = 166; ly < 384; ly += 11) ctx.fillRect(sx, ly, 200, 2)
      }
      ctx.fillStyle = P.outside
      ctx.fillRect(330, 336, 200, 48)
      for (const lx of [140, 440, 740, 1040]) {
        ctx.fillStyle = P.lamp
        rr(ctx, lx, 62, 130, 10, 3)
        if (night) glow(ctx, lx + 65, 80, 150, 0.22)
        else glow(ctx, lx + 65, 80, 110, 0.08)
      }
    })
    layer(ctx, pan, 0.75, () => {
      const racks: [number, number][] = [
        [-300, 290],
        [910, 1500]
      ]
      racks.forEach(([x0, x1], ri) => {
        ctx.fillStyle = P.rackFrame
        for (let ux = x0; ux <= x1; ux += 180) ctx.fillRect(ux, 120, 10, 282)
        for (const by of [176, 258, 340]) {
          for (let bx = x0; bx < x1; bx += 180) {
            let px = bx + 14
            let k = 0
            while (px < bx + 170) {
              const w = 34 + rnd(bx * 0.13 + by + k + ri * 50) * 36
              const h = 34 + rnd(bx * 0.7 + by * 0.3 + k) * 34
              if (px + w > bx + 176) break
              ctx.fillStyle = [P.box1, P.box2, P.box3][Math.floor(rnd(px + by) * 3)] ?? P.box1
              ctx.fillRect(px, by - h, w, h)
              px += w + 4
              k++
            }
          }
          ctx.fillStyle = P.rackBeam
          ctx.fillRect(x0, by, x1 - x0 + 10, 9)
        }
      })
    })
    layer(ctx, pan, 1, () => {
      ctx.fillStyle = P.floor
      ctx.fillRect(-400, 384, 2000, 340)
      ctx.strokeStyle = P.floorLine
      ctx.lineWidth = 1.5
      ctx.beginPath()
      for (let i = -8; i <= 14; i++) {
        const xb = -600 + i * 200
        ctx.moveTo(floorLineX(xb, 384), 384)
        ctx.lineTo(xb, 720)
      }
      for (const fy of [430, 500, 600]) {
        ctx.moveTo(-400, fy)
        ctx.lineTo(1600, fy)
      }
      ctx.stroke()
      ctx.strokeStyle = P.walkway
      ctx.lineWidth = 7
      ctx.beginPath()
      for (const xb of [180, 1020]) {
        ctx.moveTo(floorLineX(xb, 384), 384)
        ctx.lineTo(xb, 720)
      }
      ctx.stroke()
    })
  },
  actors(t) {
    const ct = t % 14
    let x = -200,
      moving = true,
      dir: 1 | -1 = 1
    if (ct < 6) x = lerp(120, 800, ct / 6)
    else if (ct < 8) {
      x = 800
      moving = false
    } else if (ct < 12) {
      x = lerp(800, -120, (ct - 8) / 4)
      dir = -1
    } else x = -200
    const worker: Actor = { kind: 'person', x, y: 474, s: 0.8, dir, moving, track: true, conf: 95 }
    const ft = (t + 5) % 12
    const forklift: Actor = {
      kind: 'forklift',
      x: ft < 8 ? lerp(-320, 1520, ft / 8) : -999,
      y: 650,
      s: 1.12,
      dir: 1,
      moving: true,
      track: true,
      conf: 89
    }
    return [worker, forklift]
  }
}

export const SCENES: Scene[] = [gate, parking, warehouse]

/* ---------- overlays ---------- */
export function resolveColor(P: Palette, a: Actor) {
  if (!a.color) return P.carA
  return (P as Record<string, string>)[a.color] ?? a.color
}

export function drawRule(ctx: Ctx, rule: Rule, active: boolean, ui: number, t: number) {
  const color = active && Math.floor(t * 6) % 2 === 0 ? SIGNAL : BOX
  ctx.save()
  ctx.strokeStyle = color
  ctx.fillStyle = color
  ctx.lineWidth = 2.5 * ui
  ctx.shadowColor = 'rgba(26, 29, 33, 0.55)'
  ctx.shadowBlur = 3 * ui
  ctx.setLineDash([10 * ui, 7 * ui])
  ctx.beginPath()
  if (rule.type === 'line') {
    ctx.moveTo(...rule.a)
    ctx.lineTo(...rule.b)
    ctx.stroke()
    ctx.setLineDash([])
    for (const p of [rule.a, rule.b]) {
      ctx.beginPath()
      ctx.arc(p[0], p[1], 4 * ui, 0, Math.PI * 2)
      ctx.fill()
    }
    tag(ctx, rule.label, rule.b[0] + 8 * ui, rule.b[1] + 6 * ui, color, ui)
  } else {
    rule.pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])))
    ctx.closePath()
    ctx.stroke()
    ctx.globalAlpha = active ? 0.22 : 0.08
    ctx.fill()
    ctx.globalAlpha = 1
    ctx.setLineDash([])
    const corner = rule.pts[1] ?? rule.pts[0] ?? [0, 0]
    tag(ctx, rule.label, corner[0] - 10 * ui, corner[1] + 8 * ui, color, ui)
  }
  ctx.restore()
}

function tag(ctx: Ctx, text: string, x: number, y: number, color: string, ui: number) {
  ctx.font = `600 ${11.5 * ui}px "Plus Jakarta Sans Variable", "Plus Jakarta Sans", system-ui, sans-serif`
  const w = ctx.measureText(text).width + 10 * ui
  ctx.shadowBlur = 0
  ctx.fillStyle = color
  ctx.beginPath()
  ctx.roundRect(x, y, w, 18 * ui, 4 * ui)
  ctx.fill()
  ctx.fillStyle = INK
  ctx.textBaseline = 'middle'
  ctx.fillText(text, x + 5 * ui, y + 9.5 * ui)
}

export function drawBox(
  ctx: Ctx,
  b: { x: number; y: number; w: number; h: number; label: string },
  conf: number,
  alert: boolean,
  ui: number
) {
  const color = alert ? SIGNAL : BOX
  const len = Math.min(18 * ui, b.w * 0.3, b.h * 0.3)
  ctx.save()
  ctx.strokeStyle = color
  ctx.globalAlpha = 0.35
  ctx.lineWidth = 1 * ui
  ctx.strokeRect(b.x, b.y, b.w, b.h)
  ctx.globalAlpha = 1
  ctx.lineWidth = 3 * ui
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'
  // soft dark edge keeps the white marks readable on bright daylight scenes
  ctx.shadowColor = 'rgba(26, 29, 33, 0.6)'
  ctx.shadowBlur = 4 * ui
  ctx.beginPath()
  const { x, y, w, h } = b
  ctx.moveTo(x, y + len)
  ctx.lineTo(x, y)
  ctx.lineTo(x + len, y)
  ctx.moveTo(x + w - len, y)
  ctx.lineTo(x + w, y)
  ctx.lineTo(x + w, y + len)
  ctx.moveTo(x + w, y + h - len)
  ctx.lineTo(x + w, y + h)
  ctx.lineTo(x + w - len, y + h)
  ctx.moveTo(x + len, y + h)
  ctx.lineTo(x, y + h)
  ctx.lineTo(x, y + h - len)
  ctx.stroke()
  ctx.shadowBlur = 0
  ctx.font = `600 ${12.5 * ui}px "Plus Jakarta Sans Variable", "Plus Jakarta Sans", system-ui, sans-serif`
  const text = `${b.label} ${conf}%`
  const tw = ctx.measureText(text).width + 12 * ui
  ctx.fillStyle = color
  ctx.beginPath()
  ctx.roundRect(x - 1.5 * ui, y - 22 * ui, tw, 20 * ui, 4 * ui)
  ctx.fill()
  ctx.fillStyle = INK
  ctx.textBaseline = 'middle'
  ctx.fillText(text, x + 4.5 * ui, y - 11.5 * ui)
  ctx.restore()
}

/* ---------- textures ---------- */
export function makeGrain(size = 256) {
  const c = document.createElement('canvas')
  c.width = c.height = size
  const g = c.getContext('2d')!
  const img = g.createImageData(size, size)
  for (let i = 0; i < img.data.length; i += 4) {
    const v = Math.random() > 0.5 ? 255 : 0
    img.data[i] = img.data[i + 1] = img.data[i + 2] = v
    img.data[i + 3] = Math.random() * 46
  }
  g.putImageData(img, 0, 0)
  return c
}

export function makeStatic(size = 256) {
  const c = document.createElement('canvas')
  c.width = c.height = size
  const g = c.getContext('2d')!
  const img = g.createImageData(size, size)
  for (let i = 0; i < img.data.length; i += 4) {
    const v = 40 + Math.random() * 200
    img.data[i] = img.data[i + 1] = img.data[i + 2] = v
    img.data[i + 3] = 255
  }
  g.putImageData(img, 0, 0)
  return c
}

export function makeScanlines() {
  const c = document.createElement('canvas')
  c.width = 4
  c.height = 4
  const g = c.getContext('2d')!
  g.fillStyle = 'rgba(0,0,0,0.16)'
  g.fillRect(0, 0, 4, 1)
  return c
}
