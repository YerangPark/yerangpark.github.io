<script setup lang="ts">
import { withBase } from 'vitepress'

// 홈 화면 구역 제목. 아래 카드(features)와 같은 폭·여백에 맞춰 줄을 세웁니다.
defineProps<{
  title: string
  details?: string
  link?: string
  linkText?: string
}>()
</script>

<template>
  <section class="home-section">
    <div class="container">
      <header class="head">
        <div>
          <h2>{{ title }}</h2>
          <p v-if="details">{{ details }}</p>
        </div>
        <a v-if="link && linkText" class="more" :href="withBase(link)">{{ linkText }}</a>
      </header>
      <slot />
    </div>
  </section>
</template>

<style scoped>
.home-section {
  padding: 0 24px;
  word-break: keep-all;
}
@media (min-width: 640px) {
  .home-section {
    padding: 0 48px;
  }
}
@media (min-width: 960px) {
  .home-section {
    padding: 0 64px;
  }
}
.home-section.spaced {
  margin-top: 64px;
}
@media (min-width: 768px) {
  .home-section.spaced {
    margin-top: 80px;
  }
}
.container {
  max-width: 1152px;
  margin: 0 auto;
}
.head {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 20px;
}
@media (min-width: 640px) {
  .head {
    flex-direction: row;
    align-items: flex-end;
    justify-content: space-between;
    gap: 16px;
  }
}
h2 {
  font-size: 22px;
  font-weight: 700;
  line-height: 1.4;
  letter-spacing: -0.01em;
}
.head p {
  margin-top: 4px;
  font-size: 15px;
  color: var(--vp-c-text-2);
}
.more {
  flex-shrink: 0;
  font-size: 14px;
  font-weight: 500;
  color: var(--vp-c-brand-1);
  transition: color 0.15s;
}
.more:hover {
  color: var(--vp-c-brand-2);
}
</style>
