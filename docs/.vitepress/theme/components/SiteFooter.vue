<script setup lang="ts">
// 사이트 맨 아래 푸터. makingsoftware.com 처럼 가운데 정렬 + 고정폭 픽셀 글꼴(Departure Mono).
// Departure Mono 는 영문 전용이라 문구는 영어 대문자로 씁니다. (글꼴 불러오기: custom.css)
import { useData } from 'vitepress'

const { site } = useData()
// 개인 연락용: 저장소가 아니라 GitHub 프로필로 연결합니다
const GITHUB_PROFILE = 'https://github.com/yerangpark'
const year = new Date().getFullYear()
</script>

<template>
  <footer class="site-footer">
    <p class="mark" aria-hidden="true">***</p>
    <p class="name">| {{ site.title }} |</p>
    <p>
      Notes on frontend, CS and algorithms.<br />
      Written to understand, kept to remember.
    </p>
    <p class="links">
      <a :href="GITHUB_PROFILE" target="_blank" rel="noopener">GitHub ↗</a>
      <span aria-hidden="true">·</span>
      <a href="/questions">Questions</a>
      <span aria-hidden="true">·</span>
      <a href="/blog">Blog</a>
    </p>
    <p class="year">| © {{ year }} |</p>
  </footer>
</template>
