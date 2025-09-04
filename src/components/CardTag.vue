<script setup>
const props = defineProps({ text: Array });
</script>

<template>
	<div class="card-tag">
		<span v-for="tag in props.text" :key="tag">{{ tag.name }}</span>
	</div>
</template>

<style lang="scss" scoped></style>
