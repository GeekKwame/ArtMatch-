import {defineConfig} from 'vite'

export default defineConfig({
	plugins: [],
	server: {
		proxy: {
			'/api': {
				target: 'https://generativelanguage.googleapis.com',
				changeOrigin: true,
				secure: true,
				rewrite: (path) => path.replace(/^\/api/, '')
			}
		}
	}
})