<script setup lang="ts">
/**
 * Page numbers with Previous and Next. Shows every page when there are seven or fewer;
 * otherwise the first, the last and the pages around the current one, with gaps between.
 *
 *   <UiPagination v-model:page="page" :pages="totalPages" label="Product pages" />
 */
const props = withDefaults(defineProps<{ page: number; pages: number; label?: string }>(), {
  label: 'Pages'
})
const emit = defineEmits<{ 'update:page': [page: number] }>()

const items = computed<(number | 'gap')[]>(() => {
  const { page, pages } = props
  if (pages <= 7) return Array.from({ length: pages }, (_, i) => i + 1)
  const around = [page - 1, page, page + 1].filter((n) => n > 1 && n < pages)
  if (page <= 3) around.push(2, 3, 4)
  if (page >= pages - 2) around.push(pages - 3, pages - 2, pages - 1)
  const middle = [...new Set(around)].filter((n) => n > 1 && n < pages).sort((a, b) => a - b)
  const out: (number | 'gap')[] = [1]
  if (middle[0]! > 2) out.push('gap')
  out.push(...middle)
  if (middle[middle.length - 1]! < pages - 1) out.push('gap')
  out.push(pages)
  return out
})

function go(n: number) {
  if (n < 1 || n > props.pages || n === props.page) return
  emit('update:page', n)
}
</script>

<template>
  <nav v-if="pages > 1" class="pager" :aria-label="label">
    <button type="button" class="pager__step" :disabled="page <= 1" @click="go(page - 1)">
      <UiIcon name="back" :size="18" />
      <span>Previous</span>
    </button>

    <ol class="pager__list">
      <li v-for="(item, i) in items" :key="`${item}-${i}`">
        <span v-if="item === 'gap'" class="pager__gap" aria-hidden="true">…</span>
        <button
          v-else
          type="button"
          class="pager__num"
          :aria-current="item === page ? 'page' : undefined"
          :aria-label="`Page ${item} of ${pages}`"
          @click="go(item)"
        >
          {{ item }}
        </button>
      </li>
    </ol>

    <!-- Small phones show "Page 2 of 6" between the arrows instead of every number -->
    <p class="pager__status" aria-hidden="true">Page {{ page }} of {{ pages }}</p>

    <button type="button" class="pager__step pager__step--next" :disabled="page >= pages" @click="go(page + 1)">
      <span>Next</span>
      <UiIcon name="back" :size="18" />
    </button>
  </nav>
</template>

<style scoped>
.pager {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 0.75rem 1rem;
}

.pager__list {
  display: flex;
  align-items: center;
  gap: 0.35rem;
  list-style: none;
  margin: 0;
  padding: 0;
}

.pager__num,
.pager__step {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.4rem;
  min-width: 44px;
  min-height: 44px;
  padding: 0.4rem 0.75rem;
  border: 1px solid #d3dce4;
  border-radius: var(--radius-md);
  background: #fff;
  color: var(--ink);
  font-family: var(--font-body);
  font-size: 0.9375rem;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  cursor: pointer;
  transition:
    border-color 0.2s ease,
    background-color 0.2s ease,
    color 0.2s ease;
}
.pager__num:hover,
.pager__step:hover:not(:disabled) {
  border-color: var(--ink);
}
.pager__num[aria-current='page'] {
  background: var(--night);
  border-color: var(--night);
  color: #fff;
  cursor: default;
}
.pager__step:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}
.pager__step--next svg {
  transform: rotate(180deg);
}

.pager__gap {
  display: inline-block;
  min-width: 1.5rem;
  text-align: center;
  color: var(--steel);
}

/* Phones: arrows only, so the numbers fit on one line */
@media (max-width: 560px) {
  .pager {
    flex-wrap: nowrap;
    gap: 0.4rem;
  }
  .pager__step span {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip: rect(0 0 0 0);
    white-space: nowrap;
  }
  .pager__step {
    padding-inline: 0.5rem;
  }
  .pager__list {
    gap: 0.25rem;
  }
  .pager__num {
    min-width: 40px;
    padding-inline: 0.5rem;
  }
}

.pager__status {
  display: none;
  margin: 0;
  font-size: 0.9375rem;
  font-weight: 600;
  color: var(--ink);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
/* Small phones: the full row of numbers is wider than the screen, so show the
   current page between Previous and Next. Screen readers still get the numbered list. */
@media (max-width: 440px) {
  .pager {
    justify-content: space-between;
    gap: 0.75rem;
  }
  .pager__list {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip: rect(0 0 0 0);
    white-space: nowrap;
  }
  .pager__status {
    display: block;
  }
  .pager__step {
    min-width: 48px;
  }
}
</style>
