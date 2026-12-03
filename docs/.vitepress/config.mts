import { defineConfig } from 'vitepress'
import { withPwa } from '@vite-pwa/vitepress'
import { tabSidebar, tabSidebarReload } from './sidebar'
import { headingClasses } from './headings'

// ─────────────────────────────────────────────────────────────
// 사이트 기본 정보: 여기만 바꿔도 사이트 이름/링크가 전부 바뀝니다.
// ─────────────────────────────────────────────────────────────
const SITE_TITLE = 'Rang Dev'
const SITE_DESCRIPTION = '주제별로 정리한 기술 면접 핸드북과, 개발하며 배운 것을 기록하는 블로그'
const SITE_URL = 'https://yerangpark.github.io'
const GITHUB_URL = 'https://github.com/yerangpark/yerangpark.github.io'

// 왼쪽 메뉴를 제목으로 자동으로 만드는 탭 페이지 (docs/<이름>.md)
const TAB_PAGES = ['blog', 'javascript', 'react', 'html-css', 'cs', 'algorithm-data-structure', 'trash']

export default withPwa(defineConfig({
  lang: 'ko-KR',
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  cleanUrls: true,
  lastUpdated: true,
  sitemap: { hostname: SITE_URL },

  // 개발 서버에서 탭 페이지의 ##·### 제목을 고치면 왼쪽 메뉴도 바로 다시 만듭니다
  vite: { plugins: [tabSidebarReload(TAB_PAGES)] },

  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/logo.svg' }],
    ['link', { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' }],
    // 한글 글꼴: Pretendard (화면에 쓰인 글자만 나눠 받는 dynamic subset 이라 가볍습니다)
    ['link', { rel: 'preconnect', href: 'https://cdn.jsdelivr.net', crossorigin: '' }],
    [
      'link',
      {
        rel: 'stylesheet',
        href: 'https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css',
      },
    ],
    ['meta', { name: 'theme-color', content: '#3c8772' }],
    ['meta', { property: 'og:title', content: SITE_TITLE }],
    ['meta', { property: 'og:description', content: SITE_DESCRIPTION }],
  ],

  markdown: {
    // 페이지 위 목차 제목(## 목차)에 모양용 class 붙이기 (headings.ts)
    config: (md) => headingClasses(md),
    // 페이지 맨 위 [[toc]] 목차: ###(주제·노트)와 ####(질문·단락)를 보여 줍니다.
    toc: { level: [3, 4] },
    lineNumbers: true, // 코드 블록 줄 번호
    container: {
      tipLabel: '팁',
      warningLabel: '주의',
      dangerLabel: '위험',
      infoLabel: '정보',
      detailsLabel: '자세히 보기',
    },
  },

  themeConfig: {
    // 왼쪽 위에는 사이트 이름만 (로고 그림은 탭 아이콘·앱 아이콘에만 씁니다)

    // 상단 메뉴
    nav: [
      { text: '홈', link: '/' },
      { text: 'Blog', link: '/blog', activeMatch: '^/blog' },
      { text: 'JavaScript', link: '/javascript', activeMatch: '^/javascript' },
      { text: 'React', link: '/react', activeMatch: '^/react' },
      { text: 'HTML·CSS', link: '/html-css', activeMatch: '^/html-css' },
      { text: 'CS', link: '/cs', activeMatch: '^/cs' },
      { text: '알고리즘·자료구조', link: '/algorithm-data-structure', activeMatch: '^/algorithm-data-structure' },
      // 맨 오른쪽: 더 이상 쓰지 않는(deprecated) 내용 보관
      { text: '🗑️', link: '/trash', activeMatch: '^/trash' },
    ],

    // 왼쪽 사이드바: 탭마다 그 페이지의 ##(묶음)·###(항목) 제목으로 자동으로 만듭니다 (sidebar.ts)
    sidebar: {
      ...Object.fromEntries(TAB_PAGES.map((t) => [`/${t}`, tabSidebar(t)])),
      '/questions': [
        {
          text: '면접 질문 모음',
          collapsed: false,
          items: [{ text: '전체 질문 목록', link: '/questions' }],
        },
      ],
    },

    socialLinks: [{ icon: 'github', link: GITHUB_URL }],

    // 글 아래 "이 페이지 편집하기": 누르면 GitHub 에서 바로 고칠 수 있습니다.
    editLink: { pattern: `${GITHUB_URL}/edit/main/docs/:path`, text: '이 페이지 편집하기' },

    // 검색 (K 또는 ⌘K / Ctrl+K)
    search: {
      provider: 'local',
      options: {
        translations: {
          button: { buttonText: '검색', buttonAriaLabel: '검색' },
          modal: {
            noResultsText: '검색 결과가 없습니다',
            resetButtonTitle: '지우기',
            displayDetails: '자세히 보기',
            footer: { selectText: '선택', navigateText: '이동', closeText: '닫기' },
          },
        },
      },
    },

    // 한국어 UI 문구
    outline: { level: [2, 4], label: '목차' },
    docFooter: { prev: '이전', next: '다음' },
    lastUpdated: { text: '마지막 수정' },
    darkModeSwitchLabel: '테마',
    lightModeSwitchTitle: '라이트 모드로',
    darkModeSwitchTitle: '다크 모드로',
    sidebarMenuLabel: '메뉴',
    returnToTopLabel: '맨 위로',
    langMenuLabel: '언어',
    notFound: {
      title: '페이지를 찾을 수 없어요',
      quote: '주소를 다시 확인하거나 홈으로 돌아가세요.',
      linkText: '홈으로',
    },

    // 푸터는 theme/components/SiteFooter.vue 에서 직접 그립니다 (모든 페이지 맨 아래)
  },


  // ── PWA: 홈 화면에 추가·오프라인 읽기 ─────────────────────────
  // 페이지(HTML)는 인터넷이 되면 항상 새로 받아 오고, 안 될 때만 저장해 둔 걸 보여 줍니다.
  // 오래 나가 있다 돌아왔을 때 새 버전 확인은 theme/pwa.ts
  pwa: {
    registerType: 'autoUpdate',
    manifest: {
      name: SITE_TITLE,
      short_name: SITE_TITLE,
      description: SITE_DESCRIPTION,
      lang: 'ko',
      start_url: '/',
      display: 'standalone',
      theme_color: '#3c8772',
      background_color: '#ffffff',
      icons: [
        { src: '/pwa-192.png', sizes: '192x192', type: 'image/png' },
        { src: '/pwa-512.png', sizes: '512x512', type: 'image/png' },
        { src: '/pwa-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
      ],
    },
    workbox: {
      // 미리 저장: 화면을 그리는 코드·스타일·아이콘 (이미지·HTML 은 아래에서 열어 본 것만 저장)
      globPatterns: ['**/*.{js,css,svg,woff2}'],
      maximumFileSizeToCacheInBytes: 5 * 1024 * 1024,
      navigateFallback: null,
      runtimeCaching: [
        {
          urlPattern: ({ request }) => request.mode === 'navigate',
          handler: 'NetworkFirst',
          options: { cacheName: 'pages', networkTimeoutSeconds: 4 },
        },
        {
          urlPattern: ({ request, sameOrigin }) => sameOrigin && request.destination === 'image',
          handler: 'CacheFirst',
          options: { cacheName: 'images', expiration: { maxEntries: 200 } },
        },
        {
          urlPattern: ({ url }) => url.origin === 'https://cdn.jsdelivr.net',
          handler: 'StaleWhileRevalidate',
          options: { cacheName: 'cdn', cacheableResponse: { statuses: [0, 200] } },
        },
      ],
    },
  },
}))
