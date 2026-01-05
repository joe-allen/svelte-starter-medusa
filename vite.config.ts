import tailwindcss from '@tailwindcss/vite';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

export default defineConfig({
	plugins: [tailwindcss(), sveltekit()],
	resolve: {
		alias: {
			'@medusajs/js-sdk/admin': '@medusajs/js-sdk/dist/esm/admin/index.js',
			'@medusajs/js-sdk/store': '@medusajs/js-sdk/dist/esm/store/index.js',
			'@medusajs/js-sdk/auth': '@medusajs/js-sdk/dist/esm/auth/index.js'
		}
	},
	ssr: {
		noExternal: ['@medusajs/js-sdk']
	}
});
