import { API_LIST, sendGet, sendPatch, sendPost, sendDelete } from '@/api/http';

export default {
	create(data) {
		return sendPost(`${API_LIST.CHECKLIST}`, data);
	},
	generate(data) {
		return sendPost(`${API_LIST.CHECKLIST}/generate`, data);
	},
	getList(currentPage, searchKey, searchValue, take) {
		const params = new URLSearchParams();

		if (currentPage) params.append('page', currentPage);
		if (searchKey) params.append('searchKey', searchKey);
		if (searchValue) params.append('searchValue', searchValue);
		if (take) params.append('take', take);

		return sendGet(`${API_LIST.CHECKLIST}?${params.toString()}`);
	},
	getTaskList() {
		return sendGet(`${API_LIST.CHECKLIST}/task`);
	},
	getDetail(checklistId) {
		return sendGet(`${API_LIST.CHECKLIST}/${checklistId}`);
	},
	update(checklistId, data) {
		return sendPatch(`${API_LIST.CHECKLIST}/${checklistId}`, data);
	},
	delete(checklistId) {
		return sendDelete(`${API_LIST.CHECKLIST}/${checklistId}`);
	},
	multiDelete(data) {
		return sendDelete(`${API_LIST.CHECKLIST}/multiple`, { ids: data });
	},
};

export const testCheck = [
	{
		id: 1,
		createdAt: '2022-01-01T00:00:00.000Z',
		task: {
			name: 'test',
		},
		user: {
			name: 'test',
		},
	},
	{
		id: 2,
		createdAt: '2022-01-01T00:00:00.000Z',
		task: {
			name: 'test',
		},
		user: {
			name: 'test',
		},
	},
	{
		id: 3,
		createdAt: '2022-01-01T00:00:00.000Z',
		task: {
			name: 'test',
		},
		user: {
			name: 'test',
		},
	},
];

export const testCheckDetail = {
	id: 1,
	note: '',
	task: {
		id: 1,
		name: 'test',
	},
	checkList: [
		{
			content: 'test',
		},
		{
			content: 'test1',
		},
		{
			id: 1,
			content: 'test',
		},
		{
			id: 2,
			content: 'test',
		},
		{
			id: 3,
			content: 'test',
		},
	],
};
