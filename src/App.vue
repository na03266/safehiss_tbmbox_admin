<script setup>
import { provide, ref } from 'vue';
import MessageToast from '@/components/MessageToast.vue';

const showToast = ref(false);
const toastMessage = ref('');
const toastType = ref('');

provide('showToast', showToast);
provide('toastMessage', toastMessage);
provide('toastType', toastType);
</script>

<template>
	<MessageToast
		v-model:show="showToast"
		:message="toastMessage"
		:type="toastType"
	/>
	<RouterView />
</template>

<style>
#app {
	display: flex;
	min-height: 100vh;
}
</style>
