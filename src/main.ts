import { createApp } from 'vue'
import { createPinia } from 'pinia'
import Vant from 'vant'
import 'vant/lib/index.css'
import App from './App.vue'
import router from './router'
import '@/assets/styles/global.scss'

if (import.meta.env.DEV) {
  import('vconsole').then(({ default: VConsole }) => {
    new VConsole()
  })
}

const app = createApp(App)

app.use(createPinia())
app.use(router)
app.use(Vant)
app.mount('#app')
