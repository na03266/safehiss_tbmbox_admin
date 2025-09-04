<script setup>
import { computed, watch } from 'vue';

const props = defineProps({
	items: { type: Array, default: () => [] },
	modelValue: { type: Array, default: () => [] },
});
const emit = defineEmits(['update:modelValue']);

const normalized = computed(() =>
	(props.items || []).map((it, idx) => {
		const id = typeof it?.id === 'number' ? it.id : Number(it?.id);
		return {
			id: Number.isNaN(id) ? idx : id,
			label:
				it?.title ?? it?.label ?? it?.name ?? it?.text ?? String(id ?? idx),
			value: Number.isNaN(id) ? idx : id,
			isActivated: !!it?.isActivated,
		};
	}),
);

const selected = computed({
	get: () => (Array.isArray(props.modelValue) ? props.modelValue : []),
	set: val => emit('update:modelValue', Array.isArray(val) ? val : []),
});

watch(
	() => props.items,
	items => {
		if (!items) return;
		if ((props.modelValue?.length ?? 0) > 0) return;
		const preset = items
			.filter(it => it?.isActivated)
			.map(it => (typeof it.id === 'number' ? it.id : Number(it.id)))
			.filter(id => !Number.isNaN(id));
		if (preset.length) emit('update:modelValue', preset);
	},
	{ immediate: true, deep: true },
);
</script>

<template>
	<div class="checkbox-form">
		<div class="form-check" v-for="opt in normalized" :key="opt.value">
			<input
				class="form-check-input"
				type="checkbox"
				:id="`chk-${opt.value}`"
				:value="opt.value"
				v-model="selected"
			/>
			<label class="form-check-label" :for="`chk-${opt.value}`">
				{{ opt.label }}
			</label>
		</div>
	</div>
</template>
