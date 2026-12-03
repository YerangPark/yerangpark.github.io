// PWA: 오래(10분 이상) 나가 있다 돌아왔을 때 새 버전이 있으면 한 번 새로고침하고,
// 새로고침 전에 보던 위치(가장 가까운 제목 + 그 제목에서 떨어진 거리)로 되돌립니다.
// 잠깐 나갔다 온 경우나, 읽는 도중에는 아무것도 하지 않습니다.

const AWAY_MS = 10 * 60 * 1000
const KEY = 'pwa:reading-position'
const NAV_HEIGHT = 80 // 위쪽 메뉴에 가려지는 높이

interface Position {
  path: string
  id: string | null // 기준 제목 id (없으면 페이지 맨 위 기준)
  offset: number // 기준 제목이 화면 위에서 떨어진 거리(px)
}

function headings(): HTMLElement[] {
  return Array.from(document.querySelectorAll<HTMLElement>('.vp-doc :is(h1,h2,h3,h4,h5,h6)[id]'))
}

function savePosition() {
  // 화면 위쪽을 이미 지나간 제목 중 마지막 것 = 지금 읽는 부분의 제목
  let anchor: HTMLElement | null = null
  for (const h of headings()) {
    if (h.getBoundingClientRect().top <= NAV_HEIGHT) anchor = h
    else break
  }
  const pos: Position = anchor
    ? { path: location.pathname, id: anchor.id, offset: anchor.getBoundingClientRect().top }
    : { path: location.pathname, id: null, offset: -window.scrollY }
  sessionStorage.setItem(KEY, JSON.stringify(pos))
}

function restorePosition() {
  const raw = sessionStorage.getItem(KEY)
  if (!raw) return
  sessionStorage.removeItem(KEY)
  const pos: Position = JSON.parse(raw)
  if (pos.path !== location.pathname) return

  const apply = () => {
    if (pos.id === null) return window.scrollTo(0, -pos.offset)
    const el = document.getElementById(pos.id)
    // 보던 제목이 새 버전에서 없어졌으면 맨 위에 그대로 둡니다
    if (el) window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - pos.offset)
  }
  // 글·이미지가 늦게 그려져 높이가 바뀌므로 몇 번 맞춰 줍니다
  requestAnimationFrame(apply)
  setTimeout(apply, 300)
  window.addEventListener('load', apply, { once: true })
}

export function setupPwa() {
  if (typeof window === 'undefined' || !('serviceWorker' in navigator)) return

  history.scrollRestoration = 'manual'
  restorePosition()
  history.scrollRestoration = 'auto'

  let hiddenAt = 0
  let waitingForUpdate = false

  // autoUpdate: 새 버전이 설치되면 이 페이지의 담당이 바뀝니다(controllerchange).
  // 돌아와서 확인한 직후일 때만 새로고침합니다.
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!waitingForUpdate) return
    waitingForUpdate = false
    savePosition()
    history.scrollRestoration = 'manual'
    location.reload()
  })

  document.addEventListener('visibilitychange', async () => {
    if (document.visibilityState === 'hidden') {
      hiddenAt = Date.now()
      return
    }
    if (!hiddenAt || Date.now() - hiddenAt < AWAY_MS) return
    hiddenAt = 0
    const reg = await navigator.serviceWorker.getRegistration()
    if (!reg || !navigator.serviceWorker.controller) return
    waitingForUpdate = true
    // 새 버전이 없으면 controllerchange 가 오지 않으니 잠시 뒤 기다리기를 끝냅니다
    setTimeout(() => (waitingForUpdate = false), 30_000)
    reg.update().catch(() => (waitingForUpdate = false))
  })
}
