<script setup>
import { useRoute, useRouter } from 'vue-router';
import { watch, computed, ref, onMounted, provide, inject } from 'vue';
import PaginateComponent from '@/components/PaginateComponent.vue';
import TableComponent from '@/components/TableComponent.vue';
import EditForm from '@/components/EditForm.vue';
import {
	bindDataToColumns,
	transformColumnToRow,
	bindDataToForm,
	formToData,
} from '@/utils';
import { useTbmMgmtTable } from '@/data/table/tbm-mgmt.table';
import { useTbmEditForm } from '@/data/form/tbm-edit.form';
import TBM_API from '@/api/education/tbm-education';
import WORKSHOP_API from '@/api/company/info-workshop';
import TASK_API from '@/api/task/info-task';
import { useAuthStore } from '@/store/auth';

// search bar 상위 컴포넌트 이벤트 처리
const props = defineProps({
	addTick: { type: Number, default: 0 },
	deleteTick: { type: Number, default: 0 },
});

watch(
	() => props.addTick,
	async () => {
		Object.assign(tbmForm, useTbmEditForm());
		const workshopsRes = await WORKSHOP_API.getList(1, '', '', 100);

		const field = tbmForm.content.find(f => f.key === 'workshop.id');
		if (field) {
			field.options = (workshopsRes?.data ?? []).map(ws => ({
				label: ws.name,
				value: String(ws.id),
			}));
			field.options.unshift({ label: '선택없음', value: null });
		}

		tbmForm.title = 'TBM 교육 추가';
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
			await TBM_API.multiDelete(selectedIds.value);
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
const columns = useTbmMgmtTable();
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
				? await TBM_API.getList(page, key, value)
				: await TBM_API.getList(page);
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
const tbmForm = useTbmEditForm();
provide('editForm', tbmForm);

watch(
	() => tbmForm?.content?.find(f => f.key === 'workshop.id')?.value,
	async (workshopId, _old, onCleanup) => {
		const taskField = tbmForm?.content?.find(f => f.key === 'task.id');
		if (!workshopId) {
			if (taskField) taskField.options = [];
			return;
		}

		let cancelled = false;
		onCleanup?.(() => {
			cancelled = true;
		});

		try {
			const res = await WORKSHOP_API.getDetail(workshopId);

			const list = Array.isArray(res.tasks) ? res.tasks : res.tasks?.data ?? [];

			const options = list
				.map(task => ({
					id: Number(task?.id),
					label: String(task?.title ?? ''),
					value: Number(task?.id),
					isActivated: Boolean(task?.isActivated),
				}))
				.filter(o => Number.isFinite(o.id));

			if (cancelled) return;

			if (taskField) {
				taskField.options = options;

				if (!Array.isArray(taskField.value) || taskField.value.length === 0) {
					taskField.value = options
						.filter(o => o.isActivated)
						.map(o => o.value);
				}
			}
		} catch (e) {
			console.error('[TASK_API.getListByWorkshopId] failed:', e);
			if (taskField) taskField.options = [];
		}
	},
	{ immediate: true },
);

async function onEdit(row) {
	Object.assign(tbmForm, useTbmEditForm());
	const [workshopsRes, detailRes] = await Promise.all([
		WORKSHOP_API.getList(1, '', '', 100),
		TBM_API.getDetail(row.id),
	]);

	const field = tbmForm.content.find(f => f.key === 'workshop.id');
	if (field) {
		field.options = (workshopsRes?.data ?? []).map(ws => ({
			label: ws.name,
			value: String(ws.id),
		}));
		field.options.unshift({ label: '선택없음', value: null });
	}
	if (detailRes?.workshopId) detailRes.workshop = { id: detailRes.workshopId };
	if (detailRes?.tasks) detailRes.task = { id: detailRes.tasks.map(t => t.id) };

	detail.value = detailRes;
	tbmForm.content = bindDataToForm(tbmForm.content, detail.value);
	tbmForm.id = row.id;

	showModal.value = true;
}

async function onDelete(row) {
	try {
		await TBM_API.delete(row.id);
		triggerToast('삭제가 완료되었습니다.', 'success');
	} catch (e) {
		triggerToast('삭제 중 오류가 발생했습니다', 'danger');
	}
	await fetchList({ navigateOnEmpty: true });
}

async function save() {
	const get = k => tbmForm.content.find(f => f.key === k)?.value;

	const workshopVal = get('workshop.id');
	const taskVal = get('task.id');

	if (workshopVal === null || workshopVal === undefined || workshopVal === '') {
		triggerToast('현장을 선택해주세요', 'danger');
		return;
	}

	if (!Array.isArray(taskVal) || taskVal.length === 0) {
		triggerToast('작업을 선택해주세요', 'danger');
		return;
	}

	if (tbmForm.id) {
		await TBM_API.update(tbmForm.id, formToData(tbmForm.content));
		showModal.value = false;
		triggerToast('수정이 완료되었습니다.', 'success');
	} else {
		await TBM_API.create(formToData(tbmForm.content));
		showModal.value = false;
		triggerToast('추가가 완료되었습니다.', 'success');
	}
	await fetchList();
}

async function AI() {
	tbmForm.loading = true;

	const fields = tbmForm.content;
	const get = k => fields.find(it => it?.key === k);

	const titleField = get('title');
	const contentField = get('content');

	const title = titleField?.value ?? '';
	const content = contentField?.value ?? '';

	if (title === '') {
		triggerToast('제목을 입력해주세요', 'danger');
		tbmForm.loading = false;
		return;
	}

	if (contentField) contentField.loading = true;

	try {
		if (contentField) contentField.value = '';

		const res = await TBM_API.generate({ title, content });

		if (contentField) {
			contentField.value = typeof res === 'string' ? res : res?.content ?? '';
		}
	} catch (e) {
		contentField.loading = false;
		triggerToast('AI 생성 중 오류가 발생했습니다', 'danger');
	} finally {
		if (contentField) contentField.loading = false;
		tbmForm.loading = false;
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
			:title="tbmForm.title"
			:buttonEnable="tbmForm.buttonEnable"
			:content="tbmForm.content"
			@save="save"
			@AI="AI"
		/>
	</section>
</template>
