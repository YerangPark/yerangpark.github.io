import { defineComponent, h } from 'vue'
import DefaultTheme from 'vitepress/theme'
import { useData, type Theme } from 'vitepress'
import Freq from './components/Freq.vue'
import HomeSection from './components/HomeSection.vue'
import PostList from './components/PostList.vue'
import PostMeta from './components/PostMeta.vue'
import RecentPosts from './components/RecentPosts.vue'
import './custom.css'

interface SectionText {
  title: string
  details?: string
  link?: string
  linkText?: string
}

// 홈(docs/index.md) front matter 의 sections 값으로 카드 위 제목과 "최근 글" 구역을 그립니다.
const HomeHandbookHead = defineComponent(() => {
  const { frontmatter } = useData()
  return () => {
    const s: SectionText | undefined = frontmatter.value.sections?.handbook
    return s ? h(HomeSection, s) : null
  }
})

const HomeRecent = defineComponent(() => {
  const { frontmatter } = useData()
  return () => {
    const s: (SectionText & { limit?: number }) | undefined = frontmatter.value.sections?.recent
    if (!s) return null
    const { limit, ...text } = s
    return h(HomeSection, { ...text, class: 'spaced' }, () => h(RecentPosts, { limit }))
  }
})

export default {
  extends: DefaultTheme,
  Layout() {
    return h(DefaultTheme.Layout, null, {
      // 블로그 글 본문 위에 날짜·태그를 끼워 넣습니다.
      'doc-before': () => h(PostMeta),
      // 홈 화면: 카드 위 구역 제목, 카드 아래 최근 글
      'home-features-before': () => h(HomeHandbookHead),
      'home-features-after': () => h(HomeRecent),
    })
  },
  enhanceApp({ app }) {
    // 마크다운 어디서든 쓸 수 있는 컴포넌트
    app.component('Freq', Freq) // <Freq :level="3" /> 질문 빈도
    app.component('PostList', PostList) // <PostList /> 블로그 글 목록
  },
} satisfies Theme
