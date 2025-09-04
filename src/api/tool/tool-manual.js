import { API_LIST, sendGet, sendPatch, sendPost, sendDelete } from '@/api/http';

export default {
	create(companyId, data) {
		data.companyId = companyId;
		return sendPost(`${API_LIST.TOOL}`, data);
	},
	getList(currentPage, searchKey, searchValue, take) {
		const params = new URLSearchParams();

		if (currentPage) params.append('page', currentPage);
		if (searchKey) params.append('searchKey', searchKey);
		if (searchValue) params.append('searchValue', searchValue);
		if (take) params.append('take', take);

		return sendGet(`${API_LIST.TOOL}?${params.toString()}`);
	},
	getListBytaskId(taskId) {
		return sendGet(`${API_LIST.TOOL}/${taskId}/task`);
	},
	getDetail(toolId) {
		return sendGet(`${API_LIST.TOOL}/${toolId}`);
	},
	update(toolId, data) {
		return sendPatch(`${API_LIST.TOOL}/${toolId}`, data);
	},

	delete(toolId) {
		return sendDelete(`${API_LIST.TOOL}/${toolId}`);
	},
	multiDelete(data) {
		return sendDelete(`${API_LIST.TOOL}/multiple`, { ids: data });
	},
};

export const testToolManualMgmt = [
	{
		id: 1,
		tool: {
			name: 'test',
		},
		createdAt: '2022-01-01T00:00:00.000Z',
		user: {
			name: 'test',
		},
	},
	{
		id: 2,
		tool: {
			name: 'test',
		},
		createdAt: '2022-01-01T00:00:00.000Z',
		user: {
			name: 'test',
		},
	},
	{
		id: 3,
		tool: {
			name: 'test',
		},
		createdAt: '2022-01-01T00:00:00.000Z',
		user: {
			name: 'test',
		},
	},
];
