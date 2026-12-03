import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import type { DefaultTheme } from 'vitepress'

// 탭(상단 메뉴 하나) = 페이지 하나(docs/<탭>.md)입니다. 그 페이지의 제목으로 왼쪽 사이드바를 만듭니다.
// - `## 큰 묶음 {#id}` → 접고 펼 수 있는 묶음 (아래에 `###`가 없으면 그냥 링크)
// - `### 항목 {#id}`   → 묶음 안의 링크
// 모두 같은 페이지 안의 위치라서, 눌러도 페이지가 바뀌지 않고 부드럽게 스크롤됩니다.
// 그보다 작은 제목(####…)은 오른쪽 목차에서 봅니다.
const DOCS_DIR = fileURLToPath(new URL('../', import.meta.url))

function clean(text: string): string {
  return text
    .replace(/<[^>]+>/g, '')
    .replace(/`([^`]*)`/g, '$1')
    .replace(/\*\*([^*]*)\*\*/g, '$1')
    .trim()
}

export function tabSidebar(topic: string): DefaultTheme.SidebarItem[] {
  const base = `/${topic}`
  const src = readFileSync(`${DOCS_DIR}${topic}.md`, 'utf8')
  const groups: (DefaultTheme.SidebarItem & { items: DefaultTheme.SidebarItem[] })[] = []
  let fence = ''
  for (const line of src.split('\n')) {
    const f = line.match(/^\s*(`{3,}|~{3,})/)
    if (f) {
      if (!fence) fence = f[1]
      else if (f[1][0] === fence[0] && f[1].length >= fence.length) fence = ''
      continue
    }
    if (fence) continue
    const h = line.match(/^(#{2,3})\s+(.*?)\s*\{#([\w-]+)\}\s*$/)
    if (!h) continue
    const item = { text: clean(h[2]), link: `${base}#${h[3]}` }
    if (h[1] === '##') groups.push({ ...item, collapsed: false, items: [] })
    else groups.at(-1)?.items.push(item)
  }
  // 하위 항목이 없는 묶음은 접는 화살표 없이 링크 하나로
  return groups.map((g) => (g.items.length ? { text: g.text, collapsed: false, items: g.items } : { text: g.text, link: g.link }))
}
