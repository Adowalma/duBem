// @ts-check
import { defineConfig } from 'astro/config';
import { localForm } from './scripts/form-local.mjs';

// https://astro.build/config
export default defineConfig({
  // Em `npm run dev`, o formulário dos casos funciona sem serviço externo (scripts/form-local.mjs)
  vite: { plugins: [localForm()] },
});
