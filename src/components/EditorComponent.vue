<template>
	<loading-component v-if="loading"></loading-component>
	<div class="editor-wrap" :aria-busy="loading">
		<div ref="editorRoot" class="editor-root" />
		<div class="editor-meter">
			<div class="editor-count">{{ formatBytes(byteCount) }} / 50 MB</div>
		</div>
	</div>
</template>

<script setup>
import {
	ref,
	computed,
	onMounted,
	onBeforeUnmount,
	watch,
	nextTick,
} from 'vue';
import Editor from '@toast-ui/editor';
import LoadingComponent from '@/components/LoadingComponent.vue';
import '@toast-ui/editor/dist/toastui-editor.css';

const props = defineProps({
	modelValue: { type: String, default: '' },
	height: { type: String, default: 'auto' },
	initialEditType: { type: String, default: 'wysiwyg' },
	modalId: { type: String, default: '' },
	loading: { type: Boolean, default: false },
});
const emit = defineEmits(['update:modelValue']);

const editorRoot = ref(null);
let editor = null;
let isSettingFromOutside = false;

const LIMIT_BYTES = 50 * 1024 * 1024; // 50MB
const byteCount = ref(0);
const percent = computed(() =>
	Math.min(100, Math.round((byteCount.value / LIMIT_BYTES) * 100)),
);

function byteLength(str) {
	return new TextEncoder().encode(str ?? '').length;
}
function formatBytes(bytes) {
	if (bytes >= 1024 * 1024) return (bytes / (1024 * 1024)).toFixed(2) + ' MB';
	if (bytes >= 1024) return (bytes / 1024).toFixed(1) + ' KB';
	return bytes + ' B';
}

function initEditor() {
	if (!editorRoot.value || editor) return;

	editor = new Editor({
		el: editorRoot.value,
		height: props.height,
		initialEditType: props.initialEditType,
		previewStyle: 'vertical',
		initialValue: props.modelValue || '',
		hideModeSwitch: true,
	});

	// 초기 카운트
	byteCount.value = byteLength(editor.getHTML());

	// 에디터 -> 부모
	editor.on('change', () => {
		if (isSettingFromOutside) return;

		const html = editor.getHTML();
		const len = byteLength(html);

		if (len > LIMIT_BYTES) {
			// 초과 시 롤백
			isSettingFromOutside = true;
			editor.setHTML(props.modelValue || '');
			queueMicrotask(() => (isSettingFromOutside = false));
			alert('50MB 이상 입력할 수 없습니다.');
			return;
		}

		byteCount.value = len;
		emit('update:modelValue', html);
	});
}

onMounted(async () => {
	await nextTick();
	if (props.modalId) {
		const el = document.getElementById(props.modalId);
		if (el) {
			el.addEventListener('shown.bs.modal', initEditor, { once: true });
			return;
		}
	}
	initEditor();
});

// 부모 -> 자식
watch(
	() => props.modelValue,
	val => {
		byteCount.value = byteLength(val);
		if (!editor) return;
		const current = editor.getHTML();
		if (val !== current) {
			isSettingFromOutside = true;
			editor.setHTML(val || '');
			queueMicrotask(() => (isSettingFromOutside = false));
		}
	},
);

onBeforeUnmount(() => {
	editor?.destroy?.();
	editor = null;
});
</script>
