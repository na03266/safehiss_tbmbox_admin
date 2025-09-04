import { fileURLToPath, URL } from 'url';
import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';

export default defineConfig({
	plugins: [vue()],
	resolve: {
		alias: {
			'@': fileURLToPath(new URL('./src', import.meta.url)),
		},
	},
	optimizeDeps: {
		include: ['deprecate'],
		exclude: [
			'typescript',
			'velocityjs',
			'dustjs-linkedin',
			'atpl',
			'liquor',
			'twig',
			'ejs',
			'eco',
			'jazz',
			'jqtpl',
			'hamljs',
			'hamlet',
			'whiskers',
			'haml-coffee',
			'hogan.js',
			'templayed',
			'handlebars',
			'underscore',
			'walrus',
			'mustache',
			'just',
			'ect',
			'mote',
			'toffee',
			'dot',
			'bracket-template',
			'ractive',
			'htmling',
			'babel-core',
			'plates',
			'react-dom/server',
			'react',
			'vash',
			'slm',
			'marko',
			'teacup/lib/express',
			'coffee-script',
			'squirrelly',
			'twing',
		],
	},
    server: {
        host: '0.0.0.0',  // 외부 접근 허용
        port: 3003,       // 필요시 변경
    },
});
