<script setup>
import { watch, ref, nextTick } from 'vue';
import { Modal } from 'bootstrap';
import COMPANY_API from '@/api/company/info-company';
import INTEGRATED_TOOL_API from '@/api/tool/integrated-tool-manual';

// modal 제어
const props = defineProps({
	show: Boolean,
	modalId: { type: String, default: 'searchModal' },
	placeholder: { type: String, default: '검색어를 입력하세요.' },
	selectType: { type: String, default: 'company' },
});
const emit = defineEmits(['update:show', 'selected']);

const modalRef = ref(null);
let modalInstance = null;

const initModal = () => {
	if (!modalInstance && modalRef.value) {
		modalInstance = new Modal(modalRef.value, {
			backdrop: 'static',
			focus: true,
		});

		modalRef.value.addEventListener('hidden.bs.modal', () => {
			emit('update:show', false);
			modalInstance = null;
		});
	}
};

watch(
	() => props.show,
	async val => {
		if (val) {
			await nextTick();
			initModal();
			modalInstance?.show();
		}
	},
);

// 검색 기능
const searchValue = ref('');
const searchList = ref([]);

async function search() {
	switch (props.selectType) {
		case 'company':
			searchList.value = await COMPANY_API.getList(
				1,
				'company.name',
				searchValue.value,
				100,
			);
			break;
		case 'integrated-tool':
			searchList.value = await INTEGRATED_TOOL_API.getList(
				1,
				'tool.name',
				searchValue.value,
				100,
			);
			console.log(searchList.value);
			break;
		// case 'task':
		// 	searchList.value = await TASK_API.getList(
		// 		1,
		// 		'task.name',
		// 		searchValue.value,
		// 		100,
		// 	);
		// 	break;
		default:
			searchList.value = [];
	}
}
async function selected(id) {
	emit('update:show', false);
	emit('selected', id);
	modalInstance?.hide();
}
</script>

<template>
	<div class="modal fade" :id="modalId" tabindex="-1" ref="modalRef">
		<div class="modal-dialog">
			<div class="modal-content">
				<div class="modal-header">
					<div class="search-form">
						<button class="btn icon" @click="search">
							<img src="@/assets/img/search_icon.svg" alt="search_icon" />
						</button>
						<input
							type="text"
							class="search-input"
							:placeholder="placeholder"
							@keyup.enter="search"
							v-model="searchValue"
						/>
						<button
							class="btn-close"
							data-bs-dismiss="modal"
							aria-label="Close"
						></button>
					</div>
				</div>
				<div class="modal-body">
					<ul class="search-list">
						<li
							v-for="item in searchList?.data"
							:key="item"
							@click="selected(item)"
						>
							{{ item.name }}
							<span v-if="item.address">{{
								item.address + ' ' + item.addressDetail
							}}</span>
						</li>
					</ul>
				</div>
			</div>
		</div>
	</div>
</template>
