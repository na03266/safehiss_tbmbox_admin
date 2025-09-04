<script setup>
import { onMounted, ref, inject } from 'vue';
import SelectedList from '@/components/SelectedList.vue';
import CheckboxList from '@/components/CheckboxList.vue';
import TASK_API from '@/api/task/info-task';
import TOOL_API from '@/api/tool/tool-manual';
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
const taskList = ref([]);
const taskId = ref(null);
const taskTitle = ref('');

const getTaskList = async (searchValue = '') => {
	const res = await TASK_API.getList(1, 'task.title', searchValue, 100);
	const rows = Array.isArray(res?.data) ? res.data : [];
	taskList.value = rows.map(ws => ({ label: ws.title, value: ws.id }));
};

onMounted(() => {
	getTaskList();
});

const onTaskSearch = val => {
	taskId.value = null;
	toolList.value = [];
	getTaskList(val);
};
const onTaskSelected = async id => {
	const res = await TOOL_API.getListBytaskId(id);
	const rows = res.map(tool => ({
		label: tool.name,
		id: tool.id,
		isActivated: tool.isActivated,
	}));
	toolList.value = rows;
};

// task
const toolList = ref([]);
const toolName = ref('');

async function save() {
	const toolIds = toolList.value
		.filter(task => task.isActivated)
		.map(task => task.id);
	try {
		await TASK_API.updateTool(taskId.value, {
			toolIds: toolIds,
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
				title="작업명"
				placeholder="작업명을 입력하세요."
				search-key="task.title"
				:items="taskList"
				v-model:selected-value="taskId"
				v-model:search-value="taskTitle"
				@search="onTaskSearch"
				@select="onTaskSelected"
			/>
			<checkbox-list
				title="장비명"
				placeholder="장비명을 입력하세요."
				search-key="tool.name"
				v-model:selected-value="toolList"
				v-model:search-value="toolName"
			/>
		</div>

		<event-button class="position-absolute end-0" type="save" @save="save" />
	</div>
</template>
