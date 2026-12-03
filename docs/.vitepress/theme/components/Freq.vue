<script setup lang="ts">
import { computed } from 'vue'

// level: 1~4. 높을수록 면접에서 자주 나오는 질문입니다.
const props = withDefaults(defineProps<{ level?: number }>(), { level: 1 })

const n = computed(() => Math.min(4, Math.max(1, Math.round(props.level))))
const labels = ['', '가끔 나와요', '종종 나와요', '자주 나와요', '거의 항상 나와요']
</script>

<template>
  <span class="freq" :class="`freq-${n}`" :title="labels[n]" :aria-label="`빈도: ${labels[n]}`">
    {{ '🔥'.repeat(n) }}
  </span>
</template>

<style scoped>
.freq {
  display: inline-block;
  margin-left: 6px;
  padding: 0 6px;
  border-radius: 999px;
  font-size: 0.8em;
  line-height: 1.6;
  vertical-align: middle;
  background: var(--vp-c-brand-soft);
  cursor: help;
}
</style>
