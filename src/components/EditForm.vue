<script setup>
import { watch, ref, nextTick, inject } from 'vue';
import EventButton from '@/components/EventButton.vue';
import { Modal } from 'bootstrap';
import SelectBox from '@/components/SelectBoxComponent.vue';
import TextFieldComponent from '@/components/TextFieldComponent.vue';
import { FORM_FIELD_TYPES } from '@/type/form/form-field-type.enum';
import CardText from '@/components/CardText.vue';
import CardTag from '@/components/CardTag.vue';
import CardCheck from '@/components/CardCheck.vue';
import EditorComponent from '@/components/EditorComponent.vue';
import DynamicListForm from '@/components/DynamicListForm.vue';
import CheckBoxForm from '@/components/CheckboxForm.vue';

// modal 제어
const props = defineProps({
	show: Boolean,
	modalId: { type: String, default: 'editModal' },
});
const emit = defineEmits(['update:show', 'save', 'reset']);

const modalRef = ref(null);
let modalInstance = null;

const initModal = () => {
	if (!modalInstance && modalRef.value) {
		modalInstance = new Modal(modalRef.value, {
			backdrop: 'static',
			focus: true,
		});

		modalRef.value.addEventListener('hidden.bs.modal', () => {
			emit('update:show', false);
			modalInstance = null;
		});
	}
};

watch(
	() => props.show,
	async val => {
		await nextTick();
		initModal();
		if (val) {
			modalInstance?.show();
		} else {
			modalInstance?.hide();
		}
	},
);

// data
const editForm = inject('editForm');

async function save() {
	emit('save');
}
async function reset(id) {
	emit('reset', id);
}
async function AI() {
	emit('AI');
}
</script>

<template>
	<div class="modal fade" :id="modalId" tabindex="-1" ref="modalRef">
		<div class="modal-dialog">
			<div class="modal-content">
				<div class="modal-header">
					<h5 class="modal-title">{{ editForm.title }}</h5>
					<button
						class="btn-close"
						data-bs-dismiss="modal"
						aria-label="Close"
					></button>
				</div>
				<div class="modal-body">
					<div
						v-for="(field, index) in editForm.content"
						:key="index"
						class="mb-3"
					>
						<label class="form-label"
							>{{ field.label }}
							<span class="required" v-if="field.required"> *</span>
						</label>
						<div v-if="field.type === FORM_FIELD_TYPES.INPUT_TEXT">
							<TextFieldComponent
								v-model="field.value"
								:placeholder="field.label"
								:disabled="field.disable"
							></TextFieldComponent>
						</div>
						<div v-else-if="field.type === FORM_FIELD_TYPES.INPUT_ADDRESS">
							<div class="form-group">
								<div class="input-group">
									<TextFieldComponent
										v-model="field.value[0]"
										:placeholder="field.label"
										:disabled="field.disable"
									></TextFieldComponent>
									<EventButton type="search" @search="() => {}"></EventButton>
								</div>
								<TextFieldComponent
									v-model="field.value[1]"
									placeholder="상세주소"
									:disabled="field.disable"
								></TextFieldComponent>
							</div>
						</div>
						<div v-else-if="field.type === FORM_FIELD_TYPES.INPUT_SELECT">
							<SelectBox
								v-model="field.value"
								:options="field.options"
								:placeholder="field.label"
							/>
						</div>
						<div v-else-if="field.type === FORM_FIELD_TYPES.READONLY_TEXT">
							<CardText :text="field.value"></CardText>
						</div>
						<div v-else-if="field.type === FORM_FIELD_TYPES.READONLY_TAG">
							<CardTag :text="field.value"></CardTag>
						</div>
						<div v-else-if="field.type === FORM_FIELD_TYPES.READONLY_CHECKLIST">
							<CardCheck :text="field.value"></CardCheck>
						</div>
						<div v-else-if="field.type === FORM_FIELD_TYPES.EDITOR">
							<EditorComponent
								v-model="field.value"
								:loading="editForm.loading"
							></EditorComponent>
						</div>
						<div v-else-if="field.type === FORM_FIELD_TYPES.INPUT_TAG">
							<DynamicListForm
								v-model="field.value"
								:loading="editForm.loading"
								@update:modelValue="val => (field.value = val)"
							></DynamicListForm>
						</div>
						<div v-else-if="field.type === FORM_FIELD_TYPES.INPUT_SELECT_AI">
							<div class="input-group">
								<SelectBox
									v-model="field.value"
									:disabled="field.disable"
									:options="field.options"
									:width="'100%'"
								/>
								<EventButton type="AI" @AI="AI"></EventButton>
							</div>
						</div>
						<div v-else-if="field.type === FORM_FIELD_TYPES.INPUT_TEXT_AI">
							<div class="input-group">
								<TextFieldComponent
									v-model="field.value"
									:placeholder="field.label"
								></TextFieldComponent>
								<EventButton type="AI" @AI="AI"></EventButton>
							</div>
						</div>
						<div v-else-if="field.type === FORM_FIELD_TYPES.INPUT_CHECKBOX">
							<CheckBoxForm
								v-model="field.value"
								:items="field.options"
							></CheckBoxForm>
						</div>
						<div v-else-if="field.type === FORM_FIELD_TYPES.PASSWORD_RESET">
							<EventButton
								type="reset"
								@reset="reset(field.value)"
							></EventButton>
						</div>
					</div>
				</div>
				<div class="modal-footer" v-if="editForm.button_enable">
					<EventButton type="cancel" data-bs-dismiss="modal" />
					<EventButton type="save" @save="save()" />
				</div>
			</div>
		</div>
	</div>
</template>
