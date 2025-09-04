<script setup>
const props = defineProps({ title: { type: String, default: '' } });
</script>

<template>
	<div class="top-layout">
		<div class="card-title">{{ title }}</div>
		<div class="chart-tag-list">
			<div class="chart-tag">
				<div class="rounded-box tbm"></div>
				<span>TBM</span>
			</div>
			<div class="chart-tag">
				<div class="rounded-box checklist"></div>
				<span>체크리스트</span>
			</div>
		</div>
	</div>
	<slot name="bar-chart"></slot>
</template>
