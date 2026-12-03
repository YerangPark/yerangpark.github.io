import { defineComponent, h } from 'vue'
// 기본 영문 글꼴(Inter)은 빼고 픽셀 글꼴(모나12·움돋)을 씁니다 (custom.css)
import DefaultTheme from 'vitepress/theme-without-fonts'
import { useData, type Theme } from 'vitepress'
import HomeLanding from './components/HomeLanding.vue'
import SiteFooter from './components/SiteFooter.vue'
import './custom.css'

// 홈에서만 layout-bottom 에 푸터를 그립니다 (글 페이지는 doc-after 에서)
const HomeFooter = defineComponent(() => {
  const { frontmatter } = useData()
  return () => (frontmatter.value.layout === 'home' ? h(SiteFooter) : null)
})

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    // 홈(docs/index.md)에서 <HomeLanding /> 으로 씁니다
    app.component('HomeLanding', HomeLanding)
  },
  Layout() {
    return h(DefaultTheme.Layout, null, {
      // 푸터: 홈은 화면 맨 아래, 글 페이지는 본문(이전/다음 글) 아래
      'layout-bottom': () => h(HomeFooter),
      'doc-after': () => h(SiteFooter),
    })
  },
} satisfies Theme
