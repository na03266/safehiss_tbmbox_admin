import { createRouter, createWebHistory } from 'vue-router';
import HomeView from '@/views/HomeView.vue';
import MainView from '@/layout/default/MainView.vue';
import AuthView from '@/layout/auth/AuthView.vue';
import LoginView from '@/views/auth/LoginView.vue';
import CompanyRegisterView from '@/views/auth/CompanyRegisterView.vue';
import UserRegisterView from '@/views/auth/UserRegisterView.vue';
import InfoCompanyView from '@/views/company/InfoView.vue';
import InfoUserView from '@/views/user/InfoView.vue';
import WorkshopView from '@/views/company/WorkshopView.vue';
import TbmHistoryView from '@/views/history/TbmLogView.vue';
import CheckHistoryView from '@/views/history/ChecklistLogView.vue';
import BorrowHistoryView from '@/views/history/BorrowLogView.vue';
import ReturnHistoryView from '@/views/history/ReturnLogView.vue';
import ToolManualMgmtView from '@/views/tool/ManualView.vue';
import InfoTaskView from '@/views/task/InfoView.vue';
import TbmMgmtView from '@/views/education/TbmView.vue';
import CheckMgmtView from '@/views/education/ChecklistView.vue';
import WorkshopTaskSelectView from '@/views/task/WorkshopTaskSelectView.vue';
import TaskToolSelectView from '@/views/task/TaskToolSelectView.vue';

const routes = [
	{
		path: '/auth',
		redirect: '/auth/login',
		component: AuthView,
		children: [
			{
				path: 'login',
				name: 'login',
				meta: { title: '로그인' },
				component: LoginView,
			},
			{
				path: 'company/register',
				name: 'COMPANYREGISTER',
				meta: { title: '회사 등록' },
				component: CompanyRegisterView,
			},
			{
				path: 'user/register',
				name: '회원 등록',
				meta: { title: '회원 등록' },
				component: UserRegisterView,
			},
		],
	},
	{
		path: '/',
		meta: { title: 'HOME' },
		component: MainView,
		redirect: '/index',
		children: [
			{
				path: '/index',
				name: '홈',
				meta: { title: 'HOME' },
				component: HomeView,
			},
			{
				path: '/company/management',
				name: '회사관리',
				redirect: '/company/management/info',
				meta: { title: '회사 관리' },
				children: [
					{
						path: 'info',
						name: '회사 정보 관리',
						meta: { title: '회사 정보 관리' },
						component: InfoCompanyView,
					},
					{
						path: 'workshop',
						name: '현장 정보 관리',
						meta: { title: '현장 정보 관리' },
						component: WorkshopView,
					},
				],
			},
			{
				path: '/user',
				name: '회원 관리',
				meta: { title: '회원 관리' },
				component: InfoUserView,
			},
			{
				path: '/history',
				name: '이력 관리',
				meta: { title: '이력 관리' },
				redirect: '/history/tbm',
				children: [
					{
						path: 'tbm',
						name: 'TBM 기록',
						meta: { title: 'TBM 기록' },
						component: TbmHistoryView,
					},
					{
						path: 'check',
						name: '체크리스트 기록',
						meta: { title: '체크리스트 기록' },
						component: CheckHistoryView,
					},
					{
						path: 'tborrow',
						name: '장비 대여 기록',
						meta: { title: '장비 대여 기록' },
						component: BorrowHistoryView,
					},
					{
						path: 'treturn',
						name: '장비 반납 기록',
						meta: { title: '장비 반납 기록' },
						component: ReturnHistoryView,
					},
				],
			},
			{
				path: '/tool',
				name: '장비 관리',
				meta: { title: '장비 관리' },
				redirect: '/tool/manual',
				children: [
					{
						path: 'manual',
						name: '장비 매뉴얼 관리',
						meta: { title: '장비 매뉴얼 관리' },
						component: ToolManualMgmtView,
					},
				],
			},
			{
				path: '/task',
				name: '작업 관리',
				meta: { title: '작업 관리' },
				redirect: '/task/info',
				children: [
					{
						path: 'info',
						name: '작업 정보 관리',
						meta: { title: '작업 정보 관리' },
						component: InfoTaskView,
					},
					{
						path: 'workshop',
						name: '현장별 작업 선택',
						meta: { title: '현장별 작업 선택' },
						component: WorkshopTaskSelectView,
					},
					{
						path: 'tool',
						name: '작업별 장비 선택',
						meta: { title: '작업별 장비 선택' },
						component: TaskToolSelectView,
					},
				],
			},
			{
				path: '/education',
				name: '교육 관리',
				meta: { title: '교육 관리' },
				redirect: '/education/tbm',
				children: [
					{
						path: 'tbm',
						name: 'TBM 교육 관리',
						meta: { title: 'TBM 교육 관리' },
						component: TbmMgmtView,
					},
					{
						path: 'check',
						name: '체크리스트 관리',
						meta: { title: '체크리스트 관리' },
						component: CheckMgmtView,
					},
				],
			},
		],
	},
];

const router = createRouter({
	history: createWebHistory('/'),
	routes,
});

router.beforeEach((to, from, next) => {
	if (to.path.startsWith('/auth')) return next();

	const hasToken = !!localStorage.getItem('accessToken');
	if (!hasToken) {
		return next({ path: '/auth/login', query: { redirect: to.fullPath } });
	}
	return next();
});

export default router;
