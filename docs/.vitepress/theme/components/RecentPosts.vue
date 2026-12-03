<script setup lang="ts">
import { computed } from 'vue'
import { withBase } from 'vitepress'
import { data as posts } from '../posts.data'

// 홈 화면의 "최근 글" 목록. 한 줄에 날짜 · 제목 · 태그를 보여 줍니다.
const props = withDefaults(defineProps<{ limit?: number }>(), { limit: 5 })

const list = computed(() => posts.slice(0, props.limit))
</script>

<template>
  <p v-if="!list.length" class="empty">아직 글이 없어요.</p>
  <ul v-else class="recent">
    <li v-for="p in list" :key="p.url">
      <a :href="withBase(p.url)">
        <time :datetime="p.date">{{ p.date }}</time>
        <span class="title">{{ p.title }}</span>
        <span v-if="p.tags.length" class="tags">
          <span v-for="t in p.tags" :key="t">#{{ t }}</span>
        </span>
      </a>
    </li>
  </ul>
</template>

<style scoped>
.recent {
  margin: 0;
  padding: 8px;
  list-style: none;
  border-radius: 12px;
  background: var(--vp-c-bg-soft);
}
.recent a {
  display: grid;
  grid-template-columns: auto 1fr;
  grid-template-areas:
    'date tags'
    'title title';
  align-items: center;
  gap: 4px 12px;
  padding: 14px 16px;
  border-radius: 8px;
  color: var(--vp-c-text-1);
  transition: background-color 0.15s;
}
@media (min-width: 768px) {
  .recent a {
    grid-template-columns: 96px 1fr auto;
    grid-template-areas: 'date title tags';
    gap: 16px;
  }
}
.recent a:hover {
  background: var(--vp-c-default-soft);
}
.recent a:hover .title {
  color: var(--vp-c-brand-1);
}
.recent li + li {
  border-top: 1px solid var(--vp-c-divider);
}
/* 마우스를 올린 줄 위아래의 구분선은 숨겨 배경이 깔끔하게 보이게 */
.recent li:hover,
.recent li:hover + li {
  border-top-color: transparent;
}
time {
  grid-area: date;
  font-size: 13px;
  color: var(--vp-c-text-3);
  font-variant-numeric: tabular-nums;
}
.title {
  grid-area: title;
  min-width: 0;
  font-size: 16px;
  font-weight: 500;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  transition: color 0.15s;
}
.tags {
  grid-area: tags;
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  font-size: 12px;
  color: var(--vp-c-text-2);
}
@media (max-width: 767px) {
  .tags {
    justify-content: flex-start;
  }
  .title {
    white-space: normal;
  }
}
.empty {
  color: var(--vp-c-text-3);
}
</style>
