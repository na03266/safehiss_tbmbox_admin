import { API_LIST, sendGet, sendPatch, sendPost, sendDelete } from '@/api/http';

export default {
	create(data, options = {}) {
		return sendPost(`${API_LIST.REGISTER}`, data, options);
	},
	getList(currentPage, searchKey, searchValue) {
		const params = new URLSearchParams();

		if (currentPage) params.append('page', currentPage);
		if (searchKey) params.append('searchKey', searchKey);
		if (searchValue) params.append('searchValue', searchValue);

		return sendGet(`${API_LIST.USER}?${params.toString()}`);
	},
	getDetail(userId) {
		return sendGet(`${API_LIST.USER}/${userId}`);
	},
	update(userId, data) {
		return sendPatch(`${API_LIST.USER}/${userId}`, data);
	},
	delete(userId) {
		return sendDelete(`${API_LIST.USER}/${userId}`);
	},
	multiDelete(data) {
		return sendDelete(`${API_LIST.USER}/multiple`, { ids: data });
	},
	resetPassword(userId) {
		return sendPost(`${API_LIST.USER}/${userId}/reset`);
	},
};

export const testUser = [
	{
		id: 3,
		phone: '01025613607',
		name: '나황제',
		isActivated: true,
		icCardNumber: null,
		role: 0,
		companyId: 1,
		company: {
			id: 1,
			name: '유니드',
			code: '613-81-61025',
			address: '경남 진주시 동부로 169번길 12 윙스타워',
			addressDetail: ' A-906호',
			isActivated: false,
		},
		workshopId: null,
		workshop: null,
	},
	{
		id: 4,
		phone: '01012341234',
		name: '신수현',
		isActivated: true,
		icCardNumber: null,
		role: 1,
		companyId: 1,
		company: {
			id: 1,
			name: '유니드',
			code: '613-81-61025',
			address: '경남 진주시 동부로 169번길 12 윙스타워',
			addressDetail: ' A-906호',
			isActivated: false,
		},
		workshopId: null,
		workshop: null,
	},
	{
		id: 5,
		phone: '01012301230',
		name: '우치하 사욱진',
		isActivated: true,
		icCardNumber: null,
		role: 3,
		companyId: 1,
		company: {
			id: 1,
			name: '유니드',
			code: '613-81-61025',
			address: '경남 진주시 동부로 169번길 12 윙스타워',
			addressDetail: ' A-906호',
			isActivated: false,
		},
		workshopId: 2,
		workshop: {
			id: 2,
			name: '906호',
			address: '윙스타워 A동',
			addressDetail: null,
			isCabinet: false,
			companyId: 1,
		},
	},
];
