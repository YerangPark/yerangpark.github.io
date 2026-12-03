import { defineComponent, h } from 'vue'
import DefaultTheme from 'vitepress/theme'
import { useData, type Theme } from 'vitepress'
import HomeSection from './components/HomeSection.vue'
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
      // 홈 화면: 카드 위 구역 제목, 카드 아래 최근 추가된 글
      'home-features-before': () => h(HomeHandbookHead),
      'home-features-after': () => h(HomeRecent),
    })
  },
} satisfies Theme
