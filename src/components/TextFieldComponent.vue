<script setup>
import { ref, onMounted, nextTick, watch } from 'vue';

const props = defineProps({
	modelValue: { type: String, default: '' },
	type: { type: String, default: 'text' }, // 'text' | 'textarea'
	placeholder: { type: String, default: '' },
	disabled: { type: Boolean, default: false },
	minHeight: { type: String, default: 'auto' },
	autoGrow: { type: Boolean, default: true }, // textarea 자동 확장 옵션
	rows: { type: Number, default: 3 },
});
const emit = defineEmits(['update:modelValue', 'enter']);

const ta = ref(null);
function resizeTA() {
	if (!props.autoGrow || !ta.value) return;
	ta.value.style.height = 'auto';
	ta.value.style.height = ta.value.scrollHeight + 'px';
}
onMounted(async () => {
	await nextTick();
	resizeTA();
});
watch(
	() => props.modelValue,
	() => nextTick(resizeTA),
);
</script>

<template>
	<!-- textarea 모드 -->
	<textarea
		v-if="type === 'textarea'"
		ref="ta"
		class="form-control"
		:placeholder="placeholder"
		:disabled="disabled"
		:rows="rows"
		:style="{ minHeight, overflow: autoGrow ? 'hidden' : 'auto' }"
		:value="modelValue"
		@input="e => emit('update:modelValue', e.target.value)"
	/>

	<!-- input 모드 -->
	<input
		v-else
		class="form-control"
		:type="type"
		:placeholder="placeholder"
		:disabled="disabled"
		:value="modelValue"
		:style="{ minHeight }"
		@keyup.enter="emit('enter')"
		@input="e => emit('update:modelValue', e.target.value)"
	/>
</template>
