<script setup>
import { ref } from 'vue';
import LoadingComponent from '@/components/LoadingComponent.vue';

const props = defineProps({
	modelValue: { type: Array, default: () => [] },
	loading: { type: Boolean, default: false },
});
const emit = defineEmits(['update:modelValue']);

const newItem = ref('');

const addItem = () => {
	const v = newItem.value.trim();
	if (!v) return;

	const next = [{ content: v }, ...props.modelValue]; // 맨 앞에 추가
	emit('update:modelValue', next);
	newItem.value = '';
};

const removeItem = index => {
	const next = props.modelValue.slice();
	next.splice(index, 1);
	emit('update:modelValue', next);
};
</script>

<template>
	<loading-component v-if="loading"></loading-component>
	<div class="dynamic-list-form">
		<div class="add-row">
			<button class="add-btn" :disabled="!newItem.trim()" @click="addItem">
				+
			</button>
			<input
				type="text"
				v-model="newItem"
				placeholder="항목명"
				@keyup.enter="addItem"
			/>
		</div>
		<ul>
			<li
				v-for="(item, index) in props.modelValue"
				:key="index"
				class="item-row"
			>
				<button class="remove-btn" @click="removeItem(index)">-</button>
				<span class="item-text">{{ item.content }}</span>
			</li>
		</ul>
	</div>
</template>
