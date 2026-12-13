import { createApp } from 'vue'
import App from './App.vue'
import './style.css'
import './scripts/Theme.js'
import router from './router'

createApp(App).use(router).mount('#app')