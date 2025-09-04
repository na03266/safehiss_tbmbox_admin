import { API_LIST, sendGet, sendPatch, sendPost, sendDelete } from '@/api/http';

export default {
	create(companyId, data) {
		data.companyId = companyId;
		return sendPost(`${API_LIST.TASK}`, data);
	},
	generate(data) {
		return sendPost(`${API_LIST.TASK}/generate`, data);
	},
	getList(currentPage, searchKey, searchValue, take) {
		const params = new URLSearchParams();

		if (currentPage) params.append('page', currentPage);
		if (searchKey) params.append('searchKey', searchKey);
		if (searchValue) params.append('searchValue', searchValue);
		if (take) params.append('take', take);

		return sendGet(`${API_LIST.TASK}?${params.toString()}`);
	},
	getListByWorkshopId(workshopId) {
		return sendGet(`${API_LIST.TASK}/${workshopId}/workshop`);
	},
	getDetail(taskId) {
		return sendGet(`${API_LIST.TASK}/${taskId}`);
	},
	update(taskId, data) {
		return sendPatch(`${API_LIST.TASK}/${taskId}`, data);
	},
	updateTool(taskId, data) {
		return sendPatch(`${API_LIST.TASK}/${taskId}/tools`, data);
	},
	delete(taskId) {
		return sendDelete(`${API_LIST.TASK}/${taskId}`);
	},
	multiDelete(data) {
		return sendDelete(`${API_LIST.TASK}/multiple`, { ids: data });
	},
};

export const testWorkshop = [
	{
		id: 1,
		name: 'test',
		address: 'test',
		addressDetail: 'test',
	},
	{
		id: 2,
		name: 'test',
		address: 'test',
		addressDetail: 'test',
	},
	{
		id: 3,
		name: 'test',
		address: 'test',
		addressDetail: 'test',
	},
];

export const testTask = [
	{
		id: 1,
		name: 'test',
		user: {
			name: 'test',
		},
	},
	{
		id: 2,
		name: 'test',
		user: {
			name: 'test',
		},
	},
	{
		id: 3,
		name: 'test',
		user: {
			name: 'test',
		},
	},
];
