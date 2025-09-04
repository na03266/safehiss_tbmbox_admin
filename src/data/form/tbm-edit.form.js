import { FORM_FIELD_TYPES } from '@/type/form/form-field-type.enum';
import { createFormField } from '@/model/form-field.model';

import { reactive } from 'vue';

export const tbmEdit = {
	id: null,
	title: 'TBM 교육 수정',
	button_enable: true,
	loading: false,
	content: [
		createFormField({
			key: 'workshop.id',
			type: FORM_FIELD_TYPES.INPUT_SELECT,
			label: '현장명',
			value: '',
			required: true,
			options: [],
		}),
		createFormField({
			key: 'task.id',
			type: FORM_FIELD_TYPES.INPUT_CHECKBOX,
			label: '작업명',
			value: null,
			required: true,
			options: [],
		}),
		createFormField({
			key: 'title',
			type: FORM_FIELD_TYPES.INPUT_TEXT_AI,
			label: '제목',
			value: '',
			required: true,
		}),
		createFormField({
			key: 'content',
			type: FORM_FIELD_TYPES.EDITOR,
			label: '내용',
			value: '',
		}),
	],
};

export function useTbmEditForm() {
	return reactive(JSON.parse(JSON.stringify(tbmEdit)));
}
