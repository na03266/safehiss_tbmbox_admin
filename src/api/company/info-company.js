import { API_LIST, sendGet, sendPatch, sendPost, sendDelete } from '@/api/http';

export default {
	create(data) {
		return sendPost(`${API_LIST.COMPANY}`, data);
	},
	getList(currentPage, searchKey, searchValue, take = 10) {
		const params = new URLSearchParams();

		if (currentPage) params.append('page', currentPage);
		if (searchKey) params.append('searchKey', searchKey);
		if (searchValue) params.append('searchValue', searchValue);
		if (take) params.append('take', take);

		return sendGet(`${API_LIST.COMPANY}?${params.toString()}`);
	},
	getDetail(companyId) {
		return sendGet(`${API_LIST.COMPANY}/${companyId}`);
	},
	update(companyId, data) {
		return sendPatch(`${API_LIST.COMPANY}/${companyId}`, data);
	},
	delete(companyId) {
		return sendDelete(`${API_LIST.COMPANY}/${companyId}`);
	},
	multiDelete(data) {
		return sendDelete(`${API_LIST.COMPANY}/multiple`, { ids: data });
	},
};
