const company = [
	{ label: '회사명', value: 'company.name' },
	{ label: '주소', value: 'company.address' },
	{ label: '사업자 번호', value: 'company.code' },
];

const workshop = [
	{ label: '현장명', value: 'workshop.name' },
	{ label: '주소', value: 'workshop.address' },
];

const user = [
	{ label: '이름', value: 'user.name' },
	{ label: '휴대폰 번호', value: 'users.phone' },
	{ label: '회사명', value: 'company.name' },
	{ label: '현장명', value: 'workshop.name' },
];

const tbmHistory = [
	{ label: '현장명', value: 'workshop.name' },
	{ label: '제목', value: 'tbm.title' },
	{ label: '교육자', value: 'creator.name' },
];

const checkHistory = [
	{ label: '작업명', value: 'task.title' },
	{ label: '점검자', value: 'user.name' },
];

const toolHistory = [
	{ label: '장비명', value: 'tool.name' },
	{ label: '대여자', value: 'user.name' },
];

const manual = [{ label: '장비명', value: 'tool.name' }];

const task = [{ label: '작업명', value: 'task.title' }];

const tbm = [
	{ label: '현장명', value: 'workshop.name' },
	{ label: '제목', value: 'tbm.title' },
	{ label: '작성자', value: 'user.name' },
];

const check = [
	{ label: '작업명', value: 'task.title' },
	{ label: '작성자', value: 'user.name' },
];

export default {
	company,
	workshop,
	user,
	tbmHistory,
	checkHistory,
	toolHistory,
	manual,
	task,
	tbm,
	check,
};
