import type MarkdownIt from 'markdown-it'

// 제목에 모양용 class 를 자동으로 붙입니다 (꾸미는 CSS 는 theme/custom.css).
// - `## 목차`            → page-toc ignore-header
//     페이지 맨 위 [[toc]] 목차. 오른쪽 목차가 보이는 넓은 화면에서는 숨기고,
//     오른쪽 목차에도 넣지 않습니다.
//
// 면접 질문의 Q 배지는 자동으로 붙이지 않습니다. 제목 끝에 직접 {.q} 를 붙이세요
// (예: `#### 클로저란 무엇인가요? {.q}`, id 와 함께면 `{#closure .q}`).
// {.q} 제목 아래 답변(같거나 더 큰 다음 제목 전까지, 답변 안의 작은 소제목은 포함)은 <div class="q-answer"> 로 감싸 살짝 들여씁니다.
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

  // Q 답변 감싸기: {.q} 제목 다음부터, 그 제목과 같거나 더 큰 다음 제목 전까지
  md.core.ruler.push('q-answer', (state) => {
    const out: typeof state.tokens = []
    let inAnswer = false
    let qLevel = 0
    const html = (content: string) => {
      const t = new state.Token('html_block', '', 0)
      t.content = content
      return t
    }
    for (const t of state.tokens) {
      if (t.type === 'heading_open' && t.level === 0 && inAnswer && Number(t.tag.slice(1)) <= qLevel) {
        out.push(html('</div>\n'))
        inAnswer = false
      }
      out.push(t)
      if (t.type === 'heading_close' && t.level === 0) {
        const open = out[out.length - 3]
        if (!inAnswer && open?.attrGet('class')?.split(' ').includes('q')) {
          out.push(html('<div class="q-answer">\n'))
          inAnswer = true
          qLevel = Number(open.tag.slice(1))
        }
      }
    }
    if (inAnswer) out.push(html('</div>\n'))
    state.tokens = out
  })
}
