<script setup>
import { ref, watch } from 'vue';
import VueDatePicker from '@vuepic/vue-datepicker';
import '@vuepic/vue-datepicker/dist/main.css';
import { ko } from 'date-fns/locale';

const props = defineProps({
	modelValue: { type: Array, default: () => [] },
});

const emit = defineEmits(['update:modelValue', 'date-update']);

const toDate = v => (v instanceof Date ? v : v ? new Date(v) : v);
const internalValue = ref((props.modelValue ?? []).map(toDate));

watch(
	() => props.modelValue,
	v => {
		internalValue.value = (v ?? []).map(toDate);
	},
	{ immediate: true },
);

watch(internalValue, v => {
	emit('update:modelValue', v);
	emit('date-update', v);
});
</script>

<template>
	<VueDatePicker
		class="date-picker"
		v-model="internalValue"
		range
		selection-mode="range"
		:month-change-on-scroll="false"
		:locale="ko"
		cancel-text="취소"
		select-text="선택"
		:min-date="new Date(2020, 0, 1)"
		:max-date="new Date()"
		format="yyyy-MM-dd"
		preview-format="yyyy.MM.dd ~ yyyy.MM.dd"
		@update:model-value="val => emit('date-update', val)"
	/>
</template>
