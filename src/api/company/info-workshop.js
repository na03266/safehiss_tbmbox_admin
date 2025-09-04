import { API_LIST, sendGet, sendPatch, sendPost, sendDelete } from '@/api/http';

export default {
	create(companyId, data) {
		data.companyId = companyId;
		return sendPost(`${API_LIST.WORKSHOP}`, data);
	},
	getList(currentPage, searchKey, searchValue, take) {
		const params = new URLSearchParams();

		if (currentPage) params.append('page', currentPage);
		if (searchKey) params.append('searchKey', searchKey);
		if (searchValue) params.append('searchValue', searchValue);
		if (take) params.append('take', take);

		return sendGet(`${API_LIST.WORKSHOP}?${params.toString()}`);
	},
	getDetail(workshopId) {
		return sendGet(`${API_LIST.WORKSHOP}/${workshopId}`);
	},
	update(workshopId, data) {
		return sendPatch(`${API_LIST.WORKSHOP}/${workshopId}`, data);
	},
	updateTask(workshopId, data) {
		return sendPatch(`${API_LIST.WORKSHOP}/${workshopId}/tasks`, data);
	},
	delete(workshopId) {
		return sendDelete(`${API_LIST.WORKSHOP}/${workshopId}`);
	},
	multiDelete(data) {
		return sendDelete(`${API_LIST.WORKSHOP}/multiple`, { ids: data });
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
