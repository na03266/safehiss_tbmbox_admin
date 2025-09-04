import { FORM_FIELD_TYPES } from '@/type/form/form-field-type.enum';
import { createFormField } from '@/model/form-field.model';

import { reactive } from 'vue';

export const taskEdit = {
	id: null,
	title: '작업 정보 수정',
	button_enable: true,
	loading: false,
	content: [
		createFormField({
			key: 'title',
			type: FORM_FIELD_TYPES.INPUT_TEXT_AI,
			label: '작업명',
			value: '',
			required: true,
		}),
		createFormField({
			key: 'description',
			type: FORM_FIELD_TYPES.EDITOR,
			label: '내용',
			value: '',
		}),
	],
};

export function useTaskEditForm() {
	return reactive(JSON.parse(JSON.stringify(taskEdit)));
}
