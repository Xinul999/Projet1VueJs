import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router/router.ts'
import './assets/root.css'
import './assets/style.css'

createApp(App)
    .use(createPinia())
    .use(router)
    .mount('#app')
