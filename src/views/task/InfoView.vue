<script setup>
import { useRoute, useRouter } from 'vue-router';
import { watch, computed, ref, onMounted, provide, inject } from 'vue';
import PaginateComponent from '@/components/PaginateComponent.vue';
import TableComponent from '@/components/TableComponent.vue';
import EditForm from '@/components/EditForm.vue';
import {
	transformColumnToRow,
	bindDataToColumns,
	bindDataToForm,
	formToData,
} from '@/utils';
import { useTaskMgmtTable } from '@/data/table/task-mgmt.table';
import { useTaskEditForm } from '@/data/form/task-edit.form';
import TASK_API from '@/api/task/info-task';
import { useAuthStore } from '@/store/auth';

// search bar 상위 컴포넌트 이벤트 처리
const props = defineProps({
	addTick: { type: Number, default: 0 },
	deleteTick: { type: Number, default: 0 },
});

watch(
	() => props.addTick,
	() => {
		Object.assign(taskForm, useTaskEditForm());
		taskForm.title = '현장 정보 추가';
		showModal.value = true;
	},
);

watch(
	() => props.deleteTick,
	async () => {
		if (selectedIds.value.length === 0) {
			triggerToast('삭제할 항목을 선택해주세요', 'danger');
			return;
		}
		try {
			await TASK_API.multiDelete(selectedIds.value);
			selectedIds.value = [];
			triggerToast('삭제가 완료되었습니다.', 'success');
		} catch (e) {
			triggerToast('삭제 중 오류가 발생했습니다', 'danger');
		}
		await fetchList({ navigateOnEmpty: true });
	},
);

// message toast
const showToast = inject('showToast');
const toastMessage = inject('toastMessage');
const toastType = inject('toastType');

function triggerToast(msg, type) {
	toastMessage.value = msg;
	toastType.value = type;
	showToast.value = true;
}

// store 호출
const auth = useAuthStore();

// router 호출
const route = useRoute();
const router = useRouter();

// table
const selectedIds = ref([]);
const state = ref([]);
const columns = useTaskMgmtTable();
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
	const navigateOnEmpty = opts.navigateOnEmpty ?? false;

	state.value = [];

	let resp;
	try {
		resp =
			key && value
				? await TASK_API.getList(page, key, value)
				: await TASK_API.getList(page);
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

	// 현재 페이지가 비었고 이전 페이지가 있으면 이동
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
	async ([key, value]) => {
		await fetchList(key, value);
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
	if (route.query.key && route.query.value) {
		await fetchList(route.query.key, route.query.value);
	} else {
		await fetchList();
	}
});

const goToPage = page => {
	router.replace({
		path: route.path,
		query: { ...route.query, page },
	});
};

function onPageClick(pageNum) {
	router.push({
		query: {
			...route.query,
			page: pageNum,
		},
	});
}

// edit
const detail = ref(null);
const showModal = ref(false);
const taskForm = useTaskEditForm();
provide('editForm', taskForm);

async function onEdit(row) {
	Object.assign(taskForm, useTaskEditForm());
	const res = await TASK_API.getDetail(row.id);
	detail.value = res;
	taskForm.content = bindDataToForm(taskForm.content, detail.value);
	taskForm.id = row.id;
	showModal.value = true;
}

async function onDelete(row) {
	try {
		await TASK_API.delete(row.id);
		triggerToast('삭제가 완료되었습니다.', 'success');
	} catch (e) {
		triggerToast('삭제 중 오류가 발생했습니다', 'danger');
	}
	await fetchList({ navigateOnEmpty: true });
}

async function save() {
	if (taskForm.id) {
		await TASK_API.update(taskForm.id, formToData(taskForm.content));
		showModal.value = false;
		triggerToast('수정이 완료되었습니다.', 'success');
	} else {
		await TASK_API.create(auth.user.companyId, formToData(taskForm.content));
		showModal.value = false;
		triggerToast('추가가 완료되었습니다.', 'success');
	}
	await fetchList();
}

async function AI() {
	taskForm.loading = true;
	const arr = taskForm.content;
	const find = k => arr.find(it => it?.key === k);
	const titleItem = find('title');
	const descriptionItem = find('description');
	const title = titleItem?.value ?? '';
	const description = descriptionItem?.value ?? '';

	arr.forEach(el => {
		if (el && 'value' in el) el.value = '';
	});

	const res = await TASK_API.generate({
		title,
		description,
	});
	titleItem.value = title;
	if (descriptionItem) {
		descriptionItem.value = res;
		taskForm.loading = false;
	} else {
		arr.push({ key: 'description', value: res });
		descriptionItem.value = description;
		taskForm.loading = false;
	}
}
</script>

<template>
	<TableComponent
		:columns="columns"
		:rows="rows"
		v-model:selected="selectedIds"
		@edit="onEdit"
		@delete="onDelete"
	></TableComponent>
	<section>
		<PaginateComponent
			:current-page="currentPage"
			:total-count="totalCount"
			:max-pages-shown="10"
			@pageClick="onPageClick"
		/>
	</section>
	<section>
		<EditForm
			v-model:show="showModal"
			:modalId="'editModal'"
			:title="taskForm.title"
			:buttonEnable="taskForm.buttonEnable"
			:content="taskForm.content"
			:loading="taskForm.loading"
			@save="save"
			@AI="AI"
		/>
	</section>
</template>
