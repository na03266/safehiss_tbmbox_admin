<script setup>
import { computed, defineModel } from 'vue';
import StatusLabel from '@/components/StatusLabel.vue';
import EventButton from '@/components/EventButton.vue';

const props = defineProps({
	columns: Array,
	rows: { type: Array, default: () => [] },
	checkKey: { type: String, default: 'id' },
});

const emit = defineEmits(['edit', 'delete', 'detail']);

const selected = defineModel('selected', { type: Array, default: [] });

const allChecked = computed(
	() =>
		props.rows.length > 0 &&
		props.rows.every(r => selected.value.includes(r[props.checkKey])),
);
const someChecked = computed(
	() =>
		props.rows.some(r => selected.value.includes(r[props.checkKey])) &&
		!allChecked.value,
);

// 전체 선택/해제
function toggleAll(e) {
	if (e.target.checked) {
		selected.value = props.rows.map(r => r[props.checkKey]);
	} else {
		selected.value = [];
	}
}

// 행 체크 토글(개별)
function toggleRow(id, checked) {
	const set = new Set(selected.value);
	if (checked) set.add(id);
	else set.delete(id);
	selected.value = Array.from(set);
}
</script>

<template>
	<table class="table">
		<thead>
			<tr>
				<th
					v-for="(column, index) in props.columns"
					:key="index"
					:style="{ width: column.width }"
					:class="column.type"
				>
					<template v-if="column.type === 'check'">
						<input
							class="form-check-input"
							type="checkbox"
							:checked="allChecked"
							@change="toggleAll"
							:indeterminate="someChecked"
						/>
					</template>
					<template v-else>
						<span>{{ column.name }}</span>
					</template>
				</th>
			</tr>
		</thead>
		<tbody v-if="props.rows.length > 0">
			<tr v-for="(row, rowIndex) in props.rows" :key="rowIndex">
				<td
					v-for="(column, colIndex) in props.columns"
					:key="colIndex"
					:style="{ width: column.width }"
					:class="column.type"
				>
					<template v-if="column.type === 'check'">
						<input
							class="form-check-input"
							type="checkbox"
							:checked="selected.includes(row[checkKey])"
							@change="e => toggleRow(row[checkKey], e.target.checked)"
						/>
					</template>

					<template v-else-if="column.type === 'isActivated'">
						<StatusLabel
							:status="row[column.key]"
							:text="row[column.key] ? '활성화' : '비활성화'"
						/>
					</template>

					<template v-else-if="column.type === 'isCabinet'">
						<StatusLabel
							:status="row[column.key]"
							:text="row[column.key] ? '보유' : '미보유'"
						/>
					</template>

					<template v-else-if="column.type === 'isManual'">
						<StatusLabel
							:status="row[column.key]"
							:text="row[column.key] ? '등 록' : '미등록'"
						/>
					</template>

					<template v-else-if="column.type === 'edit'">
						<EventButton type="edit" @click="$emit('edit', row)" />
					</template>

					<template v-else-if="column.type === 'delete'">
						<EventButton type="iconDelete" @click="$emit('delete', row)" />
					</template>

					<template v-else-if="column.type === 'detail'">
						<EventButton type="detail" @click="$emit('detail', row)" />
					</template>

					<template v-else>
						{{ row[column.key] }}
					</template>
				</td>
			</tr>
		</tbody>
		<tbody v-else class="no-data">
			<tr>
				<td :colspan="props.columns.length">조회되는 데이터가 없습니다.</td>
			</tr>
		</tbody>
	</table>
</template>
