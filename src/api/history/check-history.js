import { API_LIST, sendGet } from '@/api/http';

export default {
	getList(currentPage, searchKey, searchValue, take, startDate, endDate) {
		const params = new URLSearchParams();

		if (currentPage) params.append('page', currentPage);
		if (searchKey) params.append('searchKey', searchKey);
		if (searchValue) params.append('searchValue', searchValue);
		if (take) params.append('take', take);
		if (startDate) params.append('startDate', startDate);
		if (endDate) params.append('endDate', endDate);

		return sendGet(`${API_LIST.CHECKLIST_LOG}?${params.toString()}`);
	},
	getDetail(checklistId) {
		return sendGet(`${API_LIST.CHECKLIST_LOG}/${checklistId}`);
	},
};
