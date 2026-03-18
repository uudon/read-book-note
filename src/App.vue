<template>
  <div id="app" class="app-shell">
    <router-view v-slot="{ Component, route }">
      <keep-alive>
        <component :is="Component" v-if="route.meta.keepAlive" :key="route.name" />
      </keep-alive>
      <component :is="Component" v-if="!route.meta.keepAlive" :key="route.name" />
    </router-view>

    <van-tabbar
      v-if="showTabbar"
      v-model="active"
      route
      fixed
      placeholder
      safe-area-inset-bottom
      class="app-tabbar"
    >
      <van-tabbar-item to="/" name="home">
        <template #icon="props">
          <van-icon :name="props.active ? 'description' : 'description-o'" size="20" />
        </template>
        首页
      </van-tabbar-item>
      <van-tabbar-item to="/publish" name="publish">
        <template #icon>
          <van-icon name="plus" size="20" />
        </template>
        发布
      </van-tabbar-item>
      <van-tabbar-item to="/settings" name="settings">
        <template #icon="props">
          <van-icon :name="props.active ? 'setting' : 'setting-o'" size="20" />
        </template>
        设置
      </van-tabbar-item>
    </van-tabbar>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const active = ref('home')

const hideTabbarPages = ['NoteDetail']

const showTabbar = computed(() => !hideTabbarPages.includes(route.name as string))
</script>

<style lang="scss">
#app {
  min-height: 100vh;
  background:
    radial-gradient(circle at top, rgba(217, 171, 112, 0.18), transparent 34%),
    linear-gradient(180deg, #fffaf3 0%, #f7efe3 100%);
}

.app-shell {
  max-width: 540px;
  margin: 0 auto;
}

:root {
  --van-primary-color: #{$primary-color};
  --van-success-color: #{$success-color};
  --van-warning-color: #{$warning-color};
  --van-danger-color: #{$danger-color};
  --van-text-color: #{$text-primary};
  --van-text-color-2: #{$text-secondary};
  --van-text-color-3: #{$text-tertiary};
  --van-background-color: #{$bg-color};
  --van-background-2: #{$card-bg};
  --van-border-color: #{$border-color};
  --van-active-color: #{$primary-light};
  --van-nav-bar-background: rgba(255, 250, 243, 0.92);
  --van-nav-bar-title-text-color: #{$text-primary};
  --van-tabbar-background: rgba(255, 253, 249, 0.96);
  --van-tabbar-item-active-color: #{$primary-color};
  --van-cell-background: rgba(255, 255, 255, 0.82);
  --van-field-input-text-color: #{$text-primary};
}

.app-tabbar {
  width: auto;
  max-width: 540px;
  left: 0;
  right: 0;
  margin: 0 auto;
  border-top: 1px solid rgba(131, 92, 44, 0.08);
  backdrop-filter: blur(14px);
}
</style>
