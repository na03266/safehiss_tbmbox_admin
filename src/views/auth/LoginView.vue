<script setup>
import { ref, watch } from 'vue';
import { useAuthStore } from '@/store/auth';

const phone = ref('');
const password = ref('');
const auth = useAuthStore();

watch(
	() => phone.value,
	v => {
		const digits = String(v ?? '').replace(/\D/g, '');
		phone.value = digits.slice(0, 13);
	},
);

async function onLogin() {
	const id = (phone.value || '').trim();
	const pw = (password.value || '').trim();

	if (!id || !pw) {
		alert('휴대폰 번호와 비밀번호를 입력해주세요.');
		return;
	}

	await auth.login(id, pw);
}
</script>

<template>
	<div class="login-form">
		<h1 class="login-title">로그인</h1>
		<h3 class="login-subtitle">
			휴대폰 번호와 비밀번호를 입력하여 로그인하세요.
		</h3>

		<form @submit.prevent="onLogin">
			<div class="form-group">
				<label class="form-label" for="inputPhone">휴대폰 번호</label>
				<input
					id="inputPhone"
					type="tel"
					class="form-control"
					placeholder="휴대폰 번호"
					v-model="phone"
					autocomplete="tel"
				/>
			</div>

			<div class="form-group">
				<label class="form-label" for="inputPassword">비밀번호</label>
				<input
					id="inputPassword"
					type="password"
					class="form-control"
					placeholder="비밀번호"
					v-model="password"
					autocomplete="current-password"
				/>
				<div class="find-password">
					<router-link to="/auth/find-password">비밀번호 찾기</router-link>
				</div>
			</div>

			<button type="submit" class="btn login" :disabled="auth.loading">
				{{ auth.loading ? '로그인 중...' : '로그인' }}
			</button>
		</form>

		<div class="user-create">
			<div class="user-create-guide">
				<p>스마트세이프박스는 처음이신가요?</p>
				<router-link to="/auth/company/register">회사 등록</router-link>
			</div>
			<div class="user-create-guide">
				<p>회사가 이미 등록되어 있으신가요?</p>
				<router-link to="/auth/user/register">회원 등록</router-link>
			</div>
		</div>
	</div>
</template>

<style lang="scss" scoped></style>
