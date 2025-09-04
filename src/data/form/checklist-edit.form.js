import { FORM_FIELD_TYPES } from '@/type/form/form-field-type.enum';
import { createFormField } from '@/model/form-field.model';

import { reactive } from 'vue';

export const checkListEdit = {
	id: null,
	title: '체크리스트 수정',
	button_enable: true,
	loading: false,
	content: [
		createFormField({
			key: 'task.id',
			type: FORM_FIELD_TYPES.INPUT_SELECT_AI,
			label: '작업명',
			options: [],
			disable: false,
			value: '',
			required: true,
		}),
		createFormField({
			key: 'children',
			type: FORM_FIELD_TYPES.INPUT_TAG,
			label: '항목명',
			value: null,
			required: true,
		}),
		createFormField({
			key: 'note',
			type: FORM_FIELD_TYPES.EDITOR,
			label: '비고',
			value: '',
		}),
	],
};

export function useCheckListEditForm() {
	return reactive(JSON.parse(JSON.stringify(checkListEdit)));
}
