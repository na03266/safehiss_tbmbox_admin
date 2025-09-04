import { FORM_FIELD_TYPES } from '@/type/form/form-field-type.enum';
import { createFormField } from '@/model/form-field.model';

import { reactive } from 'vue';

export const toolManualEdit = {
	id: null,
	title: '장비 매뉴얼 수정',
	button_enable: true,
	content: [
		createFormField({
			key: 'name',
			type: FORM_FIELD_TYPES.INPUT_TEXT,
			label: '장비명',
			value: '',
			required: true,
		}),
		createFormField({
			key: 'manual',
			type: FORM_FIELD_TYPES.EDITOR,
			label: '비고',
			value: '',
			required: true,
		}),
	],
};

export function useToolManualEditForm() {
	return reactive(JSON.parse(JSON.stringify(toolManualEdit)));
}
