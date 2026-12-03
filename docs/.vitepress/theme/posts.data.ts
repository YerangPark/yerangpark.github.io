import { createContentLoader } from 'vitepress'

// 홈 "최근 추가된 글"용: 각 탭 페이지에서 날짜가 붙은 단락을 모읍니다.
// 단락 형식:  #### 제목 {#id}  다음 줄(빈 줄 뒤)에  <p class="section-date">YYYY-MM-DD</p>
export interface Post {
  title: string // 단락 제목
  url: string // /javascript#ts-enum
  date: string // YYYY-MM-DD
  group: string // 단락이 속한 노트 이름 (예: TypeScript 노트)
  tab: string // 탭 이름 (예: JavaScript)
}

declare const data: Post[]
export { data }

const clean = (t: string) => t.replace(/<[^>]+>/g, '').replace(/`([^`]*)`/g, '$1').trim()

export default createContentLoader(['*.md', '!index.md'], {
  includeSrc: true,
  transform(raw): Post[] {
    const out: Post[] = []
    for (const page of raw) {
      const tab = clean(page.src?.match(/^# (.+)$/m)?.[1] ?? page.url)
      let group = ''
      let fence = ''
      const lines = (page.src ?? '').split('\n')
      lines.forEach((line, i) => {
        const f = line.match(/^\s*(`{3,}|~{3,})/)
        if (f) {
          if (!fence) fence = f[1]
          else if (f[1][0] === fence[0] && f[1].length >= fence.length) fence = ''
          return
        }
        if (fence) return
        const h = line.match(/^(#{2,6})\s+(.*?)\s*\{#([\w-]+)\}\s*$/)
        if (!h) return
        if (h[1] === '###') group = clean(h[2])
        const date = lines.slice(i + 1, i + 4).join('\n').match(/<p class="section-date">([\d-]+)<\/p>/)?.[1]
        if (date) out.push({ title: clean(h[2]), url: `${page.url}#${h[3]}`, date, group, tab })
      })
    }
    return out.sort((a, b) => b.date.localeCompare(a.date))
  },
})
