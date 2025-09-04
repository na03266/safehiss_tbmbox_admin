import { FORM_FIELD_TYPES } from '@/type/form/form-field-type.enum';
import { createFormField } from '@/model/form-field.model';
import { reactive } from 'vue';

export const companyEdit = {
	id: null,
	title: '회사 정보 수정',
	button_enable: true,
	content: [
		createFormField({
			key: 'name',
			type: FORM_FIELD_TYPES.INPUT_TEXT,
			label: '회사명',
			value: '',
			required: true,
		}),
		createFormField({
			key: 'code',
			type: FORM_FIELD_TYPES.INPUT_TEXT,
			label: '사업자 번호',
			value: '',
			required: true,
		}),
		createFormField({
			key: 'address',
			type: FORM_FIELD_TYPES.INPUT_ADDRESS,
			label: '주소',
			value: [],
			required: true,
		}),
		createFormField({
			key: 'isActivated',
			type: FORM_FIELD_TYPES.INPUT_SELECT,
			label: '상태',
			value: false,
			required: true,
			options: [
				{
					label: '활성화',
					value: true,
				},
				{
					label: '비활성화',
					value: false,
				},
			],
		}),
	],
};

export function useCompanyEditForm() {
	return reactive(JSON.parse(JSON.stringify(companyEdit)));
}
