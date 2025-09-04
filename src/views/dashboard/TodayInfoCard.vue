<script setup>
import { ref } from 'vue';

const props = defineProps({
	title: { type: String, default: '' },
	subTitle: { type: String, default: '' },
	count: { type: String, default: '' },
	total: { type: String, default: '' },
});
</script>

<template>
	<div class="left-layout">
		<div class="card-title">{{ title }}</div>
		<div class="card-sub-title">{{ subTitle }}</div>
		<div class="text">{{ count + ' / ' + total }}</div>
	</div>
	<div class="right-layout">
		<slot name="circle-chart"></slot>
	</div>
</template>
