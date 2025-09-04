<template>
	<div id="app">
		<Sidebar />
		<div class="main-content">
			<TheView />
		</div>
	</div>
</template>

<script setup>
import Sidebar from '@/layout/default/SideNav.vue';
import TheView from '@/layout/default/DefaultView.vue';
</script>

<style>
#app {
	display: flex;
	min-height: 100vh;
}
</style>
