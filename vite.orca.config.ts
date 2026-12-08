import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { viteSingleFile } from 'vite-plugin-singlefile'
import path from 'node:path'
export default defineConfig({ plugins: [react(), tailwindcss(), viteSingleFile()], root: 'orca-editor', resolve: { alias: { '@': path.resolve('src') } }, define: { __APP_VERSION__: JSON.stringify('0.9.0-orca'), __COMMIT_HASH__: JSON.stringify('c4hero') }, build: { outDir: '../orca-dist', emptyOutDir: true, target: 'es2020' } })
