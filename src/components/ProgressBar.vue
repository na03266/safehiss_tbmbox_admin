<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue';

const props = defineProps({
	percent: { type: Number, default: 20 }, // 목표 진행률 (0~100)
	duration: { type: Number, default: 50 }, // 애니메이션 시간(ms)
});

const progress = ref(0);
let rafId;

function animate(to, ms) {
	cancelAnimationFrame(rafId);
	const from = progress.value;
	const start = performance.now();

	const step = now => {
		const t = Math.min(1, (now - start) / ms);
		progress.value = Math.round(from + (to - from) * t);
		if (t < 1) rafId = requestAnimationFrame(step);
	};
	rafId = requestAnimationFrame(step);
}

onMounted(() => {
	animate(props.percent, props.duration);
});

onBeforeUnmount(() => {
	cancelAnimationFrame(rafId);
});
</script>

<template>
	<div class="progress-bar">
		<div class="progress-bar-fill" :style="{ width: progress + '%' }"></div>
	</div>
</template>
