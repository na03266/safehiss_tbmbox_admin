<script setup>
import { useRoute, useRouter } from 'vue-router';
import { watch, computed, ref, onMounted, provide, inject } from 'vue';
import PaginateComponent from '@/components/PaginateComponent.vue';
import TableComponent from '@/components/TableComponent.vue';
import EditForm from '@/components/EditForm.vue';
import {
	bindDataToColumns,
	bindDataToForm,
	transformColumnToRow,
	formToData,
} from '@/utils';
import { useCheckMgmtTable } from '@/data/table/check-mgmt.table';
import { useCheckListEditForm } from '@/data/form/checklist-edit.form';
import { useAuthStore } from '@/store/auth';
import CHECKLIST_API from '@/api/education/check-education';
import TASK_API from '@/api/task/info-task';

// search bar 상위 컴포넌트 이벤트 처리
const props = defineProps({
	addTick: { type: Number, default: 0 },
	deleteTick: { type: Number, default: 0 },
});

watch(
	() => props.addTick,
	async () => {
		Object.assign(checklistForm, useCheckListEditForm());
		const taskRes = await CHECKLIST_API.getTaskList();

		const field = checklistForm.content.find(f => f.key === 'task.id');
		if (field) {
			field.options = (taskRes ?? []).map(ws => ({
				label: ws.title,
				value: String(ws.id),
			}));
			field.options.unshift({ label: '선택없음', value: null });
		}
		checklistForm.title = '체크리스트 추가';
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
			await CHECKLIST_API.multiDelete(selectedIds.value);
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
const columns = useCheckMgmtTable();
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
				? await CHECKLIST_API.getList(page, key, value)
				: await CHECKLIST_API.getList(page);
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
const checklistForm = useCheckListEditForm();
provide('editForm', checklistForm);

watch(
	() => checklistForm?.content?.find(f => f.key === 'task.id')?.value,
	async (newVal, oldVal) => {
		const taskField = checklistForm.content.find(f => f.key === 'task.id');
		if (taskField && !taskField.disable && newVal !== oldVal) {
			checklistForm.content.find(f => f.key === 'children').value = [];
		}
	},
	{ immediate: true },
);

async function onEdit(row) {
	Object.assign(checklistForm, useCheckListEditForm());
	const [taskRes, detailRes] = await Promise.all([
		TASK_API.getList(1, '', '', 100),
		CHECKLIST_API.getDetail(row.id),
	]);

	const field = checklistForm.content.find(f => f.key === 'task.id');
	if (field) {
		field.options = (taskRes?.data ?? []).map(ws => ({
			label: ws.title,
			value: ws.id,
		}));
		field.options.unshift({ label: '선택없음', value: null });
		field.disable = true;
	}
	if (detailRes?.taskId) detailRes.task = { id: detailRes.taskId };

	detail.value = detailRes;
	checklistForm.content = bindDataToForm(checklistForm.content, detail.value);
	checklistForm.id = row.id;

	showModal.value = true;
}

async function onDelete(row) {
	try {
		await CHECKLIST_API.delete(row.id);
		triggerToast('삭제가 완료되었습니다.', 'success');
	} catch (e) {
		triggerToast('삭제 중 오류가 발생했습니다', 'danger');
	}
	await fetchList({ navigateOnEmpty: true });
}

async function save() {
	const get = k => checklistForm.content.find(f => f.key === k)?.value;

	const taskVal = get('task.id');

	if (taskVal === null || taskVal === undefined || taskVal === '') {
		triggerToast('작업을 선택해주세요', 'danger');
		return;
	}

	if (checklistForm.id) {
		await CHECKLIST_API.update(
			checklistForm.id,
			formToData(checklistForm.content),
		);
		showModal.value = false;
		triggerToast('수정이 완료되었습니다.', 'success');
	} else {
		await CHECKLIST_API.create(formToData(checklistForm.content));
		showModal.value = false;
		triggerToast('추가가 완료되었습니다.', 'success');
	}
	await fetchList();
}

async function AI() {
	checklistForm.loading = true;

	const fields = checklistForm.content;
	const get = k => fields.find(it => it?.key === k);

	const idField = get('task.id');
	const childrenField = get('children');
	const noteField = get('note');

	const id = idField?.value ?? '';
	const children = childrenField?.value ?? '';
	const note = noteField?.value ?? '';

	if (id == null || id === undefined || id === '') {
		triggerToast('작업을 선택해주세요', 'danger');
		checklistForm.loading = false;
		return;
	}

	if (children.length === 0) {
		triggerToast('체크리스트를 한 개 이상 입력해주세요', 'danger');
		checklistForm.loading = false;
		return;
	}

	try {
		if (childrenField) childrenField.value = [];

		const res = await CHECKLIST_API.generate({ taskId: id, children, note });

		if (childrenField) {
			childrenField.value = res?.children ?? [];
		}
	} catch (e) {
		checklistForm.loading = false;
		triggerToast('AI 생성 중 오류가 발생했습니다', 'danger');
	} finally {
		checklistForm.loading = false;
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
			:title="checklistForm.title"
			:buttonEnable="checklistForm.buttonEnable"
			:content="checklistForm.content"
			@save="save"
			@AI="AI"
		/>
	</section>
</template>
