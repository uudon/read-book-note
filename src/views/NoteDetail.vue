<template>
  <div class="page page--no-tab">
    <van-nav-bar title="笔记详情" left-arrow fixed placeholder @click-left="router.back()" />

    <div v-if="note" class="page-shell detail-page">
      <section class="hero card">
        <van-image :src="note.cover" fit="cover" radius="24" class="hero__cover" />
        <div class="hero__body">
          <div class="hero__meta">{{ formatTime(note.createdAt, 'YYYY.MM.DD HH:mm') }}</div>
          <h1>{{ note.bookTitle }}</h1>
          <p class="hero__author">{{ note.author }}</p>
          <ProfileBadge :avatar="note.user.avatar" :nickname="note.user.nickname" />
        </div>
      </section>

      <section class="card quote-card">
        <p class="quote-card__label">摘录</p>
        <p class="quote-card__text">“{{ note.quote }}”</p>
      </section>

      <section class="card article-card">
        <p class="article-card__label">心得全文</p>
        <p class="article-card__summary">{{ note.summary }}</p>
        <p class="article-card__content">{{ note.content }}</p>
        <div v-if="note.tags.length" class="article-card__tags">
          <van-tag v-for="tag in note.tags" :key="tag" round plain color="#9d5d2f">
            {{ tag }}
          </van-tag>
        </div>
      </section>

      <CommentList :comments="note.comments" />
      <CommentComposer
        v-model="commentText"
        :avatar="profileStore.profile.avatar"
        :nickname="profileStore.profile.nickname"
        @submit="handleSubmitComment"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { showToast } from 'vant'
import CommentComposer from '@/components/CommentComposer.vue'
import CommentList from '@/components/CommentList.vue'
import ProfileBadge from '@/components/ProfileBadge.vue'
import { useNoteStore } from '@/stores/note'
import { useProfileStore } from '@/stores/profile'
import { formatTime } from '@/utils/format'

const router = useRouter()
const route = useRoute()
const noteStore = useNoteStore()
const profileStore = useProfileStore()
const note = computed(() => noteStore.currentNote)
const commentText = ref('')

async function handleSubmitComment(value: string) {
  if (!note.value) return
  const content = value.trim()
  if (!content) {
    showToast('先写一句评论吧')
    return
  }

  await noteStore.createComment(
    { noteId: note.value.id, content },
    profileStore.profile.avatar,
    profileStore.profile.nickname
  )
  commentText.value = ''
  showToast('评论已发布')
}

onMounted(async () => {
  const id = String(route.params.id)
  if (id) {
    await noteStore.fetchNoteDetail(id)
  }
})
</script>

<style lang="scss" scoped>
.detail-page {
  display: flex;
  flex-direction: column;
  gap: $spacing-lg;
  padding-bottom: calc(20px + env(safe-area-inset-bottom));
}

.hero {
  display: grid;
  grid-template-columns: 116px 1fr;
  gap: $spacing-lg;

  &__cover {
    width: 116px;
    height: 160px;
    overflow: hidden;
    box-shadow: $shadow-md;
  }

  &__body {
    min-width: 0;
  }

  &__meta {
    color: $text-tertiary;
    font-size: $font-size-small;
    margin-bottom: $spacing-sm;
  }

  h1 {
    font-family: 'Georgia', 'Times New Roman', 'Songti SC', serif;
    font-size: 28px;
    line-height: 1.2;
    margin-bottom: $spacing-xs;
  }

  &__author {
    color: $text-secondary;
    margin-bottom: $spacing-md;
  }
}

.quote-card {
  background: linear-gradient(180deg, rgba(255, 248, 240, 0.95), rgba(248, 234, 213, 0.95));

  &__label {
    color: $primary-color;
    font-size: $font-size-small;
    margin-bottom: $spacing-sm;
  }

  &__text {
    font-size: 18px;
    line-height: 1.9;
  }
}

.article-card {
  &__label {
    color: $primary-color;
    font-size: $font-size-small;
    margin-bottom: $spacing-sm;
  }

  &__summary {
    margin-bottom: $spacing-md;
    font-size: 18px;
    line-height: 1.8;
    color: $primary-dark;
  }

  &__content {
    white-space: pre-wrap;
    line-height: 1.9;
    color: $text-primary;
  }

  &__tags {
    display: flex;
    gap: $spacing-sm;
    flex-wrap: wrap;
    margin-top: $spacing-lg;
  }
}
</style>
