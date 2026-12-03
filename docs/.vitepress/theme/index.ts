import { h } from 'vue'
import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import Freq from './components/Freq.vue'
import PostList from './components/PostList.vue'
import PostMeta from './components/PostMeta.vue'
import './custom.css'

export default {
  extends: DefaultTheme,
  Layout() {
    // 블로그 글 본문 위에 날짜·태그를 끼워 넣습니다.
    return h(DefaultTheme.Layout, null, {
      'doc-before': () => h(PostMeta),
    })
  },
  enhanceApp({ app }) {
    // 마크다운 어디서든 쓸 수 있는 컴포넌트
    app.component('Freq', Freq) // <Freq :level="3" /> 질문 빈도
    app.component('PostList', PostList) // <PostList /> 블로그 글 목록
  },
} satisfies Theme
