import { defineConfig } from 'astro/config'
import node from '@astrojs/node'

// https://astro.build/config
export default defineConfig({
    output: 'server',
    server: {
        host: '0.0.0.0',
        port: 8000
    },
    adapter: node({
        mode: 'standalone'
    }),
    security: {
        checkOrigin: false
    }
})