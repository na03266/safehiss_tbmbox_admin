<template>
	<button
		v-if="buttonInfo"
		:class="[buttonInfo.iconOnly ? 'icon-btn' : 'btn', type]"
		@click="$emit(buttonInfo.emit)"
	>
		<!-- 아이콘 -->
		<template v-if="buttonInfo.icon">
			<i v-if="buttonInfo.icon.startsWith('bi')" :class="buttonInfo.icon"></i>
			<img v-else :src="buttonInfo.icon" :alt="buttonInfo.alt" />
		</template>
		<!-- 텍스트 -->
		<span v-if="!buttonInfo.iconOnly">{{ buttonInfo.label }}</span>
	</button>
</template>

<script setup>
import { computed } from 'vue';
const props = defineProps({ type: String });

const buttonMap = {
	delete: { label: '삭제', icon: 'bi bi-dash', emit: 'delete' },
	add: { label: '추가', icon: 'bi bi-plus', emit: 'add' },
	filter: {
		label: '필터',
		icon: new URL('../assets/img/filter_icon.svg', import.meta.url).href,
		alt: 'filter_icon',
		emit: 'filter',
	},
	save: { label: '저장', emit: 'save' },
	search: { label: '검색', emit: 'search' },
	cancel: { label: '취소', emit: 'cancel' },
	download: {
		label: '불러오기',
		icon: new URL('../assets/img/download_icon.svg', import.meta.url).href,
		alt: 'download_icon',
		emit: 'download',
	},
	edit: {
		icon: new URL('../assets/img/edit_icon.svg', import.meta.url).href,
		alt: 'edit',
		emit: 'edit',
		iconOnly: true,
	},
	iconDelete: {
		icon: new URL('../assets/img/delete_icon.svg', import.meta.url).href,
		alt: 'delete',
		emit: 'iconDelete',
		iconOnly: true,
	},
	detail: {
		icon: new URL('../assets/img/detail_icon.svg', import.meta.url).href,
		alt: 'detail',
		emit: 'detail',
		iconOnly: true,
	},
	AI: {
		icon: new URL('../assets/img/chatgpt_icon.svg', import.meta.url).href,
		alt: 'AI',
		emit: 'AI',
	},
	reset: {
		label: '초기화',
		emit: 'reset',
	},
};

const buttonInfo = computed(() => buttonMap[props.type]);
</script>
