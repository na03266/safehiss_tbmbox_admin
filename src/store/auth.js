import { defineStore } from 'pinia';
import router from '@/router';
import { sendGet, sendBasicPost, API_LIST } from '@/api/http';

export const useAuthStore = defineStore('auth', {
	state: () => ({
		user: null,
		accessToken: localStorage.getItem('accessToken') || null,
		refreshToken: localStorage.getItem('refreshToken') || null,
		loading: false,
		error: null,
	}),
	getters: {
		isAuthenticated: s => !!s.accessToken && !!s.user,
		isMaster: s => s.user?.role === 0,
		isSuperAdmin: s => s.user?.role === 1,
		isAdmin: s => s.user?.role === 2,
		isUser: s => s.user?.role === 3,
	},
	actions: {
		async login(phone, password) {
			this.loading = true;
			this.error = null;
			try {
				const basicToken = 'Basic ' + btoa(phone + ':' + password);
				const headers = {
					'Content-Type': 'application/json',
					Authorization: basicToken,
				};
				const resp = await sendBasicPost(API_LIST.LOGIN, {}, { headers });
				const access = resp.accessToken;
				const refresh = resp.refreshToken;

				if (!access) throw new Error('로그인에 실패하였습니다.');

				this.setTokens(access, refresh);
				const me = await this.fetchMe();

				if (me.role < 3) {
					router.push('/');
				} else {
					alert('관리자 계정으로 로그인해주세요.');
				}
			} catch (err) {
				alert('로그인에 실패하였습니다.');
			} finally {
				this.loading = false;
			}
		},

		setTokens(access, refresh) {
			this.accessToken = access;
			this.refreshToken = refresh;
			localStorage.setItem('accessToken', access);
			if (refresh) localStorage.setItem('refreshToken', refresh);
		},

		async fetchMe() {
			if (!this.accessToken) return null;
			const headers = {
				'Content-Type': 'application/json',
				Authorization: `Bearer ${this.acessToken}`,
			};
			const me = await sendGet(API_LIST.PRIVATE, { headers });
			this.user = me;
			return me;
		},

		async init() {
			if (this.accessToken) {
				try {
					await this.fetchMe();
				} catch {
					this.logout();
				}
			}
		},

		logout() {
			this.user = null;
			this.accessToken = null;
			this.refreshToken = null;
			localStorage.removeItem('accessToken');
			localStorage.removeItem('refreshToken');
			router.push('/auth/login');
		},
	},
});
