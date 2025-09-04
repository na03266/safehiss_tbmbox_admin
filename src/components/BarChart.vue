<script setup>
import { computed } from 'vue';
import { Bar } from 'vue-chartjs';
import {
	Chart as ChartJS,
	BarElement,
	CategoryScale,
	LinearScale,
	Tooltip,
	Legend,
	Title,
} from 'chart.js';

ChartJS.register(
	BarElement,
	CategoryScale,
	LinearScale,
	Tooltip,
	Legend,
	Title,
);

const props = defineProps({
	items: { type: Array, default: () => [] },
});

const toWeekdayShort = dateStr =>
	new Intl.DateTimeFormat('ko-KR', { weekday: 'short' }).format(
		new Date(`${dateStr}T00:00:00`),
	);
const toWeekdayLong = dateStr =>
	new Intl.DateTimeFormat('ko-KR', { weekday: 'long' }).format(
		new Date(`${dateStr}T00:00:00`),
	);

const labels = computed(() => props.items.map(i => toWeekdayShort(i.date)));
const tbm = computed(() => props.items.map(i => i?.noTbmCount ?? 0));
const checklist = computed(() => props.items.map(i => i?.noCheckCount ?? 0));

const data = computed(() => ({
	labels: labels.value,
	datasets: [
		{
			label: 'TBM',
			data: tbm.value,
			backgroundColor: '#4BB5A1',
			borderRadius: 4,
			borderSkipped: false,
			categoryPercentage: 0.8,
			barThickness: 18,
		},
		{
			label: '체크리스트',
			data: checklist.value,
			backgroundColor: '#64748B',
			borderRadius: 4,
			borderSkipped: false,
			categoryPercentage: 0.8,
			barThickness: 18,
		},
	],
}));

const options = computed(() => ({
	responsive: true,
	maintainAspectRatio: false,
	plugins: {
		legend: { display: true, position: 'bottom' },
		tooltip: {
			mode: 'index',
			intersect: false,
			callbacks: {
				title: items => {
					if (!items.length) return '';
					const idx = items[0].dataIndex;
					const raw = props.items[idx];
					return raw ? toWeekdayLong(raw.date) : '';
				},
				label: ctx => `${ctx.dataset.label}: ${ctx.parsed.y}명`,
			},
		},
	},
	scales: {
		x: { grid: { display: false } },
		y: {
			beginAtZero: true,
			ticks: { precision: 0 },
			grid: { drawBorder: false },
		},
	},
}));
</script>

<template>
	<div style="width: 100%; height: 260px">
		<Bar :data="data" :options="options" />
	</div>
</template>
