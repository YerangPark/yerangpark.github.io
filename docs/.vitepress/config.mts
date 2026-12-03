import { defineConfig } from 'vitepress'
import { tabSidebar } from './sidebar'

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

  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/logo.svg' }],
    ['meta', { name: 'theme-color', content: '#3c8772' }],
    ['meta', { property: 'og:title', content: SITE_TITLE }],
    ['meta', { property: 'og:description', content: SITE_DESCRIPTION }],
  ],

  markdown: {
    lineNumbers: true, // 코드 블록 줄 번호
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
      { text: '홈', link: '/' },
      { text: 'Blog', link: '/blog', activeMatch: '^/blog' },
      { text: 'JavaScript', link: '/javascript', activeMatch: '^/javascript' },
      { text: 'React', link: '/react', activeMatch: '^/react' },
      { text: 'HTML/CSS', link: '/html-css', activeMatch: '^/html-css' },
      { text: 'CS', link: '/cs', activeMatch: '^/cs' },
      { text: '알고리즘', link: '/algorithm', activeMatch: '^/algorithm' },
      { text: '자료구조', link: '/data-structure', activeMatch: '^/data-structure' },
    ],

    // 왼쪽 사이드바: 탭마다 그 페이지의 ##(묶음)·###(항목) 제목으로 자동으로 만듭니다 (sidebar.ts)
    sidebar: {
      '/blog': tabSidebar('blog'),
      '/javascript': tabSidebar('javascript'),
      '/react': tabSidebar('react'),
      '/html-css': tabSidebar('html-css'),
      '/cs': tabSidebar('cs'),
      '/algorithm': tabSidebar('algorithm'),
      '/data-structure': tabSidebar('data-structure'),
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
    outline: { level: [2, 4], label: '이 페이지 목차' },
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
      copyright: `© ${new Date().getFullYear()} ${SITE_TITLE}`,
    },
  },
})
