import type MarkdownIt from 'markdown-it'

// 제목에 모양용 class 를 자동으로 붙입니다 (꾸미는 CSS 는 theme/custom.css).
// - `## 목차`            → page-toc ignore-header
//     페이지 맨 위 [[toc]] 목차. 오른쪽 목차가 보이는 넓은 화면에서는 숨기고,
//     오른쪽 목차(이 페이지 목차)에도 넣지 않습니다.
//
// 면접 질문의 Q 배지는 자동으로 붙이지 않습니다. 제목 끝에 직접 {.q} 를 붙이세요
// (예: `#### 클로저란 무엇인가요? {.q}`, id 와 함께면 `{#closure .q}`).
export function headingClasses(md: MarkdownIt) {
  md.core.ruler.push('heading-classes', (state) => {
    const tokens = state.tokens
    for (let i = 0; i < tokens.length; i++) {
      const open = tokens[i]
      if (open.type !== 'heading_open') continue
      const level = Number(open.tag.slice(1))
      const text = (tokens[i + 1]?.children ?? [])
        .filter((t) => t.type === 'text' || t.type === 'code_inline')
        .map((t) => t.content)
        .join('')
        .replace(/\s*\{[^{}]*\}\s*$/, '')
        .trim()
      if (level === 2 && text === '목차') {
        open.attrJoin('class', 'page-toc ignore-header')
      }
    }
  })
}
