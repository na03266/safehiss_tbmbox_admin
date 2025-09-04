import { api, basicApi } from '@/api/axios';

const API_LIST = {
	LOGIN: '/auth/login',
	PRIVATE: '/auth/private',
	REGISTER: '/auth/admin/register',
	COMPANY: '/company',
	WORKSHOP: '/workshop',
	USER: '/users',
	TOOL: '/tool',
	INTEGRATED_TOOL: '/integrated-tool',
	TASK: '/task',
	TBM: '/tbm',
	TBM_LOG: '/tbm-log',
	CHECKLIST: '/checklist',
	CHECKLIST_LOG: '/checklist-log',
	DASHBOARD: '/dash',
	BORROW: '/borrow',
	RETURN: '/return',
};

function sendGet(url, options = {}) {
	return api
		.get(url, options)
		.then(res => res.data)
		.catch(err => err.response?.data ?? err);
}

function sendPost(url, reqData, options = {}) {
	return api
		.post(url, reqData, options)
		.then(res => res.data)
		.catch(err => err.response?.data ?? err);
}

function sendPut(url, reqData, options = {}) {
	return api
		.put(url, reqData, options)
		.then(res => res.data)
		.catch(err => err.response?.data ?? err);
}

function sendPatch(url, reqData, options = {}) {
	return api
		.patch(url, reqData, options)
		.then(res => res.data)
		.catch(err => err.response?.data ?? err);
}

function sendDelete(url, reqData, options = {}) {
	return api
		.delete(url, { data: reqData, ...options })
		.then(res => res.data)
		.catch(err => err.response?.data ?? err);
}

function sendBasicGet(url, options = {}) {
	return basicApi
		.get(url, options)
		.then(res => res.data)
		.catch(err => err.response?.data ?? err);
}

function sendBasicPost(url, reqData, options = {}) {
	return basicApi
		.post(url, reqData, options)
		.then(res => res.data)
		.catch(err => err.response?.data ?? err);
}

function sendBasicPut(url, reqData, options = {}) {
	return basicApi
		.put(url, reqData, options)
		.then(res => res.data)
		.catch(err => err.response?.data ?? err);
}

function sendBasicDelete(url, reqData, options = {}) {
	return basicApi
		.delete(url, { data: reqData, ...options })
		.then(res => res.data)
		.catch(err => err.response?.data ?? err);
}

export {
	sendGet,
	sendPost,
	sendPut,
	sendPatch,
	sendDelete,
	sendBasicGet,
	sendBasicPost,
	sendBasicPut,
	sendBasicDelete,
	API_LIST,
};
