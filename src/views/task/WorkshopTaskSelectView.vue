<script setup>
import { onMounted, ref, inject } from 'vue';
import SelectedList from '@/components/SelectedList.vue';
import CheckboxList from '@/components/CheckboxList.vue';
import WORKSHOP_API from '@/api/company/info-workshop';
import TASK_API from '@/api/task/info-task';
import EventButton from '@/components/EventButton.vue';

// message toast
const showToast = inject('showToast');
const toastMessage = inject('toastMessage');
const toastType = inject('toastType');

function triggerToast(msg, type) {
	toastMessage.value = msg;
	toastType.value = type;
	showToast.value = true;
}

// workshop
const workshopList = ref([]);
const workshopId = ref(null);
const workshopName = ref('');

const getWorkshopList = async (searchValue = '') => {
	const res = await WORKSHOP_API.getList(1, 'workshop.name', searchValue, 100);
	const rows = Array.isArray(res?.data) ? res.data : [];
	workshopList.value = rows.map(ws => ({ label: ws.name, value: ws.id }));
};

onMounted(() => {
	getWorkshopList();
});

const onWorkshopSearch = val => {
	workshopId.value = null;
	taskList.value = [];
	getWorkshopList(val);
};
const onWorkshopSelected = async id => {
	const res = await TASK_API.getListByWorkshopId(id);
	const rows = res.map(task => ({
		label: task.title,
		id: task.id,
		isActivated: task.isActivated,
	}));
	taskList.value = rows;
};

// task
const taskList = ref([]);
const taskTitle = ref('');

async function save() {
	const taskIds = taskList.value
		.filter(task => task.isActivated)
		.map(task => task.id);
	try {
		await WORKSHOP_API.updateTask(workshopId.value, {
			taskIds: taskIds,
		});
		triggerToast('수정이 완료되었습니다.', 'success');
	} catch (e) {
		triggerToast('수정 중 오류가 발생했습니다.', 'danger');
	}
}
</script>

<template>
	<div class="position-relative">
		<div class="workshop-task-select">
			<selected-list
				title="현장명"
				placeholder="현장명을 입력하세요."
				search-key="workshop.name"
				:items="workshopList"
				v-model:selected-value="workshopId"
				v-model:search-value="workshopName"
				@search="onWorkshopSearch"
				@select="onWorkshopSelected"
			/>
			<checkbox-list
				title="작업명"
				placeholder="작업명을 입력하세요."
				search-key="task.title"
				v-model:selected-value="taskList"
				v-model:search-value="taskTitle"
			/>
		</div>

		<event-button class="position-absolute end-0" type="save" @save="save" />
	</div>
</template>
