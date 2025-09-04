<script setup>
import { computed, onMounted, reactive, ref, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import SelectBox from '@/components/SelectBoxComponent.vue';
import TextField from '@/components/TextFieldComponent.vue';
import searchOptionsRaw from '@/constants/searchOptions';
import DatePicker from '@/components/DatePicker.vue';
import { dateFormat } from '@/utils/date';

const selectedKey = ref('');
const selectedValue = ref('');
const selectedDate = ref([new Date(), new Date()]);
const route = useRoute();
const router = useRouter();
const searchOptions = reactive(searchOptionsRaw);

const divider = computed(() => {
	const path = route.path;
	return Boolean(
		path === '/task/tool' || path === '/task/workshop' || path === '/index',
	);
});

const filter = computed(() => {
	const path = route.path;

	if (path.startsWith('/company') || path.startsWith('/user')) {
		return true;
	} else if (path.startsWith('/history')) {
		return false;
	} else {
		return null;
	}
});

const seletedKeyOptions = computed(() => {
	const path = route.path;

	switch (path) {
		case '/company/management/info':
			return searchOptions.company;
		case '/company/management/workshop':
			return searchOptions.workshop;
		case '/user':
			return searchOptions.user;
		case '/tool/manual':
			return searchOptions.manual;
		case '/history/tbm':
			return searchOptions.tbmHistory;
		case '/history/check':
			return searchOptions.checkHistory;
		case '/history/tborrow':
			return searchOptions.toolHistory;
		case '/history/treturn':
			return searchOptions.toolHistory;
		case '/task/info':
			return searchOptions.task;
		case '/education/tbm':
			return searchOptions.tbm;
		case '/education/check':
			return searchOptions.check;
		default:
			return searchOptions.defaultOptions ?? [];
	}
});

	onMounted(() => {
		const { key, value, startDate, endDate } = route.query;

		if (key) selectedKey.value = String(key);
		if (value) selectedValue.value = String(value);

		ensureDateQueryOnce();

		if (filter.value === false && startDate && endDate) {
			selectedDate.value = [
				new Date(String(startDate)),
				new Date(String(endDate)),
			];
		} else if (filter.value === false && (!startDate || !endDate)) {
			// Default calendar display to last 30 days
			const now = new Date();
			const start = new Date(now);
			start.setDate(now.getDate() - 30);
			selectedDate.value = [start, now];
		}
	});
watch(
	() => [route.query.startDate, route.query.endDate, filter.value],
	() => {
		ensureDateQueryOnce();
		// Sync calendar display with query when on history pages
		if (filter.value === false && route.query.startDate && route.query.endDate) {
			selectedDate.value = [
				new Date(String(route.query.startDate)),
				new Date(String(route.query.endDate)),
			];
		}
	},
	{ immediate: false },
);

watch(
	() => route.path,
	() => {
		selectedKey.value = '';
		selectedValue.value = '';
		selectedDate.value = [new Date(), new Date()];
	},
);

// 검색기능
function onSearch() {
	const nextQuery = {
		...route.query,
		key: selectedKey.value || undefined,
		value: selectedValue.value || undefined,
		page: 1,
	};

	if (filter.value === false) {
		// Keep query as date-only; the views will normalize to 00:00 ~ 23:59
		nextQuery.startDate = dateFormat(selectedDate.value[0]);
		nextQuery.endDate = dateFormat(selectedDate.value[1]);
	} else {
		delete nextQuery.startDate;
		delete nextQuery.endDate;
	}

	for (const k of Object.keys(nextQuery)) {
		const v = nextQuery[k];
		if (v === undefined || v === null || v === '') delete nextQuery[k];
	}

	router.replace({ path: route.path, query: nextQuery });
}

	function ensureDateQueryOnce() {
		if (filter.value !== false) return;
		const { startDate, endDate } = route.query;
		if (startDate && endDate) return;

		const now = new Date();
		const start = new Date(now);
		start.setDate(now.getDate() - 30);
		const s = dateFormat(start);
		const e = dateFormat(now);
		router.replace({
			path: route.path,
			query: {
				...route.query,
				startDate: s,
				endDate: e,
				page: route.query.page ?? 1,
			},
		});
	}
</script>

<template>
	<div class="search-bar" v-if="!divider">
		<div class="search-form">
			<SelectBox v-model="selectedKey" :options="seletedKeyOptions" />
			<TextField
				v-model="selectedValue"
				type="text"
				@enter="onSearch"
				placeholder="검색어를 입력하세요."
			>
			</TextField>
		</div>
		<div class="date-form">
			<DatePicker
				v-model:modelValue="selectedDate"
				@date-update="onSearch"
				v-if="filter === false"
			></DatePicker>
		</div>
	</div>
	<div class="divider" v-else></div>
</template>
