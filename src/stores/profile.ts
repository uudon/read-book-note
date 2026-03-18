import { ref } from 'vue'
import { defineStore } from 'pinia'
import { DEFAULT_PROFILE, STORAGE_KEYS } from '@/utils/constants'
import { readStorage, writeStorage } from '@/utils/storage'
import type { LocalProfile } from '@/types'

export const useProfileStore = defineStore('profile', () => {
  const profile = ref<LocalProfile>(readStorage(STORAGE_KEYS.profile, DEFAULT_PROFILE))

  function saveProfile(next: LocalProfile) {
    profile.value = {
      nickname: next.nickname.trim(),
      avatar: next.avatar.trim()
    }
    writeStorage(STORAGE_KEYS.profile, profile.value)
  }

  return {
    profile,
    saveProfile
  }
})
