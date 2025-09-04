<script setup>
import { useRoute } from 'vue-router';
import { computed, ref } from 'vue';
import SearchBar from '@/layout/default/SearchBarLayout.vue';
import EventButton from '@/components/EventButton.vue';
import { useAuthStore } from '@/store/auth';

const route = useRoute();

// 제목
const breadcrumbs = computed(() =>
	route.matched
		.filter(r => r.meta?.title)
		.map(r => r.meta.title)
		.join(' > '),
);

// store
const auth = useAuthStore();

// 버튼 제어
const addPaths = new Set([
	'/company/management/workshop',
	'/tool/manual',
	'/task/info',
	'/education/tbm',
	'/education/check',
]);

const deletePaths = new Set([
	'/company/management/info',
	'/company/management/workshop',
	'/user',
	'/tool/manual',
	'/task/info',
	'/education/tbm',
	'/education/check',
]);
const downloadPaths = auth.isMaster ? new Set([]) : new Set(['/tool/manual']);

const isAddBtnShow = computed(() => addPaths.has(route.path));
const isDeleteBtnShow = computed(() => deletePaths.has(route.path));
const isDownloadBtnShow = computed(() => downloadPaths.has(route.path));

const addTick = ref(0);
const deleteTick = ref(0);
const downloadTick = ref(0);

function onAddClick() {
	addTick.value++;
}
function onDeleteClick() {
	deleteTick.value++;
}
function onDownloadClick() {
	downloadTick.value++;
}
</script>

<template>
	<main>
		<div class="container">
			<div class="header" v-if="route.meta.title !== 'HOME'">
				<div class="top-header">
					<div class="nav-title">
						{{ route.meta.title }}
						<span class="breadcrumbs">{{ breadcrumbs }}</span>
					</div>
					<div class="btn-group">
						<EventButton
							v-if="isDownloadBtnShow"
							type="download"
							@download="onDownloadClick"
						/>
						<EventButton v-if="isAddBtnShow" type="add" @add="onAddClick" />
						<EventButton
							v-if="isDeleteBtnShow"
							type="delete"
							@delete="onDeleteClick"
						/>
					</div>
				</div>
				<SearchBar />
			</div>
			<div v-else class="header">
				<div class="top-header">
					<div class="nav-title">
						{{ route.meta.title }}
						<span class="breadcrumbs">SMART SAFE BOX</span>
					</div>
				</div>
				<SearchBar />
			</div>
			<RouterView v-slot="{ Component }">
				<component
					:is="Component"
					:add-tick="addTick"
					:delete-tick="deleteTick"
					:download-tick="downloadTick"
				/>
			</RouterView>
		</div>
	</main>
</template>
