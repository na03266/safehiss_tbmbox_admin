import { API_LIST, sendGet, sendPatch, sendPost, sendDelete } from '@/api/http';

export default {
	create(data) {
		return sendPost(`${API_LIST.INTEGRATED_TOOL}`, data);
	},
	getList(currentPage, searchKey, searchValue, take) {
		const params = new URLSearchParams();

		if (currentPage) params.append('page', currentPage);
		if (searchKey) params.append('searchKey', searchKey);
		if (searchValue) params.append('searchValue', searchValue);
		if (take) params.append('take', take);

		return sendGet(`${API_LIST.INTEGRATED_TOOL}?${params.toString()}`);
	},
	getDetail(toolId) {
		return sendGet(`${API_LIST.INTEGRATED_TOOL}/${toolId}`);
	},
	update(toolId, data) {
		return sendPatch(`${API_LIST.INTEGRATED_TOOL}/${toolId}`, data);
	},

	delete(toolId) {
		return sendDelete(`${API_LIST.INTEGRATED_TOOL}/${toolId}`);
	},
	multiDelete(data) {
		return sendDelete(`${API_LIST.INTEGRATED_TOOL}/multiple`, { ids: data });
	},
};
