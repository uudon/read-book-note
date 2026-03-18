<template>
  <div class="comment-composer">
    <div class="comment-composer__profile">
      <ProfileBadge :avatar="avatar" :nickname="nickname" />
    </div>
    <van-field
      v-model="innerValue"
      rows="3"
      autosize
      type="textarea"
      maxlength="200"
      placeholder="写下你的想法，也许会让另一个读者停下来多看一会儿。"
      show-word-limit
    />
    <van-button block round type="primary" @click="submit">发表评论</van-button>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import ProfileBadge from '@/components/ProfileBadge.vue'

const props = defineProps<{
  modelValue?: string
  avatar: string
  nickname: string
}>()

const emit = defineEmits<{
  'update:modelValue': [value: string]
  submit: [value: string]
}>()

const innerValue = ref(props.modelValue || '')

watch(
  () => props.modelValue,
  (value) => {
    innerValue.value = value || ''
  }
)

watch(innerValue, (value) => {
  emit('update:modelValue', value)
})

function submit() {
  emit('submit', innerValue.value)
}
</script>

<style scoped lang="scss">
.comment-composer {
  background: $card-bg;
  border-radius: $border-radius-lg;
  padding: $spacing-lg;

  &__profile {
    margin-bottom: $spacing-md;
  }

  :deep(.van-cell) {
    padding: 0 0 $spacing-md;
    background: transparent;
  }
}
</style>
