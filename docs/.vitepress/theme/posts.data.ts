import { createContentLoader } from 'vitepress'
import { formatDate } from './date'

export interface Post {
  title: string
  url: string
  date: string // YYYY-MM-DD (한국 시간 기준)
  tags: string[]
  description: string
}

declare const data: Post[]
export { data }

// docs/posts/ 안의 글을 날짜 최신순으로 모읍니다.
// - 새 글: posts/<이름>.md
// - 옛 블로그에서 옮긴 글: posts/<이름>/index.md (예전 주소 /posts/<이름>/ 유지용)
export default createContentLoader(['posts/*.md', 'posts/*/index.md'], {
  transform(raw): Post[] {
    return raw
      .filter((p) => p.url !== '/posts/' && p.frontmatter.draft !== true)
      .map((p) => ({
        title: p.frontmatter.title ?? p.url,
        url: p.url,
        date: formatDate(p.frontmatter.date),
        tags: p.frontmatter.tags ?? [],
        description: p.frontmatter.description ?? '',
        // 같은 날 쓴 글끼리는 시각까지 비교해 정렬 (date 에 시각이 없으면 0시)
        time: new Date(p.frontmatter.date ?? 0).getTime() || 0,
      }))
      .sort((a, b) => b.date.localeCompare(a.date) || b.time - a.time)
      .map(({ time, ...post }) => post)
  },
})
