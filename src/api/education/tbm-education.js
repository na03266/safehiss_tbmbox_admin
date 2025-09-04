import { API_LIST, sendGet, sendPatch, sendPost, sendDelete } from '@/api/http';

export default {
	create(data) {
		return sendPost(`${API_LIST.TBM}`, data);
	},
	generate(data) {
		return sendPost(`${API_LIST.TBM}/generate`, data);
	},
	getList(currentPage, searchKey, searchValue, take) {
		const params = new URLSearchParams();

		if (currentPage) params.append('page', currentPage);
		if (searchKey) params.append('searchKey', searchKey);
		if (searchValue) params.append('searchValue', searchValue);
		if (take) params.append('take', take);

		return sendGet(`${API_LIST.TBM}?${params.toString()}`);
	},
	getDetail(tbmId) {
		return sendGet(`${API_LIST.TBM}/${tbmId}`);
	},
	update(tbmId, data) {
		return sendPatch(`${API_LIST.TBM}/${tbmId}`, data);
	},
	delete(tbmId) {
		return sendDelete(`${API_LIST.TBM}/${tbmId}`);
	},
	multiDelete(data) {
		return sendDelete(`${API_LIST.TBM}/multiple`, { ids: data });
	},
};

export const testTbm = [
	{
		id: 1,
		title: 'test',
		createdAt: '2022-01-01T00:00:00.000Z',
		workshop: {
			name: 'test',
		},
		user: {
			name: 'test',
		},
	},
	{
		id: 2,
		title: 'test',
		createdAt: '2022-01-01T00:00:00.000Z',
		workshop: {
			name: 'test',
		},
		user: {
			name: 'test',
		},
	},
	{
		id: 3,
		title: 'test',
		createdAt: '2022-01-01T00:00:00.000Z',
		workshop: {
			name: 'test',
		},
		user: {
			name: 'test',
		},
	},
];

export const testTbmDetail = {
	id: 1,
	title: 'test',
	content: 'test',
	createdAt: '2022-01-01T00:00:00.000Z',
	workshop: {},
	task: {},
};
