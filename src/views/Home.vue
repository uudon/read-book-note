<template>
  <div class="page">
    <div class="page-shell">
      <section class="page-header">
        <div class="page-header__eyebrow">Reading Notes</div>
        <h1 class="page-header__title">看书笔记</h1>
        <p class="page-header__desc">
          公开分享读书心得、摘录和一句话感想，适合在手机端安静地读完一张张卡片。
        </p>
      </section>

      <div class="welcome-card card">
        <div>
          <p class="welcome-card__label">今天适合读一点什么</p>
          <h2>{{ profileStore.profile.nickname }}，继续留下你的阅读回声。</h2>
        </div>
        <van-button round type="primary" size="small" @click="router.push('/publish')">
          去发布
        </van-button>
      </div>

      <van-pull-refresh v-model="refreshing" @refresh="handleRefresh">
        <div class="feed-list">
          <NoteCard
            v-for="note in noteStore.noteList"
            :key="note.id"
            :note="note"
            @click="router.push(`/note/${note.id}`)"
          />
        </div>
      </van-pull-refresh>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import NoteCard from '@/components/NoteCard.vue'
import { useNoteStore } from '@/stores/note'
import { useProfileStore } from '@/stores/profile'

const router = useRouter()
const noteStore = useNoteStore()
const profileStore = useProfileStore()
const refreshing = ref(false)

async function handleRefresh() {
  await noteStore.fetchNoteList()
  refreshing.value = false
}

onMounted(async () => {
  await noteStore.fetchNoteList()
})
</script>

<style scoped lang="scss">
.welcome-card {
  display: flex;
  justify-content: space-between;
  gap: $spacing-lg;
  align-items: center;
  margin-bottom: $spacing-lg;

  h2 {
    font-family: 'Georgia', 'Times New Roman', 'Songti SC', serif;
    font-size: 22px;
    line-height: 1.35;
  }

  &__label {
    margin-bottom: $spacing-xs;
    color: $primary-color;
    font-size: $font-size-small;
  }
}

.feed-list {
  display: flex;
  flex-direction: column;
}
</style>
