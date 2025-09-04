const workshopMgmt = [
	{
		key: 'id',
		type: 'check',
		name: '',
		width: '2%',
		data: [],
	},
	{
		key: 'name',
		type: 'text',
		name: '현장명',
		width: '30%',
		data: [],
	},
	{
		key: 'address',
		type: 'text',
		name: '주소',
		width: '40%',
		data: [],
	},
	{
		key: 'isCabinet',
		type: 'isCabinet',
		name: '캐비닛',
		width: '15%',
		data: [],
	},
	{
		key: 'edit',
		type: 'edit',
		name: '',
		width: '2%',
		data: [],
	},
	{
		key: 'delete',
		type: 'delete',
		name: '',
		width: '2%',
		data: [],
	},
];

const companyMgmt = [
	{ key: 'id', type: 'check', name: '', width: '2%', data: [] },
	{ key: 'name', type: 'text', name: '회사명', width: '15%', data: [] },
	{ key: 'code', type: 'text', name: '사업자 번호', width: '15%', data: [] },
	{ key: 'address', type: 'text', name: '주소', width: '40%', data: [] },
	{
		key: 'isActivated',
		type: 'isActivated',
		name: '상태',
		width: '15%',
		data: [],
	},
	{ key: 'edit', type: 'edit', name: '', width: '5%', data: [] },
	{ key: 'delete', type: 'delete', name: '', width: '5%', data: [] },
];

const userMgmt = [
	{ key: 'id', type: 'check', name: '', width: '2%', data: [] },
	{ key: 'name', type: 'text', name: '이름', width: '7%', data: [] },
	{ key: 'phone', type: 'text', name: '휴대폰 번호', width: '10%', data: [] },
	{ key: 'company.name', type: 'text', name: '회사명', width: '10%', data: [] },
	{
		key: 'workshop.name',
		type: 'text',
		name: '현장명',
		width: '20%',
		data: [],
	},
	{ key: 'role', type: 'text', name: '권한', width: '7%', data: [] },
	{
		key: 'icCardNumber',
		type: 'text',
		name: 'IC카드 번호',
		width: '16%',
		data: [],
	},
	{
		key: 'isActivated',
		type: 'isActivated',
		name: '상태',
		width: '15%',
		data: [],
	},
	{ key: 'edit', type: 'edit', name: '', width: '5%', data: [] },
	{ key: 'delete', type: 'delete', name: '', width: '5%', data: [] },
];

const tbmHistory = [
	{
		key: 'workshop.name',
		width: '35%',
		type: 'text',
		name: '현장명',
		data: [],
	},
	{ key: 'content', width: '35%', type: 'text', name: '제목', data: [] },
	{ key: 'user.name', width: '10%', type: 'text', name: '교육자', data: [] },
	{ key: 'createdAt', width: '15%', type: 'text', name: '이수일시', data: [] },
	{ key: 'detail', width: '5%', type: 'detail', name: '', data: [] },
];

const checkHistory = [
	{
		key: 'task.name',
		width: '55%',
		type: 'text',
		name: '작업명',
		data: [],
	},
	{ key: 'user.name', width: '20%', type: 'text', name: '점검자', data: [] },
	{ key: 'createdAt', width: '20%', type: 'text', name: '이수일시', data: [] },
	{ key: 'detail', width: '5%', type: 'detail', name: '', data: [] },
];

const borrowHistory = [
	{
		key: 'tool.name',
		width: '65%',
		type: 'text',
		name: '장비명',
		data: [],
	},
	{ key: 'createdAt', width: '25%', type: 'text', name: '대여일시', data: [] },
	{ key: 'user.name', width: '10%', type: 'text', name: '대여자', data: [] },
];

const returnHistory = [
	{
		key: 'tool.name',
		width: '65%',
		type: 'text',
		name: '장비명',
		data: [],
	},
	{ key: 'createdAt', width: '25%', type: 'text', name: '반납일시', data: [] },
	{ key: 'user.name', width: '10%', type: 'text', name: '반납자', data: [] },
];

const toolManualMgmt = [
	{ key: 'id', type: 'check', name: '', width: '2%', data: [] },
	{ key: 'name', type: 'text', name: '장비명', width: '55%', data: [] },
	{ key: 'user.name', type: 'text', name: '작성자', width: '15%', data: [] },
	{ key: 'createdAt', type: 'text', name: '등록일', width: '15%', data: [] },
	{ key: 'edit', type: 'edit', name: '', width: '5%', data: [] },
	{ key: 'delete', type: 'delete', name: '', width: '5%', data: [] },
];

const taskMgmt = [
	{ key: 'id', type: 'check', name: '', width: '2%', data: [] },
	{ key: 'name', type: 'text', name: '작업명', width: '65%', data: [] },
	{ key: 'user.name', type: 'text', name: '작성자', width: '20%', data: [] },
	{ key: 'edit', type: 'edit', name: '', width: '5%', data: [] },
	{ key: 'delete', type: 'delete', name: '', width: '5%', data: [] },
];

const tbmMgmt = [
	{ key: 'id', type: 'check', name: '', width: '2%', data: [] },
	{
		key: 'workshop.name',
		type: 'text',
		name: '현장명',
		width: '30%',
		data: [],
	},
	{ key: 'content', type: 'text', name: '제목', width: '30%', data: [] },
	{ key: 'user.name', type: 'text', name: '작성자', width: '10%', data: [] },
	{ key: 'createdAt', type: 'text', name: '등록일', width: '15%', data: [] },
	{ key: 'edit', type: 'edit', name: '', width: '5%', data: [] },
	{ key: 'delete', type: 'delete', name: '', width: '5%', data: [] },
];

const checkMgmt = [
	{ key: 'id', type: 'check', name: '', width: '2%', data: [] },
	{ key: 'task.name', type: 'text', name: '작업명', width: '50%', data: [] },
	{ key: 'user.name', type: 'text', name: '작성자', width: '15%', data: [] },
	{ key: 'createdAt', type: 'text', name: '등록일', width: '20%', data: [] },
	{ key: 'edit', type: 'edit', name: '', width: '5%', data: [] },
	{ key: 'delete', type: 'delete', name: '', width: '5%', data: [] },
];

function transformColumnToRow(columns) {
	const rowCount = columns[0]?.data?.length || 0;

	return Array.from({ length: rowCount }, (_, rowIndex) => {
		return columns.reduce((acc, col) => {
			acc[col.key] = col.data[rowIndex];
			return acc;
		}, {});
	});
}

export default {
	workshopMgmt,
	companyMgmt,
	userMgmt,
	borrowHistory,
	returnHistory,
	toolManualMgmt,
	taskMgmt,
	tbmMgmt,
	checkMgmt,
	transformColumnToRow,
};
