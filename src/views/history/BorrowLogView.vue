<script setup>
import { useRoute, useRouter } from 'vue-router';
import { watch, computed, ref, onMounted, provide, inject } from 'vue';
import PaginateComponent from '@/components/PaginateComponent.vue';
import TableComponent from '@/components/TableComponent.vue';
import { transformColumnToRow, bindDataToColumns } from '@/utils';
import { useBorrowHistoryTable } from '@/data/table/borrow-history.table';
import BORROW_LOG_API from '@/api/history/borrow-history';

// message toast
const showToast = inject('showToast');
const toastMessage = inject('toastMessage');
const toastType = inject('toastType');

function triggerToast(msg, type) {
	toastMessage.value = msg;
	toastType.value = type;
	showToast.value = true;
}

// router 호출
const route = useRoute();
const router = useRouter();

// table
const state = ref([]);
const columns = useBorrowHistoryTable();
const columnsWithData = computed(() => bindDataToColumns(columns, state.value));
const rows = computed(() => transformColumnToRow(columnsWithData.value));

const normalizeList = resp => {
	const data = Array.isArray(resp) ? resp : resp?.data ?? [];
	const totalRaw = !Array.isArray(resp)
		? resp.total ??
		  resp.totalCount ??
		  resp?.meta?.total ??
		  resp?.pagination?.total
		: data.length;
	return { data, total: Number(totalRaw) || 0 };
};

async function fetchList(opts = {}) {
	const page = Number(opts.page ?? currentPage.value);
	const key = opts.key ?? route.query.key;
	const value = opts.value ?? route.query.value;
	const startDate = opts.startDate ?? route.query.startDate;
	const endDate = opts.endDate ?? route.query.endDate;
	const navigateOnEmpty = opts.navigateOnEmpty ?? false;

	state.value = [];

	let resp;
	try {
		resp =
			(key && value) || (startDate && endDate)
				? await BORROW_LOG_API.getList(page, key, value, 10, startDate, endDate)
				: [];
	} catch (e) {
		triggerToast('검색 중 오류가 발생했습니다', 'danger');
		totalCount.value = 0;
		return { data: [], total: 0 };
	}

	if (resp?.statusCode === 404 || resp?.status === 500) {
		if (page > 1) {
			goToPage(page - 1);
			return { data: [], total: 0 };
		}
		triggerToast(resp?.message ?? '검색 중 오류가 발생했습니다', 'danger');
		totalCount.value = 0;
		return { data: [], total: 0 };
	}

	const { data, total } = normalizeList(resp);

	if (navigateOnEmpty && page > 1 && data.length === 0) {
		goToPage(page - 1);
		return { data, total };
	}

	state.value = data;
	totalCount.value = total;
	return { data, total };
}

// pagination
const totalCount = ref(0);
const currentPage = computed(() => Number(route.query.page || 1));

watch(
	() => [
		route.query.key ?? '',
		route.query.value ?? '',
		route.query.page ?? '1',
	],
	async () => {
		await fetchList(route.query);
	},
	{ immediate: true },
);

onMounted(async () => {
	if (!route.query.page) {
		router.replace({
			path: route.path,
			query: {
				...route.query,
				page: 1,
			},
		});
	}
});

const goToPage = page => {
	router.replace({
		path: route.path,
		query: { ...route.query, page },
	});
};

// detail
function onPageClick(pageNum) {
	router.push({
		query: {
			...route.query,
			page: pageNum,
		},
	});
}
</script>

<template>
	<TableComponent :columns="columns" :rows="rows"></TableComponent>
	<section>
		<PaginateComponent
			:currentPage="currentPage"
			:totalCount="totalCount"
			:maxPagesShown="10"
			@pageClick="onPageClick"
		/>
	</section>
</template>
