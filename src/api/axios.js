import axios from 'axios';
import router from '@/router';

const BASE_URL = import.meta.env.VITE_APP_API_URL?.replace(/\/+$/, '') ?? '';

const api = axios.create({
	baseURL: BASE_URL,
	headers: { 'Content-Type': 'application/json' },
});

const basicApi = axios.create({
	baseURL: BASE_URL,
	headers: { 'Content-Type': 'application/json' },
});

api.interceptors.request.use(cfg => {
	const token = localStorage.getItem('accessToken');
	if (!cfg.headers) cfg.headers = {};
	if (token) cfg.headers.Authorization = `Bearer ${token}`;
	return cfg;
});

let isRefreshing = false;
let pending = [];
const notifyAll = (token, error) => {
	pending.forEach(({ resolve, reject, config }) => {
		if (error) {
			reject(error);
		} else {
			if (!config.headers) config.headers = {};
			config.headers.Authorization = `Bearer ${token}`;
			resolve(api(config));
		}
	});
	pending = [];
};

const logoutAndGoLogin = () => {
	localStorage.removeItem('accessToken');
	localStorage.removeItem('refreshToken');
	router.push('/auth/login');
};

api.interceptors.response.use(
	res => res,
	async err => {
		const { response, config } = err || {};
		if (!response || !config) return Promise.reject(err);

		if (config.url?.includes('/auth/token/access')) {
			logoutAndGoLogin();
			return Promise.reject(err);
		}

		if (response.status !== 401 || config.__isRetryRequest) {
			return Promise.reject(err);
		}

		const refresh = localStorage.getItem('refreshToken');
		if (!refresh) {
			logoutAndGoLogin();
			return Promise.reject(err);
		}

		if (isRefreshing) {
			return new Promise((resolve, reject) => {
				pending.push({ resolve, reject, config });
			});
		}

		isRefreshing = true;
		config.__isRetryRequest = true;

		try {
			const { data } = await basicApi.post(
				'/auth/token/access',
				{},
				{
					headers: {
						'Content-Type': 'application/json',
						Authorization: `Bearer ${refresh}`,
					},
				},
			);

			const newAccess = data?.accessToken;
			const newRefresh = data?.refreshToken;

			if (!newAccess) {
				throw new Error('No access token in refresh response');
			}

			localStorage.setItem('accessToken', newAccess);
			if (newRefresh) localStorage.setItem('refreshToken', newRefresh);

			api.defaults.headers.common.Authorization = `Bearer ${newAccess}`;

			notifyAll(newAccess, null);

			isRefreshing = false;

			if (!config.headers) config.headers = {};
			config.headers.Authorization = `Bearer ${newAccess}`;
			return api(config);
		} catch (e) {
			notifyAll(null, e);
			isRefreshing = false;
			logoutAndGoLogin();
			return Promise.reject(e);
		}
	},
);

export { api, basicApi };
