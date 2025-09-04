import { FORM_FIELD_TYPES } from '@/type/form/form-field-type.enum';
import { createFormField } from '@/model/form-field.model';

import { reactive } from 'vue';

export const userEdit = {
	id: null,
	title: '회원 정보 수정',
	button_enable: true,
	content: [
		createFormField({
			key: 'name',
			type: FORM_FIELD_TYPES.INPUT_TEXT,
			label: '이름',
			value: '',
			required: true,
		}),
		createFormField({
			key: 'phone',
			type: FORM_FIELD_TYPES.INPUT_TEXT,
			label: '휴대폰 번호',
			value: '',
			required: true,
			disable: true,
		}),
		createFormField({
			key: 'company.name',
			type: FORM_FIELD_TYPES.INPUT_TEXT,
			label: '회사명',
			value: '',
			required: true,
			disable: true,
		}),
		createFormField({
			key: 'workshop.id',
			type: FORM_FIELD_TYPES.INPUT_SELECT,
			label: '현장명',
			value: '',
			required: true,
			options: [],
		}),
		createFormField({
			key: 'id',
			type: FORM_FIELD_TYPES.PASSWORD_RESET,
			label: '비밀번호 상태',
			value: '',
		}),
		createFormField({
			key: 'icCardNumber',
			type: FORM_FIELD_TYPES.INPUT_TEXT,
			label: 'IC카드 번호',
			value: '',
			required: true,
		}),
		createFormField({
			key: 'role',
			type: FORM_FIELD_TYPES.INPUT_SELECT,
			options: [],
			label: '권한',
			required: true,
		}),
		createFormField({
			key: 'isActivated',
			type: FORM_FIELD_TYPES.INPUT_SELECT,
			options: [
				{ label: '활성화', value: true },
				{ label: '비활성화', value: false },
			],
			label: '상태',
			value: false,
			required: true,
		}),
	],
};

export function useUserEditForm() {
	return reactive(JSON.parse(JSON.stringify(userEdit)));
}
