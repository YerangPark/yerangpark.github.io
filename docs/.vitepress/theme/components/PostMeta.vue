<script setup lang="ts">
import { computed } from 'vue'
import { useData, withBase } from 'vitepress'
import { formatDate } from '../date'

// 블로그 글(posts/…) 제목 위에 날짜와 태그를 자동으로 붙입니다.
const { frontmatter, page } = useData()

const isPost = computed(
  () => page.value.relativePath.startsWith('posts/') && page.value.relativePath !== 'posts/index.md',
)
const date = computed(() => {
  const ymd = formatDate(frontmatter.value.date)
  const [y, m, d] = ymd.split('-')
  return d ? `${y}년 ${Number(m)}월 ${Number(d)}일` : ymd
})
const tags = computed<string[]>(() => frontmatter.value.tags ?? [])
</script>

<template>
  <div v-if="isPost" class="post-meta">
    <a :href="withBase('/posts/')" class="back">← 글 목록</a>
    <div class="row">
      <time v-if="date">{{ date }}</time>
      <a v-for="t in tags" :key="t" :href="withBase(`/posts/?tag=${encodeURIComponent(t)}`)">#{{ t }}</a>
    </div>
  </div>
</template>

<style scoped>
.post-meta {
  margin-bottom: 20px;
  font-size: 14px;
}
.back {
  color: var(--vp-c-text-2);
  text-decoration: none;
}
.back:hover {
  color: var(--vp-c-brand-1);
}
.row {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 10px;
  color: var(--vp-c-text-3);
}
.row a {
  color: var(--vp-c-brand-1);
  text-decoration: none;
}
</style>
