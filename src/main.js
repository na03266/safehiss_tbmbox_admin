import { createApp } from 'vue';
import { createPinia } from 'pinia';
import App from './App.vue';
import router from '@/router';
import { useAuthStore } from './store/auth';

import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import 'element-plus/dist/index.css';
import '@/assets/main.css';

const app = createApp(App);
app.use(router);
app.use(createPinia());
const auth = useAuthStore();
await auth.init();

app.mount('#app');

import 'bootstrap/dist/js/bootstrap.min.js';
