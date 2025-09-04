import { FORM_FIELD_TYPES } from '@/type/form/form-field-type.enum';
import { createFormField } from '@/model/form-field.model';

import { reactive } from 'vue';

export const tbmHistory = {
	id: null,
	title: 'TBM 기록',
	button_enable: false,
	content: [
		createFormField({
			key: 'workshop.name',
			type: FORM_FIELD_TYPES.READONLY_TEXT,
			label: '현장명',
			value: '',
		}),
		createFormField({
			key: 'title',
			type: FORM_FIELD_TYPES.READONLY_TEXT,
			label: '제목',
			value: '',
		}),
		createFormField({
			key: 'content',
			type: FORM_FIELD_TYPES.READONLY_TEXT,
			label: '내용',
			value: ``,
		}),
		createFormField({
			key: 'createdAt',
			type: FORM_FIELD_TYPES.READONLY_TEXT,
			label: '이수일시',
			value: '',
		}),
		createFormField({
			key: 'createdByUser.name',
			type: FORM_FIELD_TYPES.READONLY_TEXT,
			label: '교육자 (리더)',
			value: '',
		}),
		createFormField({
			key: 'confirmUsers',
			type: FORM_FIELD_TYPES.READONLY_TAG,
			label: '이수자 명단',
			value: [],
		}),
	],
};

export function useTbmHistoryForm() {
	return reactive(JSON.parse(JSON.stringify(tbmHistory)));
}
