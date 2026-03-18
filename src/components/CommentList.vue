<template>
  <div class="comment-list">
    <div class="comment-list__header">
      <h3>评论 {{ comments.length }}</h3>
      <span>真实、温和、可继续接话</span>
    </div>

    <div v-if="comments.length" class="comment-list__items">
      <article v-for="comment in comments" :key="comment.id" class="comment-item">
        <van-image :src="comment.user.avatar" round width="36" height="36" />
        <div class="comment-item__body">
          <div class="comment-item__meta">
            <strong>{{ comment.user.nickname }}</strong>
            <span>{{ fromNow(comment.createdAt) }}</span>
          </div>
          <p>{{ comment.content }}</p>
        </div>
      </article>
    </div>

    <div v-else class="comment-list__empty">
      还没有评论，留下你的第一句读后感吧。
    </div>
  </div>
</template>

<script setup lang="ts">
import type { NoteComment } from '@/types'
import { fromNow } from '@/utils/format'

defineProps<{
  comments: NoteComment[]
}>()
</script>

<style lang="scss" scoped>
.comment-list {
  background-color: $card-bg;
  border-radius: $border-radius-lg;
  padding: $spacing-lg;

  &__header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: $spacing-lg;

    h3 {
      font-size: $font-size-medium;
    }

    span {
      color: $text-tertiary;
      font-size: $font-size-small;
    }
  }

  &__items {
    display: flex;
    flex-direction: column;
    gap: $spacing-lg;
  }

  &__empty {
    padding: $spacing-xl 0;
    color: $text-tertiary;
    text-align: center;
  }
}

.comment-item {
  display: flex;
  gap: $spacing-md;

  &__body {
    flex: 1;
    min-width: 0;
  }

  &__meta {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: $spacing-xs;

    strong {
      font-size: $font-size-small;
    }

    span {
      color: $text-tertiary;
      font-size: $font-size-mini;
    }
  }

  p {
    color: $text-primary;
    line-height: 1.7;
  }
}
</style>
