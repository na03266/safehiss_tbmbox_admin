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
const pinia = createPinia();
app.use(pinia);
app.use(router);

// ✅ 최상단 await 제거: 비동기 IIFE로 부트스트랩
;(async () => {
    // 주의: pinia를 app에 장착한 뒤 스토어를 생성(안전)
    const auth = useAuthStore(pinia); // 또는 useAuthStore()도 OK(이미 app.use(pinia) 했으므로)
    await auth.init();                // 여기서 기존 init 비동기 로직 수행
    await router.isReady();           // 선택: 라우터 준비 보장
    app.mount('#app');
})();

import 'bootstrap/dist/js/bootstrap.min.js';
