import { defineComponent, h, onMounted } from 'vue'
// 기본 영문 글꼴(Inter)은 빼고 Pretendard 를 씁니다 (config.mts head, custom.css)
import DefaultTheme from 'vitepress/theme-without-fonts'
import { useData, type Theme } from 'vitepress'
import HomeSection from './components/HomeSection.vue'
import SiteFooter from './components/SiteFooter.vue'
import { setupPwa } from './pwa'
import './custom.css'

interface SectionText {
  title: string
  details?: string
  link?: string
  linkText?: string
}

// 홈(docs/index.md) front matter 의 sections 값으로 카드 위 제목을 그립니다.
const HomeHandbookHead = defineComponent(() => {
  const { frontmatter } = useData()
  return () => {
    const s: SectionText | undefined = frontmatter.value.sections?.handbook
    return s ? h(HomeSection, s) : null
  }
})

// 홈에서만 layout-bottom 에 푸터를 그립니다 (글 페이지는 doc-after 에서)
const HomeFooter = defineComponent(() => {
  const { frontmatter } = useData()
  return () => (frontmatter.value.layout === 'home' ? h(SiteFooter) : null)
})

export default {
  extends: DefaultTheme,
  // PWA: 오래 나가 있다 돌아오면 새 버전 확인 + 보던 위치 기억 (pwa.ts)
  setup() {
    onMounted(setupPwa)
  },
  Layout() {
    return h(DefaultTheme.Layout, null, {
      // 홈 화면: 카드 위 구역 제목
      'home-features-before': () => h(HomeHandbookHead),
      // 푸터: 홈은 화면 맨 아래, 글 페이지는 본문(이전/다음 글) 아래
      'layout-bottom': () => h(HomeFooter),
      'doc-after': () => h(SiteFooter),
    })
  },
} satisfies Theme
