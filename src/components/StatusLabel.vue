<script setup>
const props = defineProps({ status: Boolean, text: String });
</script>

<template>
	<button class="btn" :class="props.status ? 'activate' : 'deactivate'">
		<span>{{ text }}</span>
	</button>
</template>

<style lang="scss" scoped></style>
