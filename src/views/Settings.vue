<template>
  <div class="page">
    <van-nav-bar title="设置" fixed placeholder />

    <div class="page-shell settings-page">
      <section class="page-header">
        <div class="page-header__eyebrow">Local profile</div>
        <h1 class="page-header__title">设置你的公开署名</h1>
        <p class="page-header__desc">无需登录，头像和昵称只保存在本地缓存，并用于发布笔记和评论。</p>
      </section>

      <section class="card preview-card">
        <span class="preview-card__label">预览身份</span>
        <ProfileBadge :avatar="form.avatar" :nickname="form.nickname || '未命名读者'" />
      </section>

      <section class="card">
        <van-field
          v-model="form.nickname"
          label="昵称"
          :maxlength="LIMITS.nickname"
          placeholder="给自己起一个温和的名字"
          show-word-limit
        />
        <van-field v-model="form.avatar" label="头像" placeholder="填写头像图片 URL" />
        <van-button round block type="primary" @click="handleSave">保存本地设置</van-button>
      </section>

      <section class="card tips-card">
        <p>建议使用 1:1 方图头像，昵称尽量控制在 12 个字以内，能让卡片阅读更舒服。</p>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive } from 'vue'
import { showToast } from 'vant'
import ProfileBadge from '@/components/ProfileBadge.vue'
import { useProfileStore } from '@/stores/profile'
import { LIMITS } from '@/utils/constants'

const profileStore = useProfileStore()

const form = reactive({
  nickname: profileStore.profile.nickname,
  avatar: profileStore.profile.avatar
})

function handleSave() {
  if (!form.nickname.trim()) {
    showToast('请填写昵称')
    return
  }
  if (!form.avatar.trim()) {
    showToast('请填写头像链接')
    return
  }

  profileStore.saveProfile({
    nickname: form.nickname,
    avatar: form.avatar
  })
  showToast('已保存到本地缓存')
}
</script>

<style scoped lang="scss">
.settings-page {
  display: flex;
  flex-direction: column;
  gap: $spacing-lg;
}

.preview-card {
  display: flex;
  justify-content: space-between;
  align-items: center;

  &__label {
    color: $text-secondary;
  }
}

.tips-card {
  color: $text-secondary;
  line-height: 1.8;
}

:deep(.van-cell) {
  background: transparent;
  padding-left: 0;
  padding-right: 0;
}
</style>
