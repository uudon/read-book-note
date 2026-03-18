<template>
  <div class="page">
    <van-nav-bar
      title="发布笔记"
      left-text="返回"
      right-text="发布"
      fixed
      placeholder
      @click-left="router.back()"
      @click-right="handleSubmit"
    />

    <div class="page-shell publish-page">
      <section class="page-header">
        <div class="page-header__eyebrow">Share your reading</div>
        <h1 class="page-header__title">写下一次完整的阅读停留</h1>
        <p class="page-header__desc">发布后会直接展示在首页卡片流中，昵称和头像取自本地设置。</p>
      </section>

      <div class="card author-card">
        <span class="author-card__label">本次发布身份</span>
        <ProfileBadge
          :avatar="profileStore.profile.avatar"
          :nickname="profileStore.profile.nickname"
        />
      </div>

      <van-form @submit="handleSubmit">
        <div class="card form-card">
          <van-field
            v-model="form.bookTitle"
            label="书名"
            :maxlength="LIMITS.bookTitle"
            placeholder="例如：小王子"
            show-word-limit
          />
          <van-field
            v-model="form.author"
            label="作者"
            :maxlength="LIMITS.author"
            placeholder="例如：圣埃克苏佩里"
            show-word-limit
          />
          <van-field v-model="form.cover" label="封面" placeholder="填写封面图片 URL" />
          <van-field
            v-model="form.summary"
            label="一句话感想"
            type="textarea"
            rows="2"
            :maxlength="LIMITS.summary"
            placeholder="一句足够真诚、适合放在卡片上的短句"
            show-word-limit
          />
          <van-field
            v-model="form.quote"
            label="摘录"
            type="textarea"
            rows="4"
            :maxlength="LIMITS.quote"
            placeholder="想保留的一段文字"
            show-word-limit
          />
          <van-field
            v-model="form.content"
            label="心得"
            type="textarea"
            rows="8"
            :maxlength="LIMITS.content"
            placeholder="写下完整心得、感想、联想和触动"
            show-word-limit
          />
        </div>

        <div class="card tags-card">
          <div class="tags-card__header">
            <span>标签</span>
            <small>最多 {{ LIMITS.tagCount }} 个</small>
          </div>

          <div class="tags-card__hot">
            <van-tag
              v-for="tag in HOT_TAGS"
              :key="tag"
              round
              plain
              color="#9d5d2f"
              @click="appendTag(tag)"
            >
              + {{ tag }}
            </van-tag>
          </div>

          <van-field
            v-model="tagInput"
            label="自定义"
            :maxlength="LIMITS.tag"
            placeholder="输入后点击添加"
          />
          <van-button round plain type="primary" block @click="appendTag(tagInput)">
            添加标签
          </van-button>

          <div v-if="form.tags.length" class="tags-card__selected">
            <van-tag
              v-for="tag in form.tags"
              :key="tag"
              closeable
              round
              color="#9d5d2f"
              @close="removeTag(tag)"
            >
              {{ tag }}
            </van-tag>
          </div>
        </div>
      </van-form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { showToast } from 'vant'
import ProfileBadge from '@/components/ProfileBadge.vue'
import { useNoteStore } from '@/stores/note'
import { useProfileStore } from '@/stores/profile'
import { DEFAULT_COVER, HOT_TAGS, LIMITS } from '@/utils/constants'
import { normalizeTags } from '@/utils/format'

const router = useRouter()
const profileStore = useProfileStore()
const noteStore = useNoteStore()

const form = reactive({
  cover: DEFAULT_COVER,
  bookTitle: '',
  author: '',
  summary: '',
  quote: '',
  content: '',
  tags: [] as string[]
})
const tagInput = ref('')

function appendTag(rawTag: string) {
  const next = normalizeTags([...form.tags, rawTag]).slice(0, LIMITS.tagCount)
  form.tags = next
  tagInput.value = ''
}

function removeTag(tag: string) {
  form.tags = form.tags.filter((item) => item !== tag)
}

async function handleSubmit() {
  if (!form.bookTitle.trim()) {
    showToast('请填写书名')
    return
  }
  if (!form.author.trim()) {
    showToast('请填写作者')
    return
  }
  if (!form.summary.trim()) {
    showToast('请填写一句话感想')
    return
  }
  if (!form.content.trim()) {
    showToast('请填写心得')
    return
  }

  await noteStore.createNote(form, profileStore.profile.avatar, profileStore.profile.nickname)
  showToast('发布成功，已展示在首页')
  router.replace('/')
}
</script>

<style lang="scss" scoped>
.publish-page {
  padding-bottom: calc(24px + env(safe-area-inset-bottom));
}

.author-card {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: $spacing-lg;

  &__label {
    color: $text-secondary;
  }
}

.form-card {
  margin-bottom: $spacing-lg;
}

.tags-card {
  &__header {
    display: flex;
    justify-content: space-between;
    margin-bottom: $spacing-md;
    color: $text-secondary;
  }

  &__hot,
  &__selected {
    display: flex;
    gap: $spacing-sm;
    flex-wrap: wrap;
    margin-bottom: $spacing-md;
  }
}

:deep(.van-cell) {
  background: transparent;
  padding-left: 0;
  padding-right: 0;
}
</style>
