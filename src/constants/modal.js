const workshopEdit = {
	id: null,
	title: '',
	button_enable: true,
	content: [
		{
			key: 'name',
			type: 'inputText',
			label: '현장명',
			value: '',
			disable: false,
			required: true,
		},
		{
			key: 'address',
			type: 'inputAdress',
			label: '주소',
			value: [],
			disable: false,
			required: true,
		},
		{
			key: 'isCabinet',
			type: 'isCabinet',
			label: '캐비닛 유무',
			value: false,
			disable: false,
			required: true,
		},
	],
};

const companyEdit = {
	id: null,
	title: '',
	button_enable: true,
	content: [
		{
			key: 'name',
			type: 'inputText',
			label: '회사명',
			value: '',
			disable: false,
			required: true,
		},
		{
			key: 'code',
			type: 'inputText',
			label: '사업자 번호',
			value: '',
			disable: false,
			required: true,
		},
		{
			key: 'address',
			type: 'inputAdress',
			label: '주소',
			value: [],
			disable: false,
			required: true,
		},
		{
			key: 'isActivated',
			type: 'isActivated',
			label: '상태',
			value: false,
			disable: false,
			required: true,
		},
	],
};

const userEdit = {
	id: null,
	title: '',
	button_enable: true,
	content: [
		{
			key: 'name',
			type: 'inputText',
			label: '이름',
			value: '',
			disable: false,
			required: true,
		},
		{
			key: 'phone',
			type: 'inputPhone',
			label: '휴대폰 번호',
			value: '',
			disable: false,
			required: true,
		},
		{
			key: 'company.name',
			type: 'inputText',
			label: '회사명',
			value: '',
			disable: true,
			required: true,
		},
		{
			key: 'workshop.name',
			type: 'inputSelect',
			label: '현장명',
			value: '',
			options: [],
			disable: false,
			required: true,
		},
		{
			key: 'password',
			type: 'passwordReset',
			label: '비밀번호 상태',
			value: '',
			disable: false,
			required: false,
		},
		{
			key: 'icCardNumber',
			type: 'inputText',
			label: 'IC카드 번호',
			value: '',
			disable: false,
			required: true,
		},
		{
			key: 'isActivated',
			type: 'isActivated',
			label: '상태',
			value: false,
			disable: false,
			required: true,
		},
	],
};

const toolManualEdit = {
	id: null,
	title: '',
	button_enable: true,
	content: [
		{
			key: 'name',
			type: 'inputText',
			label: '장비명',
			value: '',
			disable: false,
			required: true,
		},
		{
			key: 'manual',
			type: 'editor',
			label: '비고',
			value: '',
			disable: false,
			required: true,
		},
	],
};

const taskEdit = {
	id: null,
	title: '',
	button_enable: true,
	content: [
		{
			key: 'name',
			type: 'inputText',
			label: '작업명',
			value: '',
			disable: false,
			required: true,
		},
		{
			key: 'description',
			type: 'inputLongText',
			label: '내용',
			value: '',
			disable: false,
			required: false,
		},
	],
};

const tbmEdit = {
	id: null,
	title: '',
	button_enable: true,
	content: [
		{
			key: 'workshop.name',
			type: 'inputSelect',
			label: '현장명',
			value: '',
			options: [],
			disable: false,
			required: true,
		},
		{
			key: 'content',
			type: 'inputCheckbox',
			label: '작업명',
			options: [],
			value: [],
			disable: false,
			required: true,
		},
		{
			key: 'title',
			type: 'inputText',
			label: '제목',
			value: '',
			disable: false,
			required: true,
		},
		{
			key: 'content',
			type: 'inputTextAI',
			label: '내용',
			value: '',
			disable: false,
			required: false,
		},
	],
};

const checkListEdit = {
	id: null,
	title: '',
	button_enable: true,
	content: [
		{
			key: 'task.name',
			type: 'inputSelectAI',
			label: '작업명',
			value: '',
			disable: true,
			required: true,
		},
		{
			key: 'content',
			type: 'inputTag',
			label: '작업명',
			options: [],
			value: [],
			disable: false,
			required: true,
		},
		{
			key: 'content',
			type: 'inputLongText',
			label: '비고',
			value: '',
			disable: false,
			required: false,
		},
	],
};

const tbmHistory = {
	id: null,
	title: '',
	button_enable: false,
	content: [
		{
			key: 'workshop.name',
			type: 'readonlyText',
			label: '현장명',
			value: '',
			disable: false,
			required: false,
		},
		{
			key: 'title',
			type: 'readonlyText',
			label: '제목',
			value: '',
			disable: false,
			required: false,
		},
		{
			key: 'content',
			type: 'readonlyText',
			label: '내용',
			value: '',
			disable: false,
			required: false,
		},
		{
			key: 'createdAt',
			type: 'readonlyText',
			label: '이수일시',
			value: '',
			disable: false,
			required: false,
		},
		{
			key: 'graduate',
			type: 'readonlyTag',
			label: '이수자 명단',
			value: [],
			disable: false,
			required: false,
		},
	],
};

const checkHistory = {
	id: null,
	title: '',
	button_enable: false,
	content: [
		{
			key: 'task.name',
			type: 'readonlyText',
			label: '작업명',
			value: '',
			disable: false,
			required: false,
		},
		{
			key: 'readonlyCheckList',
			type: 'readonlyCheckList',
			label: '체크리스트',
			value: [],
			disable: false,
			required: false,
		},
		{
			key: 'createdAt',
			type: 'readonlyText',
			label: '점검일자',
			value: '',
			disable: false,
			required: false,
		},
		{
			key: '점검자',
			type: 'readonlyText',
			label: '점검자',
			value: '',
			disable: false,
			required: false,
		},
	],
};

export {
	companyEdit,
	workshopEdit,
	userEdit,
	taskEdit,
	tbmEdit,
	checkListEdit,
	tbmHistory,
	checkHistory,
};
