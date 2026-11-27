import { defineConfig } from 'vite'

export default defineConfig({
    base: '/',
    server: {
        watch: {
            ignored: ['**/.vs/**'],
        },
    },
    devtools: {
        apply: 'serve',
    },
})