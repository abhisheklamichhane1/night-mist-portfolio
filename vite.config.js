import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// This portfolio is served from its own custom-domain root.
export default defineConfig({ plugins: [react()], base: '/' });
