<script setup>
import {
	reactive,
	ref,
	computed,
	watch,
	nextTick,
	onMounted,
	inject,
} from 'vue';
import EventButton from '@/components/EventButton.vue';
import COMPANY_API from '@/api/company/info-company';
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

const companyForm = reactive({
	name: '',
	code: '',
	zip: '',
	address: '',
	addressDetail: '',
});

const isValidCode = computed(() =>
	/^\d{3}-\d{2}-\d{5}$/.test(companyForm.code),
);
const isFormValid = computed(
	() =>
		companyForm.name.trim() && isValidCode.value && companyForm.address.trim(),
);

watch(
	() => companyForm.code,
	v => {
		const digits = String(v ?? '')
			.replace(/\D/g, '')
			.slice(0, 10);
		let f = digits;
		if (digits.length > 3) f = `${digits.slice(0, 3)}-${digits.slice(3)}`;
		if (digits.length > 5)
			f = `${digits.slice(0, 3)}-${digits.slice(3, 5)}-${digits.slice(5)}`;
		if (f !== v) companyForm.code = f;
	},
);

function loadDaumPostcode() {
	return new Promise((resolve, reject) => {
		if (window.daum?.Postcode) return resolve(true);
		const s = document.createElement('script');
		s.src =
			'https://t1.daumcdn.net/mapjsapi/bundle/postcode/prod/postcode.v2.js';
		s.onload = () => resolve(true);
		s.onerror = reject;
		document.head.appendChild(s);
	});
}

onMounted(loadDaumPostcode);

async function openPostcode() {
	await loadDaumPostcode();
	new window.daum.Postcode({
		oncomplete(data) {
			let addr =
				data.userSelectedType === 'R' ? data.roadAddress : data.jibunAddress;
			if (data.userSelectedType === 'R') {
				let extra = '';
				if (data.bname && /[동|로|가]$/g.test(data.bname)) extra += data.bname;
				if (data.buildingName && data.apartment === 'Y') {
					extra += (extra ? ', ' : '') + data.buildingName;
				}
				if (extra) addr += ` (${extra})`;
			}
			companyForm.zip = data.zonecode;
			companyForm.address = addr;
			nextTick(() => document.getElementById('inputAddressDetail')?.focus());
		},
	}).open();
}

async function onSubmit() {
	if (!isFormValid.value) return;
	const payload = {
		name: companyForm.name.trim(),
		code: companyForm.code,
		address: companyForm.address,
		addressDetail: companyForm.addressDetail.trim(),
	};
	const res = await COMPANY_API.create(payload);
	if (isErrorCode(res.statusCode)) {
		triggerToast('회사 등록 중 오류가 발생했습니다', 'danger');
		return;
	}
	alert(
		'회사 등록이 정삭적으로 완료되었습니다.\n최초 가입 시 회사가 비활성화 상태임으로 고객센터에 문의해주세요.\n고객센터 : 055-000-0000',
	);
	router.push({ name: 'auth/login' });
}
</script>

<template>
	<div class="register-form">
		<h1 class="register-title">회사등록</h1>
		<h3 class="register-subtitle">
			회원 등록은 회사 정보가 등록된 이후 가능합니다.
		</h3>

		<form @submit.prevent="onSubmit">
			<!-- 회사명 -->
			<div class="form-group">
				<label class="form-label" for="inputName">회사명</label>
				<input
					type="text"
					class="form-control"
					id="inputName"
					placeholder="회사명"
					v-model.trim="companyForm.name"
				/>
			</div>

			<!-- 사업자 번호 -->
			<div class="form-group">
				<label class="form-label" for="inputCode">사업자 번호</label>
				<input
					type="text"
					class="form-control"
					id="inputCode"
					placeholder="사업자 번호"
					v-model="companyForm.code"
					inputmode="numeric"
				/>
				<small v-if="companyForm.code && !isValidCode" class="text-danger">
					형식이 올바르지 않습니다. (예: 123-45-67890)
				</small>
			</div>

			<!-- 사업장 주소 -->
			<div class="form-group">
				<label class="form-label" for="inputAddress">사업장 주소</label>
				<div class="input-group">
					<input
						type="text"
						class="form-control"
						id="inputAddress"
						placeholder="주소"
						:value="companyForm.address"
						disabled
					/>
					<EventButton type="search" @search="openPostcode" />
				</div>
				<input
					type="text"
					class="form-control mt-2"
					id="inputAddressDetail"
					placeholder="상세주소"
					v-model.trim="companyForm.addressDetail"
				/>
			</div>

			<button type="submit" class="btn register" :disabled="!isFormValid">
				회사 등록
			</button>
		</form>

		<div class="user-create">
			<div class="user-create-guide">
				<p>회사가 이미 등록되어 있으신가요?</p>
				<router-link to="/auth/user/register">회원 등록</router-link>
			</div>
		</div>
	</div>
</template>
