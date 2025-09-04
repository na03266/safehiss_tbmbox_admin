<script setup>
import { computed, watch } from 'vue';

const props = defineProps({
	modelValue: {
		type: [String, Number, Boolean, Object, null],
		default: null,
	},
	options: {
		type: Array,
		default: () => [], // ← undefined 방지
	},
	width: {
		type: String,
		default: '30%',
	},
	placeholder: {
		type: String,
		default: '선택',
	},
	disabled: {
		type: Boolean,
		default: false,
	},
});

const emit = defineEmits(['update:modelValue']);

const normalizedOptions = computed(() =>
	(props.options || []).map(o => {
		if (o && typeof o === 'object') {
			const value =
				'value' in o ? o.value : o.id ?? o.key ?? o.label ?? o.text ?? '';
			const label =
				'label' in o ? o.label : String(o.text ?? o.name ?? value ?? '');
			return { label, value };
		}
		return { label: String(o), value: o };
	}),
);

const selectedValue = computed({
	get: () => props.modelValue,
	set: v => emit('update:modelValue', v),
});

watch(
	normalizedOptions,
	opts => {
		const isEmpty =
			props.modelValue === null ||
			props.modelValue === undefined ||
			props.modelValue === '';
		if (isEmpty && opts.length > 0) {
			emit('update:modelValue', opts[0].value);
		}
	},
	{ immediate: true },
);
</script>

<template>
	<select
		v-model="selectedValue"
		class="form-select"
		:style="{ width }"
		:disabled="disabled"
	>
		<option
			v-if="
				(modelValue === null ||
					modelValue === undefined ||
					modelValue === '') &&
				placeholder
			"
			disabled
			value=""
		>
			{{ placeholder }}
		</option>
		<option
			v-for="(opt, idx) in normalizedOptions"
			:key="idx"
			:value="opt.value"
		>
			{{ opt.label }}
		</option>
	</select>
</template>
