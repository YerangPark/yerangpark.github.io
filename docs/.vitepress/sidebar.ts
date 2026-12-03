import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import type { DefaultTheme } from 'vitepress'
import type { Plugin } from 'vite'

// 탭(상단 메뉴 하나) = 페이지 하나(docs/<탭>.md)입니다. 그 페이지의 제목으로 왼쪽 사이드바를 만듭니다.
// - `## 큰 묶음`  → 접고 펼 수 있는 묶음 (아래에 `###`가 없으면 그냥 링크)
// - `### 항목`    → 묶음 안의 링크
// 모두 같은 페이지 안의 위치라서, 눌러도 페이지가 바뀌지 않고 부드럽게 스크롤됩니다.
// 그보다 작은 제목(####…)은 오른쪽 목차에서 봅니다.
//
// 제목 끝의 `{#id}`는 선택입니다. 없으면 VitePress 와 같은 규칙으로 주소를 계산합니다.
// (링크를 걸어 둘 제목에만 `{#id}`를 붙이면, 제목 글자를 바꿔도 주소가 유지돼요.)
//
// 왼쪽 메뉴에서 빼고 싶은 `##`·`###` 제목은 끝에 `{.no-menu}`를 붙입니다 (`{#id .no-menu}`처럼 함께 써도 돼요).
// 페이지 본문과 오른쪽 목차에는 그대로 나옵니다. `##`에 붙이면 그 아래 `###` 항목까지 함께 빠집니다.
const DOCS_DIR = fileURLToPath(new URL('../', import.meta.url))
const CONFIG_FILE = fileURLToPath(new URL('./config.mts', import.meta.url))

// VitePress(@mdit-vue/shared) 의 slugify 와 같은 규칙
const rControl = /[\u0000-\u001f]/g
const rSpecial = /[\s~`!@#$%^&*()\-_+=[\]{}|\\;:"'“”‘’<>,.?/]+/g
const rCombining = /[̀-ͯ]/g
function slugify(str: string): string {
  return str
    .normalize('NFKD')
    .replace(rCombining, '')
    .replace(rControl, '')
    .replace(rSpecial, '-')
    .replace(/-{2,}/g, '-')
    .replace(/^-+|-+$/g, '')
    .replace(/^(\d)/, '_$1')
    .toLowerCase()
}

// 제목 마크다운에서 화면에 보이는 글자만 남깁니다 (주소 계산과 사이드바 글자에 사용).
function plainText(md: string): string {
  return md
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '') // 이미지
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1') // 링크 → 글자
    .replace(/<[^>]+>/g, '') // HTML 태그·컴포넌트
    .replace(/`([^`]*)`/g, '$1') // 인라인 코드
    .replace(/(\*\*|__|\*|_|~~)(?=\S)([\s\S]*?\S)\1/g, '$2') // 굵게·기울임·취소선
    .replace(/\\([\\`*_{}[\]()#+\-.!|~<>])/g, '$1') // 이스케이프
    .trim()
}

interface Heading {
  level: number
  text: string
  id: string
  classes: string[]
}

// 제목 끝의 속성 블록 `{#id .class key=value}` (VitePress 의 markdown-it-attrs 문법)
function splitAttrs(md: string): { text: string; id?: string; classes: string[] } {
  const m = md.match(/^(.*?)\s*\{([^{}]*)\}$/)
  const tokens = m?.[2].trim().split(/\s+/) ?? []
  if (!m || !tokens.length || !tokens.every((t) => /^([#.][\w-]+|[\w-]+=\S+)$/.test(t))) {
    return { text: md, classes: [] }
  }
  return {
    text: m[1],
    id: tokens.find((t) => t.startsWith('#'))?.slice(1),
    classes: tokens.filter((t) => t.startsWith('.')).map((t) => t.slice(1)),
  }
}

// 페이지의 모든 제목과 실제 주소. VitePress 처럼 문서 순서대로, 겹치는 주소는 -1, -2 …를 붙입니다.
function headingsOf(src: string): Heading[] {
  const raw: { level: number; text: string; explicit?: string; classes: string[] }[] = []
  let fence = ''
  let inFrontmatter = src.startsWith('---\n')
  const lines = src.split('\n')
  lines.forEach((line, i) => {
    if (inFrontmatter) {
      if (i > 0 && line === '---') inFrontmatter = false
      return
    }
    const f = line.match(/^\s*(`{3,}|~{3,})/)
    if (f) {
      if (!fence) fence = f[1]
      else if (f[1][0] === fence[0] && f[1].length >= fence.length) fence = ''
      return
    }
    if (fence) return
    const h = line.match(/^(#{1,6})\s+(.*?)\s*#*\s*$/)
    if (!h) return
    const a = splitAttrs(h[2])
    raw.push({ level: h[1].length, text: plainText(a.text), explicit: a.id, classes: a.classes })
  })

  const seen = new Set<string>()
  return raw.map((r) => {
    let id = r.explicit
    if (!id) {
      const base = slugify(r.text)
      id = base
      for (let n = 1; seen.has(id); n++) id = `${base}-${n}`
    }
    seen.add(id)
    return { level: r.level, text: r.text, id, classes: r.classes }
  })
}

export function tabSidebar(topic: string): DefaultTheme.SidebarItem[] {
  const base = `/${topic}`
  const src = readFileSync(`${DOCS_DIR}${topic}.md`, 'utf8')
  const groups: { text: string; link: string; items: DefaultTheme.SidebarItem[] }[] = []
  let skipGroup = false // {.no-menu} 붙은 ## 아래의 ### 도 함께 뺍니다
  for (const h of headingsOf(src)) {
    const item = { text: h.text, link: `${base}#${h.id}` }
    const hidden = h.classes.includes('no-menu')
    if (h.level === 2) {
      // 페이지 맨 위 [[toc]] 제목(## 목차)도 메뉴에서 뺍니다
      skipGroup = hidden || h.text === '목차'
      if (!skipGroup) groups.push({ ...item, items: [] })
    } else if (h.level === 3 && !skipGroup && !hidden) {
      groups.at(-1)?.items.push(item)
    }
  }
  // 하위 항목이 없는 묶음은 접는 화살표 없이 링크 하나로
  return groups.map((g) =>
    g.items.length ? { text: g.text, collapsed: false, items: g.items } : { text: g.text, link: g.link },
  )
}

// 개발 서버(npm run dev)용: 사이트 설정은 서버를 켤 때 한 번만 읽기 때문에,
// 탭 페이지에서 `##`·`###` 제목을 고쳐도 왼쪽 메뉴는 그대로입니다.
// 탭 페이지를 저장했을 때 메뉴가 실제로 바뀌었으면 설정을 다시 읽어 메뉴를 새로 만듭니다.
// (본문만 고친 저장은 메뉴가 같으므로 다시 시작하지 않습니다.)
export function tabSidebarReload(topics: string[]): Plugin {
  const menuOf = (t: string) => JSON.stringify(tabSidebar(t))
  const last = new Map(topics.map((t) => [t, menuOf(t)]))
  return {
    name: 'tab-sidebar-reload',
    apply: 'serve',
    configureServer(server) {
      server.watcher.on('change', (file) => {
        const t = topics.find((t) => file === `${DOCS_DIR}${t}.md`)
        if (!t) return
        const now = menuOf(t)
        if (now === last.get(t)) return
        last.set(t, now)
        server.config.logger.info(`왼쪽 메뉴가 바뀌어 다시 불러옵니다: ${t}.md`, { timestamp: true })
        // config.mts 를 고쳤을 때와 같은 길로 VitePress 가 설정을 다시 읽고 서버를 다시 만들게 합니다
        server.watcher.emit('change', CONFIG_FILE)
      })
    },
  }
}
