<template>
  <div class="profile-badge">
    <van-image :src="avatar" round width="32" height="32" />
    <span class="profile-badge__name">{{ nickname }}</span>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  avatar: string
  nickname: string
}>()
</script>

<style scoped lang="scss">
.profile-badge {
  display: inline-flex;
  align-items: center;
  gap: $spacing-sm;

  &__name {
    color: $text-secondary;
    font-size: $font-size-small;
  }
}
</style>
