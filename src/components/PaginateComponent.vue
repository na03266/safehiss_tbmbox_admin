<script setup>
import { ref, watch } from 'vue';
import Paginate from 'vuejs-paginate-next';

const props = defineProps({
	currentPage: { type: Number, required: true },
	totalCount: { type: Number, required: true },
	maxPagesShown: { type: Number, default: 10 },
});

watch(
	() => props.totalCount,
	() => {
		pageCount.value = Math.ceil(props.totalCount / props.maxPagesShown);
		currentPage.value = props.currentPage;
	},
);

const emit = defineEmits(['pageClick']);

const currentPage = ref(props.currentPage);
const pageCount = ref(Math.ceil(props.totalCount / props.maxPagesShown));

function onPageClick(pageNum) {
	currentPage.value = pageNum;
	emit('pageClick', pageNum);
}
</script>

<template>
	<div class="pagination-container">
		<Paginate
			v-model="currentPage"
			:page-count="pageCount"
			:click-handler="onPageClick"
			:prev-text="'←'"
			:next-text="'→'"
			:container-class="'pagination'"
			:page-class="'page-item'"
			:page-link-class="'page-link'"
		/>
	</div>
</template>
