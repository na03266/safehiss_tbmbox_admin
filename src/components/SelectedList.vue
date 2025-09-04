<script setup>
import { computed } from 'vue';
const props = defineProps({
	title: { type: String, default: '' },
	items: { type: Array, default: () => [] },
	loading: { type: Boolean, default: false },
	empty: { type: String, default: '검색 결과가 없습니다.' },
	searchKey: { type: String, default: 'id' },
	searchValue: { type: String, default: null },
	selectedValue: { type: [String, Number], default: null },
	placeholder: { type: String, default: '검색어를 입력하세요.' },
});

const emit = defineEmits(['update:selectedValue', 'search', 'select']);

const keyword = computed({
	get: () => props.searchValue,
	set: v => emit('update:searchValue', v),
});

function select(value) {
	emit('select', value);
	emit('update:selectedValue', value);
	console.log(value);
}
</script>

<template>
	<div class="selected-list">
		<span class="selected-title">{{ title }}</span>
		<div class="position-relative">
			<i class="bi bi-search search-icon"></i>
			<input
				type="text"
				class="form-control ps-5"
				:placeholder="placeholder"
				v-model="keyword"
				@keyup.enter="emit('search', keyword.trim())"
			/>
		</div>
		<ul v-if="items.length">
			<li
				class="selected-item"
				v-for="item in items"
				:key="item.value"
				@click="select(item.value)"
				:class="{ selected: item.value === selectedValue }"
			>
				<span>{{ item.label }}</span>
			</li>
		</ul>
		<div v-else class="text-muted small py-2">{{ empty }}</div>
	</div>
</template>
