<script setup>
import { useRoute, useRouter } from 'vue-router';
import { watch, computed, ref, onMounted, provide, inject } from 'vue';
import PaginateComponent from '@/components/PaginateComponent.vue';
import TableComponent from '@/components/TableComponent.vue';
import EditForm from '@/components/EditForm.vue';
import {
	transformColumnToRow,
	bindHistoryDataToForm,
	bindDataToColumns,
} from '@/utils';
import { useCheckHistoryTable } from '@/data/table/check-history.table';
import { useCheckHistoryForm } from '@/data/form/checklist-history.form';
import CHECKLIST_LOG_API from '@/api/history/check-history';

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
const columns = useCheckHistoryTable();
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
	const startDateRaw = opts.startDate ?? route.query.startDate;
	const endDateRaw = opts.endDate ?? route.query.endDate;
	const navigateOnEmpty = opts.navigateOnEmpty ?? false;

	// Normalize date range to full-day bounds when only a date is provided
	const onlyDateRe = /^(\d{4})-(\d{2})-(\d{2})(?:[T\s]?\d{0,2}:?\d{0,2}(?::?\d{0,2})?)?$/;
	const hasTime = v => typeof v === 'string' && /\d{2}:\d{2}/.test(v);
	const toStartOfDay = v => `${v.slice(0, 10)} 00:00`;
	const toEndOfDay = v => `${v.slice(0, 10)} 23:59`;

	let startDate = startDateRaw;
	let endDate = endDateRaw;
	if (typeof startDate === 'string' && onlyDateRe.test(startDate) && !hasTime(startDate)) {
		startDate = toStartOfDay(startDate);
	}
	if (typeof endDate === 'string' && onlyDateRe.test(endDate) && !hasTime(endDate)) {
		endDate = toEndOfDay(endDate);
	}

	// If normalization changed query values, update the route once to keep consistency
	if ((startDateRaw && startDate !== startDateRaw) || (endDateRaw && endDate !== endDateRaw)) {
		router.replace({ path: route.path, query: { ...route.query, startDate, endDate } });
	}

	state.value = [];

	let resp;
	try {
		resp =
			(key && value) || (startDate && endDate)
				? await CHECKLIST_LOG_API.getList(
					page,
					key,
					value,
					10,
					startDate,
					endDate,
			  )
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
		route.query.startDate ?? '',
		route.query.endDate ?? '',
		route.query.page ?? '1',
	],
	async () => {
		await fetchList(route.query);
	},
	{ immediate: true },
);

onMounted(async () => {
	const q = route.query || {};
	const now = new Date();
	const toYMD = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
	const thirtyDaysAgo = new Date(now);
	thirtyDaysAgo.setDate(now.getDate() - 30);
	const startDate = q.startDate || `${toYMD(thirtyDaysAgo)} 00:00`;
	const endDate = q.endDate || `${toYMD(now)} 23:59`;

	if (!q.page || !q.startDate || !q.endDate) {
		router.replace({
			path: route.path,
			query: {
				...q,
				page: Number(q.page || 1),
				startDate,
				endDate,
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

// detail
const showModal = ref(false);
const checkHistoryForm = useCheckHistoryForm();
provide('editForm', checkHistoryForm);

async function onDetail(row) {
	Object.assign(checkHistoryForm, useCheckHistoryForm());
	checkHistoryForm.id = row.id;
	const res = await CHECKLIST_LOG_API.getDetail(row.id);
	checkHistoryForm.content = bindHistoryDataToForm(
		checkHistoryForm.content,
		res,
	);

	showModal.value = true;
}
</script>

<template>
	<TableComponent
		:columns="columns"
		:rows="rows"
		@detail="onDetail"
	></TableComponent>
	<section>
		<PaginateComponent
			:currentPage="currentPage"
			:totalCount="totalCount"
			:maxPagesShown="10"
			@pageClick="onPageClick"
		/>
	</section>
	<section>
		<EditForm
			v-model:show="showModal"
			:modalId="'editModal'"
			:title="checkHistoryForm.title"
			:buttonEnable="checkHistoryForm.buttonEnable"
			:content="checkHistoryForm.content"
		/>
	</section>
</template>
