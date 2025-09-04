<script setup>
const props = defineProps({ text: String, type: String });
</script>

<template>
	<div class="card-text">
		<pre>{{ props.text }}</pre>
	</div>
</template>

<style lang="scss" scoped></style>
