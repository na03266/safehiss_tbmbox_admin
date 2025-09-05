<script setup>
import { reactive, ref, computed, watch, inject } from 'vue';
import EventButton from '@/components/EventButton.vue';
import SearchModal from '@/components/SearchModal.vue';
import USER_API from '@/api/user/user';
import { isErrorCode } from '@/utils';
import { useRouter } from 'vue-router';

const router = useRouter();

// message toast
const showToast = inject('showToast');
const toastMessage = inject('toastMessage');
const toastType = inject('toastType');

function triggerToast(msg, type) {
	toastMessage.value = msg;
	toastType.value = type;
	showToast.value = true;
}

// 모달
const showModal = ref(false);

// 폼 상태
const userForm = reactive({
	name: '',
	company: { id: null, name: '' },
	phone: '',
	password: '',
});
const passwordCheck = ref('');

// 모달 열기/선택 콜백
const openCompanySearch = () => {
	showModal.value = true;
};
function selected(item) {
	userForm.company = { id: item.id ?? null, name: item.name ?? '' };
	showModal.value = false;
}

// 간단 유효성 체크
const isValidPhone = computed(
	() => userForm.phone.length > 9 && userForm.phone.length < 14,
);
const isValidPassword = computed(() =>
	/^(?=.*[A-Za-z]|.*\d|.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{4,20}$/.test(
		userForm.password,
	),
);
const isPasswordMatch = computed(
	() => userForm.password && userForm.password === passwordCheck.value,
);

// 휴대폰 하이픈 차단
watch(
	() => userForm.phone,
	v => {
		const digits = String(v ?? '').replace(/\D/g, '');
		userForm.phone = digits.slice(0, 13);
	},
);

// 제출
async function onSubmit() {
	if (!userForm.name) {
		triggerToast('이름을 입력해주세요', 'danger');
		return;
	}
	if (!userForm.company.id) {
		triggerToast('회사를 선택해주세요', 'danger');
		return;
	}
	if (!isValidPhone.value) {
		triggerToast('휴대폰 번호를 확인해주세요', 'danger');
		return;
	}
	if (!isValidPassword.value || !isPasswordMatch.value) {
		triggerToast('비밀번호를 확인해주세요', 'danger');
		return;
	}

	const payload = {
		name: userForm.name.trim(),
		companyId: userForm.company.id,
	};

	const basicToken = 'Basic ' + btoa(userForm.phone + ':' + userForm.password);

	try {
		const res = await USER_API.create(payload, {
			headers: {
				'Content-Type': 'application/json',
				Authorization: basicToken,
			},
		});
    console.log(res);
    console.log(res.statusCode);
    console.log(isErrorCode(res.statusCode));
		// if (isErrorCode(res.statusCode)) {
		// 	triggerToast('회원 등록 중 오류가 발생했습니다', 'danger');
		// 	return;
		// }
		triggerToast('회원 등록이 완료되었습니다.', 'success');
		router.push({name: 'login'});
	} catch (e) {
    console.log(e);
		triggerToast('회원 등록 중 오류가 발생했습니다', 'danger');
	}
}
</script>

<template>
	<div class="register-form">
		<h1 class="register-title">회원 등록</h1>
		<h3 class="register-subtitle">
			회원 정보 입력후 회원 등록을 마무리 해주세요.
		</h3>

		<form @submit.prevent="onSubmit">
			<!-- 이름 -->
			<div class="form-group">
				<label class="form-label" for="inputName">이름</label>
				<input
					type="text"
					class="form-control"
					id="inputName"
					placeholder="이름"
					v-model.trim="userForm.name"
				/>
			</div>

			<!-- 회사 -->
			<div class="form-group">
				<label class="form-label" for="inputCompany">소속 회사</label>
				<div class="input-group">
					<input
						type="text"
						class="form-control"
						id="inputCompany"
						placeholder="회사명"
						:value="userForm.company.name"
						disabled
					/>
					<EventButton type="search" @search="openCompanySearch" />
				</div>
				<div class="user-create-guide">
					<p>찾으시는 회사가 없으신가요?</p>
					<router-link to="/auth/company/register">회사 등록</router-link>
				</div>
			</div>

			<!-- 휴대폰 -->
			<div class="form-group">
				<label class="form-label" for="inputPhone">휴대폰 번호</label>
				<input
					type="tel"
					class="form-control"
					id="inputPhone"
					placeholder="휴대폰 번호"
					v-model="userForm.phone"
					maxlength="13"
				/>
				<small v-if="userForm.phone && !isValidPhone" class="text-danger"
					>휴대폰 번호 형식을 확인하세요.</small
				>
			</div>

			<!-- 비밀번호 -->
			<div class="form-group password">
				<label class="form-label password" for="inputPassword">비밀번호</label>
				<input
					type="password"
					class="form-control"
					id="inputPassword"
					placeholder="비밀번호"
					v-model="userForm.password"
				/>
				<input
					type="password"
					class="form-control mt-2"
					id="inputPasswordCheck"
					placeholder="비밀번호 확인"
					v-model="passwordCheck"
				/>
				<p class="form-help-text">
					8~20자/영문 대문자, 소문자, 숫자, 특수문자 중 2가지 이상 조합
				</p>
				<small v-if="passwordCheck && !isPasswordMatch" class="text-danger"
					>비밀번호가 일치하지 않습니다.</small
				>
			</div>

			<button type="submit" class="btn register">회원 등록</button>
		</form>
	</div>

	<!-- 회사 검색 모달 -->
	<SearchModal
		v-model:show="showModal"
		placeholder="회사명을 입력해주세요"
		@selected="selected"
	/>
</template>
