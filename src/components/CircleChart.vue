<!-- src/components/CircleChart.vue -->
<script setup>
import { computed } from 'vue';
import { Doughnut } from 'vue-chartjs';
import { Chart as ChartJS, ArcElement, Tooltip, Legend, Title } from 'chart.js';

ChartJS.register(ArcElement, Tooltip, Legend, Title);

const props = defineProps({
	percent: { type: Number, default: 0 }, // 0~100
	size: { type: Number, default: 100 }, // px
	fg: { type: String, default: '#4BB5A1' }, // 진행 색
	bg: { type: String, default: '#E7E9ED' }, // 배경 색
	cutout: { type: [String, Number], default: '80%' },
	fontColor: { type: String, default: '#333' },
	fontWeight: { type: String, default: '600' },
});

const chartData = computed(() => ({
	labels: ['진행', '잔여'],
	datasets: [
		{
			data: [
				Math.max(0, Math.min(100, props.percent)),
				100 - Math.max(0, Math.min(100, props.percent)),
			],
			backgroundColor: [props.fg, props.bg],
			borderWidth: 0,
		},
	],
}));

const chartOptions = computed(() => ({
	responsive: true,
	maintainAspectRatio: false,
	cutout: props.cutout,
	plugins: {
		legend: { display: false },
		tooltip: { enabled: false },
	},
}));

const centerTextPlugin = {
	id: 'centerText',
	beforeDraw(chart) {
		const { ctx, chartArea } = chart;
		if (!chartArea) return;
		const { top, bottom, left, right } = chartArea;
		const width = right - left;
		const height = bottom - top;

		ctx.save();
		const fontSize = Math.max(12, height * 0.23);
		ctx.font = `${props.fontWeight} ${fontSize}px system-ui, -apple-system, Segoe UI, Roboto, sans-serif`;
		ctx.fillStyle = props.fontColor;
		ctx.textAlign = 'center';
		ctx.textBaseline = 'middle';
		ctx.fillText(
			`${Math.round(Math.max(0, Math.min(100, props.percent)))}%`,
			left + width / 2,
			top + height / 2,
		);
		ctx.restore();
	},
};
</script>

<template>
	<div class="chart-wrap" :style="{ width: size + 'px', height: size + 'px' }">
		<Doughnut
			:data="chartData"
			:options="chartOptions"
			:plugins="[centerTextPlugin]"
		/>
	</div>
</template>
