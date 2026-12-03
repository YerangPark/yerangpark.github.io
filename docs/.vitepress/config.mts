import { defineConfig } from 'vitepress'

// ─────────────────────────────────────────────────────────────
// 사이트 기본 정보: 여기만 바꿔도 사이트 이름/링크가 전부 바뀝니다.
// ─────────────────────────────────────────────────────────────
const SITE_TITLE = 'Just do dev!'
const SITE_DESCRIPTION = '주제별로 정리한 기술 면접 핸드북과, 개발하며 배운 것을 기록하는 블로그'
const SITE_URL = 'https://yerangpark.github.io'
const GITHUB_URL = 'https://github.com/yerangpark/yerangpark.github.io'

export default defineConfig({
  lang: 'ko-KR',
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  cleanUrls: true,
  lastUpdated: true,
  sitemap: { hostname: SITE_URL },
  // 복사해서 쓰는 글 템플릿은 사이트에 올리지 않습니다.
  srcExclude: ['posts/*template*.md'],

  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/logo.svg' }],
    ['meta', { name: 'theme-color', content: '#3c8772' }],
    ['meta', { property: 'og:title', content: SITE_TITLE }],
    ['meta', { property: 'og:description', content: SITE_DESCRIPTION }],
  ],

  markdown: {
    lineNumbers: false,
    container: {
      tipLabel: '팁',
      warningLabel: '주의',
      dangerLabel: '위험',
      infoLabel: '정보',
      detailsLabel: '답변 보기',
    },
  },

  themeConfig: {
    logo: '/logo.svg',

    // 상단 메뉴
    nav: [
      { text: 'Home', link: '/' },
      { text: '블로그', link: '/posts/', activeMatch: '/posts/' },
      {
        text: '핸드북',
        activeMatch: '/(javascript|react|cs|html-css|algorithm)/',
        items: [
          { text: 'JavaScript', link: '/javascript/' },
          { text: 'React', link: '/react/' },
          { text: 'CS 기초', link: '/cs/' },
          { text: 'HTML/CSS', link: '/html-css/' },
          { text: '자료구조', link: '/algorithm/data-structure' },
          { text: '알고리즘', link: '/algorithm/' },
        ],
      },
      { text: '면접 질문 모음', link: '/questions/', activeMatch: '/questions/' },
      { text: '가이드', link: '/guide/getting-started', activeMatch: '/guide/' },
    ],

    // 왼쪽 사이드바: 경로별로 따로 보여 줍니다. 새 페이지를 만들면 여기에 한 줄 추가하세요.
    sidebar: {
      '/guide/': [
        {
          text: '가이드',
          items: [
            { text: '이 사이트 사용법', link: '/guide/getting-started' },
            { text: '기여하기', link: '/guide/contributing' },
          ],
        },
      ],
      '/javascript/': [
        {
          text: 'JavaScript',
          items: [
            { text: '개요', link: '/javascript/' },
            { text: '실행 컨텍스트와 스코프', link: '/javascript/execution-context' },
          ],
        },
      ],
      '/react/': [
        {
          text: 'React',
          items: [
            { text: '개요', link: '/react/' },
            { text: '렌더링', link: '/react/rendering' },
          ],
        },
      ],
      '/cs/': [
        {
          text: 'CS 기초',
          items: [
            { text: '개요', link: '/cs/' },
            { text: '네트워크', link: '/cs/network' },
          ],
        },
      ],
      '/html-css/': [
        {
          text: 'HTML/CSS',
          items: [{ text: '개요', link: '/html-css/' }],
        },
      ],
      '/algorithm/': [
        {
          text: '알고리즘',
          items: [
            { text: '자료구조', link: '/algorithm/data-structure' },
            { text: '알고리즘', link: '/algorithm/' },
          ],
        },
      ],
      '/questions/': [
        {
          text: '면접 질문 모음',
          items: [{ text: '전체 질문 목록', link: '/questions/' }],
        },
      ],
    },

    socialLinks: [{ icon: 'github', link: GITHUB_URL }],

    editLink: {
      pattern: `${GITHUB_URL}/edit/main/docs/:path`,
      text: 'GitHub에서 이 페이지 고치기',
    },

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
    outline: { level: [2, 3], label: '이 페이지 목차' },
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

    footer: {
      message: '질문과 답변은 누구나 기여할 수 있습니다.',
      copyright: `© ${new Date().getFullYear()} ${SITE_TITLE}`,
    },
  },
})
