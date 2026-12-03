<script setup lang="ts">
// 홈 화면 (makingsoftware.com 의 "참고서" 느낌을 참고한 배치)
// 글꼴: 모나12 (12px 격자) — 크기는 12의 배수(12·24·36·48)나 18(레티나에서 또렷)로 맞춥니다.
// ┌ 큰 픽셀 제목 ─────────────── 오른쪽 짧은 소개 ┐
// ├ ▦▦▦▦▦▦▦▦▦▦▦▦ 빗금 구분선 ▦▦▦▦▦▦▦▦▦▦▦▦▦▦▦▦ ┤
// │ 소개 글·바로가기 │ FIG.001 프론트엔드 스택 분해도 │ 목차 │
// │ FIG.002 픽셀 R  │                                │      │
// 문구는 모두 docs/index.md 의 front matter(landing, topics)에서 바꿉니다.
import { computed } from 'vue'
import { useData, withBase } from 'vitepress'

interface Topic {
  name: string
  desc: string
  link: string
}
interface Landing {
  title: string
  lead: string
  tagline?: string
  intro: string[]
  actions: { text: string; link: string }[]
}

const { frontmatter } = useData()
const landing = computed(() => frontmatter.value.landing as Landing)
const topics = computed(() => (frontmatter.value.topics ?? []) as Topic[])

// ── FIG.001: 아이소메트릭(비스듬히 내려다본) 판 네 장을 위아래로 벌려 놓은 분해도 ──
const CX = 280 // 판 가운데 x
const W = 150 // 판 가로 반폭
const H = 75 // 판 세로 반폭 (2:1 비율이 아이소메트릭)
const T = 10 // 판 두께
type Pt = [number, number]
const pt = ([x, y]: Pt) => `${x.toFixed(1)} ${y.toFixed(1)}`
// 판 위의 점: 왼쪽 꼭짓점 L 에서 위쪽(a)·아래쪽(b) 모서리 방향으로 u, v 만큼
const at = (cy: number, u: number, v: number): Pt => [CX - W + u * W + v * W, cy - u * H + v * H]
const poly = (ps: Pt[]) => 'M' + ps.map(pt).join('L') + 'Z'
const rhombus = (cy: number, s = 1) => {
  const m = (1 - s) / 2
  return poly([at(cy, m, m), at(cy, 1 - m, m), at(cy, 1 - m, 1 - m), at(cy, m, 1 - m)])
}
const sides = (cy: number) => [
  poly([at(cy, 0, 0), at(cy, 0, 1), [CX, cy + H + T], [CX - W, cy + T]]), // 왼쪽 옆면
  poly([at(cy, 0, 1), at(cy, 1, 1), [CX + W, cy + T], [CX, cy + H + T]]), // 오른쪽 옆면
]
const gridLines = (cy: number, n: number) => {
  const d: string[] = []
  for (let k = 1; k < n; k++) {
    d.push(`M${pt(at(cy, k / n, 0))}L${pt(at(cy, k / n, 1))}`)
    d.push(`M${pt(at(cy, 0, k / n))}L${pt(at(cy, 1, k / n))}`)
  }
  return d.join('')
}
const cells = (cy: number, n: number, pick: (i: number, j: number) => boolean) => {
  const d: string[] = []
  for (let i = 0; i < n; i++)
    for (let j = 0; j < n; j++)
      if (pick(i, j)) d.push(poly([at(cy, i / n, j / n), at(cy, (i + 1) / n, j / n), at(cy, (i + 1) / n, (j + 1) / n), at(cy, i / n, (j + 1) / n)]))
  return d.join('')
}

// 아래에서 위로 그립니다 (위 판이 아래 판을 가리도록)
const layers = [
  { cy: 425, label: 'HTML / CSS', side: 'left' as const, kind: 'grid' },
  { cy: 315, label: 'JAVASCRIPT', side: 'right' as const, kind: 'checker' },
  { cy: 205, label: 'REACT', side: 'left' as const, kind: 'disk' },
  { cy: 95, label: 'BROWSER', side: 'right' as const, kind: 'window' },
]
const figure = layers.map((l) => {
  const edge: Pt = l.side === 'right' ? [CX + W, l.cy] : [CX - W, l.cy]
  const end = l.side === 'right' ? CX + W + 70 : CX - W - 70
  return {
    ...l,
    top: rhombus(l.cy),
    sides: sides(l.cy),
    grid: l.kind === 'grid' ? gridLines(l.cy, 5) : l.kind === 'checker' ? gridLines(l.cy, 6) : '',
    fill: l.kind === 'checker' ? cells(l.cy, 6, (i, j) => (i + j) % 2 === 0 && (i * 7 + j * 3) % 5 !== 0) : '',
    inner: l.kind === 'window' ? rhombus(l.cy, 0.78) : l.kind === 'disk' ? rhombus(l.cy, 0.62) : '',
    dots: l.kind === 'window' ? [0.2, 0.28, 0.36].map((u) => at(l.cy, u, 0.13)) : [],
    callout: `M${pt(edge)}L${end} ${l.cy}`,
    arrow: l.side === 'right' ? `M${pt(edge)}l9 -4v8z` : `M${pt(edge)}l-9 -4v8z`,
    text: { x: l.side === 'right' ? end + 8 : end - 8, y: l.cy + 4, anchor: l.side === 'right' ? 'start' : 'end' },
  }
})
const guideTop = layers[layers.length - 1].cy
const guideBottom = layers[0].cy

// ── FIG.002: 8×8 칸에 찍은 픽셀 R ──
const R_BITMAP = ['11111100', '11000110', '11000110', '11000110', '11111100', '11011000', '11001100', '11000110']
const CELL = 14
const pixels = R_BITMAP.flatMap((row, y) => [...row].map((c, x) => (c === '1' ? { x: x * CELL, y: y * CELL } : null))).filter(
  (p): p is { x: number; y: number } => p !== null,
)
</script>

<template>
  <div class="landing">
    <!-- 머리: 큰 제목 + 짧은 소개 -->
    <header class="masthead">
      <h1 class="title">{{ landing.title }}</h1>
      <div class="lead">
        <p class="lead-main">{{ landing.lead }}</p>
        <p v-if="landing.tagline" class="lead-sub">{{ landing.tagline }}</p>
      </div>
    </header>

    <div class="hatch" aria-hidden="true" />

    <main class="grid">
      <!-- 왼쪽: 소개 글, 바로가기, 작은 그림 -->
      <section class="col intro">
        <p v-for="(para, i) in landing.intro" :key="i" :class="{ dropcap: i === 0 }">{{ para }}</p>
        <nav class="actions">
          <a v-for="a in landing.actions" :key="a.link" :href="withBase(a.link)">[ {{ a.text }} → ]</a>
        </nav>

        <figure class="panel small">
          <span class="fig-no">FIG.002</span>
          <svg :viewBox="`-8 -8 ${8 * CELL + 16} ${8 * CELL + 16}`" role="img" aria-label="8×8 칸에 찍은 픽셀 R">
            <g class="pixel-grid">
              <path
                v-for="k in 9"
                :key="'v' + k"
                :d="`M${(k - 1) * CELL} 0V${8 * CELL}M0 ${(k - 1) * CELL}H${8 * CELL}`"
              />
            </g>
            <rect v-for="(p, i) in pixels" :key="i" class="pixel" :x="p.x" :y="p.y" :width="CELL" :height="CELL" />
          </svg>
          <figcaption>[ PIXEL R ]</figcaption>
        </figure>
      </section>

      <!-- 가운데: 큰 그림 -->
      <figure class="col panel big">
        <span class="fig-no">FIG.001</span>
        <span class="fig-name">[ FRONTEND STACK ]</span>
        <svg viewBox="0 0 560 530" role="img" aria-label="브라우저, React, JavaScript, HTML/CSS 를 층으로 나눈 분해도">
          <!-- 판을 잇는 점선 -->
          <path
            class="guide"
            :d="`M${CX - W} ${guideTop}V${guideBottom}M${CX + W} ${guideTop}V${guideBottom}M${CX} ${guideTop + H}V${guideBottom + H}`"
          />
          <g v-for="l in figure" :key="l.label" class="layer" :class="l.kind">
            <path v-for="(s, i) in l.sides" :key="i" class="side" :d="s" />
            <path class="top" :d="l.top" />
            <path v-if="l.fill" class="cell" :d="l.fill" />
            <path v-if="l.grid" class="grid-line" :d="l.grid" />
            <path v-if="l.inner" class="inner" :d="l.inner" />
            <circle v-for="(d, i) in l.dots" :key="i" class="dot" :cx="d[0]" :cy="d[1]" r="3" />
            <path class="callout" :d="l.callout" />
            <path class="arrow" :d="l.arrow" />
            <text :x="l.text.x" :y="l.text.y" :text-anchor="l.text.anchor">{{ l.label }}</text>
          </g>
        </svg>
      </figure>

      <!-- 오른쪽: 목차 -->
      <section class="col contents">
        <p class="label">Contents</p>
        <ol>
          <li v-for="(t, i) in topics" :key="t.link">
            <a :href="withBase(t.link)">
              <span class="no">{{ String(i + 1).padStart(2, '0') }}</span>
              <span class="name">{{ t.name }}</span>
              <span class="go" aria-hidden="true">→</span>
              <span class="desc">{{ t.desc }}</span>
            </a>
          </li>
        </ol>
      </section>
    </main>
  </div>
</template>

<style scoped>
.landing {
  max-width: 1280px;
  margin: 0 auto;
  padding: 48px 24px 0;
  word-break: keep-all;
}
@media (min-width: 768px) {
  .landing {
    padding: 64px 48px 0;
  }
}

/* ── 머리 ── */
.masthead {
  display: flex;
  flex-direction: column;
  gap: 20px;
}
@media (min-width: 960px) {
  .masthead {
    flex-direction: row;
    align-items: flex-end;
    justify-content: space-between;
    gap: 48px;
  }
}
.title {
  margin: 0;
  font-family: var(--font-pixel-text);
  font-weight: 400;
  font-size: 24px;
  line-height: 1.3;
  color: var(--vp-c-brand-1);
}
@media (min-width: 640px) {
  .title {
    font-size: 36px;
  }
}
@media (min-width: 1100px) {
  .title {
    font-size: 48px;
  }
}
.lead {
  font-family: var(--font-pixel-text);
  font-size: 18px;
  line-height: 1.8;
}
@media (min-width: 960px) {
  .lead {
    text-align: right;
  }
}
.lead p {
  margin: 0;
}
.lead-main {
  color: var(--vp-c-text-1);
}
.lead-sub {
  color: var(--vp-c-text-2);
}

/* ── 빗금 구분선 ── */
.hatch {
  height: 10px;
  margin: 28px 0 40px;
  background-image: repeating-linear-gradient(90deg, var(--vp-c-text-3) 0 4px, transparent 4px 7px),
    repeating-linear-gradient(0deg, var(--vp-c-bg) 0 1px, transparent 1px 3px);
  opacity: 0.6;
}

/* ── 3단 배치 ── */
.grid {
  display: grid;
  gap: 40px;
}
@media (min-width: 960px) {
  .grid {
    grid-template-columns: minmax(220px, 1fr) minmax(0, 1.9fr) minmax(220px, 1fr);
    gap: 36px;
    align-items: start;
  }
}

/* 왼쪽 소개 */
.intro p {
  margin: 0 0 16px;
  font-family: var(--font-pixel-text);
  font-size: 18px;
  line-height: 1.9;
  color: var(--vp-c-text-1);
}
.intro .dropcap::first-letter {
  float: left;
  margin: 4px 8px 0 0;
  font-size: 36px;
  line-height: 1;
  color: var(--vp-c-brand-1);
}
.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 16px;
  margin: 8px 0 32px;
  font-family: var(--font-pixel-text);
  font-size: 18px;
}
.actions a {
  color: var(--vp-c-brand-1);
  text-decoration: none;
}
.actions a:hover {
  text-decoration: underline dotted;
}

/* 그림 판: 모눈 배경 + 세로 라벨 */
.panel {
  position: relative;
  margin: 0;
  padding: 28px 32px;
  border: 1px solid var(--vp-c-divider);
  background-image: linear-gradient(var(--vp-c-divider) 1px, transparent 1px),
    linear-gradient(90deg, var(--vp-c-divider) 1px, transparent 1px);
  background-size: 16px 16px;
  background-position: -1px -1px;
}
.panel svg {
  display: block;
  width: 100%;
  height: auto;
  overflow: visible;
}
.fig-no,
.fig-name {
  position: absolute;
  top: 12px;
  font-family: 'Departure Mono', var(--vp-font-family-mono);
  font-size: 11px;
  letter-spacing: 0.06em;
  color: var(--vp-c-text-3);
  writing-mode: vertical-rl;
}
.fig-no {
  left: 8px;
}
.fig-name {
  right: 8px;
}
figcaption {
  margin-top: 12px;
  text-align: center;
  font-family: 'Departure Mono', var(--vp-font-family-mono);
  font-size: 11px;
  letter-spacing: 0.06em;
  color: var(--vp-c-text-3);
}
.panel.small svg {
  max-width: 140px;
  margin: 0 auto;
}

/* FIG.001 선 그림: 초록 선 + 옅은 초록 면 */
.guide {
  fill: none;
  stroke: var(--vp-c-brand-1);
  stroke-width: 1;
  stroke-dasharray: 5 5;
  opacity: 0.7;
}
.layer .top {
  fill: var(--vp-c-bg);
  stroke: var(--vp-c-brand-1);
  stroke-width: 1.5;
  stroke-linejoin: round;
}
.layer .side {
  fill: var(--vp-c-brand-soft);
  stroke: var(--vp-c-brand-1);
  stroke-width: 1.5;
  stroke-linejoin: round;
}
.layer .grid-line {
  fill: none;
  stroke: var(--vp-c-brand-1);
  stroke-width: 0.8;
  opacity: 0.6;
}
.layer .cell {
  fill: var(--vp-c-brand-1);
  opacity: 0.55;
}
.layer .inner {
  fill: none;
  stroke: var(--vp-c-brand-1);
  stroke-width: 1.2;
}
.layer.disk .inner {
  fill: var(--vp-c-brand-1);
  fill-opacity: 0.35;
}
.layer .dot {
  fill: var(--vp-c-brand-1);
}
.layer .callout {
  fill: none;
  stroke: var(--vp-c-brand-1);
  stroke-width: 1;
}
.layer .arrow {
  fill: var(--vp-c-brand-1);
}
.layer text {
  font-family: 'Departure Mono', var(--vp-font-family-mono);
  font-size: 13px;
  letter-spacing: 0.06em;
  fill: var(--vp-c-brand-1);
}

/* FIG.002 픽셀 R */
.pixel-grid path {
  stroke: var(--vp-c-text-3);
  stroke-width: 0.5;
  opacity: 0.5;
}
.pixel {
  fill: var(--vp-c-brand-1);
  opacity: 0.85;
}

/* 오른쪽 목차 */
.label {
  margin: 0 0 8px;
  font-family: 'Departure Mono', var(--vp-font-family-mono);
  font-size: 11px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--vp-c-text-3);
}
.contents ol {
  margin: 0;
  padding: 0;
  list-style: none;
  border-top: 1px solid var(--vp-c-divider);
}
.contents li {
  border-bottom: 1px dashed var(--vp-c-divider);
}
.contents a {
  display: grid;
  grid-template-columns: 28px 1fr auto;
  gap: 2px 8px;
  padding: 14px 0;
  color: inherit;
  text-decoration: none;
}
.contents .no,
.contents .name,
.contents .go {
  font-family: var(--font-pixel);
  font-size: 18px;
  text-transform: uppercase;
}
.contents .no {
  color: var(--vp-c-text-3);
}
.contents .name {
  color: var(--vp-c-text-1);
  transition: color 0.2s;
}
.contents .go {
  color: var(--vp-c-text-3);
  transition: transform 0.2s, color 0.2s;
}
.contents .desc {
  grid-column: 2 / 4;
  font-family: var(--font-pixel-text);
  font-size: 18px;
  line-height: 1.7;
  color: var(--vp-c-text-2);
}
.contents a:hover .name,
.contents a:hover .go {
  color: var(--vp-c-brand-1);
}
.contents a:hover .go {
  transform: translateX(3px);
}
</style>
