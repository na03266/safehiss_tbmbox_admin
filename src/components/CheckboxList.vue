<script setup>
import { ref, computed } from 'vue';

const props = defineProps({
	title: { type: String, default: '' },
	loading: { type: Boolean, default: false },
	empty: { type: String, default: '검색 결과가 없습니다.' },
	searchKey: { type: String, default: 'id' },
	selectedValue: { type: Array, default: () => [] }, // ✅ 항상 배열
	placeholder: { type: String, default: '검색어를 입력하세요.' },
});

const emit = defineEmits(['update:selectedValue']);

const searchValue = ref('');

const items = computed({
	get: () => props.selectedValue,
	set: v => emit('update:selectedValue', v),
});

function matches(item) {
	const q = (searchValue.value ?? '').trim().toLowerCase();
	if (!q) return true;
	const text = String(item.title ?? item.label ?? '').toLowerCase();
	return text.includes(q);
}
</script>

<template>
	<div class="checkbox-list">
		<span class="checkbox-title">{{ title }}</span>

		<div class="position-relative">
			<i class="bi bi-search search-icon"></i>
			<input
				type="text"
				class="form-control ps-5"
				:placeholder="placeholder"
				v-model="searchValue"
			/>
		</div>

		<ul v-if="items.length">
			<li
				class="checkbox-item"
				v-for="item in items"
				:key="item.id"
				v-show="matches(item)"
			>
				<input
					type="checkbox"
					class="form-check-input"
					v-model="item.isActivated"
				/>
				<label>{{ item.label }}</label>
			</li>
		</ul>
		<div v-else class="text-muted small py-2">{{ empty }}</div>
	</div>
</template>
