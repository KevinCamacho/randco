/// <reference types="vitest/config" />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
    plugins: [react()],
    build: {
        // AWS Amplify serves the "build" folder (the old create-react-app output dir).
        outDir: 'build',
    },
    ssr: {
        // bundle dependencies into the prerender build (scripts/prerender.js) so Node can run it as-is
        noExternal: true,
    },
    server: {
        port: 3000,
        open: true,
    },
    preview: {
        port: 3000,
    },
    css: {
        preprocessorOptions: {
            scss: {
                // Bootstrap 5's Sass still uses @import and older Sass functions; hide the
                // deprecation noise coming from it (and from our own @import of index.scss).
                quietDeps: true,
                silenceDeprecations: ['import', 'global-builtin', 'color-functions', 'if-function'],
            },
        },
    },
    test: {
        environment: 'jsdom',
        globals: true,
        setupFiles: ['./src/setupTests.ts'],
        css: true,
    },
});
