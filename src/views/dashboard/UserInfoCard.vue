<script setup>
const props = defineProps({
	title: { type: String, default: '' },
	content: { type: String, default: '' },
	enabled: { type: Boolean, default: false },
});
</script>

<template>
	<div class="card-title" :class="enabled ? 'enabled' : 'disabled'">
		{{ title }}
	</div>
	<div class="card-content">
		{{ content }}<span class="card-sub-content"> 명</span>
	</div>
</template>
