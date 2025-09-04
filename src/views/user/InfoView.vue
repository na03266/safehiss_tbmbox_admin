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
import { useUserMgmtTable } from '@/data/table/user-mgmt.table';
import { useUserEditForm } from '@/data/form/user-edit.form';
import USER_API from '@/api/user/user';
import WORKSHOP_API from '@/api/company/info-workshop';
import { useAuthStore } from '@/store/auth';
import { getUserRoleOptions } from '@/type/user/user-role.enum';

// search bar 상위 컴포넌트 이벤트 처리
const props = defineProps({
	addTick: { type: Number, default: 0 },
	deleteTick: { type: Number, default: 0 },
});

watch(
	() => props.deleteTick,
	async () => {
		if (selectedIds.value.length === 0) {
			triggerToast('삭제할 항목을 선택해주세요', 'danger');
			return;
		}
		try {
			await USER_API.multiDelete(selectedIds.value);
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
const columns = useUserMgmtTable();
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
				? await USER_API.getList(page, key, value)
				: await USER_API.getList(page);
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
const userForm = useUserEditForm();
provide('editForm', userForm);

async function onEdit(row) {
	Object.assign(userForm, useUserEditForm());

	const userRoleOption = getUserRoleOptions(auth.user.role);

	const [workshopsRes, detailRes] = await Promise.all([
		WORKSHOP_API.getList(1, '', '', 100),
		USER_API.getDetail(row.id),
	]);

	userForm.content.find(f => f.key === 'role').options = userRoleOption;

	const field = userForm.content.find(f => f.key === 'workshop.id');
	if (field) {
		field.options = (workshopsRes?.data ?? []).map(ws => ({
			label: ws.name,
			value: String(ws.id),
		}));
		field.options.unshift({ label: '선택없음', value: null });
	}
	detailRes.workshop =
		detailRes.workshop === null ? { id: null } : detailRes.workshop;

	detail.value = detailRes;
	userForm.content = bindDataToForm(userForm.content, detail.value);
	userForm.id = row.id;

	showModal.value = true;
}

async function onDelete(row) {
	try {
		await USER_API.delete(row.id);
		triggerToast('삭제가 완료되었습니다.', 'success');
	} catch (e) {
		triggerToast('삭제 중 오류가 발생했습니다', 'danger');
	}
	await fetchList({ navigateOnEmpty: true });
}

async function save() {
	if (userForm.id) {
		const res = await USER_API.update(
			userForm.id,
			formToData(userForm.content),
		);
		showModal.value = false;
		if (res) triggerToast('수정이 완료되었습니다.', 'success');
	} else {
		const res = await USER_API.create(
			auth.user.companyId,
			formToData(userForm.content),
		);
		showModal.value = false;
		if (res) triggerToast('추가가 완료되었습니다.', 'success');
	}
	await fetchList();
}

async function reset(params) {
	const res = await USER_API.resetPassword(params);
	alert('초기 비밀번호로 세팅되었습니다. 비밀번호: ' + res.password);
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
			:title="userForm.title"
			:buttonEnable="userForm.buttonEnable"
			:content="userForm.content"
			@save="save"
			@reset="reset"
		/>
	</section>
</template>
