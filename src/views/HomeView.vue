<script setup>
import { onMounted, ref, inject } from 'vue';
import { useRouter } from 'vue-router';
import TodayView from '@/views/dashboard/TodayInfoCard.vue';
import CircleChart from '@/components/CircleChart.vue';
import WorkshopToUserView from './dashboard/WorkshopToUserChart.vue';
import WaitingUserView from './dashboard/WaitingUserInfoList.vue';
import WeekIncompleteUserView from './dashboard/WeekIncompleteUserChart.vue';
import BarChart from '@/components/BarChart.vue';
import UserInfoCard from './dashboard/UserInfoCard.vue';
import LoadingComponent from '@/components/LoadingComponent.vue';
import { API_LIST, sendGet } from '@/api/http';
import { isErrorCode, numberFormat } from '@/utils';

// message toast
const showToast = inject('showToast');
const toastMessage = inject('toastMessage');
const toastType = inject('toastType');

function triggerToast(msg, type) {
	toastMessage.value = msg;
	toastType.value = type;
	showToast.value = true;
}

// data
const data = ref({});
const loading = ref(true);

onMounted(() => {
	getData();
});

async function getData() {
	loading.value = true;
	const result = await sendGet(API_LIST.DASHBOARD);
	if (isErrorCode(result.statusCode)) {
		triggerToast(result.message, 'danger');
		return;
	}
	loading.value = false;
	data.value = result;
	return result;
}
</script>

<template>
	<section>
		<div class="dashboard">
			<div class="card stat1">
				<loading-component v-if="loading"></loading-component>
				<today-view
					title="금일 TBM"
					subTitle="전체 대비 완료 현황"
					:count="data.tbm?.count ?? 0"
					:total="data.tbm?.total ?? 0"
				>
					<template #circle-chart>
						<circle-chart :percent="data.tbm?.percent ?? 0" />
					</template>
				</today-view>
			</div>
			<div class="card stat2">
				<loading-component v-if="loading"></loading-component>
				<today-view
					title="금일 체크리스트"
					subTitle="전체 대비 완료 현황"
					:count="data.check?.count ?? 0"
					:total="data.check?.total ?? 0"
				>
					<template #circle-chart>
						<circle-chart :percent="data.check?.percent ?? 0" fg="#64748B" />
					</template>
				</today-view>
			</div>
			<div class="card progress">
				<loading-component v-if="loading"></loading-component>
				<workshop-to-user-view
					title="현장별 인원 현황"
					v-model:modal-value="data.workshopStats"
				>
				</workshop-to-user-view>
			</div>
			<div class="card queue">
				<loading-component v-if="loading"></loading-component>
				<waiting-user-view
					title="대기중인 회원"
					:disabled-user-count="data.disabledUser ?? 0"
					v-model:model-value="data.pendingUsers"
				/>
			</div>
			<div class="card chart">
				<loading-component v-if="loading"></loading-component>
				<week-incomplete-user-view title="주간 미완료 인원 현황">
					<template #bar-chart>
						<bar-chart :items="data.weeklyIncomplete" />
					</template>
				</week-incomplete-user-view>
			</div>
			<div class="card kpi kpi1">
				<loading-component v-if="loading"></loading-component>
				<user-info-card
					title="활성 회원"
					:enabled="true"
					:content="numberFormat(data.enabledUser)"
				/>
			</div>
			<div class="card kpi kpi2">
				<loading-component v-if="loading"></loading-component>
				<user-info-card
					title="비활성 회원"
					:enabled="false"
					:content="numberFormat(data.disabledUser)"
				/>
			</div>
		</div>
	</section>
</template>
