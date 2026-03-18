<template>
  <div class="note-card card" @click="$emit('click')">
    <div class="note-card__body">
      <van-image :src="note.cover" fit="cover" radius="18" class="note-card__cover" />
      <div class="note-card__content">
        <div class="note-card__meta">
          <span class="note-card__time">{{ fromNow(note.createdAt) }}</span>
          <span class="note-card__dot" />
          <span>{{ note.commentCount }} 条评论</span>
        </div>
        <h3 class="note-card__title">{{ note.bookTitle }}</h3>
        <p class="note-card__author">{{ note.author }}</p>
        <p class="note-card__summary">“{{ note.summary }}”</p>
        <p class="note-card__excerpt">{{ note.contentPreview }}</p>
      </div>
    </div>

    <div class="note-card__quote">{{ note.excerptPreview }}</div>

    <div v-if="note.tags.length" class="note-card__tags">
      <van-tag v-for="tag in note.tags" :key="tag" plain round color="#9d5d2f">
        {{ tag }}
      </van-tag>
    </div>

    <div class="note-card__footer">
      <ProfileBadge :avatar="note.user.avatar" :nickname="note.user.nickname" />
      <van-icon name="arrow" color="#b49e8d" />
    </div>
  </div>
</template>

<script setup lang="ts">
import ProfileBadge from '@/components/ProfileBadge.vue'
import { fromNow } from '@/utils/format'
import type { NoteCardItem } from '@/types'

defineProps<{ note: NoteCardItem }>()
defineEmits<{ click: [] }>()
</script>

<style lang="scss" scoped>
.note-card {
  border: 1px solid rgba(157, 93, 47, 0.08);

  &__body {
    display: grid;
    grid-template-columns: 88px 1fr;
    gap: $spacing-md;
  }

  &__cover {
    width: 88px;
    height: 124px;
    overflow: hidden;
    box-shadow: $shadow-sm;
  }

  &__content {
    min-width: 0;
  }

  &__meta {
    display: flex;
    align-items: center;
    font-size: $font-size-small;
    color: $text-tertiary;
    margin-bottom: $spacing-sm;
    gap: $spacing-xs;
  }

  &__dot {
    width: 3px;
    height: 3px;
    border-radius: 50%;
    background: $text-disabled;
  }

  &__title {
    font-family: 'Georgia', 'Times New Roman', 'Songti SC', serif;
    font-size: 22px;
    line-height: 1.25;
    margin-bottom: $spacing-xs;
  }

  &__author {
    font-size: $font-size-small;
    color: $text-secondary;
    margin-bottom: $spacing-sm;
  }

  &__summary {
    color: $primary-dark;
    font-size: $font-size-base;
    line-height: 1.7;
    margin-bottom: $spacing-sm;
  }

  &__excerpt {
    color: $text-secondary;
    font-size: $font-size-small;
    line-height: 1.8;
    @include ellipsis(3);
  }

  &__quote {
    margin: $spacing-lg 0 $spacing-md;
    padding: $spacing-md;
    border-radius: 16px;
    background: rgba(249, 240, 226, 0.8);
    color: $text-secondary;
    line-height: 1.7;
  }

  &__tags {
    display: flex;
    flex-wrap: wrap;
    gap: $spacing-sm;
    margin-bottom: $spacing-md;
  }

  &__footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
}
</style>
