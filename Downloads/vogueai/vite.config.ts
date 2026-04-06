import path from 'path';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', '');
  return {
    plugins: [react()],
    define: {
      'process.env.HF_API_KEY': JSON.stringify(env.HF_API_KEY),
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      }
    },
    server: {
      port: 3000,
      host: '0.0.0.0',
      proxy: {
        '/hf-api': {
          target: 'https://router.huggingface.co',
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/hf-api/, ''),
          timeout: 120000,
          proxyTimeout: 120000,
        },
        '/idm-vton': {
          target: 'https://yisol-idm-vton.hf.space',
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/idm-vton/, ''),
          timeout: 120000,
          proxyTimeout: 120000,
        },
      },
    },
  };
});
