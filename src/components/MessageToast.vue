<template>
	<Teleport to="body">
		<div class="toast-container position-fixed bottom-0 end-0 p-3">
			<div
				class="toast align-items-center text-white border-0"
				:class="toastClass"
				role="alert"
				aria-live="assertive"
				aria-atomic="true"
				ref="toastEl"
			>
				<div class="d-flex">
					<div class="toast-body">
						<slot>{{ message }}</slot>
					</div>
					<button
						type="button"
						class="btn-close btn-close-white me-2 m-auto"
						data-bs-dismiss="toast"
						aria-label="Close"
					></button>
				</div>
			</div>
		</div>
	</Teleport>
</template>

<script setup>
import {
	ref,
	onMounted,
	onBeforeUnmount,
	watch,
	nextTick,
	computed,
} from 'vue';
import { Toast } from 'bootstrap';

const props = defineProps({
	message: { type: String, default: '' },
	type: { type: String, default: 'default' },
	show: { type: Boolean, default: false },
});
const emit = defineEmits(['update:show']);

const toastEl = ref(null);
let toastInstance;
const onHidden = () => emit('update:show', false);

onMounted(() => {
	toastInstance = new Toast(toastEl.value, { delay: 3000, autohide: true });
	toastEl.value.addEventListener('hidden.bs.toast', onHidden);
});

onBeforeUnmount(() => {
	toastEl.value?.removeEventListener('hidden.bs.toast', onHidden);
	toastInstance?.dispose?.();
});

watch(
	() => props.show,
	async val => {
		if (!toastInstance) return;
		if (val) {
			toastInstance.hide();
			await nextTick();
			toastInstance.show();
		} else {
			toastInstance.hide();
		}
	},
);

const toastClass = computed(() => {
	switch (props.type) {
		case 'success':
			return 'toast-success';
		case 'danger':
			return 'toast-danger';
		case 'info':
			return 'toast-info';
		default:
			return 'toast-default';
	}
});
</script>
