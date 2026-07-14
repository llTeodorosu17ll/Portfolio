import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
    plugins: [vue()],
    base: '/Portfolio/', // Replace "Portfolio" with your repository name
    server: {
        host: '0.0.0.0'
    }
})