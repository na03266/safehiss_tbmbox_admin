<script setup>
import { useAuthStore } from '@/store/auth';

const auth = useAuthStore();

const logout = () => {
	auth.logout();
};
</script>

<template>
	<div class="sidebar">
		<RouterLink to="/index"
			><img class="logo" src="@/assets/img/logo.svg" alt="logo"
		/></RouterLink>
		<ul class="nav flex-column">
			<li class="nav-item">
				<RouterLink class="nav-link" exact-active-class="active" to="/index"
					>HOME</RouterLink
				>
			</li>
			<li class="nav-item">
				<RouterLink
					class="nav-link d-flex justify-content-between align-items-center"
					active-class="active"
					to="/company/management"
				>
					회사관리
					<img
						v-show="!$route.path.startsWith('/company/management')"
						src="@/assets/img/expand_icon.svg"
					/>
					<img
						v-show="$route.path.startsWith('/company/management')"
						src="@/assets/img/collapse_icon.svg"
					/>
				</RouterLink>
				<ul
					class="nav flex-column"
					v-show="$route.path.startsWith('/company/management')"
				>
					<li class="nav-item">
						<RouterLink
							class="nav-link sub-link"
							active-class="sub-active"
							to="/company/management/info"
						>
							회사 정보 관리
						</RouterLink>
					</li>
					<li class="nav-item">
						<RouterLink
							class="nav-link sub-link"
							active-class="sub-active"
							to="/company/management/workshop"
						>
							현장 정보 관리
						</RouterLink>
					</li>
				</ul>
			</li>
			<li class="nav-item">
				<RouterLink class="nav-link" active-class="active" to="/user"
					>회원 관리</RouterLink
				>
			</li>
			<li class="nav-item">
				<RouterLink
					class="nav-link d-flex justify-content-between align-items-center"
					active-class="active"
					to="/history"
				>
					이력 관리
					<img
						v-show="!$route.path.startsWith('/history')"
						src="@/assets/img/expand_icon.svg"
					/>
					<img
						v-show="$route.path.startsWith('/history')"
						src="@/assets/img/collapse_icon.svg"
					/>
				</RouterLink>
				<ul class="nav flex-column" v-show="$route.path.startsWith('/history')">
					<li class="nav-item">
						<RouterLink
							class="nav-link sub-link"
							active-class="sub-active"
							to="/history/tbm"
						>
							TBM 기록
						</RouterLink>
					</li>
					<li class="nav-item">
						<RouterLink
							class="nav-link sub-link"
							active-class="sub-active"
							to="/history/check"
						>
							체크리스트 기록
						</RouterLink>
					</li>
					<li class="nav-item">
						<RouterLink
							class="nav-link sub-link"
							active-class="sub-active"
							to="/history/tborrow"
						>
							장비 대여 기록
						</RouterLink>
					</li>
					<li class="nav-item">
						<RouterLink
							class="nav-link sub-link"
							active-class="sub-active"
							to="/history/treturn"
						>
							장비 반납 기록
						</RouterLink>
					</li>
				</ul>
			</li>
			<li class="nav-item">
				<RouterLink
					class="nav-link d-flex justify-content-between align-items-center"
					active-class="active"
					to="/tool"
				>
					장비 관리
					<img
						v-show="!$route.path.startsWith('/tool')"
						src="@/assets/img/expand_icon.svg"
					/>
					<img
						v-show="$route.path.startsWith('/tool')"
						src="@/assets/img/collapse_icon.svg"
					/>
				</RouterLink>
				<ul class="nav flex-column" v-show="$route.path.startsWith('/tool')">
					<li class="nav-item">
						<RouterLink
							class="nav-link sub-link"
							active-class="sub-active"
							to="/tool/manual"
						>
							장비 매뉴얼 관리
						</RouterLink>
					</li>
					<li class="nav-item">
						<a
							href="https://unids.ohunibox.com"
							class="nav-link sub-link"
							target="_blank"
						>
							캐비넷 관리
						</a>
					</li>
				</ul>
			</li>
			<li class="nav-item">
				<RouterLink
					class="nav-link d-flex justify-content-between align-items-center"
					active-class="active"
					to="/task"
				>
					작업 관리
					<img
						v-show="!$route.path.startsWith('/task')"
						src="@/assets/img/expand_icon.svg"
					/>
					<img
						v-show="$route.path.startsWith('/task')"
						src="@/assets/img/collapse_icon.svg"
					/>
				</RouterLink>
				<ul class="nav flex-column" v-show="$route.path.startsWith('/task')">
					<li class="nav-item">
						<RouterLink
							class="nav-link sub-link"
							active-class="sub-active"
							to="/task/info"
						>
							작업 정보 관리
						</RouterLink>
					</li>
					<li class="nav-item">
						<RouterLink
							class="nav-link sub-link"
							active-class="sub-active"
							to="/task/workshop"
						>
							현장별 작업 선택
						</RouterLink>
					</li>
					<li class="nav-item">
						<RouterLink
							class="nav-link sub-link"
							active-class="sub-active"
							to="/task/tool"
						>
							작업별 장비 선택
						</RouterLink>
					</li>
				</ul>
			</li>
			<li class="nav-item">
				<RouterLink
					class="nav-link d-flex justify-content-between align-items-center"
					active-class="active"
					to="/education"
				>
					교육 관리
					<img
						v-show="!$route.path.startsWith('/education')"
						src="@/assets/img/expand_icon.svg"
					/>
					<img
						v-show="$route.path.startsWith('/education')"
						src="@/assets/img/collapse_icon.svg"
					/>
				</RouterLink>
				<ul
					class="nav flex-column"
					v-show="$route.path.startsWith('/education')"
				>
					<li class="nav-item">
						<RouterLink
							class="nav-link sub-link"
							active-class="sub-active"
							to="/education/tbm"
						>
							TBM 교육 관리
						</RouterLink>
					</li>
					<li class="nav-item">
						<RouterLink
							class="nav-link sub-link"
							active-class="sub-active"
							to="/education/check"
						>
							체크리스트 관리
						</RouterLink>
					</li>
				</ul>
			</li>
		</ul>
		<button @click="logout" class="logout-btn">로그아웃</button>
	</div>
</template>
