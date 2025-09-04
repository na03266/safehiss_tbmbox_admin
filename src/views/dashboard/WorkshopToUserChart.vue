<script setup>
import ProgressBar from '@/components/ProgressBar.vue';
const props = defineProps({
	title: { type: String, default: '' },
	modalValue: { type: Array, default: () => [] },
});
</script>

<template>
	<div class="top-layout">
		<div class="card-title">{{ title }}</div>
		<div class="chart-tag-list">
			<div class="chart-tag">
				<div class="rounded-box active"></div>
				<span>활성화</span>
			</div>
			<div class="chart-tag">
				<div class="rounded-box inactive"></div>
				<span>비활성화</span>
			</div>
		</div>
	</div>
	<div class="workshop-list">
		<div
			class="workshop-item"
			v-for="item in modalValue"
			:key="item.workshopId"
		>
			<div class="workshop-name">{{ item.workshopName }}</div>
			<progress-bar :percent="item.activePercent" />
			<div class="progress-info">
				<span>활성: {{ item.activeCount }}</span>
				<span>비활성: {{ item.inactiveCount }}</span>
			</div>
		</div>
	</div>
</template>
