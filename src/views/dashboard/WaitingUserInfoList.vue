<script setup>
import StatusLabel from '@/components/StatusLabel.vue';

const props = defineProps({
	title: { type: String, default: '' },
	disabledUserCount: { type: String, default: '' },
	modelValue: { type: Array, default: () => [] },
});
</script>

<template>
	<div class="top-layout">
		<div class="card-title">{{ title }}</div>
		<div class="waiting-user-count">{{ disabledUserCount }}명</div>
	</div>
	<div class="waiting-user-list">
		<div
			class="waiting-user-item"
			v-for="(item, index) in modelValue"
			:key="index"
		>
			<div class="waiting-user-info">
				<div class="waiting-user-name">{{ item.name }}</div>
				<div class="waiting-user-company">{{ item.workshopName }}</div>
			</div>
			<status-label
				:status="item.isActivated"
				:text="item.isActivated ? '활성화' : '비활성화'"
			/>
		</div>
	</div>
	<router-link to="/user" class="btn full">전체보기</router-link>
</template>
