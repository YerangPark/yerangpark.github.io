<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { withBase } from 'vitepress'
import { data as posts } from '../posts.data'

// limit: 홈 화면처럼 일부만 보여 줄 때 사용. showTags: 태그 필터 표시 여부
const props = withDefaults(defineProps<{ limit?: number; showTags?: boolean }>(), {
  limit: 0,
  showTags: true,
})

const selected = ref<string | null>(null)

const allTags = computed(() => {
  const count = new Map<string, number>()
  posts.forEach((p) => p.tags.forEach((t) => count.set(t, (count.get(t) ?? 0) + 1)))
  return [...count.entries()].sort((a, b) => b[1] - a[1])
})

const list = computed(() => {
  const filtered = selected.value ? posts.filter((p) => p.tags.includes(selected.value!)) : posts
  return props.limit ? filtered.slice(0, props.limit) : filtered
})

function pick(tag: string | null) {
  selected.value = selected.value === tag ? null : tag
  const url = new URL(location.href)
  if (selected.value) url.searchParams.set('tag', selected.value)
  else url.searchParams.delete('tag')
  history.replaceState(null, '', url)
}

// /posts/?tag=network 처럼 주소로 태그를 바로 열 수 있게
onMounted(() => {
  const t = new URLSearchParams(location.search).get('tag')
  if (t) selected.value = t
})
</script>

<template>
  <div class="post-list">
    <div v-if="showTags && allTags.length" class="tags">
      <button :class="{ on: !selected }" @click="pick(null)">전체 {{ posts.length }}</button>
      <button v-for="[t, c] in allTags" :key="t" :class="{ on: selected === t }" @click="pick(t)">
        #{{ t }} <small>{{ c }}</small>
      </button>
    </div>

    <p v-if="!list.length" class="empty">아직 글이 없어요.</p>

    <a v-for="p in list" :key="p.url" class="item" :href="withBase(p.url)">
      <time>{{ p.date }}</time>
      <strong>{{ p.title }}</strong>
      <span v-if="p.description" class="desc">{{ p.description }}</span>
      <span v-if="p.tags.length" class="item-tags">
        <span v-for="t in p.tags" :key="t">#{{ t }}</span>
      </span>
    </a>
  </div>
</template>

<style scoped>
.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin: 16px 0 24px;
}
.tags button {
  padding: 4px 12px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 999px;
  font-size: 13px;
  color: var(--vp-c-text-2);
  transition: all 0.15s;
}
.tags button:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}
.tags button.on {
  background: var(--vp-c-brand-1);
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-white);
}
.tags small {
  opacity: 0.7;
}
.item {
  display: grid;
  gap: 4px;
  padding: 18px 4px;
  border-bottom: 1px solid var(--vp-c-divider);
  text-decoration: none !important;
  color: inherit !important;
}
.item:hover strong {
  color: var(--vp-c-brand-1);
}
.item time {
  font-size: 13px;
  color: var(--vp-c-text-3);
  font-variant-numeric: tabular-nums;
}
.item strong {
  font-size: 17px;
  transition: color 0.15s;
}
.desc {
  font-size: 14px;
  color: var(--vp-c-text-2);
}
.item-tags {
  display: flex;
  gap: 8px;
  font-size: 12px;
  color: var(--vp-c-brand-1);
}
.empty {
  color: var(--vp-c-text-3);
}
</style>
