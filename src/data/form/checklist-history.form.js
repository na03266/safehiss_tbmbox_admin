import { FORM_FIELD_TYPES } from '@/type/form/form-field-type.enum';
import { createFormField } from '@/model/form-field.model';

import { reactive } from 'vue';

export const checkHistory = {
	id: null,
	title: '체크리스트 기록',
	button_enable: false,
	content: [
		createFormField({
			key: 'title',
			type: FORM_FIELD_TYPES.READONLY_TEXT,
			label: '작업명',
			value: '',
		}),
		createFormField({
			key: 'children',
			type: FORM_FIELD_TYPES.READONLY_CHECKLIST,
			label: '체크리스트',
			value: [],
		}),
		createFormField({
			key: 'createdAt',
			type: FORM_FIELD_TYPES.READONLY_TEXT,
			label: '점검일자',
			value: '',
		}),
		createFormField({
			key: 'user.name',
			type: FORM_FIELD_TYPES.READONLY_TEXT,
			label: '점검자',
			value: '',
		}),
	],
};

export function useCheckHistoryForm() {
	return reactive(JSON.parse(JSON.stringify(checkHistory)));
}
