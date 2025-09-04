import { FORM_FIELD_TYPES } from '@/type/form/form-field-type.enum';
import { createFormField } from '@/model/form-field.model';
import { reactive } from 'vue';

const workshopEdit = {
	id: null,
	title: '현장 정보 수정',
	button_enable: true,
	content: [
		createFormField({
			key: 'name',
			type: FORM_FIELD_TYPES.INPUT_TEXT,
			label: '현장명',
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
			key: 'isCabinet',
			type: FORM_FIELD_TYPES.INPUT_SELECT,
			label: '캐비닛 유무',
			value: false,
			required: true,
			options: [
				{
					label: '보유',
					value: true,
				},
				{
					label: '미보유',
					value: false,
				},
			],
		}),
	],
};

export function useWorkshopEditForm() {
	return reactive(JSON.parse(JSON.stringify(workshopEdit)));
}
