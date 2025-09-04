<script setup>
const props = defineProps({ text: Array });
</script>

<template>
	<div class="card-check">
		<ul>
			<li v-for="item in props.text" :key="item" class="card-check-item">
				{{ item }}
			</li>
		</ul>
	</div>
</template>

<style lang="scss" scoped></style>
